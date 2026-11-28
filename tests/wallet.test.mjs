import assert from 'node:assert/strict';
import {test} from 'node:test';
import {PLAYER_PROFILE_PROGRAM_ADDRESS} from '@staratlas/dev-player-profile';
import {SAGE_FLAGS,SAGE_PROGRAM_ADDRESS} from '@staratlas/dev-sage';
import {chooseKeys} from '../chain.mjs';
import {signerFromPhrase} from '../wallet.mjs';

// Published BIP39 fixture, never a funded user wallet.
const fixture='abandon '.repeat(11)+'about';

test('main wallet derives the expected public addresses for two Solana accounts',async()=>{
  assert.equal((await signerFromPhrase(fixture)).address,'HAgk14JpMQLgt6rVgv7cBQFJWFto5Dqxi472uT3DKpqk');
  assert.equal((await signerFromPhrase(fixture,"m/44'/501'/1'/0'")).address,'Hh8QwFUA6MtVu1qAoq12ucvFHNwCcVTV7hpWjeY1Hztb');
  await assert.rejects(signerFromPhrase('abandon '.repeat(12)),/spelling/);
});

test('owner signing requires an unexpired matching authority and retains its on-chain key index',()=>{
  function entry(key,scope,flags,expireTime=-1n) {
    const permissions=Buffer.alloc(8);
    permissions.writeBigUInt64LE(flags);
    return {key,scope,permissions,expireTime};
  }
  const profile={profileKeys:[
    entry('delegate',SAGE_PROGRAM_ADDRESS,SAGE_FLAGS.MANAGE_CLAIM_STAKE),
    entry('owner',PLAYER_PROFILE_PROGRAM_ADDRESS,1n),
    entry('expired',PLAYER_PROFILE_PROGRAM_ADDRESS,1n,10n),
  ]};
  const select=(address,role)=>chooseKeys(profile,10n,{address},role).signingKey;
  assert.equal(select('owner','owner').index,1);
  assert.equal(select('expired','owner'),null);
  assert.equal(select('wrong wallet','owner'),null);
  assert.equal(select('delegate','owner'),null);
  assert.equal(select('owner','delegate'),null);
  assert.equal(select('delegate','delegate').index,0);
});
