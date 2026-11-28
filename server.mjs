import {randomUUID} from 'node:crypto';
import {execFile} from 'node:child_process';
import {createServer} from 'node:http';
import {mkdir,readFile,rename,writeFile} from 'node:fs/promises';
import {homedir} from 'node:os';
import {dirname,join,resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {parseArgs} from 'node:util';
import {isAddress} from '@solana/kit';
import {createChain,signerFromFile} from './chain.mjs';

import {promptForWallet} from './wallet.mjs';

import metadata from './package.json' with {type:'json'};
import {latest,install} from './update.mjs';
const VERSION=metadata.version;
const bundled=typeof BUNDLED_UI!=='undefined';
let update={};
let restart=false;
const PORT = 47835;
const HOST = `127.0.0.1:${PORT}`;
const URL_ROOT = `http://${HOST}`;
const root = dirname(fileURLToPath(import.meta.url));
const {values:options} = parseArgs({options:{open:{type:'boolean'},managed:{type:'boolean'},signer:{type:'string'},data:{type:'string'},'main-wallet':{type:'boolean'},path:{type:'string'}}});
const dataDir = resolve(options.data ?? join(process.env.LOCALAPPDATA ?? join(homedir(),'.local','share'),'Building XP Settle'));
const settingsFile = join(dataDir,'settings.json');
const mainWallet = Boolean(options['main-wallet']);
if ((mainWallet && options.signer) || (options.path && !mainWallet)) throw new Error('Select one wallet mode. A derivation path requires main wallet mode.');
const role = mainWallet ? 'owner' : 'delegate';
let signer = await signerFromFile(options.signer,readFile);
let chain = createChain(signer,role);
const nonce = randomUUID();
const defaults = {profile:'',minXp:25,interval:60,pending:null,history:[]};
let saved = defaults;
try {
  saved = {...defaults,...JSON.parse(await readFile(settingsFile,'utf8'))};
} catch (error) {
  if (error.code !== 'ENOENT') throw error;
}
let mode = 'paused';
let busy = false;
let requestedProfile = '';
let lastCheck = null;
let notice = saved.profile ? 'Checking saved profile…' : '';
let issue = '';
let nextCheck = 0;
let receiptCheck = 0;

const stringify = value => JSON.stringify(value,(_,field)=>typeof field === 'bigint' ? field.toString() : field);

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

function snapshot() {
  return {
    version:VERSION, update, nonce, mode,busy,notice,issue,requestedProfile,lastCheck,
    profile:saved.profile,minXp:saved.minXp,interval:saved.interval,
    history:saved.history,pending:saved.pending,role,signerAddress:signer?.address ?? null,
    nextCheck:mode === 'paused' ? null : nextCheck,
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
    if (profile !== saved.profile) await save({...saved,profile});
    lastCheck = result.dto;
    notice = '';
    if (!withSettlement || mode !== 'auto' || saved.pending) return;
    if (!result.context.signingKey) {
      mode = 'paused';
      issue = 'Automation paused. The signing wallet is no longer authorized for this profile.';
      return;
    }
    const ready = result.rows.filter(row=>row.status === 'Ready')
      .sort((a,b)=> a.credit === b.credit ? a.id.localeCompare(b.id) : a.credit > b.credit ? -1 : 1);
    for (const row of ready) {
      if (mode !== 'auto') return;
      notice = 'Rechecking settlement…';
      const prepared = await chain.prepareSettlement(profile,row,saved.minXp);
      if (!prepared || mode !== 'auto') continue;
      const pending = {profile,stake:row.id,location:row.location,signature:prepared.signature,expiry:prepared.expiry.toString()};
      // Save the signature before broadcast so a restart or lost RPC response cannot duplicate it.
      await save({...saved,pending});
      if (mode === 'auto') {
        await chain.submit(prepared);
        notice = 'Settlement submitted. Waiting for confirmation.';
      } else {
        await save({...saved,pending:null});
      }
      break;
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
    await save({...saved,pending:null,history:activity(text,{...pending,kind:result.kind})});
    notice='';
    issue=result.kind === 'confirmed' ? '' : text;
    nextCheck=0;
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
  if (restart) throw new Error('Restart the launcher to use the installed update.');
  if (path==='/api/update/check') {
    busy=true;
    try {
      const {version,available}=await latest(VERSION);
      update={version,available};
    } finally { busy=false; }
    return;
  }
  if (path==='/api/update/install') {
    if (!bundled) throw new Error('Launch the packaged app to install an update.');
    if (mode!=='paused' || saved.pending) throw new Error('Pause settlement and wait for pending transactions before updating.');
    if (!update.available || update.version!==body.version) throw new Error('Check for an update first.');
    busy=true;
    try {
      await install(root,VERSION,body.version);
      update={installed:body.version,managed:Boolean(options.managed)};
      restart=true;
    } finally { busy=false; }
    return;
  }
  if (path==='/api/check') {
    const profile=typeof body.profile==='string' ? body.profile.trim() : '';
    if (!isAddress(profile)) throw new Error('Enter a valid C4 Player Profile address.');
    if (saved.pending && profile !== saved.profile) throw new Error('Wait for the pending settlement before switching profiles.');
    if (profile!==saved.profile) mode='paused';
    nextCheck=0;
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

const assets = new Map([
  ['/', ['index.html','text/html; charset=utf-8']],
  ['/app.css',['app.css','text/css; charset=utf-8']],
  ['/ui.js',['ui.js','text/javascript; charset=utf-8']],
]);

function json(response,status,value) {
  response.writeHead(status,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store'});
  response.end(stringify(value));
}
let initialized=false;
const server = createServer(async (request,response)=>{
  response.setHeader('X-Content-Type-Options','nosniff');
  response.setHeader('Referrer-Policy','no-referrer');
  response.setHeader('Content-Security-Policy',"default-src 'none'; script-src 'self'; style-src 'self'; connect-src 'self'; base-uri 'none'; frame-ancestors 'none'; form-action 'none'");
  if (request.headers.host!==HOST && request.headers.host!==`localhost:${PORT}`) {
    json(response,403,{error:'This app accepts local requests.'});
    return;
  }
  if (!initialized) {
    json(response,503,{error:'Complete wallet entry in the launcher.'});
    return;
  }
  const path = request.url;
  try {
    if (request.method==='GET' && assets.has(path)) {
      const [file,type]=assets.get(path);
      const data=bundled ? BUNDLED_UI[file] : await readFile(join(root,'ui',file));
      response.writeHead(200,{'Content-Type':type,'Cache-Control':'no-store'});
      response.end(data);
      return;
    }
    if (request.method==='GET' && path==='/api/state') {
      json(response,200,snapshot());
      return;
    }
    if (request.method==='POST' && ['/api/check','/api/settings','/api/mode','/api/update/check','/api/update/install'].includes(path)) {
      if (request.headers.origin!==`http://${request.headers.host}` || request.headers['x-app-token']!==nonce ||
          request.headers['content-type']!=='application/json') {
        json(response,403,{error:'Open the app locally to change its settings.'});
        return;
      }
      let data='';
      for await (const chunk of request) {
        data+=chunk;
        if (data.length>8192) throw new Error('Request is too large.');
      }
      const body=JSON.parse(data);
      if (!body || typeof body!=='object' || Array.isArray(body)) throw new Error('Invalid request.');
      await mutate(path,body);
      if (restart && path==='/api/update/install' && options.managed) {
        response.once('finish',()=>server.close(()=>process.exit(42)));
      }
      json(response,200,snapshot());
      return;
    }
    json(response,404,{error:'Page not found.'});
  } catch (error) {
    json(response,400,{error:error.message});
  }
});

function openLocal() {
  const commands = {win32:['rundll32',['url.dll,FileProtocolHandler',URL_ROOT]],darwin:['open',[URL_ROOT]],linux:['xdg-open',[URL_ROOT]]};
  const command=commands[process.platform];
  if (command) execFile(...command,()=>{});
}

server.on('error',error=>{
  if (error.code==='EADDRINUSE') {
    console.error(`Port ${PORT} is already open. Open ${URL_ROOT} or close the existing instance before changing its launch options.`);
  } else {
    console.error(error.message);
  }
  process.exitCode=1;
});
server.listen(PORT,'127.0.0.1',async ()=>{
  if (mainWallet) {
    try {
      signer=await promptForWallet(options.path);
      chain=createChain(signer,role);
      lastCheck=null;
      mode='paused';
      console.log(`Main wallet: ${signer.address}`);
    } catch (error) {
      console.error(error.name === 'AbortError' ? 'Wallet entry cancelled.' : error.message);
      server.close();
      process.exitCode=1;
      return;
    }
  }
  initialized=true;
  console.log(`Building XP Settle ${VERSION} · ${URL_ROOT}`);
  if (options.open) openLocal();
  if (saved.profile && !saved.pending) void runCheck(saved.profile,false);
  setInterval(()=>{
    const now=Date.now();
    if (saved.pending && !busy && now>=receiptCheck) {
      receiptCheck=now+5_000;
      void checkReceipt();
    } else if (!busy && !saved.pending && mode!=='paused' && now>=nextCheck) {
      void runCheck(saved.profile,mode==='auto');
    }
  },1000).unref();
});
