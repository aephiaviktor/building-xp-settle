const get = id => document.getElementById(id);
const number = new Intl.NumberFormat();
const decimal = new Intl.NumberFormat(undefined,{maximumFractionDigits:2});
const date = new Intl.DateTimeFormat(undefined,{dateStyle:'short',timeStyle:'medium'});
let state;
let actionError = '';
let actionPending = false;
let runNumber = 0;
let lastTable = '';
let lastHistory = '';
const edited = new Set();
const names = {paused:'PAUSED',preview:'DRY RUN',auto:'AUTO SETTLE'};
const titles = {dashboard:'Claim Stakes',activity:'Activity',settings:'Settings'};

function format(value) {
  return value == null ? '—' : number.format(BigInt(value));
}

function short(address) {
  return `${address.slice(0,7)}…${address.slice(-5)}`;
}

function text(id,value) {
  const element=get(id);
  if (element.textContent!==value) element.textContent=value;
}

function explorer(type,value,label) {
  const link=document.createElement('a');
  link.href=`https://explorer.z.ink/${type}/${encodeURIComponent(value)}`;
  link.target='_blank';
  link.rel='noopener noreferrer';
  link.textContent=label;
  link.title=value;
  return link;
}

function cell(row,value,className='') {
  const td=row.insertCell();
  if (className) td.className=className;
  if (value instanceof Node) td.append(value);
  else td.textContent=value;
  return td;
}

function empty(body,message,cols) {
  const td=cell(body.insertRow(),message,'empty');
  td.colSpan=cols;
}

function updateRows(check) {
  const key=JSON.stringify([check?.profile,check?.rows,check?.batch]);
  if (key===lastTable) return;
  lastTable=key;
  const body=get('stakes');
  body.replaceChildren();
  if (!check?.rows.length) {
    empty(body,check ? 'This profile has no Claim Stakes on C4 PTR.' : 'No profile checked.',5);
    return;
  }
  for (const stake of check.rows) {
    const row=body.insertRow();
    const name=cell(row,stake.location);
    const link=explorer('address',stake.id,short(stake.id));
    link.className='stake-id';
    name.append(link);
    cell(row,stake.systemName || '—');
    cell(row,format(stake.estimate),'num');
    cell(row,format(stake.credit),'num');
    const selected=check.batch?.find(item=>item.id===stake.id);
    const label=selected ? `In batch · ${format(selected.credit)} XP`
      : check.batch && stake.status==='Ready' ? 'Waiting for next batch' : stake.status;
    const status=cell(row,label,selected?'status-ready':stake.credit===null?'':'status-hold');
    if (stake.detail) {
      status.title=stake.detail;
      const detail=document.createElement('small');
      detail.className='status-detail';
      detail.textContent=stake.detail;
      status.append(detail);
    }
  }
}

function updateHistory(history) {
  const key=JSON.stringify(history);
  if (key===lastHistory) return;
  lastHistory=key;
  const body=get('history');
  body.replaceChildren();
  if (!history.length) {
    empty(body,'No settlement transactions yet.',4);
    return;
  }
  for (const item of history) {
    const row=body.insertRow();
    cell(row,date.format(item.at));
    const names=item.stakes?.map((stake,i)=>item.credits?.[i]!=null
      ? `${stake.location} (${format(item.credits[i])} XP)` : stake.location);
    cell(row,names?.join(', ') || item.location || short(item.stake));
    cell(row,item.text,item.kind==='confirmed'?'status-ready':'status-hold');
    cell(row,explorer('tx',item.signature,short(item.signature)));
  }
}

function updateField(id,value) {
  if (!edited.has(id)) get(id).value=value;
}

function render(next) {
  if (state && state.version!==next.version) { location.reload(); return; }
  state=next;
  const check=state.lastCheck;
  text('connection','Desktop app');
  get('connection').classList.add('connected');
  text('version',`v${state.version}`);
  get('update-btn').disabled=state.busy || actionPending;
  text('mode',names[state.mode]);
  get('mode').dataset.mode=state.mode;
  updateField('profile',state.requestedProfile || state.profile);
  updateField('min-xp',state.minXp);
  updateField('interval',state.interval);
  const status=actionError || state.walletIssue || state.issue || state.notice;
  get('status').dataset.error=Boolean(actionError || state.walletIssue || state.issue);
  text('status',status || '');
  get('check').disabled=state.busy || actionPending;
  get('save-settings').disabled=state.busy || actionPending;
  get('check').textContent=state.requestedProfile?'Checking…':'Save & check profile';
  const editingProfile=get('profile').value.trim()!==check?.profile;
  get('monitor').disabled=!check || editingProfile || state.busy || actionPending || state.mode==='preview';
  get('auto').disabled=!check?.signerReady || editingProfile || state.busy || actionPending || state.mode==='auto';
  get('pause').disabled=state.mode==='paused' || actionPending;
  const control=state.pending?'A settlement is awaiting confirmation.'
    : state.mode==='auto'? `Auto Settle checks every ${state.interval} seconds. Minimum ${format(state.minXp)} XP.`
    : state.mode==='preview'? `Dry run checks every ${state.interval} seconds.`
    : check?.signerReady?'Wallet verified. Choose dry run or Auto Settle.'
    : check?'Dry run is available. See Settings for the signing wallet.'
    : 'Open Settings to add your C4 player profile.';
  text('control-note',control);
  const keyLocked=actionPending || state.busy || state.mode!=='paused' || Boolean(state.pending);
  get('save-key').disabled=keyLocked;
  get('forget-key').hidden=!state.hasSavedKey;
  get('forget-key').disabled=keyLocked;
  text('wallet-status',check?.signerReady?'Wallet verified for this profile.'
    :state.signerAddress && check?'The saved wallet lacks settlement authority on this profile.'
    :state.signerAddress?'Key saved. Check your profile to verify settlement authority.'
    :'A public profile is enough for a dry run.');
  get('wallet-address').hidden=!state.signerAddress;
  text('wallet-address',state.signerAddress ?? '');
  text('confirm-wallet',state.signerAddress ?? '');
  text('xp',format(check?.xp));
  text('level',check?`Building level ${check.level}`:'Career total');
  const sum=field=>check?.rows.reduce((total,r)=>total+BigInt(r[field] ?? 0),0n);
  text('unsettled',format(sum('estimate')));
  text('rate',format(sum('dailyXp')));
  text('shared',check?.sharedXP==null?'—':decimal.format(Number(check.sharedXP)/1000));
  const count=check?.rows.length;
  text('table-meta',check?`${short(check.profile)} · ${count} ${count===1?'stake':'stakes'} · Checked ${date.format(check.checkedAt)}`:'Set your C4 player profile in Settings');
  get('table-note').hidden=!count;
  updateRows(check);
  updateHistory(state.history);
}

async function request(path,body) {
  const method={'/api/state':'state','/api/check':'profile','/api/wallet':'saveKey','/api/wallet/remove':'forgetKey',
    '/api/settings':'rules','/api/mode':'mode','/api/update/check':'checkUpdate','/api/update/install':'installUpdate'}[path];
  const result=await window.xp[method](body);
  if (result.error) throw new Error(result.error);
  return result.state;
}

async function refresh() {
  const run=++runNumber;
  try {
    const next=await request('/api/state');
    if (run===runNumber) render(next);
  } catch {
    if (run!==runNumber) return;
    text('connection','Disconnected');
    get('connection').classList.remove('connected');
    if (!state) {
      text('status','The local app could not be reached.');
      get('status').dataset.error=true;
    }
  }
}

async function action(path,body,fields=[]) {
  if (!state || actionPending) return;
  actionError='';
  actionPending=true;
  ++runNumber;
  render(state);
  try {
    const next=await request(path,body);
    for (const field of fields) edited.delete(field);
    render(next);
  } catch (error) {
    actionError=error.message;
  } finally {
    actionPending=false;
    render(state);
  }
}

document.querySelectorAll('[data-view]').forEach(button=>button.addEventListener('click',()=>{
  const view=button.dataset.view;
  document.querySelectorAll('.view').forEach(panel=>{panel.hidden=panel.id!==view;});
  document.querySelectorAll('[data-view]').forEach(item=>item.removeAttribute('aria-current'));
  button.setAttribute('aria-current','page');
  text('heading',titles[view]);
}));
for (const id of ['profile','min-xp','interval']) get(id).addEventListener('input',()=>{
  edited.add(id);
  if (state) render(state);
});
get('profile-form').addEventListener('submit',event=>{
  event.preventDefault();
  const profile=get('profile').value.trim();
  void action('/api/check',{profile},['profile']);
});
get('wallet-form').addEventListener('submit',event=>{
  event.preventDefault();
  const field=get('secret-key');
  const secret=field.value;
  field.value='';
  void action('/api/wallet',{secret});
});
get('forget-key').addEventListener('click',()=>void action('/api/wallet/remove',{}));
get('settings-form').addEventListener('submit',event=>{
  event.preventDefault();
  void action('/api/settings',{minXp:get('min-xp').valueAsNumber,interval:get('interval').valueAsNumber},['min-xp','interval']);
});
get('monitor').addEventListener('click',()=>void action('/api/mode',{mode:'preview'}));
get('pause').addEventListener('click',()=>void action('/api/mode',{mode:'paused'}));
get('auto').addEventListener('click',()=>get('confirm-auto').showModal());
get('cancel-auto').addEventListener('click',()=>get('confirm-auto').close());
get('confirm-button').addEventListener('click',()=>{
  get('confirm-auto').close();
  void action('/api/mode',{mode:'auto'});
});
void refresh();
setInterval(()=>{if (!actionPending) void refresh();},1250);

const updateDialog=get('update-dialog');
const installButton=get('install-update');
function updateMessage(message) { text('update-status',message); }
get('update-btn').addEventListener('click',async()=>{
  installButton.hidden=true;
  updateDialog.showModal();
  updateMessage('Checking GitHub for a release…');
  await action('/api/update/check',{});
  if (state.update.installed) return updateMessage('Restart the launcher to use the installed version.');
  if (actionError) return updateMessage(actionError);
  if (!state.update.available) return updateMessage('Version '+state.version+' is up to date.');
  if (state.mode!=='paused' || state.pending) return updateMessage('Version '+state.update.version+' is available. Pause settlement and wait for pending transactions, then select Update again.');
  updateMessage('Install version '+state.update.version+'? Windows Setup will open. The app starts paused after installation.');
  installButton.hidden=false;
});
installButton.addEventListener('click',async()=>{
  installButton.hidden=true;
  updateMessage('Downloading and verifying the update…');
  await action('/api/update/install',{version:state.update.version});
  if (actionError) return updateMessage(actionError);
  updateMessage(state.update.managed?'Windows Setup is opening…':'Update installed. Restart your launcher to use it.');
});
get('close-update').addEventListener('click',()=>updateDialog.close());
