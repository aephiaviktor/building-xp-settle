import {mkdir,readFile,rename,writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {isAddress} from '@solana/kit';
import {createChain} from './chain.mjs';
import {protectKey,restoreKey} from './wallet.mjs';
import {latest,installAndLaunch} from './update.mjs';

export async function openSettlement(dataDir,VERSION,safeStorage,chainFactory=createChain) {
  const settingsFile=join(dataDir,'settings.json');
  let update={};
  let restart=false;
  const defaults = {encryptedKey:null,profile:'',minXp:25,interval:60,pending:null,history:[]};
  let signer=null;
  let walletIssue='';
  let saved = defaults;
  try {
    saved = {...defaults,...JSON.parse(await readFile(settingsFile,'utf8'))};
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
  }
  if (saved.encryptedKey) {
    try {
      const restored=await restoreKey(saved.encryptedKey,safeStorage);
      if (restored.ciphertext!==saved.encryptedKey) await save({...saved,encryptedKey:restored.ciphertext});
      signer=restored.signer;
    } catch { walletIssue='The saved key could not be unlocked. Unlock OS storage and restart, or replace the key in Settings.'; }
  }
  let chain=chainFactory(signer,'profile');
  let mode = 'paused';
  let busy = false;
  let requestedProfile = '';
  let lastCheck = null;
  let notice = saved.profile ? 'Checking saved profile…' : '';
  let issue = '';
  let nextCheck = 0;
  let receiptCheck = 0;

  function stringify(value) { return JSON.stringify(value,(_,field)=>typeof field === 'bigint' ? field.toString() : field); }

  async function save(next) {
    await mkdir(dataDir,{recursive:true,mode:0o700});
    const tmp = `${settingsFile}.tmp`;
    await writeFile(tmp,stringify(next),{mode:0o600,flush:true});
    await rename(tmp,settingsFile);
    saved = next;
  }

  function activity(text,fields={}) {
    return [{at:Date.now(),text,...fields},...saved.history].slice(0,35);
  }

  function scheduledCheckAt() {
    const lastReceipt=saved.history[0];
    if (mode!=='auto' || !lastReceipt) return nextCheck;
    return Math.max(nextCheck,lastReceipt.at+saved.interval*1000);
  }

  function snapshot() {
    return {
      version:VERSION, update, walletIssue, hasSavedKey:Boolean(saved.encryptedKey), mode,busy,notice,issue,requestedProfile,lastCheck,
      profile:saved.profile,minXp:saved.minXp,interval:saved.interval,
      history:saved.history,pending:saved.pending,signerAddress:signer?.address ?? null,
      nextCheck:mode === 'paused' ? null : scheduledCheckAt(),
    };
  }

  async function runCheck(profile, withSettlement) {
    if (busy) return;
    busy = true;
    requestedProfile = profile;
    issue = '';
    notice = 'Checking Claim Stakes…';
    try {
      const result = await chain.check(profile,saved.minXp);

      lastCheck = result.dto;
      notice = '';
      if (saved.pending) return;
      const auto=withSettlement && mode==='auto';
      if (auto && !result.context.signingKey) {
        mode='paused';
        issue='Automation paused. The signing wallet is no longer authorized for this profile.';
        return;
      }
      notice='Checking combined settlement payouts…';
      const plan=await chain.previewBatch(result,saved.minXp,auto);
      lastCheck.batch=plan?.stakes ?? [];
      if (!plan || !auto || mode!=='auto') return;
      const prepared=await chain.signBatch(plan);
      if (mode!=='auto') return;
      const pending={profile,stakes:plan.stakes.map(({id,location})=>({id,location})),
        signature:prepared.signature,expiry:prepared.expiry.toString()};
      // Persist one signature for the entire batch before broadcast, including across restarts.
      await save({...saved,pending});
      if (mode==='auto') {
        await chain.submit(prepared);
        notice='Settlement submitted. Waiting for confirmation.';
      } else {
        await save({...saved,pending:null});
      }
    } catch (error) {
      issue = saved.pending ? 'The submission response was unavailable. Checking the transaction signature before any further settlement.' : error.message;
    } finally {
      if (!saved.pending) notice = '';
      requestedProfile='';
      busy=false;
      nextCheck=Date.now()+saved.interval*1000;
    }
  }

  async function checkReceipt() {
    if (busy || !saved.pending) return;
    busy = true;
    try {
      const pending = saved.pending;
      const result = await chain.receipt(pending);
      if (!result) return;
      const text = result.kind === 'confirmed' ? (result.credit === null ? 'Settlement confirmed' : `${result.credit} Building XP settled`)
        : result.kind === 'expired' ? 'Settlement expired' : 'Settlement failed';
      await save({...saved,pending:null,history:activity(text,{...pending,credits:result.credits,kind:result.kind})});
      notice='';
      issue=result.kind === 'confirmed' ? '' : text;
    } catch {
      issue='Confirmation is temporarily unavailable. Further settlement waits for the pending transaction.';
    } finally {
      busy=false;
    }
  }

  function integer(value,min,max,label) {
    if (!Number.isInteger(value) || value < min || value > max) throw new Error(`${label} must be between ${min} and ${max}.`);
    return value;
  }

  async function mutate(path,body) {
    if (path==='/api/mode' && body.mode==='paused') {
      mode='paused';
      return;
    }
    if (busy) throw new Error('A check is already in progress.');
    if (restart) throw new Error('Restart the app to use the installed update.');
    if (path==='/api/update/check') {
      busy=true;
      try {
        const {version,available}=await latest(VERSION);
        update={version,available};
      } finally { busy=false; }
      return;
    }
    if (path==='/api/update/install') {

      if (mode!=='paused' || saved.pending) throw new Error('Pause settlement and wait for pending transactions before updating.');
      if (!update.available || update.version!==body.version) throw new Error('Check for an update first.');
      busy=true;
      try {
        await installAndLaunch(VERSION,body.version);
        update={installed:body.version,managed:true};
        restart=true;
      } finally { busy=false; }
      return;
    }
    if (path==='/api/wallet' || path==='/api/wallet/remove') {
      if (mode!=='paused' || saved.pending) throw new Error('Pause settlement and wait for any pending transaction before changing the wallet.');
      busy=true;
      try {
        const next=path==='/api/wallet' ? await protectKey(body.secret,safeStorage) : {signer:null,ciphertext:null};
        await save({...saved,encryptedKey:next.ciphertext});
        signer=next.signer;
        chain=chainFactory(signer,'profile');
        walletIssue='';
        lastCheck=null;
      } finally { busy=false; }
      if (saved.profile) void runCheck(saved.profile,false);
      return;
    }
    if (path==='/api/check') {
      const profile=typeof body.profile==='string' ? body.profile.trim() : '';
      if (!isAddress(profile)) throw new Error('Enter a valid C4 Player Profile address.');
      if (saved.pending && profile!==saved.profile) throw new Error('Wait for the pending settlement before switching profiles.');
      if (profile!==saved.profile) {
        mode='paused';
        busy=true;
        try {
          await save({...saved,profile});
          lastCheck=null;
        } finally { busy=false; }
      }
      void runCheck(profile,false);
      return;
    }
    if (path==='/api/settings') {
      const minXp=integer(body.minXp,1,100_000_000,'Minimum XP');
      const interval=integer(body.interval,15,86_400,'Check interval');
      busy=true;
      try {
        await save({...saved,minXp,interval});
        nextCheck=0;
        if (lastCheck) delete lastCheck.batch;
        if (lastCheck) for (const row of lastCheck.rows) {
          if (row.status==='Ready' || row.status==='Below minimum') row.status=BigInt(row.credit)>=BigInt(minXp) ? 'Ready' : 'Below minimum';
        }
      } finally {
        busy=false;
      }
      return;
    }
    if (path==='/api/mode' && ['preview','auto'].includes(body.mode)) {
      if (!saved.profile || lastCheck?.profile!==saved.profile) throw new Error('Check a C4 profile first.');
      if (body.mode==='auto' && !lastCheck.signerReady) throw new Error('Check the profile with its main wallet or an authorized PTR delegate.');
      mode=body.mode;
      nextCheck=0;
      return;
    }
    throw new Error('Unknown action.');
  }

  if (saved.profile && !saved.pending) void runCheck(saved.profile,false);
  setInterval(()=>{
    const now=Date.now();
    if (saved.pending && !busy && now>=receiptCheck) {
      receiptCheck=now+5_000;
      void checkReceipt();
    } else if (!busy && !saved.pending && mode!=='paused' && now>=scheduledCheckAt()) {
      void runCheck(saved.profile,mode==='auto');
    }
  },1000).unref();
  return {
    state:()=>JSON.parse(stringify(snapshot())),
    async act(path,body) { await mutate(path,body); return JSON.parse(stringify(snapshot())); },
  };
}
