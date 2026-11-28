// Exercise Settings twice in the installed Electron executable with a disposable wallet.
import assert from 'node:assert/strict';
import {generateKeyPairSync} from 'node:crypto';
import {mkdtemp,readFile,writeFile,rm} from 'node:fs/promises';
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
const privateBytes=[...Buffer.from(material.d,'base64url')];
const secret=JSON.stringify(privateBytes);
const settings=join(folder,'Building XP Settle','settings.json');
const launch=()=>_electron.launch({executablePath:exe,args:['--user-data-dir='+join(folder,'user')],env:{...process.env,LOCALAPPDATA:folder}});
let desktop;
try {
  desktop=await launch();
  let page=await desktop.firstWindow();
  await page.waitForSelector('#connection.connected');
  const positions=await page.evaluate(()=>{
    const original=state;
    const dashboardTops=()=>['.metrics','.controls','.table-panel'].map(selector=>
      document.querySelector(selector).getBoundingClientRect().top);
    try {
      const before=dashboardTops();
      render({...original,notice:'Checking Claim Stakes…',busy:true});
      const checking=dashboardTops();
      const message=document.querySelector('.topbar [role=status]').innerText;
      render({...original,notice:'',busy:false});
      return {before,checking,after:dashboardTops(),message};
    } finally {
      render(original);
    }
  });
  assert.equal(positions.message,'Checking Claim Stakes…');
  assert.deepEqual(positions.checking,positions.before);
  assert.deepEqual(positions.after,positions.before);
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
  // Reopen an encrypted 0.3.0 record and check that the same wallet survives migration.
  const legacyCipher=await desktop.evaluate(async({safeStorage},value)=>
    (await safeStorage.encryptStringAsync(value)).toString('base64'),JSON.stringify([...privateBytes,...publicBytes]));
  await desktop.close();
  const legacySettings=JSON.parse(await readFile(settings,'utf8'));
  await writeFile(settings,JSON.stringify({...legacySettings,encryptedKey:legacyCipher}));
  desktop=await launch();
  page=await desktop.firstWindow();
  await page.locator('[data-view=settings]').click();
  await page.waitForFunction(expected=>document.querySelector('#wallet-address').textContent===expected,address);
  const migrated=JSON.parse(await readFile(settings,'utf8')).encryptedKey;
  assert.ok(migrated!==legacyCipher);
  assert.ok(await desktop.evaluate(async({safeStorage},{encrypted,expected})=>{
    const {result}=await safeStorage.decryptStringAsync(Buffer.from(encrypted,'base64'));
    return result===expected;
  },{encrypted:migrated,expected:secret}));
  await page.locator('#forget-key').click();
  await page.waitForFunction(()=>document.querySelector('#forget-key').hidden);
  assert.equal(JSON.parse(await readFile(settings,'utf8')).encryptedKey,null);
  await page.locator('#profile').fill(address);
  await page.locator('#check').click();
  const deadline=Date.now()+15000;
  while (JSON.parse(await readFile(settings,'utf8')).profile!==address && Date.now()<deadline) await delay(100);
  assert.equal((await page.evaluate(()=>window.xp.state())).state.profile,address);
  assert.equal(JSON.parse(await readFile(settings,'utf8')).profile,address);
  console.log('Installed Electron app passed Settings entry, 32-byte key restore, legacy migration, removal, and profile persistence.');
} finally {
  if (desktop) await desktop.close().catch(()=>{});
  await rm(folder,{recursive:true,force:true,maxRetries:4,retryDelay:300});
}
