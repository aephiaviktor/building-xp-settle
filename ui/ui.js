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
  const key=JSON.stringify([check?.profile,check?.rows]);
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
    const status=cell(row,stake.status,stake.status==='Ready'?'status-ready':stake.credit===null?'':'status-hold');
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
    cell(row,item.location || short(item.stake));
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
  text('connection','Local app');
  get('connection').classList.add('connected');
  text('version',`v${state.version}`);
  get('update-btn').disabled=state.busy || actionPending;
  text('mode',names[state.mode]);
  get('mode').dataset.mode=state.mode;
  updateField('profile',state.requestedProfile || state.profile);
  updateField('min-xp',state.minXp);
  updateField('interval',state.interval);
  const status=actionError || state.issue || state.notice;
  get('status').hidden=!status;
  get('status').dataset.error=Boolean(actionError || state.issue);
  text('status',status);
  get('check').disabled=state.busy || actionPending;
  get('save-settings').disabled=state.busy || actionPending;
  get('check').textContent=state.requestedProfile?'Checking…':'Check profile';
  const editingProfile=get('profile').value.trim()!==check?.profile;
  get('monitor').disabled=!check || editingProfile || state.busy || actionPending || state.mode==='preview';
  get('auto').disabled=!check?.signerReady || editingProfile || state.busy || actionPending || state.mode==='auto';
  get('pause').disabled=state.mode==='paused' || actionPending;
  const control=state.pending?'A settlement is awaiting confirmation.'
    : state.mode==='auto'? `Auto Settle checks every ${state.interval} seconds. Minimum ${format(state.minXp)} XP.`
    : state.mode==='preview'? `Dry run checks every ${state.interval} seconds.`
    : check?.signerReady?'Wallet verified. Choose dry run or Auto Settle.'
    : check?'Dry run is available. See Settings for the signing wallet.'
    : 'Check a profile to see which stakes can settle.';
  text('control-note',control);
  const owner=state.role==='owner';
  const walletLabel=owner?'Main wallet':'Delegate';
  const requirement=owner?'main wallet authority':'Manage Claim Stake permission';
  text('wallet-status',check?.signerReady?`${walletLabel} verified for this profile.`
    : state.signerAddress && check?`This wallet lacks ${requirement} on the checked C4 profile. Check the profile and wallet account.`
    : state.signerAddress?`${walletLabel} loaded. Check your C4 player profile to verify ${requirement}.`
    : 'Dry runs use your public C4 profile.');
  get('wallet-address').hidden=!state.signerAddress;
  text('wallet-address',state.signerAddress ?? '');
  text('confirm-wallet',state.signerAddress?`${walletLabel}: ${state.signerAddress}`:'');
  text('xp',format(check?.xp));
  text('level',check?`Building level ${check.level}`:'Career total');
  const sum=field=>check?.rows.reduce((total,r)=>total+BigInt(r[field] ?? 0),0n);
  text('unsettled',format(sum('estimate')));
  text('rate',format(sum('dailyXp')));
  text('shared',check?.sharedXP==null?'—':decimal.format(Number(check.sharedXP)/1000));
  const count=check?.rows.length;
  text('table-meta',check?`${short(check.profile)} · ${count} ${count===1?'stake':'stakes'} · Checked ${date.format(check.checkedAt)}`:'Enter a C4 Player Profile to begin');
  get('table-note').hidden=!count;
  updateRows(check);
  updateHistory(state.history);
}

async function request(path,body) {
  const response=await fetch(path,body?{method:'POST',headers:{'Content-Type':'application/json','X-App-Token':state.nonce},body:JSON.stringify(body)}:{cache:'no-store'});
  const result=await response.json();
  if (!response.ok) throw new Error(result.error);
  return result;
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
      get('status').hidden=false;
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
  void action('/api/check',{profile});
});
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
  updateMessage('Install version '+state.update.version+'? The app will restart paused. Main wallet mode will ask for your phrase in the launcher.');
  installButton.hidden=false;
});
installButton.addEventListener('click',async()=>{
  installButton.hidden=true;
  updateMessage('Downloading and verifying the update…');
  await action('/api/update/install',{version:state.update.version});
  if (actionError) return updateMessage(actionError);
  updateMessage(state.update.managed?'Update installed. Restarting the app…':'Update installed. Restart your launcher to use it.');
});
get('close-update').addEventListener('click',()=>updateDialog.close());
