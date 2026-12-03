import {
  address, appendTransactionMessageInstructions, compileTransaction,
  createNoopSigner, getTransactionMessageSize, TRANSACTION_SIZE_LIMIT,
  createSolanaRpcFromTransport,
  createDefaultRpcTransport, createTransactionMessage, getAddressEncoder,
  getBase58Decoder, getBase64EncodedWireTransaction, getProgramDerivedAddress,
  getSignatureFromTransaction, setTransactionMessageFeePayerSigner,
  setTransactionMessageLifetimeUsingBlockhash, signTransactionMessageWithSigners,
} from '@solana/kit';
import {getProfileDecoder, PLAYER_PROFILE_PROGRAM_ADDRESS} from '@staratlas/dev-player-profile';
import {
  CLAIM_STAKE_INSTANCE_DISCRIMINATOR, getCareerXpBudgetDecoder, getCelestialBodyDecoder,
  getCharacterDecoder, getClaimStakeInstanceDecoder, getSettleClaimStakeBuildingXpInstructionAsync,
  getStarSystemDecoder, SAGE_FLAGS, SAGE_PROGRAM_ADDRESS,
} from '@staratlas/dev-sage';

export const RPC_URL = 'https://testnet-rpc.z.ink';
const GAME = address('EKEj47SzaCjPM3m4T4vRXrrsVtkEmiNgPMMFye3AkXj4');
// Fast path for a cold start. A rejected release is rediscovered on-chain.
const PTR_REFERENCE_RELEASE = Buffer.from('fd99301aabd12145883ff2842b16a375fb39265a773fec4684ee796c1ba03377', 'hex');
const CLOCK = address('SysvarC1ock11111111111111111111111111111111');
const COMPUTE_BUDGET = address('ComputeBudget111111111111111111111111111111');
const ACCOUNT_CONFIG = {encoding:'base64',commitment:'confirmed'};
const MAX_FEE = 5_000n;
const WORK_PER_XP = 6_000_000_000n;
const encodeAddress = getAddressEncoder();
const encode58 = getBase58Decoder();
const stakeDiscriminator = encode58.decode(CLAIM_STAKE_INSTANCE_DISCRIMINATOR);
const BASE_FEE = 5_000n;

function rpcClient() {
  const transport = createDefaultRpcTransport({url:RPC_URL});
  return createSolanaRpcFromTransport(request => transport({...request,signal:AbortSignal.timeout(22_000)}));
}

function bytes(account) {
  if (!account) throw new Error('A required on-chain account is missing.');
  return Buffer.from(account.data[0], 'base64');
}

function readOwned(account, program, decoder, label) {
  if (!account || account.owner !== program) throw new Error(`${label} was not found on C4 PTR.`);
  return decoder().decode(bytes(account));
}

const pda = async (...seeds) => (await getProgramDerivedAddress({programAddress:SAGE_PROGRAM_ADDRESS,seeds}))[0];
const addressBytes = value => encodeAddress.encode(value);
const referenceAddresses = release => Promise.all(Array.from({length:6},(_,kind) =>
  pda('selected-reference',release,Uint8Array.of(kind))));

export async function previewWithReferences(preferred,discover,simulate) {
  const mismatch='Status mismatch - selected_reference_required';
  try {
    return {result:await simulate(preferred),references:preferred};
  } catch (error) {
    if (error.message!==mismatch) throw error;
  }
  for (const references of await discover()) {
    if (references[0]===preferred[0]) continue;
    try {
      return {result:await simulate(references),references};
    } catch (error) {
      if (error.message!==mismatch) throw error;
    }
  }
  throw new Error('PTR rejected all available settlement references. The next check will look again.');
}

export function expectedXp({work,through,nanoSixthsPerSecond}, now) {
  if (through <= 0n || now < through) return null;
  const accrued = work + (now - through) * nanoSixthsPerSecond;
  return (accrued + WORK_PER_XP - 1n) / WORK_PER_XP;
}

export function settlementStatus({credit,minXp,activeAfter}) {
  if (!activeAfter) return 'Structure changes state';
  if (credit === 0n) return 'No XP credited';
  if (credit < minXp) return 'Below minimum';
  return 'Ready';
}

export function chooseKeys(profile, now, signer, role='delegate') {
  const entries = profile.profileKeys.map((key, index) => ({
    ...key,index,flags:Buffer.from(key.permissions).readBigUInt64LE()
  }));
  const valid = key => key.expireTime < 0n || key.expireTime > now;
  const isOwner = key => key.scope === PLAYER_PROFILE_PROGRAM_ADDRESS && (key.flags & 1n) !== 0n;
  const isDelegate = key => key.scope === SAGE_PROGRAM_ADDRESS && (key.flags & SAGE_FLAGS.MANAGE_CLAIM_STAKE) !== 0n;
  const eligible = entries.filter(key => valid(key) && (isOwner(key) || isDelegate(key)));
  let signingKey = null;
  if (signer) {
    const matches = key => key.key === signer.address;
    if (role === 'profile') {
      signingKey = eligible.find(matches) ?? null;
    } else if (role === 'owner') {
      signingKey = eligible.find(key => matches(key) && isOwner(key)) ?? null;
    } else if (role === 'delegate' && !entries.some(key => matches(key) && isOwner(key))) {
      signingKey = eligible.find(key => matches(key) && isDelegate(key)) ?? null;
    }
  }
  return {eligible,signingKey};
}

const cleanName = name => name.replace(/\0/g,'').trim();

function returnedXp(data) {
  const buffer = data?.data?.[1] === 'base64' ? Buffer.from(data.data[0],'base64') : null;
  if (data?.programId !== SAGE_PROGRAM_ADDRESS || buffer?.length !== 8) {
    throw new Error('The program did not return a Building XP amount.');
  }
  return buffer.readBigUInt64LE();
}

export function settlementMessage(instructions, signer, lifetime) {
  const list=Array.isArray(instructions) ? instructions : [instructions];
  const amount = Buffer.alloc(5);
  amount[0] = 2;
  amount.writeUInt32LE(Math.min(1_400_000,list.length*400_000),1);
  return appendTransactionMessageInstructions([
    {programAddress:COMPUTE_BUDGET,data:amount},
    ...list,
  ],setTransactionMessageLifetimeUsingBlockhash(lifetime,
    setTransactionMessageFeePayerSigner(signer,createTransactionMessage({version:0}))));
}

// Each top-level settlement returns its own little-endian u64. Transaction returnData
// only contains the last instruction's return value.
export function settlementCredits(logs,count) {
  const prefix='Program return: '+SAGE_PROGRAM_ADDRESS+' ';
  const credits=[];
  for (const line of logs ?? []) {
    if (!line.startsWith(prefix)) continue;
    const encoded=line.slice(prefix.length);
    const value=Buffer.from(encoded,'base64');
    if (value.length!==8 || value.toString('base64')!==encoded) return null;
    credits.push(value.readBigUInt64LE());
  }
  return credits.length===count ? credits : null;
}

export async function planSettlementBatch(candidates,fits,simulate) {
  let remaining=[...candidates];
  while (remaining.length) {
    const batch=[];
    for (const candidate of remaining) {
      if (fits([...batch,candidate])) batch.push(candidate);
    }
    if (!batch.length) return null;
    const result=await simulate(batch);
    if (result.plan) return result.plan;
    if (!result.exclude || !batch.includes(result.exclude)) return null;
    remaining=remaining.filter(candidate=>candidate!==result.exclude);
  }
  return null;
}

function decodeStructure(data) {
  return readOwned(data,SAGE_PROGRAM_ADDRESS,getClaimStakeInstanceDecoder,'Claim Stake');
}

function simulationMessage(value) {
  const programError = value.logs?.find(line => line.includes('StarFrameError:'));
  return programError?.split('StarFrameError: ')[1] ?? 'SAGE rejected the settlement simulation.';
}

export function createChain(signer, role='delegate') {
  const rpc = rpcClient();
  const staticAccounts = Promise.all([
    pda('CurrencyConfig',addressBytes(GAME)),
    pda('XpBudgetConfig',addressBytes(GAME)),
    pda('RentPtrCatalog',addressBytes(GAME)),
    referenceAddresses(PTR_REFERENCE_RELEASE),
  ]);

  let verifiedReferences;
  async function discoverReferences(slot) {
    // SAGE reference header: magic, 32-byte source release, kind, sealed flag.
    const magic=Buffer.from('SAGEREF1');
    const accounts=await rpc.getProgramAccounts(SAGE_PROGRAM_ADDRESS,{
      ...ACCOUNT_CONFIG,minContextSlot:slot,dataSlice:{offset:0n,length:42n},
      filters:[
        {memcmp:{offset:0n,encoding:'base58',bytes:encode58.decode(magic)}},
        {memcmp:{offset:40n,encoding:'base58',bytes:encode58.decode(Uint8Array.of(0,1))}},
      ],
    }).send();
    const candidates=[];
    for (const {pubkey,account} of accounts) {
      const header=bytes(account);
      if (account.owner!==SAGE_PROGRAM_ADDRESS || account.executable || header.length!==42 ||
          !header.subarray(0,8).equals(magic) || header[40]!==0 || header[41]!==1) continue;
      const references=await referenceAddresses(header.subarray(8,40));
      if (references[0]===pubkey) candidates.push(references);
    }
    return candidates;
  }

  async function getContext(input, minContextSlot) {
    const profileAddress = address(input);
    const [currencyCache,xpBudgetConfig,rentCatalog,references] = await staticAccounts;
    const character = await pda('Character',addressBytes(profileAddress),addressBytes(GAME));
    const budget = await pda('CareerXpBudget',addressBytes(GAME),addressBytes(character));
    const {context,value} = await rpc.getMultipleAccounts(
      [profileAddress,character,budget,CLOCK,rentCatalog],
      {...ACCOUNT_CONFIG,minContextSlot},
    ).send();
    const profile = readOwned(value[0],PLAYER_PROFILE_PROGRAM_ADDRESS,getProfileDecoder,'Player profile');
    const player = readOwned(value[1],SAGE_PROGRAM_ADDRESS,getCharacterDecoder,'Profile character');
    if (player.playerProfile !== profileAddress || player.gameId !== GAME) throw new Error('This profile does not belong to the active C4 PTR game.');
    const allowances = value[2] ? readOwned(value[2],SAGE_PROGRAM_ADDRESS,getCareerXpBudgetDecoder,'XP budget') : null;
    const now = bytes(value[3]).readBigInt64LE(32);
    const {eligible,signingKey} = chooseKeys(profile,now,signer,role);
    return {
      profileAddress, character, budget, currencyCache, xpBudgetConfig, rentCatalog,
      rentCatalogExists:Boolean(value[4]), references, now, allowances, eligible, signingKey,
      xp:player.xpInfo.building.earned, level:player.xpInfo.building.level, slot:context.slot,
    };
  }

  async function previewSigner(context) {
    const keys = [...new Map(context.eligible.map(key=>[key.key,key])).values()];
    if (!keys.length) return null;
    const {value} = await rpc.getMultipleAccounts(keys.map(key=>key.key).slice(0,100),{
      ...ACCOUNT_CONFIG,dataSlice:{offset:0n,length:0n},minContextSlot:context.slot,
    }).send();
    return keys.find((_,index)=>value[index]?.lamports >= BASE_FEE) ?? null;
  }

  async function listStructures(context) {
    const result = await rpc.getProgramAccounts(SAGE_PROGRAM_ADDRESS,{
      ...ACCOUNT_CONFIG,minContextSlot:context.slot,
      filters:[
        {memcmp:{offset:0n,bytes:stakeDiscriminator,encoding:'base58'}},
        {memcmp:{offset:9n,bytes:context.profileAddress,encoding:'base58'}},
        {memcmp:{offset:41n,bytes:GAME,encoding:'base58'}},
      ]
    }).send();
    return result.map(({pubkey,account})=>({id:pubkey,stake:decodeStructure(account)}));
  }

  async function locations(structures, slot) {
    const bodyAddresses = [...new Set(structures.map(({stake})=>stake.celestialBodyId))];
    async function readLocations(addresses, decoder, label) {
      const result = new Map();
      for (let start=0;start<addresses.length;start+=100) {
        const batch=addresses.slice(start,start+100);
        const {value}=await rpc.getMultipleAccounts(batch,{...ACCOUNT_CONFIG,minContextSlot:slot}).send();
        for (const [index,account] of value.entries()) {
          if (account) result.set(batch[index],readOwned(account,SAGE_PROGRAM_ADDRESS,decoder,label));
        }
      }
      return result;
    }
    const bodies = await readLocations(bodyAddresses,getCelestialBodyDecoder,'Celestial body');
    const systems = await readLocations([...new Set([...bodies.values()].map(body=>body.system))],getStarSystemDecoder,'Star system');
    return (id) => {
      const body = bodies.get(id);
      if (!body) return {location:'Unknown planet',systemName:''};
      return {location:cleanName(body.name),systemName:cleanName(systems.get(body.system)?.name ?? ''),system:body.system};
    };
  }

  async function preview(context, {id,stake,system}, key, minimum) {
    if (context.rentCatalogExists) throw new Error('This deployment uses a rent catalog. Its settlement path requires an app update.');
    if (!system) throw new Error('The Claim Stake’s star system could not be resolved.');
    const [starbasePlayer,rentAuthority] = await Promise.all([
      pda('StarbasePlayer',addressBytes(system),addressBytes(context.character)),
      pda('RentSettleAuth',addressBytes(id)),
    ]);
    const {value:rent} = await rpc.getAccountInfo(rentAuthority,{...ACCOUNT_CONFIG,minContextSlot:context.slot,
      dataSlice:{offset:0n,length:0n}}).send();
    if (rent) throw new Error('This Claim Stake uses a rent settlement account that requires an app update.');
    const accountSigner = signer?.address === key.key ? signer : createNoopSigner(key.key);
    const instruction = await getSettleClaimStakeBuildingXpInstructionAsync({
      game:GAME, profileValidationSigner:accountSigner, profileValidationProfile:context.profileAddress,
      character:context.character, claimStakeInstance:id, systemAndStarbasePlayerSystem:system,
      systemAndStarbasePlayerStarbasePlayer:starbasePlayer, celestialBody:stake.celestialBodyId,
      currencyCache:context.currencyCache, xpBudget:context.budget, xpBudgetConfig:context.xpBudgetConfig,
      rentCatalog:context.rentCatalog, rentAuthority, keyIndex:key.index, rentHints:[0,0,0],
      rentPages:context.references,
    });
    const latest = await rpc.getLatestBlockhash({commitment:'confirmed',minContextSlot:context.slot}).send();
    const message = settlementMessage(instruction,accountSigner,latest.value);
    const unsigned = getBase64EncodedWireTransaction(compileTransaction(message));
    const {context:simulationContext,value} = await rpc.simulateTransaction(unsigned,{
      ...ACCOUNT_CONFIG,sigVerify:false,minContextSlot:latest.context.slot,
      accounts:{encoding:'base64',addresses:[id,context.character]},
    }).send();
    if (value.err) throw new Error(simulationMessage(value));
    const credit = returnedXp(value.returnData);
    const after = decodeStructure(value.accounts?.[0]);
    const simulatedXp = readOwned(value.accounts?.[1],SAGE_PROGRAM_ADDRESS,getCharacterDecoder,'Simulated character').xpInfo.building.earned;
    const estimate = expectedXp(stake.operationalXp,after.operationalXp.through);
    const status = settlementStatus({estimate,credit,minXp:minimum,activeAfter:after.state.__kind === 'Active'});
    return {
      estimate,credit,status,fee:value.fee ?? null,rent:stake.rentBalance - after.rentBalance,
      instruction,lifetime:latest.value,simulationSlot:simulationContext.slot,simulatedXp,
    };
  }

  async function check(input, minXp) {
    const context = await getContext(input);
    const [structures,key] = await Promise.all([listStructures(context),context.signingKey ?? previewSigner(context)]);
    const locate = await locations(structures,context.slot);
    const rows = structures.map(({id,stake})=>({
      id,stake,...locate(stake.celestialBodyId),state:stake.state.__kind,
      dailyXp:stake.state.__kind === 'Active' ? stake.operationalXp.nanoSixthsPerSecond * 86_400n / WORK_PER_XP : 0n,
      estimate:stake.state.__kind === 'Active' ? expectedXp(stake.operationalXp,context.now) : null,
      credit:null, rent:null, status:stake.state.__kind === 'Active' ? 'Awaiting preview' : stake.state.__kind,
    })).sort((a,b)=>a.location.localeCompare(b.location) || a.id.localeCompare(b.id));
    let discovery;
    const discover=()=>discovery ??= discoverReferences(context.slot);
    let next = 0;
    await Promise.all(Array.from({length:Math.min(rows.length,3)},async () => {
      while (next < rows.length) {
        const row = rows[next++];
        if (row.state !== 'Active') continue;
        if (!key) {
          row.status = 'Preview wallet unavailable';
          continue;
        }
        if (!context.allowances) {
          row.status = 'XP budget unavailable';
          continue;
        }
        try {
          const {result,references}=await previewWithReferences(verifiedReferences ?? context.references,discover,
            candidate=>preview({...context,references:candidate},row,key,BigInt(minXp)));
          verifiedReferences=references;
          Object.assign(row,{instruction:result.instruction,estimate:result.estimate,credit:result.credit,rent:result.rent,status:result.status});
        } catch (error) {
          row.status='Preview unavailable';
          row.detail=error.message;
        }
      }
    }));
    const dto = {
      profile:context.profileAddress, xp:context.xp, level:context.level,
      sharedXP:context.allowances?.sharedMilli ?? null, checkedAt:Number(context.now)*1000,
      signerReady:Boolean(context.signingKey), rows:rows.map(({stake,system,instruction,...row})=>row),
    };
    return {dto,context,rows,key};
  }

  async function previewBatch(checked,minimum,requireSigner=false) {
    const candidates=checked.rows.filter(row=>row.status==='Ready')
      .sort((a,b)=>a.credit===b.credit ? a.id.localeCompare(b.id) : a.credit<b.credit ? -1 : 1);
    if (!candidates.length) return null;
    const context=await getContext(checked.context.profileAddress,checked.context.slot);
    const key=context.eligible.find(k=>k.key===checked.key.key && k.index===checked.key.index);
    if (!key || !context.allowances || (requireSigner && context.signingKey?.index!==key.index)) return null;
    const payer=signer?.address===key.key ? signer : createNoopSigner(key.key);
    const latest=await rpc.getLatestBlockhash({commitment:'confirmed',minContextSlot:context.slot}).send();
    const messageFor=batch=>settlementMessage(batch.map(row=>row.instruction),payer,latest.value);
    return planSettlementBatch(candidates,batch=>getTransactionMessageSize(messageFor(batch))<=TRANSACTION_SIZE_LIMIT,async batch=>{
      const message=messageFor(batch);
      const wire=getBase64EncodedWireTransaction(compileTransaction(message));
      const {context:sim,value}=await rpc.simulateTransaction(wire,{
        ...ACCOUNT_CONFIG,sigVerify:false,minContextSlot:latest.context.slot,
        accounts:{encoding:'base64',addresses:[context.character,...batch.map(row=>row.id)]},
      }).send();
      if (value.err) {
        // The compute-budget instruction is first. A smaller batch is simulated again.
        const index=value.err.InstructionError?.[0];
        if (index==null || Number(index)<1 || Number(index)>batch.length) throw new Error(simulationMessage(value));
        return {exclude:batch[Number(index)-1]};
      }
      const credits=settlementCredits(value.logs,batch.length);
      if (!credits || value.fee==null || value.fee>MAX_FEE) return {};
      const total=credits.reduce((a,b)=>a+b,0n);
      const after=readOwned(value.accounts?.[0],SAGE_PROGRAM_ADDRESS,getCharacterDecoder,'Simulated character');
      if (after.xpInfo.building.earned-context.xp!==total) return {};
      for (const [i,row] of batch.entries()) {
        const stake=decodeStructure(value.accounts?.[i+1]);
        if (credits[i]<=0n || credits[i]<BigInt(minimum) || stake.state.__kind!=='Active' ||
            stake.owner!==context.profileAddress || stake.gameId!==GAME ||
            stake.celestialBodyId!==row.stake.celestialBodyId || stake.rentBalance>row.stake.rentBalance) {
          return {exclude:row};
        }
      }
      return {plan:{message,slot:sim.slot,expiry:latest.value.lastValidBlockHeight,
        stakes:batch.map((row,i)=>({id:row.id,location:row.location,credit:credits[i]})),credit:total}};
    });
  }

  async function signBatch(plan) {
    if (!signer || plan.message.feePayer.address!==signer.address) throw new Error('The settlement wallet changed.');
    const tx=await signTransactionMessageWithSigners(plan.message);
    return {signature:getSignatureFromTransaction(tx),wire:getBase64EncodedWireTransaction(tx),slot:plan.slot,expiry:plan.expiry};
  }

  function submit(prepared) {
    return rpc.sendTransaction(prepared.wire,{
      encoding:'base64',preflightCommitment:'confirmed',skipPreflight:false,
      maxRetries:0n,minContextSlot:prepared.slot,
    }).send();
  }

  async function receipt({signature,expiry,stakes}) {
    const {value:[status]} = await rpc.getSignatureStatuses([signature],{searchTransactionHistory:true}).send();
    if (status?.confirmationStatus === 'confirmed' || status?.confirmationStatus === 'finalized') {
      if (status.err) return {kind:'failed'};
      const tx = await rpc.getTransaction(signature,{commitment:'confirmed',maxSupportedTransactionVersion:0,encoding:'json'}).send();
      if (!tx?.meta) return null;
      if (stakes?.length) {
        const credits=settlementCredits(tx.meta.logMessages,stakes.length);
        return {kind:'confirmed',credits,credit:credits?.reduce((a,b)=>a+b,0n) ?? null};
      }
      let credit = null;
      try { credit = returnedXp(tx.meta.returnData); } catch {}
      return {kind:'confirmed',credit};
    }
    const height = await rpc.getBlockHeight({commitment:'finalized'}).send();
    return !status && height > BigInt(expiry) ? {kind:'expired'} : null;
  }

  return {check,previewBatch,signBatch,submit,receipt};
}
