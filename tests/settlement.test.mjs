import assert from 'node:assert/strict';
import {test} from 'node:test';
import {generateKeyPairSigner,getSignatureFromTransaction,signTransactionMessageWithSigners} from '@solana/kit';
import {getSettleClaimStakeBuildingXpInstructionAsync,SAGE_PROGRAM_ADDRESS} from '@staratlas/dev-sage';
import {createChain,expectedXp,settlementMessage,settlementStatus,settlementCredits,planSettlementBatch,previewWithReferences} from '../chain.mjs';

test('estimate uses accumulated work, paid rate, and a conservative whole-XP bound',()=>{
  const accrual={work:2_000_000_000n,through:100n,nanoSixthsPerSecond:285_400_140n};
  assert.equal(expectedXp(accrual,150n),3n);
  assert.equal(expectedXp(accrual,99n),null);
});

test('automated eligibility uses the actual per-stake payout, including partial credit',()=>{
  const input={estimate:50n,credit:50n,minXp:25n,activeAfter:true};
  assert.equal(settlementStatus(input),'Ready');
  assert.equal(settlementStatus({...input,credit:49n}),'Ready');
  assert.equal(settlementStatus({...input,credit:0n}),'No XP credited');
  assert.equal(settlementStatus({...input,estimate:null}),'Ready');
  assert.equal(settlementStatus({...input,minXp:51n}),'Below minimum');
  assert.equal(settlementStatus({...input,activeAfter:false}),'Structure changes state');
});

test('the dedicated profile signer is also the only fee payer signature',async()=>{
  const signer=await generateKeyPairSigner();
  const placeholder='11111111111111111111111111111111';
  const instruction=await getSettleClaimStakeBuildingXpInstructionAsync({
    game:placeholder,profileValidationSigner:signer,profileValidationProfile:placeholder,
    character:placeholder,claimStakeInstance:placeholder,systemAndStarbasePlayerSystem:placeholder,
    systemAndStarbasePlayerStarbasePlayer:placeholder,celestialBody:placeholder,currencyCache:placeholder,
    xpBudget:placeholder,xpBudgetConfig:placeholder,rentCatalog:placeholder,rentAuthority:placeholder,
    keyIndex:1,rentHints:[0,0,0],rentPages:[],
  });
  assert.equal(instruction.programAddress,SAGE_PROGRAM_ADDRESS);
  const transaction=await signTransactionMessageWithSigners(settlementMessage(instruction,signer,{
    blockhash:placeholder,lastValidBlockHeight:123n,
  }));
  const message=settlementMessage([instruction,instruction],signer,{blockhash:placeholder,lastValidBlockHeight:123n});
  const batch=await createChain(signer).signBatch({message,slot:123n,expiry:123n});
  assert.ok(batch.signature.length>80);
  assert.equal(message.instructions.length,3);
  assert.deepEqual(Object.keys(transaction.signatures),[signer.address]);
  assert.ok(getSignatureFromTransaction(transaction).length>80);
});

test('shared budget and wire size split batches, with a new simulation after each exclusion',async()=>{
  const sim=[];
  const plan=await planSettlementBatch(['A','B','C','D','E'],batch=>batch.length<=3,async batch=>{
    sim.push(batch);
    if (batch.includes('B')) return {exclude:'B'};
    return {plan:{batch}};
  });
  assert.deepEqual(sim,[['A','B','C'],['A','C','D']]);
  assert.deepEqual(plan.batch,['A','C','D']);
  assert.equal(await planSettlementBatch(['A'],()=>true,async()=>({exclude:'A'})),null);
});

test('count every settlement return exactly once, including zero, and reject incomplete logs',()=>{
  const log=n=>{
    const value=Buffer.alloc(8);
    value.writeBigUInt64LE(n);
    return 'Program return: '+SAGE_PROGRAM_ADDRESS+' '+value.toString('base64');
  };
  assert.deepEqual(settlementCredits([log(27n),log(0n)],2),[27n,0n]);
  assert.equal(settlementCredits([log(27n)],2),null);
  assert.equal(settlementCredits([log(27n)+'!'],1),null);
});

test('a rotated release is accepted only after a successful stake simulation',async()=>{
  const retired=['old'], historical=['older'], active=['current'];
  const candidates=async()=>[retired,historical,active];
  const tried=[];
  const simulate=async refs=>{
    tried.push(refs);
    if (refs!==active) throw new Error('Status mismatch - selected_reference_required');
    return {credit:0n};
  };
  const recovered=await previewWithReferences(retired,candidates,simulate);
  assert.deepEqual(tried,[retired,historical,active]);
  assert.equal(recovered.references,active);
  assert.equal(recovered.result.credit,0n);
  await previewWithReferences(recovered.references,()=>assert.fail('unexpected discovery'),simulate);
  await assert.rejects(previewWithReferences(retired,async()=>[retired,historical],simulate),/PTR rejected/);
  await assert.rejects(previewWithReferences(retired,()=>assert.fail('unexpected discovery'),async()=>{
    throw new Error('Invalid authority');
  }),/Invalid authority/);
});
