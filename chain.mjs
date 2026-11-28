import {
  address, appendTransactionMessageInstructions, compileTransaction,
  createKeyPairSignerFromBytes, createNoopSigner,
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
const PTR_REFERENCE_RELEASE = Buffer.from('0ee605b6b22a4c27623b2a984649cfeb83384fce78f0b1fe0a19ff1ad25fbcce', 'hex');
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

export function expectedXp({work,through,nanoSixthsPerSecond}, now) {
  if (through <= 0n || now < through) return null;
  const accrued = work + (now - through) * nanoSixthsPerSecond;
  return (accrued + WORK_PER_XP - 1n) / WORK_PER_XP;
}

export function settlementStatus({estimate,credit,minXp,activeAfter}) {
  if (!activeAfter) return 'Structure changes state';
  if (credit === 0n) return 'No XP credited';
  if (estimate === null) return 'Accrual unavailable';
  if (credit < estimate) return 'Partial or rounded';
  if (credit < minXp) return 'Below minimum';
  return 'Ready';
}

export async function signerFromFile(filename, readFile) {
  if (!filename) return null;
  const data = JSON.parse(await readFile(filename,'utf8'));
  if (!Array.isArray(data) || data.length !== 64 || data.some(byte => !Number.isInteger(byte) || byte < 0 || byte > 255)) {
    throw new Error('The delegate file must be a 64-byte Solana keypair JSON array.');
  }
  try {
    return await createKeyPairSignerFromBytes(Uint8Array.from(data));
  } finally {
    data.fill(0);
  }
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
    if (role === 'owner') {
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

export function settlementMessage(instruction, signer, lifetime) {
  const amount = Buffer.alloc(5);
  amount[0] = 2;
  amount.writeUInt32LE(400_000,1);
  return appendTransactionMessageInstructions([
    {programAddress:COMPUTE_BUDGET,data:amount},
    instruction,
  ],setTransactionMessageLifetimeUsingBlockhash(lifetime,
    setTransactionMessageFeePayerSigner(signer,createTransactionMessage({version:0}))));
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
    Promise.all(Array.from({length:6},(_,kind) => pda('selected-reference',PTR_REFERENCE_RELEASE,new Uint8Array([kind])))),
  ]);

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
    const [structures,key] = await Promise.all([listStructures(context),previewSigner(context)]);
    const locate = await locations(structures,context.slot);
    const rows = structures.map(({id,stake})=>({
      id,stake,...locate(stake.celestialBodyId),state:stake.state.__kind,
      dailyXp:stake.state.__kind === 'Active' ? stake.operationalXp.nanoSixthsPerSecond * 86_400n / WORK_PER_XP : 0n,
      estimate:stake.state.__kind === 'Active' ? expectedXp(stake.operationalXp,context.now) : null,
      credit:null, rent:null, status:stake.state.__kind === 'Active' ? 'Awaiting preview' : stake.state.__kind,
    })).sort((a,b)=>a.location.localeCompare(b.location) || a.id.localeCompare(b.id));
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
          const result=await preview(context,row,key,BigInt(minXp));
          Object.assign(row,{estimate:result.estimate,credit:result.credit,rent:result.rent,status:result.status});
        } catch (error) {
          row.status='Preview unavailable';
          row.detail=error.message;
        }
      }
    }));
    const dto = {
      profile:context.profileAddress, xp:context.xp, level:context.level,
      sharedXP:context.allowances?.sharedMilli ?? null, checkedAt:Number(context.now)*1000,
      signerReady:Boolean(context.signingKey), rows:rows.map(({stake,system,...row})=>row),
    };
    return {dto,context,rows};
  }

  async function prepareSettlement(input, row, minimum) {
    const context = await getContext(input);
    if (!context.signingKey || !context.allowances) throw new Error('Settlement requires an authorized wallet and an XP budget on the selected profile.');
    const {value:raw} = await rpc.getAccountInfo(row.id,{...ACCOUNT_CONFIG,minContextSlot:context.slot}).send();
    const stake = decodeStructure(raw);
    if (stake.owner !== input || stake.gameId !== GAME || stake.state.__kind !== 'Active' || stake.celestialBodyId !== row.stake.celestialBodyId) return null;
    const result = await preview(context,{...row,stake},context.signingKey,BigInt(minimum));
    if (result.status !== 'Ready' || result.fee === null || result.fee > MAX_FEE || result.rent < 0n ||
        result.simulatedXp - context.xp !== result.credit) return null;

    const tx = await signTransactionMessageWithSigners(settlementMessage(result.instruction,signer,result.lifetime));
    return {
      signature:getSignatureFromTransaction(tx),wire:getBase64EncodedWireTransaction(tx),
      expiry:result.lifetime.lastValidBlockHeight,slot:result.simulationSlot,credit:result.credit,
    };
  }

  function submit(prepared) {
    return rpc.sendTransaction(prepared.wire,{
      encoding:'base64',preflightCommitment:'confirmed',skipPreflight:false,
      maxRetries:0n,minContextSlot:prepared.slot,
    }).send();
  }

  async function receipt({signature,expiry}) {
    const {value:[status]} = await rpc.getSignatureStatuses([signature],{searchTransactionHistory:true}).send();
    if (status?.confirmationStatus === 'confirmed' || status?.confirmationStatus === 'finalized') {
      if (status.err) return {kind:'failed'};
      const tx = await rpc.getTransaction(signature,{commitment:'confirmed',maxSupportedTransactionVersion:0,encoding:'json'}).send();
      if (!tx?.meta) return null;
      let credit = null;
      try { credit = returnedXp(tx.meta.returnData); } catch {}
      return {kind:'confirmed',credit};
    }
    const height = await rpc.getBlockHeight({commitment:'finalized'}).send();
    return !status && height > BigInt(expiry) ? {kind:'expired'} : null;
  }

  return {check,prepareSettlement,submit,receipt};
}
