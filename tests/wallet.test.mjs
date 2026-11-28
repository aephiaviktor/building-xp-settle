import assert from 'node:assert/strict';
import {test} from 'node:test';
import {PLAYER_PROFILE_PROGRAM_ADDRESS} from '@staratlas/dev-player-profile';
import {SAGE_FLAGS,SAGE_PROGRAM_ADDRESS} from '@staratlas/dev-sage';
import {chooseKeys} from '../chain.mjs';
import {generateKeyPairSync} from 'node:crypto';
import {getBase58Decoder} from '@solana/kit';
import {signerFromSecret,protectKey,restoreKey} from '../wallet.mjs';

test('Settings accepts exactly 32 private bytes and derives the correct public address',async()=>{
  const key=generateKeyPairSync('ed25519').privateKey.export({format:'jwk'});
  const bytes=[...Buffer.from(key.d,'base64url')];
  const publicKey=Buffer.from(key.x,'base64url');
  const raw=JSON.stringify(bytes);
  const signer=await signerFromSecret(raw);
  assert.equal(signer.address,getBase58Decoder().decode(publicKey));
  await assert.rejects(protectKey(raw,{isAsyncEncryptionAvailable:async()=>false}),/storage is unavailable/);
  for (const bad of ['recovery words','[1,2]',JSON.stringify([...bytes,...publicKey]),
      ...[-1,256,1.5,'1',null].map(n=>JSON.stringify([...bytes.slice(1),n]))]) {
    await assert.rejects(signerFromSecret(bad),/JSON array of 32 bytes/);
  }
});

test('restore rejects a damaged legacy record before rewriting it',async()=>{
  const storage={isAsyncEncryptionAvailable:async()=>true,getSelectedStorageBackend:()=>'gnome_libsecret',
    decryptStringAsync:async()=>({result:JSON.stringify(Array(64).fill(0)),shouldReEncrypt:false})};
  await assert.rejects(restoreKey('',storage),/mismatched public address/);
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
