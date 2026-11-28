import assert from 'node:assert/strict';
import {test} from 'node:test';
import {generateKeyPairSigner,getSignatureFromTransaction,signTransactionMessageWithSigners} from '@solana/kit';
import {getSettleClaimStakeBuildingXpInstructionAsync,SAGE_PROGRAM_ADDRESS} from '@staratlas/dev-sage';
import {expectedXp,settlementMessage,settlementStatus} from '../chain.mjs';

test('estimate uses accumulated work, paid rate, and a conservative whole-XP bound',()=>{
  const accrual={work:2_000_000_000n,through:100n,nanoSixthsPerSecond:285_400_140n};
  assert.equal(expectedXp(accrual,150n),3n);
  assert.equal(expectedXp(accrual,99n),null);
});

test('automated eligibility excludes zero, clipped, or unsafe settlements',()=>{
  const input={estimate:50n,credit:50n,minXp:25n,activeAfter:true};
  assert.equal(settlementStatus(input),'Ready');
  assert.equal(settlementStatus({...input,credit:49n}),'Partial or rounded');
  assert.equal(settlementStatus({...input,credit:0n}),'No XP credited');
  assert.equal(settlementStatus({...input,estimate:null}),'Accrual unavailable');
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
  assert.deepEqual(Object.keys(transaction.signatures),[signer.address]);
  assert.ok(getSignatureFromTransaction(transaction).length>80);
});
