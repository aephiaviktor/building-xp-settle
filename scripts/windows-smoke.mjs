// Exercise Settings twice in the installed Electron executable with a disposable wallet.
import assert from 'node:assert/strict';
import {generateKeyPairSync} from 'node:crypto';
import {mkdtemp,readFile,rm} from 'node:fs/promises';
import {join} from 'node:path';
import {tmpdir} from 'node:os';
import {setTimeout as delay} from 'node:timers/promises';
import {_electron} from 'playwright-core';
import {getBase58Decoder} from '@solana/kit';

const exe=process.argv[2];
const folder=await mkdtemp(join(tmpdir(),'xp-smoke-'));
const material=generateKeyPairSync('ed25519').privateKey.export({format:'jwk'});
const publicBytes=Buffer.from(material.x,'base64url');
const address=getBase58Decoder().decode(publicBytes);
const secret=JSON.stringify([...Buffer.from(material.d,'base64url'),...publicBytes]);
const settings=join(folder,'Building XP Settle','settings.json');
const launch=()=>_electron.launch({executablePath:exe,args:['--user-data-dir='+join(folder,'user')],env:{...process.env,LOCALAPPDATA:folder}});
let desktop;
try {
  desktop=await launch();
  let page=await desktop.firstWindow();
  await page.locator('[data-view=settings]').click();
  await page.locator('#secret-key').fill(secret);
  await page.locator('#save-key').click();
  await page.waitForFunction(expected=>document.querySelector('#wallet-address').textContent===expected,address);
  assert.equal(await page.locator('#secret-key').inputValue(),'');
  const stored=await readFile(settings,'utf8');
  assert.ok(JSON.parse(stored).encryptedKey);
  assert.ok(!stored.includes(secret));
  const state=(await page.evaluate(()=>window.xp.state())).state;
  assert.ok(!Object.hasOwn(state,'encryptedKey'));
  await desktop.close();
  desktop=await launch();
  page=await desktop.firstWindow();
  await page.locator('[data-view=settings]').click();
  await page.waitForFunction(expected=>document.querySelector('#wallet-address').textContent===expected,address);
  assert.equal(await page.locator('#mode').innerText(),'PAUSED');
  await page.locator('#forget-key').click();
  await page.waitForFunction(()=>document.querySelector('#forget-key').hidden);
  assert.equal(JSON.parse(await readFile(settings,'utf8')).encryptedKey,null);
  await page.locator('#profile').fill(address);
  await page.locator('#check').click();
  const deadline=Date.now()+15000;
  while (JSON.parse(await readFile(settings,'utf8')).profile!==address && Date.now()<deadline) await delay(100);
  assert.equal((await page.evaluate(()=>window.xp.state())).state.profile,address);
  assert.equal(JSON.parse(await readFile(settings,'utf8')).profile,address);
  console.log('Installed Electron app passed Settings entry, encrypted key restore, removal, and profile persistence.');
} finally {
  if (desktop) await desktop.close().catch(()=>{});
  await rm(folder,{recursive:true,force:true,maxRetries:4,retryDelay:300});
}
