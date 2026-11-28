import assert from 'node:assert/strict';
import {test} from 'node:test';
import {PLAYER_PROFILE_PROGRAM_ADDRESS} from '@staratlas/dev-player-profile';
import {SAGE_FLAGS,SAGE_PROGRAM_ADDRESS} from '@staratlas/dev-sage';
import {chooseKeys} from '../chain.mjs';
import {generateKeyPairSync} from 'node:crypto';
import {signerFromSecret,protectKey} from '../wallet.mjs';

test('bracketed keys must contain 64 matching keypair bytes',async()=>{
  const key=generateKeyPairSync('ed25519').privateKey.export({format:'jwk'});
  const bytes=[...Buffer.from(key.d,'base64url'),...Buffer.from(key.x,'base64url')];
  const raw=JSON.stringify(bytes);
  assert.ok((await signerFromSecret(raw)).address);
  await assert.rejects(protectKey(raw,{isAsyncEncryptionAvailable:async()=>false}),/storage is unavailable/);
  bytes[63]^=1;
  await assert.rejects(signerFromSecret(JSON.stringify(bytes)),/do not match/);
  for (const bad of ['recovery words','[1,2]',JSON.stringify(Array(64).fill(256))]) {
    await assert.rejects(signerFromSecret(bad),/JSON array of 64 bytes/);
  }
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
