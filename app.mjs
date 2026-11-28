var __getOwnPropNames = Object.getOwnPropertyNames;
var __esm = (fn2, res) => function __init() {
  return fn2 && (res = (0, fn2[__getOwnPropNames(fn2)[0]])(fn2 = 0)), res;
};

// <define:BUNDLED_UI>
var define_BUNDLED_UI_default;
var init_define_BUNDLED_UI = __esm({
  "<define:BUNDLED_UI>"() {
    define_BUNDLED_UI_default = { "index.html": '<!doctype html>\n<html lang="en">\n<head>\n  <meta charset="utf-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1">\n  <title>Building XP Settle</title>\n  <link rel="stylesheet" href="/app.css">\n  <script src="/ui.js" defer></script>\n</head>\n<body>\n  <div class="shell">\n    <aside class="sidebar">\n      <div class="brand">\n        <div class="mark" aria-hidden="true">XP</div>\n        <div><h1>Building XP Settle</h1><div class="network">C4 PTR \xB7 ZINK TESTNET</div></div>\n      </div>\n      <nav aria-label="Sections">\n        <button class="nav-btn" type="button" data-view="dashboard" aria-current="page"><span class="nav-icon">XP</span>Claim Stakes</button>\n        <button class="nav-btn" type="button" data-view="activity"><span class="nav-icon">TX</span>Activity</button>\n        <button class="nav-btn" type="button" data-view="settings"><span class="nav-icon">ST</span>Settings</button>\n      </nav>\n      <div class="sidebar-footer">\n        <span class="connection" id="connection">Connecting\u2026</span>\n        <span id="version"></span>\n      </div>\n    </aside>\n    <main>\n      <header class="topbar">\n        <h2 id="heading">Claim Stakes</h2>\n        <div class="actions"><button type="button" id="update-btn">Update</button><span class="mode" id="mode">PAUSED</span></div>\n      </header>\n      <div class="content">\n        <div class="status" id="status" role="status" hidden></div>\n        <section id="dashboard" class="view" aria-label="Claim Stakes">\n          <form id="profile-form" class="panel profile-panel">\n            <div class="field">\n              <label for="profile">C4 Player Profile</label>\n              <input id="profile" autocomplete="off" autocapitalize="none" spellcheck="false" maxlength="44" required placeholder="Enter C4 Player Profile address">\n            </div>\n            <button class="primary" id="check" type="submit">Check profile</button>\n          </form>\n          <div class="metrics" aria-label="Building XP summary">\n            <section class="metric"><div>Building XP</div><strong id="xp">\u2014</strong><small id="level">Career total</small></section>\n            <section class="metric"><div>Estimated unsettled XP</div><strong id="unsettled">\u2014</strong><small>Active Claim Stakes</small></section>\n            <section class="metric"><div>Earning per day</div><strong id="rate">\u2014</strong><small>At current paid operating rate</small></section>\n            <section class="metric"><div>Shared XP balance</div><strong id="shared">\u2014</strong><small>As last recorded on-chain</small></section>\n          </div>\n          <section class="panel controls" aria-label="Monitoring and settlement">\n            <div><h3>Settlement</h3><p id="control-note">Check a profile to see which stakes can settle.</p></div>\n            <div class="actions">\n              <button id="monitor" type="button" disabled>Start dry run</button>\n              <button id="auto" type="button" disabled>Enable Auto Settle</button>\n              <button id="pause" type="button" disabled>Pause</button>\n            </div>\n          </section>\n          <section class="panel table-panel" aria-labelledby="stake-heading">\n            <div class="panel-heading">\n              <h3 id="stake-heading">Settlement preview</h3>\n              <span id="table-meta">Enter a C4 Player Profile to begin</span>\n            </div>\n            <div class="table-scroll">\n              <table>\n                <thead><tr><th scope="col">Claim Stake</th><th scope="col">System</th><th scope="col" class="num">Accrued XP est.</th><th scope="col" class="num">XP if settled</th><th scope="col">Status</th></tr></thead>\n                <tbody id="stakes"><tr><td colspan="5" class="empty">No profile checked.</td></tr></tbody>\n              </table>\n            </div>\n            <div class="table-note" id="table-note" hidden>Each stake is simulated independently against the same shared XP budget.</div>\n          </section>\n        </section>\n        <section id="activity" class="view" aria-label="Activity" hidden>\n          <section class="panel table-panel">\n            <div class="panel-heading"><h3>Settlement transactions</h3></div>\n            <div class="table-scroll">\n              <table>\n                <thead><tr><th scope="col">Time</th><th scope="col">Claim Stake</th><th scope="col">Result</th><th scope="col">Transaction</th></tr></thead>\n                <tbody id="history"><tr><td colspan="4" class="empty">No settlement transactions yet.</td></tr></tbody>\n              </table>\n            </div>\n          </section>\n        </section>\n        <section id="settings" class="view" aria-label="Settings" hidden>\n          <form class="panel settings" id="settings-form">\n            <div><h3>Settlement rules</h3><p>Auto Settle requires a full preview and at least the minimum credit. It checks again before sending.</p></div>\n            <div class="setting-fields">\n              <div class="field"><label for="min-xp">Minimum XP per settlement</label><input id="min-xp" type="number" min="1" max="100000000" required></div>\n              <div class="field"><label for="interval">Check interval (seconds)</label><input id="interval" type="number" min="15" max="86400" required></div>\n            </div>\n            <button class="primary" type="submit" id="save-settings">Save settings</button>\n          </form>\n          <section class="panel settings">\n            <div><h3>Signing wallet</h3><p id="wallet-status">Dry runs use your public C4 profile.</p></div>\n            <div id="wallet-address" class="mono" hidden></div>\n            <p>For main wallet signing, open Start Main Wallet.cmd and enter your phrase in the local terminal. Close the launcher to end the signing session.</p>\n          </section>\n        </section>\n      </div>\n    </main>\n  </div>\n  <dialog id="update-dialog">\n    <h3>App update</h3>\n    <p id="update-status" role="status"></p>\n    <div class="actions">\n      <button type="button" id="close-update">Close</button>\n      <button class="primary" type="button" id="install-update" hidden>Install update</button>\n    </div>\n  </dialog>\n  <dialog id="confirm-auto">\n    <h3>Enable Auto Settle</h3>\n    <p>The app will submit eligible Claim Stake settlements using the wallet shown below. Each settlement can use shared XP budget, prepaid stake rent, and a network fee.</p>\n    <p id="confirm-wallet" class="mono"></p>\n    <div class="actions">\n      <button type="button" id="cancel-auto">Cancel</button>\n      <button class="primary" type="button" id="confirm-button">Enable</button>\n    </div>\n  </dialog>\n</body>\n</html>\n', "app.css": `:root {
  color-scheme: dark;
  --bg: #02070a;
  --panel: #0b1b24;
  --panel-soft: #102633;
  --panel-strong: #132f3d;
  --border: #244655;
  --border-strong: #3b6f84;
  --text: #f4f7f8;
  --muted: #9ab2bc;
  --accent: #45d6c1;
  --amber: #f8b44f;
  --red: #fca5a5;
}
* { box-sizing: border-box; }
[hidden] { display: none !important; }
body {
  margin: 0;
  min-width: 320px;
  color: var(--text);
  font: 14px/1.45 Inter, system-ui, "Segoe UI", sans-serif;
  background: radial-gradient(ellipse at 28% 0%, #112734, transparent 56%), linear-gradient(180deg, #021018, var(--bg)) fixed;
}
button, input { font: inherit; }
button {
  color: var(--text);
  border: 1px solid var(--border);
  border-radius: 8px;
  padding: 8px 13px;
  min-height: 38px;
  background: var(--panel-soft);
  cursor: pointer;
  white-space: nowrap;
}
button:hover:not(:disabled) { background: var(--panel-strong); border-color: var(--border-strong); }
button:disabled { opacity: .46; cursor: default; }
button:focus-visible, input:focus-visible, a:focus-visible { outline: 2px solid var(--amber); outline-offset: 2px; }
button.primary { background: #154f53; border-color: #317e7b; font-weight: 650; }
button.primary:hover:not(:disabled) { background: #1d6263; }
input {
  color: var(--text);
  background: #061017;
  border: 1px solid var(--border);
  border-radius: 8px;
  padding: 8px 11px;
  width: 100%;
  min-height: 38px;
}
input::placeholder { color: #849ba6; }
h1,h2,h3,p { margin: 0; }
h1 { font-size: 16px; line-height: 1.2; }
h2 { font-size: 22px; }
h3 { font-size: 15px; }
p { color: var(--muted); }
a { color: var(--accent); text-decoration: none; }
a:hover { text-decoration: underline; }
.shell { display: grid; grid-template-columns: 242px minmax(0,1fr); min-height: 100vh; }
.sidebar {
  display: flex;
  flex-direction: column;
  position: sticky;
  top: 0;
  height: 100vh;
  padding: 20px 14px 14px;
  border-right: 1px solid var(--border);
  background: linear-gradient(180deg, #011f29, #01080c);
}
.brand { display: flex; gap: 11px; align-items: center; padding: 2px 4px 22px; }
.mark {
  flex: 0 0 42px;
  height: 42px;
  display: grid;
  place-items: center;
  border-radius: 8px;
  color: var(--amber);
  border: 1px solid #6a542e;
  background: radial-gradient(at 25% 15%, #4b3b20 0%, #0b1d27 70%);
  font-weight: 800;
  letter-spacing: .035em;
}
.network { font-size: 11px; font-weight: 700; margin-top: 4px; color: var(--muted); letter-spacing: .05em; }
nav { display: grid; gap: 8px; }
.nav-btn { display: flex; align-items: center; gap: 10px; text-align: left; background: transparent; border-color: transparent; }
.nav-btn[aria-current] { background: #112f3b; border-color: #2c5763; }
.nav-icon {
  display: grid;
  place-items: center;
  border-radius: 6px;
  background: #133940;
  color: var(--accent);
  min-width: 29px;
  height: 25px;
  font-size: 11px;
  font-weight: 750;
}
.sidebar-footer { margin-top: auto; color: var(--muted); display: flex; justify-content: space-between; padding: 11px 5px 0; border-top: 1px solid var(--border); font-size: 12px; }
.connection::before { display: inline-block; content: ''; height: 7px; width: 7px; margin-right: 7px; border-radius: 50%; background: #58727c; vertical-align: 1px; }
.connection.connected::before { background: var(--accent); }
main { min-width: 0; }
.topbar { min-height: 67px; padding: 10px 25px; display: flex; align-items: center; justify-content: space-between; gap: 14px; border-bottom: 1px solid var(--border); background: #081820; }
.mode { padding: 4px 9px; border-radius: 6px; border: 1px solid var(--border); color: var(--muted); font-size: 11px; font-weight: 750; letter-spacing: .07em; }
.mode[data-mode="preview"], .mode[data-mode="auto"] { color: var(--accent); border-color: #317e7b; background: #12343b; }
.content { padding: 20px 25px 32px; max-width: 1500px; margin: 0 auto; }
.view { display: grid; grid-template-columns: minmax(0,1fr); gap: 14px; }
.panel, .metric { background: var(--panel); border: 1px solid var(--border); border-radius: 10px; }
.profile-panel { padding: 14px 16px; display: flex; align-items: end; gap: 12px; }
.field { display: grid; gap: 5px; }
.field label { font-weight: 650; }
.profile-panel .field { flex: 1; }
.profile-panel input, .mono { font-family: "Cascadia Mono", Consolas, monospace; }
.metrics { display: grid; grid-template-columns: repeat(4,minmax(0,1fr)); gap: 10px; }
.metric { padding: 14px 15px; display: grid; gap: 5px; align-content: start; }
.metric div { font-weight: 650; color: var(--muted); }
.metric strong { color: var(--accent); font-size: clamp(21px, 2.6vw, 30px); line-height: 1.12; font-variant-numeric: tabular-nums; overflow-wrap: anywhere; }
.metric small { color: var(--muted); font-size: 12px; }
.controls { display: flex; justify-content: space-between; align-items: center; gap: 15px; padding: 13px 16px; }
.controls p, .settings p, dialog p { margin-top: 3px; }
.actions { display: flex; flex-wrap: wrap; gap: 8px; }
.panel-heading { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; padding: 12px 15px; gap: 5px 14px; }
.panel-heading span, .table-note { color: var(--muted); font-size: 12px; }
.table-panel { min-width: 0; }
.table-scroll { overflow-x: auto; }
table { border-collapse: collapse; width: 100%; white-space: nowrap; }
td, th { padding: 9px 15px; text-align: left; }
th { font-size: 12px; color: var(--muted); font-weight: 700; background: var(--panel-soft); border-block: 1px solid var(--border); }
td { font-variant-numeric: tabular-nums; border-bottom: 1px solid #1d3542; }
tr:last-child td { border-bottom: 0; }
tbody tr:hover { background: #0f2330; }
.num { text-align: right; }
.stake-id { color: var(--muted); font-size: 11px; display: block; }
.status-ready { color: var(--accent); }
.status-hold { color: var(--amber); }
.empty { color: var(--muted); padding: 21px 15px; }
.table-note { padding: 10px 15px; border-top: 1px solid var(--border); }
.status { margin-bottom: 14px; padding: 10px 13px; border: 1px solid var(--border); border-radius: 8px; background: #102a36; }
.status[data-error="true"] { color: var(--red); border-color: #693d45; background: #271c25; }
.settings { display: grid; gap: 15px; padding: 16px; }
.settings button { justify-self: start; }
.setting-fields { display: grid; grid-template-columns: repeat(2,minmax(0,220px)); gap: 14px; }
.mono { overflow-wrap: anywhere; color: var(--accent); }
dialog { margin: auto; padding: 19px; max-width: min(460px,calc(100vw - 30px)); border: 1px solid var(--border-strong); border-radius: 12px; background: var(--panel); color: var(--text); }
dialog::backdrop { background: #01070bd4; }
dialog .actions { justify-content: end; margin-top: 18px; }
@media (max-width: 1080px) {
  .shell { grid-template-columns: 200px minmax(0,1fr); }
  .content,.topbar { padding-inline: 17px; }
  .controls { align-items: start; flex-direction: column; }
}
@media (max-width: 760px) {
  .shell { display: block; }
  .sidebar { position: static; height: auto; padding: 11px 14px; border-right: 0; border-bottom: 1px solid var(--border); }
  .brand { padding: 0 0 8px; }
  .mark { flex-basis: 34px; height: 34px; }
  nav { display: flex; flex-wrap: wrap; gap: 3px; }
  .nav-btn { min-height: 33px; padding: 4px 6px; gap: 5px; }
  .nav-icon { min-width: 22px; height: 21px; }
  .sidebar-footer { display: none; }
  .topbar { min-height: 54px; }
  .metrics { grid-template-columns: repeat(2,minmax(0,1fr)); }
}
@media (max-width: 480px) {
  .content { padding: 12px; }
  .profile-panel { align-items: stretch; flex-direction: column; }
  td, th { padding-inline: 10px; }
  .setting-fields { grid-template-columns: 1fr; }
}
.status-detail { display: block; max-width: 240px; white-space: normal; color: var(--muted); font-size: 11px; }
`, "ui.js": "const get = id => document.getElementById(id);\nconst number = new Intl.NumberFormat();\nconst decimal = new Intl.NumberFormat(undefined,{maximumFractionDigits:2});\nconst date = new Intl.DateTimeFormat(undefined,{dateStyle:'short',timeStyle:'medium'});\nlet state;\nlet actionError = '';\nlet actionPending = false;\nlet runNumber = 0;\nlet lastTable = '';\nlet lastHistory = '';\nconst edited = new Set();\nconst names = {paused:'PAUSED',preview:'DRY RUN',auto:'AUTO SETTLE'};\nconst titles = {dashboard:'Claim Stakes',activity:'Activity',settings:'Settings'};\n\nfunction format(value) {\n  return value == null ? '\u2014' : number.format(BigInt(value));\n}\n\nfunction short(address) {\n  return `${address.slice(0,7)}\u2026${address.slice(-5)}`;\n}\n\nfunction text(id,value) {\n  const element=get(id);\n  if (element.textContent!==value) element.textContent=value;\n}\n\nfunction explorer(type,value,label) {\n  const link=document.createElement('a');\n  link.href=`https://explorer.z.ink/${type}/${encodeURIComponent(value)}`;\n  link.target='_blank';\n  link.rel='noopener noreferrer';\n  link.textContent=label;\n  link.title=value;\n  return link;\n}\n\nfunction cell(row,value,className='') {\n  const td=row.insertCell();\n  if (className) td.className=className;\n  if (value instanceof Node) td.append(value);\n  else td.textContent=value;\n  return td;\n}\n\nfunction empty(body,message,cols) {\n  const td=cell(body.insertRow(),message,'empty');\n  td.colSpan=cols;\n}\n\nfunction updateRows(check) {\n  const key=JSON.stringify([check?.profile,check?.rows]);\n  if (key===lastTable) return;\n  lastTable=key;\n  const body=get('stakes');\n  body.replaceChildren();\n  if (!check?.rows.length) {\n    empty(body,check ? 'This profile has no Claim Stakes on C4 PTR.' : 'No profile checked.',5);\n    return;\n  }\n  for (const stake of check.rows) {\n    const row=body.insertRow();\n    const name=cell(row,stake.location);\n    const link=explorer('address',stake.id,short(stake.id));\n    link.className='stake-id';\n    name.append(link);\n    cell(row,stake.systemName || '\u2014');\n    cell(row,format(stake.estimate),'num');\n    cell(row,format(stake.credit),'num');\n    const status=cell(row,stake.status,stake.status==='Ready'?'status-ready':stake.credit===null?'':'status-hold');\n    if (stake.detail) {\n      status.title=stake.detail;\n      const detail=document.createElement('small');\n      detail.className='status-detail';\n      detail.textContent=stake.detail;\n      status.append(detail);\n    }\n  }\n}\n\nfunction updateHistory(history) {\n  const key=JSON.stringify(history);\n  if (key===lastHistory) return;\n  lastHistory=key;\n  const body=get('history');\n  body.replaceChildren();\n  if (!history.length) {\n    empty(body,'No settlement transactions yet.',4);\n    return;\n  }\n  for (const item of history) {\n    const row=body.insertRow();\n    cell(row,date.format(item.at));\n    cell(row,item.location || short(item.stake));\n    cell(row,item.text,item.kind==='confirmed'?'status-ready':'status-hold');\n    cell(row,explorer('tx',item.signature,short(item.signature)));\n  }\n}\n\nfunction updateField(id,value) {\n  if (!edited.has(id)) get(id).value=value;\n}\n\nfunction render(next) {\n  if (state && state.version!==next.version) { location.reload(); return; }\n  state=next;\n  const check=state.lastCheck;\n  text('connection','Local app');\n  get('connection').classList.add('connected');\n  text('version',`v${state.version}`);\n  get('update-btn').disabled=state.busy || actionPending;\n  text('mode',names[state.mode]);\n  get('mode').dataset.mode=state.mode;\n  updateField('profile',state.requestedProfile || state.profile);\n  updateField('min-xp',state.minXp);\n  updateField('interval',state.interval);\n  const status=actionError || state.issue || state.notice;\n  get('status').hidden=!status;\n  get('status').dataset.error=Boolean(actionError || state.issue);\n  text('status',status);\n  get('check').disabled=state.busy || actionPending;\n  get('save-settings').disabled=state.busy || actionPending;\n  get('check').textContent=state.requestedProfile?'Checking\u2026':'Check profile';\n  const editingProfile=get('profile').value.trim()!==check?.profile;\n  get('monitor').disabled=!check || editingProfile || state.busy || actionPending || state.mode==='preview';\n  get('auto').disabled=!check?.signerReady || editingProfile || state.busy || actionPending || state.mode==='auto';\n  get('pause').disabled=state.mode==='paused' || actionPending;\n  const control=state.pending?'A settlement is awaiting confirmation.'\n    : state.mode==='auto'? `Auto Settle checks every ${state.interval} seconds. Minimum ${format(state.minXp)} XP.`\n    : state.mode==='preview'? `Dry run checks every ${state.interval} seconds.`\n    : check?.signerReady?'Wallet verified. Choose dry run or Auto Settle.'\n    : check?'Dry run is available. See Settings for the signing wallet.'\n    : 'Check a profile to see which stakes can settle.';\n  text('control-note',control);\n  const owner=state.role==='owner';\n  const walletLabel=owner?'Main wallet':'Delegate';\n  const requirement=owner?'main wallet authority':'Manage Claim Stake permission';\n  text('wallet-status',check?.signerReady?`${walletLabel} verified for this profile.`\n    : state.signerAddress && check?`This wallet lacks ${requirement} on the checked C4 profile. Check the profile and wallet account.`\n    : state.signerAddress?`${walletLabel} loaded. Check your C4 player profile to verify ${requirement}.`\n    : 'Dry runs use your public C4 profile.');\n  get('wallet-address').hidden=!state.signerAddress;\n  text('wallet-address',state.signerAddress ?? '');\n  text('confirm-wallet',state.signerAddress?`${walletLabel}: ${state.signerAddress}`:'');\n  text('xp',format(check?.xp));\n  text('level',check?`Building level ${check.level}`:'Career total');\n  const sum=field=>check?.rows.reduce((total,r)=>total+BigInt(r[field] ?? 0),0n);\n  text('unsettled',format(sum('estimate')));\n  text('rate',format(sum('dailyXp')));\n  text('shared',check?.sharedXP==null?'\u2014':decimal.format(Number(check.sharedXP)/1000));\n  const count=check?.rows.length;\n  text('table-meta',check?`${short(check.profile)} \xB7 ${count} ${count===1?'stake':'stakes'} \xB7 Checked ${date.format(check.checkedAt)}`:'Enter a C4 Player Profile to begin');\n  get('table-note').hidden=!count;\n  updateRows(check);\n  updateHistory(state.history);\n}\n\nasync function request(path,body) {\n  const response=await fetch(path,body?{method:'POST',headers:{'Content-Type':'application/json','X-App-Token':state.nonce},body:JSON.stringify(body)}:{cache:'no-store'});\n  const result=await response.json();\n  if (!response.ok) throw new Error(result.error);\n  return result;\n}\n\nasync function refresh() {\n  const run=++runNumber;\n  try {\n    const next=await request('/api/state');\n    if (run===runNumber) render(next);\n  } catch {\n    if (run!==runNumber) return;\n    text('connection','Disconnected');\n    get('connection').classList.remove('connected');\n    if (!state) {\n      text('status','The local app could not be reached.');\n      get('status').hidden=false;\n    }\n  }\n}\n\nasync function action(path,body,fields=[]) {\n  if (!state || actionPending) return;\n  actionError='';\n  actionPending=true;\n  ++runNumber;\n  render(state);\n  try {\n    const next=await request(path,body);\n    for (const field of fields) edited.delete(field);\n    render(next);\n  } catch (error) {\n    actionError=error.message;\n  } finally {\n    actionPending=false;\n    render(state);\n  }\n}\n\ndocument.querySelectorAll('[data-view]').forEach(button=>button.addEventListener('click',()=>{\n  const view=button.dataset.view;\n  document.querySelectorAll('.view').forEach(panel=>{panel.hidden=panel.id!==view;});\n  document.querySelectorAll('[data-view]').forEach(item=>item.removeAttribute('aria-current'));\n  button.setAttribute('aria-current','page');\n  text('heading',titles[view]);\n}));\nfor (const id of ['profile','min-xp','interval']) get(id).addEventListener('input',()=>{\n  edited.add(id);\n  if (state) render(state);\n});\nget('profile-form').addEventListener('submit',event=>{\n  event.preventDefault();\n  const profile=get('profile').value.trim();\n  void action('/api/check',{profile});\n});\nget('settings-form').addEventListener('submit',event=>{\n  event.preventDefault();\n  void action('/api/settings',{minXp:get('min-xp').valueAsNumber,interval:get('interval').valueAsNumber},['min-xp','interval']);\n});\nget('monitor').addEventListener('click',()=>void action('/api/mode',{mode:'preview'}));\nget('pause').addEventListener('click',()=>void action('/api/mode',{mode:'paused'}));\nget('auto').addEventListener('click',()=>get('confirm-auto').showModal());\nget('cancel-auto').addEventListener('click',()=>get('confirm-auto').close());\nget('confirm-button').addEventListener('click',()=>{\n  get('confirm-auto').close();\n  void action('/api/mode',{mode:'auto'});\n});\nvoid refresh();\nsetInterval(()=>{if (!actionPending) void refresh();},1250);\n\nconst updateDialog=get('update-dialog');\nconst installButton=get('install-update');\nfunction updateMessage(message) { text('update-status',message); }\nget('update-btn').addEventListener('click',async()=>{\n  installButton.hidden=true;\n  updateDialog.showModal();\n  updateMessage('Checking GitHub for a release\u2026');\n  await action('/api/update/check',{});\n  if (state.update.installed) return updateMessage('Restart the launcher to use the installed version.');\n  if (actionError) return updateMessage(actionError);\n  if (!state.update.available) return updateMessage('Version '+state.version+' is up to date.');\n  if (state.mode!=='paused' || state.pending) return updateMessage('Version '+state.update.version+' is available. Pause settlement and wait for pending transactions, then select Update again.');\n  updateMessage('Install version '+state.update.version+'? The app will restart paused. Main wallet mode will ask for your phrase in the launcher.');\n  installButton.hidden=false;\n});\ninstallButton.addEventListener('click',async()=>{\n  installButton.hidden=true;\n  updateMessage('Downloading and verifying the update\u2026');\n  await action('/api/update/install',{version:state.update.version});\n  if (actionError) return updateMessage(actionError);\n  updateMessage(state.update.managed?'Update installed. Restarting the app\u2026':'Update installed. Restart your launcher to use it.');\n});\nget('close-update').addEventListener('click',()=>updateDialog.close());\n" };
  }
});

// server.mjs
init_define_BUNDLED_UI();
import { randomUUID } from "node:crypto";
import { execFile } from "node:child_process";
import { createServer } from "node:http";
import { mkdir, readFile, rename as rename2, writeFile as writeFile2 } from "node:fs/promises";
import { homedir } from "node:os";
import { dirname, join as join3, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";

// node_modules/@solana/errors/dist/index.node.mjs
init_define_BUNDLED_UI();
var SOLANA_ERROR__BLOCK_HEIGHT_EXCEEDED = 1;
var SOLANA_ERROR__INVALID_NONCE = 2;
var SOLANA_ERROR__NONCE_ACCOUNT_NOT_FOUND = 3;
var SOLANA_ERROR__BLOCKHASH_STRING_LENGTH_OUT_OF_RANGE = 4;
var SOLANA_ERROR__INVALID_BLOCKHASH_BYTE_LENGTH = 5;
var SOLANA_ERROR__LAMPORTS_OUT_OF_RANGE = 6;
var SOLANA_ERROR__MALFORMED_BIGINT_STRING = 7;
var SOLANA_ERROR__MALFORMED_NUMBER_STRING = 8;
var SOLANA_ERROR__TIMESTAMP_OUT_OF_RANGE = 9;
var SOLANA_ERROR__MALFORMED_JSON_RPC_ERROR = 10;
var SOLANA_ERROR__JSON_RPC__PARSE_ERROR = -32700;
var SOLANA_ERROR__JSON_RPC__INTERNAL_ERROR = -32603;
var SOLANA_ERROR__JSON_RPC__INVALID_PARAMS = -32602;
var SOLANA_ERROR__JSON_RPC__METHOD_NOT_FOUND = -32601;
var SOLANA_ERROR__JSON_RPC__INVALID_REQUEST = -32600;
var SOLANA_ERROR__JSON_RPC__SERVER_ERROR_LONG_TERM_STORAGE_UNREACHABLE = -32019;
var SOLANA_ERROR__JSON_RPC__SERVER_ERROR_SLOT_NOT_EPOCH_BOUNDARY = -32018;
var SOLANA_ERROR__JSON_RPC__SERVER_ERROR_EPOCH_REWARDS_PERIOD_ACTIVE = -32017;
var SOLANA_ERROR__JSON_RPC__SERVER_ERROR_MIN_CONTEXT_SLOT_NOT_REACHED = -32016;
var SOLANA_ERROR__JSON_RPC__SERVER_ERROR_UNSUPPORTED_TRANSACTION_VERSION = -32015;
var SOLANA_ERROR__JSON_RPC__SERVER_ERROR_BLOCK_STATUS_NOT_AVAILABLE_YET = -32014;
var SOLANA_ERROR__JSON_RPC__SERVER_ERROR_TRANSACTION_SIGNATURE_LEN_MISMATCH = -32013;
var SOLANA_ERROR__JSON_RPC__SCAN_ERROR = -32012;
var SOLANA_ERROR__JSON_RPC__SERVER_ERROR_TRANSACTION_HISTORY_NOT_AVAILABLE = -32011;
var SOLANA_ERROR__JSON_RPC__SERVER_ERROR_KEY_EXCLUDED_FROM_SECONDARY_INDEX = -32010;
var SOLANA_ERROR__JSON_RPC__SERVER_ERROR_LONG_TERM_STORAGE_SLOT_SKIPPED = -32009;
var SOLANA_ERROR__JSON_RPC__SERVER_ERROR_NO_SNAPSHOT = -32008;
var SOLANA_ERROR__JSON_RPC__SERVER_ERROR_SLOT_SKIPPED = -32007;
var SOLANA_ERROR__JSON_RPC__SERVER_ERROR_TRANSACTION_PRECOMPILE_VERIFICATION_FAILURE = -32006;
var SOLANA_ERROR__JSON_RPC__SERVER_ERROR_NODE_UNHEALTHY = -32005;
var SOLANA_ERROR__JSON_RPC__SERVER_ERROR_BLOCK_NOT_AVAILABLE = -32004;
var SOLANA_ERROR__JSON_RPC__SERVER_ERROR_TRANSACTION_SIGNATURE_VERIFICATION_FAILURE = -32003;
var SOLANA_ERROR__JSON_RPC__SERVER_ERROR_SEND_TRANSACTION_PREFLIGHT_FAILURE = -32002;
var SOLANA_ERROR__JSON_RPC__SERVER_ERROR_BLOCK_CLEANED_UP = -32001;
var SOLANA_ERROR__ADDRESSES__INVALID_BYTE_LENGTH = 28e5;
var SOLANA_ERROR__ADDRESSES__STRING_LENGTH_OUT_OF_RANGE = 2800001;
var SOLANA_ERROR__ADDRESSES__INVALID_BASE58_ENCODED_ADDRESS = 2800002;
var SOLANA_ERROR__ADDRESSES__INVALID_ED25519_PUBLIC_KEY = 2800003;
var SOLANA_ERROR__ADDRESSES__MALFORMED_PDA = 2800004;
var SOLANA_ERROR__ADDRESSES__PDA_BUMP_SEED_OUT_OF_RANGE = 2800005;
var SOLANA_ERROR__ADDRESSES__MAX_NUMBER_OF_PDA_SEEDS_EXCEEDED = 2800006;
var SOLANA_ERROR__ADDRESSES__MAX_PDA_SEED_LENGTH_EXCEEDED = 2800007;
var SOLANA_ERROR__ADDRESSES__INVALID_SEEDS_POINT_ON_CURVE = 2800008;
var SOLANA_ERROR__ADDRESSES__FAILED_TO_FIND_VIABLE_PDA_BUMP_SEED = 2800009;
var SOLANA_ERROR__ADDRESSES__PDA_ENDS_WITH_PDA_MARKER = 2800010;
var SOLANA_ERROR__ADDRESSES__INVALID_OFF_CURVE_ADDRESS = 2800011;
var SOLANA_ERROR__ACCOUNTS__ACCOUNT_NOT_FOUND = 323e4;
var SOLANA_ERROR__ACCOUNTS__ONE_OR_MORE_ACCOUNTS_NOT_FOUND = 32300001;
var SOLANA_ERROR__ACCOUNTS__FAILED_TO_DECODE_ACCOUNT = 3230002;
var SOLANA_ERROR__ACCOUNTS__EXPECTED_DECODED_ACCOUNT = 3230003;
var SOLANA_ERROR__ACCOUNTS__EXPECTED_ALL_ACCOUNTS_TO_BE_DECODED = 3230004;
var SOLANA_ERROR__SUBTLE_CRYPTO__DISALLOWED_IN_INSECURE_CONTEXT = 361e4;
var SOLANA_ERROR__SUBTLE_CRYPTO__DIGEST_UNIMPLEMENTED = 3610001;
var SOLANA_ERROR__SUBTLE_CRYPTO__ED25519_ALGORITHM_UNIMPLEMENTED = 3610002;
var SOLANA_ERROR__SUBTLE_CRYPTO__EXPORT_FUNCTION_UNIMPLEMENTED = 3610003;
var SOLANA_ERROR__SUBTLE_CRYPTO__GENERATE_FUNCTION_UNIMPLEMENTED = 3610004;
var SOLANA_ERROR__SUBTLE_CRYPTO__SIGN_FUNCTION_UNIMPLEMENTED = 3610005;
var SOLANA_ERROR__SUBTLE_CRYPTO__VERIFY_FUNCTION_UNIMPLEMENTED = 3610006;
var SOLANA_ERROR__SUBTLE_CRYPTO__CANNOT_EXPORT_NON_EXTRACTABLE_KEY = 3610007;
var SOLANA_ERROR__CRYPTO__RANDOM_VALUES_FUNCTION_UNIMPLEMENTED = 3611e3;
var SOLANA_ERROR__KEYS__INVALID_KEY_PAIR_BYTE_LENGTH = 3704e3;
var SOLANA_ERROR__KEYS__INVALID_PRIVATE_KEY_BYTE_LENGTH = 3704001;
var SOLANA_ERROR__KEYS__INVALID_SIGNATURE_BYTE_LENGTH = 3704002;
var SOLANA_ERROR__KEYS__SIGNATURE_STRING_LENGTH_OUT_OF_RANGE = 3704003;
var SOLANA_ERROR__KEYS__PUBLIC_KEY_MUST_MATCH_PRIVATE_KEY = 3704004;
var SOLANA_ERROR__INSTRUCTION__EXPECTED_TO_HAVE_ACCOUNTS = 4128e3;
var SOLANA_ERROR__INSTRUCTION__EXPECTED_TO_HAVE_DATA = 4128001;
var SOLANA_ERROR__INSTRUCTION__PROGRAM_ID_MISMATCH = 4128002;
var SOLANA_ERROR__INSTRUCTION_ERROR__UNKNOWN = 4615e3;
var SOLANA_ERROR__INSTRUCTION_ERROR__GENERIC_ERROR = 4615001;
var SOLANA_ERROR__INSTRUCTION_ERROR__INVALID_ARGUMENT = 4615002;
var SOLANA_ERROR__INSTRUCTION_ERROR__INVALID_INSTRUCTION_DATA = 4615003;
var SOLANA_ERROR__INSTRUCTION_ERROR__INVALID_ACCOUNT_DATA = 4615004;
var SOLANA_ERROR__INSTRUCTION_ERROR__ACCOUNT_DATA_TOO_SMALL = 4615005;
var SOLANA_ERROR__INSTRUCTION_ERROR__INSUFFICIENT_FUNDS = 4615006;
var SOLANA_ERROR__INSTRUCTION_ERROR__INCORRECT_PROGRAM_ID = 4615007;
var SOLANA_ERROR__INSTRUCTION_ERROR__MISSING_REQUIRED_SIGNATURE = 4615008;
var SOLANA_ERROR__INSTRUCTION_ERROR__ACCOUNT_ALREADY_INITIALIZED = 4615009;
var SOLANA_ERROR__INSTRUCTION_ERROR__UNINITIALIZED_ACCOUNT = 4615010;
var SOLANA_ERROR__INSTRUCTION_ERROR__UNBALANCED_INSTRUCTION = 4615011;
var SOLANA_ERROR__INSTRUCTION_ERROR__MODIFIED_PROGRAM_ID = 4615012;
var SOLANA_ERROR__INSTRUCTION_ERROR__EXTERNAL_ACCOUNT_LAMPORT_SPEND = 4615013;
var SOLANA_ERROR__INSTRUCTION_ERROR__EXTERNAL_ACCOUNT_DATA_MODIFIED = 4615014;
var SOLANA_ERROR__INSTRUCTION_ERROR__READONLY_LAMPORT_CHANGE = 4615015;
var SOLANA_ERROR__INSTRUCTION_ERROR__READONLY_DATA_MODIFIED = 4615016;
var SOLANA_ERROR__INSTRUCTION_ERROR__DUPLICATE_ACCOUNT_INDEX = 4615017;
var SOLANA_ERROR__INSTRUCTION_ERROR__EXECUTABLE_MODIFIED = 4615018;
var SOLANA_ERROR__INSTRUCTION_ERROR__RENT_EPOCH_MODIFIED = 4615019;
var SOLANA_ERROR__INSTRUCTION_ERROR__NOT_ENOUGH_ACCOUNT_KEYS = 4615020;
var SOLANA_ERROR__INSTRUCTION_ERROR__ACCOUNT_DATA_SIZE_CHANGED = 4615021;
var SOLANA_ERROR__INSTRUCTION_ERROR__ACCOUNT_NOT_EXECUTABLE = 4615022;
var SOLANA_ERROR__INSTRUCTION_ERROR__ACCOUNT_BORROW_FAILED = 4615023;
var SOLANA_ERROR__INSTRUCTION_ERROR__ACCOUNT_BORROW_OUTSTANDING = 4615024;
var SOLANA_ERROR__INSTRUCTION_ERROR__DUPLICATE_ACCOUNT_OUT_OF_SYNC = 4615025;
var SOLANA_ERROR__INSTRUCTION_ERROR__CUSTOM = 4615026;
var SOLANA_ERROR__INSTRUCTION_ERROR__INVALID_ERROR = 4615027;
var SOLANA_ERROR__INSTRUCTION_ERROR__EXECUTABLE_DATA_MODIFIED = 4615028;
var SOLANA_ERROR__INSTRUCTION_ERROR__EXECUTABLE_LAMPORT_CHANGE = 4615029;
var SOLANA_ERROR__INSTRUCTION_ERROR__EXECUTABLE_ACCOUNT_NOT_RENT_EXEMPT = 4615030;
var SOLANA_ERROR__INSTRUCTION_ERROR__UNSUPPORTED_PROGRAM_ID = 4615031;
var SOLANA_ERROR__INSTRUCTION_ERROR__CALL_DEPTH = 4615032;
var SOLANA_ERROR__INSTRUCTION_ERROR__MISSING_ACCOUNT = 4615033;
var SOLANA_ERROR__INSTRUCTION_ERROR__REENTRANCY_NOT_ALLOWED = 4615034;
var SOLANA_ERROR__INSTRUCTION_ERROR__MAX_SEED_LENGTH_EXCEEDED = 4615035;
var SOLANA_ERROR__INSTRUCTION_ERROR__INVALID_SEEDS = 4615036;
var SOLANA_ERROR__INSTRUCTION_ERROR__INVALID_REALLOC = 4615037;
var SOLANA_ERROR__INSTRUCTION_ERROR__COMPUTATIONAL_BUDGET_EXCEEDED = 4615038;
var SOLANA_ERROR__INSTRUCTION_ERROR__PRIVILEGE_ESCALATION = 4615039;
var SOLANA_ERROR__INSTRUCTION_ERROR__PROGRAM_ENVIRONMENT_SETUP_FAILURE = 4615040;
var SOLANA_ERROR__INSTRUCTION_ERROR__PROGRAM_FAILED_TO_COMPLETE = 4615041;
var SOLANA_ERROR__INSTRUCTION_ERROR__PROGRAM_FAILED_TO_COMPILE = 4615042;
var SOLANA_ERROR__INSTRUCTION_ERROR__IMMUTABLE = 4615043;
var SOLANA_ERROR__INSTRUCTION_ERROR__INCORRECT_AUTHORITY = 4615044;
var SOLANA_ERROR__INSTRUCTION_ERROR__BORSH_IO_ERROR = 4615045;
var SOLANA_ERROR__INSTRUCTION_ERROR__ACCOUNT_NOT_RENT_EXEMPT = 4615046;
var SOLANA_ERROR__INSTRUCTION_ERROR__INVALID_ACCOUNT_OWNER = 4615047;
var SOLANA_ERROR__INSTRUCTION_ERROR__ARITHMETIC_OVERFLOW = 4615048;
var SOLANA_ERROR__INSTRUCTION_ERROR__UNSUPPORTED_SYSVAR = 4615049;
var SOLANA_ERROR__INSTRUCTION_ERROR__ILLEGAL_OWNER = 4615050;
var SOLANA_ERROR__INSTRUCTION_ERROR__MAX_ACCOUNTS_DATA_ALLOCATIONS_EXCEEDED = 4615051;
var SOLANA_ERROR__INSTRUCTION_ERROR__MAX_ACCOUNTS_EXCEEDED = 4615052;
var SOLANA_ERROR__INSTRUCTION_ERROR__MAX_INSTRUCTION_TRACE_LENGTH_EXCEEDED = 4615053;
var SOLANA_ERROR__INSTRUCTION_ERROR__BUILTIN_PROGRAMS_MUST_CONSUME_COMPUTE_UNITS = 4615054;
var SOLANA_ERROR__SIGNER__ADDRESS_CANNOT_HAVE_MULTIPLE_SIGNERS = 5508e3;
var SOLANA_ERROR__SIGNER__EXPECTED_KEY_PAIR_SIGNER = 5508001;
var SOLANA_ERROR__SIGNER__EXPECTED_MESSAGE_SIGNER = 5508002;
var SOLANA_ERROR__SIGNER__EXPECTED_MESSAGE_MODIFYING_SIGNER = 5508003;
var SOLANA_ERROR__SIGNER__EXPECTED_MESSAGE_PARTIAL_SIGNER = 5508004;
var SOLANA_ERROR__SIGNER__EXPECTED_TRANSACTION_SIGNER = 5508005;
var SOLANA_ERROR__SIGNER__EXPECTED_TRANSACTION_MODIFYING_SIGNER = 5508006;
var SOLANA_ERROR__SIGNER__EXPECTED_TRANSACTION_PARTIAL_SIGNER = 5508007;
var SOLANA_ERROR__SIGNER__EXPECTED_TRANSACTION_SENDING_SIGNER = 5508008;
var SOLANA_ERROR__SIGNER__TRANSACTION_CANNOT_HAVE_MULTIPLE_SENDING_SIGNERS = 5508009;
var SOLANA_ERROR__SIGNER__TRANSACTION_SENDING_SIGNER_MISSING = 5508010;
var SOLANA_ERROR__SIGNER__WALLET_MULTISIGN_UNIMPLEMENTED = 5508011;
var SOLANA_ERROR__OFFCHAIN_MESSAGE__MAXIMUM_LENGTH_EXCEEDED = 5607e3;
var SOLANA_ERROR__OFFCHAIN_MESSAGE__RESTRICTED_ASCII_BODY_CHARACTER_OUT_OF_RANGE = 5607001;
var SOLANA_ERROR__OFFCHAIN_MESSAGE__APPLICATION_DOMAIN_STRING_LENGTH_OUT_OF_RANGE = 5607002;
var SOLANA_ERROR__OFFCHAIN_MESSAGE__INVALID_APPLICATION_DOMAIN_BYTE_LENGTH = 5607003;
var SOLANA_ERROR__OFFCHAIN_MESSAGE__NUM_SIGNATURES_MISMATCH = 5607004;
var SOLANA_ERROR__OFFCHAIN_MESSAGE__NUM_REQUIRED_SIGNERS_CANNOT_BE_ZERO = 5607005;
var SOLANA_ERROR__OFFCHAIN_MESSAGE__VERSION_NUMBER_NOT_SUPPORTED = 5607006;
var SOLANA_ERROR__OFFCHAIN_MESSAGE__MESSAGE_FORMAT_MISMATCH = 5607007;
var SOLANA_ERROR__OFFCHAIN_MESSAGE__MESSAGE_LENGTH_MISMATCH = 5607008;
var SOLANA_ERROR__OFFCHAIN_MESSAGE__MESSAGE_MUST_BE_NON_EMPTY = 5607009;
var SOLANA_ERROR__OFFCHAIN_MESSAGE__NUM_ENVELOPE_SIGNATURES_CANNOT_BE_ZERO = 5607010;
var SOLANA_ERROR__OFFCHAIN_MESSAGE__SIGNATURES_MISSING = 5607011;
var SOLANA_ERROR__OFFCHAIN_MESSAGE__ENVELOPE_SIGNERS_MISMATCH = 5607012;
var SOLANA_ERROR__OFFCHAIN_MESSAGE__ADDRESSES_CANNOT_SIGN_OFFCHAIN_MESSAGE = 5607013;
var SOLANA_ERROR__OFFCHAIN_MESSAGE__UNEXPECTED_VERSION = 5607014;
var SOLANA_ERROR__OFFCHAIN_MESSAGE__SIGNATORIES_MUST_BE_SORTED = 5607015;
var SOLANA_ERROR__OFFCHAIN_MESSAGE__SIGNATORIES_MUST_BE_UNIQUE = 5607016;
var SOLANA_ERROR__OFFCHAIN_MESSAGE__SIGNATURE_VERIFICATION_FAILURE = 5607017;
var SOLANA_ERROR__TRANSACTION__INVOKED_PROGRAMS_CANNOT_PAY_FEES = 5663e3;
var SOLANA_ERROR__TRANSACTION__INVOKED_PROGRAMS_MUST_NOT_BE_WRITABLE = 5663001;
var SOLANA_ERROR__TRANSACTION__EXPECTED_BLOCKHASH_LIFETIME = 5663002;
var SOLANA_ERROR__TRANSACTION__EXPECTED_NONCE_LIFETIME = 5663003;
var SOLANA_ERROR__TRANSACTION__VERSION_NUMBER_OUT_OF_RANGE = 5663004;
var SOLANA_ERROR__TRANSACTION__FAILED_TO_DECOMPILE_ADDRESS_LOOKUP_TABLE_CONTENTS_MISSING = 5663005;
var SOLANA_ERROR__TRANSACTION__FAILED_TO_DECOMPILE_ADDRESS_LOOKUP_TABLE_INDEX_OUT_OF_RANGE = 5663006;
var SOLANA_ERROR__TRANSACTION__FAILED_TO_DECOMPILE_INSTRUCTION_PROGRAM_ADDRESS_NOT_FOUND = 5663007;
var SOLANA_ERROR__TRANSACTION__FAILED_TO_DECOMPILE_FEE_PAYER_MISSING = 5663008;
var SOLANA_ERROR__TRANSACTION__SIGNATURES_MISSING = 5663009;
var SOLANA_ERROR__TRANSACTION__ADDRESS_MISSING = 5663010;
var SOLANA_ERROR__TRANSACTION__FEE_PAYER_MISSING = 5663011;
var SOLANA_ERROR__TRANSACTION__FEE_PAYER_SIGNATURE_MISSING = 5663012;
var SOLANA_ERROR__TRANSACTION__INVALID_NONCE_TRANSACTION_INSTRUCTIONS_MISSING = 5663013;
var SOLANA_ERROR__TRANSACTION__INVALID_NONCE_TRANSACTION_FIRST_INSTRUCTION_MUST_BE_ADVANCE_NONCE = 5663014;
var SOLANA_ERROR__TRANSACTION__ADDRESSES_CANNOT_SIGN_TRANSACTION = 5663015;
var SOLANA_ERROR__TRANSACTION__CANNOT_ENCODE_WITH_EMPTY_SIGNATURES = 5663016;
var SOLANA_ERROR__TRANSACTION__MESSAGE_SIGNATURES_MISMATCH = 5663017;
var SOLANA_ERROR__TRANSACTION__FAILED_TO_ESTIMATE_COMPUTE_LIMIT = 5663018;
var SOLANA_ERROR__TRANSACTION__FAILED_WHEN_SIMULATING_TO_ESTIMATE_COMPUTE_LIMIT = 5663019;
var SOLANA_ERROR__TRANSACTION__EXCEEDS_SIZE_LIMIT = 5663020;
var SOLANA_ERROR__TRANSACTION__VERSION_NUMBER_NOT_SUPPORTED = 5663021;
var SOLANA_ERROR__TRANSACTION__NONCE_ACCOUNT_CANNOT_BE_IN_LOOKUP_TABLE = 5663022;
var SOLANA_ERROR__TRANSACTION__MALFORMED_MESSAGE_BYTES = 5663023;
var SOLANA_ERROR__TRANSACTION_ERROR__UNKNOWN = 705e4;
var SOLANA_ERROR__TRANSACTION_ERROR__ACCOUNT_IN_USE = 7050001;
var SOLANA_ERROR__TRANSACTION_ERROR__ACCOUNT_LOADED_TWICE = 7050002;
var SOLANA_ERROR__TRANSACTION_ERROR__ACCOUNT_NOT_FOUND = 7050003;
var SOLANA_ERROR__TRANSACTION_ERROR__PROGRAM_ACCOUNT_NOT_FOUND = 7050004;
var SOLANA_ERROR__TRANSACTION_ERROR__INSUFFICIENT_FUNDS_FOR_FEE = 7050005;
var SOLANA_ERROR__TRANSACTION_ERROR__INVALID_ACCOUNT_FOR_FEE = 7050006;
var SOLANA_ERROR__TRANSACTION_ERROR__ALREADY_PROCESSED = 7050007;
var SOLANA_ERROR__TRANSACTION_ERROR__BLOCKHASH_NOT_FOUND = 7050008;
var SOLANA_ERROR__TRANSACTION_ERROR__CALL_CHAIN_TOO_DEEP = 7050009;
var SOLANA_ERROR__TRANSACTION_ERROR__MISSING_SIGNATURE_FOR_FEE = 7050010;
var SOLANA_ERROR__TRANSACTION_ERROR__INVALID_ACCOUNT_INDEX = 7050011;
var SOLANA_ERROR__TRANSACTION_ERROR__SIGNATURE_FAILURE = 7050012;
var SOLANA_ERROR__TRANSACTION_ERROR__INVALID_PROGRAM_FOR_EXECUTION = 7050013;
var SOLANA_ERROR__TRANSACTION_ERROR__SANITIZE_FAILURE = 7050014;
var SOLANA_ERROR__TRANSACTION_ERROR__CLUSTER_MAINTENANCE = 7050015;
var SOLANA_ERROR__TRANSACTION_ERROR__ACCOUNT_BORROW_OUTSTANDING = 7050016;
var SOLANA_ERROR__TRANSACTION_ERROR__WOULD_EXCEED_MAX_BLOCK_COST_LIMIT = 7050017;
var SOLANA_ERROR__TRANSACTION_ERROR__UNSUPPORTED_VERSION = 7050018;
var SOLANA_ERROR__TRANSACTION_ERROR__INVALID_WRITABLE_ACCOUNT = 7050019;
var SOLANA_ERROR__TRANSACTION_ERROR__WOULD_EXCEED_MAX_ACCOUNT_COST_LIMIT = 7050020;
var SOLANA_ERROR__TRANSACTION_ERROR__WOULD_EXCEED_ACCOUNT_DATA_BLOCK_LIMIT = 7050021;
var SOLANA_ERROR__TRANSACTION_ERROR__TOO_MANY_ACCOUNT_LOCKS = 7050022;
var SOLANA_ERROR__TRANSACTION_ERROR__ADDRESS_LOOKUP_TABLE_NOT_FOUND = 7050023;
var SOLANA_ERROR__TRANSACTION_ERROR__INVALID_ADDRESS_LOOKUP_TABLE_OWNER = 7050024;
var SOLANA_ERROR__TRANSACTION_ERROR__INVALID_ADDRESS_LOOKUP_TABLE_DATA = 7050025;
var SOLANA_ERROR__TRANSACTION_ERROR__INVALID_ADDRESS_LOOKUP_TABLE_INDEX = 7050026;
var SOLANA_ERROR__TRANSACTION_ERROR__INVALID_RENT_PAYING_ACCOUNT = 7050027;
var SOLANA_ERROR__TRANSACTION_ERROR__WOULD_EXCEED_MAX_VOTE_COST_LIMIT = 7050028;
var SOLANA_ERROR__TRANSACTION_ERROR__WOULD_EXCEED_ACCOUNT_DATA_TOTAL_LIMIT = 7050029;
var SOLANA_ERROR__TRANSACTION_ERROR__DUPLICATE_INSTRUCTION = 7050030;
var SOLANA_ERROR__TRANSACTION_ERROR__INSUFFICIENT_FUNDS_FOR_RENT = 7050031;
var SOLANA_ERROR__TRANSACTION_ERROR__MAX_LOADED_ACCOUNTS_DATA_SIZE_EXCEEDED = 7050032;
var SOLANA_ERROR__TRANSACTION_ERROR__INVALID_LOADED_ACCOUNTS_DATA_SIZE_LIMIT = 7050033;
var SOLANA_ERROR__TRANSACTION_ERROR__RESANITIZATION_NEEDED = 7050034;
var SOLANA_ERROR__TRANSACTION_ERROR__PROGRAM_EXECUTION_TEMPORARILY_RESTRICTED = 7050035;
var SOLANA_ERROR__TRANSACTION_ERROR__UNBALANCED_TRANSACTION = 7050036;
var SOLANA_ERROR__INSTRUCTION_PLANS__MESSAGE_CANNOT_ACCOMMODATE_PLAN = 7618e3;
var SOLANA_ERROR__INSTRUCTION_PLANS__MESSAGE_PACKER_ALREADY_COMPLETE = 7618001;
var SOLANA_ERROR__INSTRUCTION_PLANS__EMPTY_INSTRUCTION_PLAN = 7618002;
var SOLANA_ERROR__INSTRUCTION_PLANS__FAILED_TO_EXECUTE_TRANSACTION_PLAN = 7618003;
var SOLANA_ERROR__INSTRUCTION_PLANS__NON_DIVISIBLE_TRANSACTION_PLANS_NOT_SUPPORTED = 7618004;
var SOLANA_ERROR__INSTRUCTION_PLANS__FAILED_SINGLE_TRANSACTION_PLAN_RESULT_NOT_FOUND = 7618005;
var SOLANA_ERROR__INSTRUCTION_PLANS__UNEXPECTED_INSTRUCTION_PLAN = 7618006;
var SOLANA_ERROR__INSTRUCTION_PLANS__UNEXPECTED_TRANSACTION_PLAN = 7618007;
var SOLANA_ERROR__INSTRUCTION_PLANS__UNEXPECTED_TRANSACTION_PLAN_RESULT = 7618008;
var SOLANA_ERROR__INSTRUCTION_PLANS__EXPECTED_SUCCESSFUL_TRANSACTION_PLAN_RESULT = 7618009;
var SOLANA_ERROR__CODECS__CANNOT_DECODE_EMPTY_BYTE_ARRAY = 8078e3;
var SOLANA_ERROR__CODECS__INVALID_BYTE_LENGTH = 8078001;
var SOLANA_ERROR__CODECS__EXPECTED_FIXED_LENGTH = 8078002;
var SOLANA_ERROR__CODECS__EXPECTED_VARIABLE_LENGTH = 8078003;
var SOLANA_ERROR__CODECS__ENCODER_DECODER_SIZE_COMPATIBILITY_MISMATCH = 8078004;
var SOLANA_ERROR__CODECS__ENCODER_DECODER_FIXED_SIZE_MISMATCH = 8078005;
var SOLANA_ERROR__CODECS__ENCODER_DECODER_MAX_SIZE_MISMATCH = 8078006;
var SOLANA_ERROR__CODECS__INVALID_NUMBER_OF_ITEMS = 8078007;
var SOLANA_ERROR__CODECS__ENUM_DISCRIMINATOR_OUT_OF_RANGE = 8078008;
var SOLANA_ERROR__CODECS__INVALID_DISCRIMINATED_UNION_VARIANT = 8078009;
var SOLANA_ERROR__CODECS__INVALID_ENUM_VARIANT = 8078010;
var SOLANA_ERROR__CODECS__NUMBER_OUT_OF_RANGE = 8078011;
var SOLANA_ERROR__CODECS__INVALID_STRING_FOR_BASE = 8078012;
var SOLANA_ERROR__CODECS__EXPECTED_POSITIVE_BYTE_LENGTH = 8078013;
var SOLANA_ERROR__CODECS__OFFSET_OUT_OF_RANGE = 8078014;
var SOLANA_ERROR__CODECS__INVALID_LITERAL_UNION_VARIANT = 8078015;
var SOLANA_ERROR__CODECS__LITERAL_UNION_DISCRIMINATOR_OUT_OF_RANGE = 8078016;
var SOLANA_ERROR__CODECS__UNION_VARIANT_OUT_OF_RANGE = 8078017;
var SOLANA_ERROR__CODECS__INVALID_CONSTANT = 8078018;
var SOLANA_ERROR__CODECS__EXPECTED_ZERO_VALUE_TO_MATCH_ITEM_FIXED_SIZE = 8078019;
var SOLANA_ERROR__CODECS__ENCODED_BYTES_MUST_NOT_INCLUDE_SENTINEL = 8078020;
var SOLANA_ERROR__CODECS__SENTINEL_MISSING_IN_DECODED_BYTES = 8078021;
var SOLANA_ERROR__CODECS__CANNOT_USE_LEXICAL_VALUES_AS_ENUM_DISCRIMINATORS = 8078022;
var SOLANA_ERROR__CODECS__EXPECTED_DECODER_TO_CONSUME_ENTIRE_BYTE_ARRAY = 8078023;
var SOLANA_ERROR__RPC__INTEGER_OVERFLOW = 81e5;
var SOLANA_ERROR__RPC__TRANSPORT_HTTP_HEADER_FORBIDDEN = 8100001;
var SOLANA_ERROR__RPC__TRANSPORT_HTTP_ERROR = 8100002;
var SOLANA_ERROR__RPC__API_PLAN_MISSING_FOR_RPC_METHOD = 8100003;
var SOLANA_ERROR__RPC_SUBSCRIPTIONS__CANNOT_CREATE_SUBSCRIPTION_PLAN = 819e4;
var SOLANA_ERROR__RPC_SUBSCRIPTIONS__EXPECTED_SERVER_SUBSCRIPTION_ID = 8190001;
var SOLANA_ERROR__RPC_SUBSCRIPTIONS__CHANNEL_CLOSED_BEFORE_MESSAGE_BUFFERED = 8190002;
var SOLANA_ERROR__RPC_SUBSCRIPTIONS__CHANNEL_CONNECTION_CLOSED = 8190003;
var SOLANA_ERROR__RPC_SUBSCRIPTIONS__CHANNEL_FAILED_TO_CONNECT = 8190004;
var SOLANA_ERROR__PROGRAM_CLIENTS__INSUFFICIENT_ACCOUNT_METAS = 85e5;
var SOLANA_ERROR__PROGRAM_CLIENTS__UNRECOGNIZED_INSTRUCTION_TYPE = 8500001;
var SOLANA_ERROR__PROGRAM_CLIENTS__FAILED_TO_IDENTIFY_INSTRUCTION = 8500002;
var SOLANA_ERROR__PROGRAM_CLIENTS__UNEXPECTED_RESOLVED_INSTRUCTION_INPUT_TYPE = 8500003;
var SOLANA_ERROR__PROGRAM_CLIENTS__RESOLVED_INSTRUCTION_INPUT_MUST_BE_NON_NULL = 8500004;
var SOLANA_ERROR__PROGRAM_CLIENTS__UNRECOGNIZED_ACCOUNT_TYPE = 8500005;
var SOLANA_ERROR__PROGRAM_CLIENTS__FAILED_TO_IDENTIFY_ACCOUNT = 8500006;
var SOLANA_ERROR__INVARIANT_VIOLATION__SUBSCRIPTION_ITERATOR_STATE_MISSING = 99e5;
var SOLANA_ERROR__INVARIANT_VIOLATION__SUBSCRIPTION_ITERATOR_MUST_NOT_POLL_BEFORE_RESOLVING_EXISTING_MESSAGE_PROMISE = 9900001;
var SOLANA_ERROR__INVARIANT_VIOLATION__CACHED_ABORTABLE_ITERABLE_CACHE_ENTRY_MISSING = 9900002;
var SOLANA_ERROR__INVARIANT_VIOLATION__SWITCH_MUST_BE_EXHAUSTIVE = 9900003;
var SOLANA_ERROR__INVARIANT_VIOLATION__DATA_PUBLISHER_CHANNEL_UNIMPLEMENTED = 9900004;
var SOLANA_ERROR__INVARIANT_VIOLATION__INVALID_INSTRUCTION_PLAN_KIND = 9900005;
var SOLANA_ERROR__INVARIANT_VIOLATION__INVALID_TRANSACTION_PLAN_KIND = 9900006;
function encodeValue(value) {
  if (Array.isArray(value)) {
    const commaSeparatedValues = value.map(encodeValue).join(
      "%2C%20"
      /* ", " */
    );
    return "%5B" + commaSeparatedValues + /* "]" */
    "%5D";
  } else if (typeof value === "bigint") {
    return `${value}n`;
  } else {
    return encodeURIComponent(
      String(
        value != null && Object.getPrototypeOf(value) === null ? (
          // Plain objects with no prototype don't have a `toString` method.
          // Convert them before stringifying them.
          { ...value }
        ) : value
      )
    );
  }
}
function encodeObjectContextEntry([key, value]) {
  return `${key}=${encodeValue(value)}`;
}
function encodeContextObject(context) {
  const searchParamsString = Object.entries(context).map(encodeObjectContextEntry).join("&");
  return Buffer.from(searchParamsString, "utf8").toString("base64");
}
var SolanaErrorMessages = {
  [SOLANA_ERROR__ACCOUNTS__ACCOUNT_NOT_FOUND]: "Account not found at address: $address",
  [SOLANA_ERROR__ACCOUNTS__EXPECTED_ALL_ACCOUNTS_TO_BE_DECODED]: "Not all accounts were decoded. Encoded accounts found at addresses: $addresses.",
  [SOLANA_ERROR__ACCOUNTS__EXPECTED_DECODED_ACCOUNT]: "Expected decoded account at address: $address",
  [SOLANA_ERROR__ACCOUNTS__FAILED_TO_DECODE_ACCOUNT]: "Failed to decode account data at address: $address",
  [SOLANA_ERROR__ACCOUNTS__ONE_OR_MORE_ACCOUNTS_NOT_FOUND]: "Accounts not found at addresses: $addresses",
  [SOLANA_ERROR__ADDRESSES__FAILED_TO_FIND_VIABLE_PDA_BUMP_SEED]: "Unable to find a viable program address bump seed.",
  [SOLANA_ERROR__ADDRESSES__INVALID_BASE58_ENCODED_ADDRESS]: "$putativeAddress is not a base58-encoded address.",
  [SOLANA_ERROR__ADDRESSES__INVALID_BYTE_LENGTH]: "Expected base58 encoded address to decode to a byte array of length 32. Actual length: $actualLength.",
  [SOLANA_ERROR__ADDRESSES__INVALID_ED25519_PUBLIC_KEY]: "The `CryptoKey` must be an `Ed25519` public key.",
  [SOLANA_ERROR__ADDRESSES__INVALID_OFF_CURVE_ADDRESS]: "$putativeOffCurveAddress is not a base58-encoded off-curve address.",
  [SOLANA_ERROR__ADDRESSES__INVALID_SEEDS_POINT_ON_CURVE]: "Invalid seeds; point must fall off the Ed25519 curve.",
  [SOLANA_ERROR__ADDRESSES__MALFORMED_PDA]: "Expected given program derived address to have the following format: [Address, ProgramDerivedAddressBump].",
  [SOLANA_ERROR__ADDRESSES__MAX_NUMBER_OF_PDA_SEEDS_EXCEEDED]: "A maximum of $maxSeeds seeds, including the bump seed, may be supplied when creating an address. Received: $actual.",
  [SOLANA_ERROR__ADDRESSES__MAX_PDA_SEED_LENGTH_EXCEEDED]: "The seed at index $index with length $actual exceeds the maximum length of $maxSeedLength bytes.",
  [SOLANA_ERROR__ADDRESSES__PDA_BUMP_SEED_OUT_OF_RANGE]: "Expected program derived address bump to be in the range [0, 255], got: $bump.",
  [SOLANA_ERROR__ADDRESSES__PDA_ENDS_WITH_PDA_MARKER]: "Program address cannot end with PDA marker.",
  [SOLANA_ERROR__ADDRESSES__STRING_LENGTH_OUT_OF_RANGE]: "Expected base58-encoded address string of length in the range [32, 44]. Actual length: $actualLength.",
  [SOLANA_ERROR__BLOCKHASH_STRING_LENGTH_OUT_OF_RANGE]: "Expected base58-encoded blockash string of length in the range [32, 44]. Actual length: $actualLength.",
  [SOLANA_ERROR__BLOCK_HEIGHT_EXCEEDED]: "The network has progressed past the last block for which this transaction could have been committed.",
  [SOLANA_ERROR__CODECS__CANNOT_DECODE_EMPTY_BYTE_ARRAY]: "Codec [$codecDescription] cannot decode empty byte arrays.",
  [SOLANA_ERROR__CODECS__CANNOT_USE_LEXICAL_VALUES_AS_ENUM_DISCRIMINATORS]: "Enum codec cannot use lexical values [$stringValues] as discriminators. Either remove all lexical values or set `useValuesAsDiscriminators` to `false`.",
  [SOLANA_ERROR__CODECS__ENCODED_BYTES_MUST_NOT_INCLUDE_SENTINEL]: "Sentinel [$hexSentinel] must not be present in encoded bytes [$hexEncodedBytes].",
  [SOLANA_ERROR__CODECS__ENCODER_DECODER_FIXED_SIZE_MISMATCH]: "Encoder and decoder must have the same fixed size, got [$encoderFixedSize] and [$decoderFixedSize].",
  [SOLANA_ERROR__CODECS__ENCODER_DECODER_MAX_SIZE_MISMATCH]: "Encoder and decoder must have the same max size, got [$encoderMaxSize] and [$decoderMaxSize].",
  [SOLANA_ERROR__CODECS__ENCODER_DECODER_SIZE_COMPATIBILITY_MISMATCH]: "Encoder and decoder must either both be fixed-size or variable-size.",
  [SOLANA_ERROR__CODECS__ENUM_DISCRIMINATOR_OUT_OF_RANGE]: "Enum discriminator out of range. Expected a number in [$formattedValidDiscriminators], got $discriminator.",
  [SOLANA_ERROR__CODECS__EXPECTED_FIXED_LENGTH]: "Expected a fixed-size codec, got a variable-size one.",
  [SOLANA_ERROR__CODECS__EXPECTED_POSITIVE_BYTE_LENGTH]: "Codec [$codecDescription] expected a positive byte length, got $bytesLength.",
  [SOLANA_ERROR__CODECS__EXPECTED_VARIABLE_LENGTH]: "Expected a variable-size codec, got a fixed-size one.",
  [SOLANA_ERROR__CODECS__EXPECTED_ZERO_VALUE_TO_MATCH_ITEM_FIXED_SIZE]: "Codec [$codecDescription] expected zero-value [$hexZeroValue] to have the same size as the provided fixed-size item [$expectedSize bytes].",
  [SOLANA_ERROR__CODECS__INVALID_BYTE_LENGTH]: "Codec [$codecDescription] expected $expected bytes, got $bytesLength.",
  [SOLANA_ERROR__CODECS__INVALID_CONSTANT]: "Expected byte array constant [$hexConstant] to be present in data [$hexData] at offset [$offset].",
  [SOLANA_ERROR__CODECS__INVALID_DISCRIMINATED_UNION_VARIANT]: "Invalid discriminated union variant. Expected one of [$variants], got $value.",
  [SOLANA_ERROR__CODECS__INVALID_ENUM_VARIANT]: "Invalid enum variant. Expected one of [$stringValues] or a number in [$formattedNumericalValues], got $variant.",
  [SOLANA_ERROR__CODECS__INVALID_LITERAL_UNION_VARIANT]: "Invalid literal union variant. Expected one of [$variants], got $value.",
  [SOLANA_ERROR__CODECS__INVALID_NUMBER_OF_ITEMS]: "Expected [$codecDescription] to have $expected items, got $actual.",
  [SOLANA_ERROR__CODECS__INVALID_STRING_FOR_BASE]: "Invalid value $value for base $base with alphabet $alphabet.",
  [SOLANA_ERROR__CODECS__LITERAL_UNION_DISCRIMINATOR_OUT_OF_RANGE]: "Literal union discriminator out of range. Expected a number between $minRange and $maxRange, got $discriminator.",
  [SOLANA_ERROR__CODECS__NUMBER_OUT_OF_RANGE]: "Codec [$codecDescription] expected number to be in the range [$min, $max], got $value.",
  [SOLANA_ERROR__CODECS__OFFSET_OUT_OF_RANGE]: "Codec [$codecDescription] expected offset to be in the range [0, $bytesLength], got $offset.",
  [SOLANA_ERROR__CODECS__SENTINEL_MISSING_IN_DECODED_BYTES]: "Expected sentinel [$hexSentinel] to be present in decoded bytes [$hexDecodedBytes].",
  [SOLANA_ERROR__CODECS__UNION_VARIANT_OUT_OF_RANGE]: "Union variant out of range. Expected an index between $minRange and $maxRange, got $variant.",
  [SOLANA_ERROR__CODECS__EXPECTED_DECODER_TO_CONSUME_ENTIRE_BYTE_ARRAY]: "This decoder expected a byte array of exactly $expectedLength bytes, but $numExcessBytes unexpected excess bytes remained after decoding. Are you sure that you have chosen the correct decoder for this data?",
  [SOLANA_ERROR__CRYPTO__RANDOM_VALUES_FUNCTION_UNIMPLEMENTED]: "No random values implementation could be found.",
  [SOLANA_ERROR__INSTRUCTION_ERROR__ACCOUNT_ALREADY_INITIALIZED]: "instruction requires an uninitialized account",
  [SOLANA_ERROR__INSTRUCTION_ERROR__ACCOUNT_BORROW_FAILED]: "instruction tries to borrow reference for an account which is already borrowed",
  [SOLANA_ERROR__INSTRUCTION_ERROR__ACCOUNT_BORROW_OUTSTANDING]: "instruction left account with an outstanding borrowed reference",
  [SOLANA_ERROR__INSTRUCTION_ERROR__ACCOUNT_DATA_SIZE_CHANGED]: "program other than the account's owner changed the size of the account data",
  [SOLANA_ERROR__INSTRUCTION_ERROR__ACCOUNT_DATA_TOO_SMALL]: "account data too small for instruction",
  [SOLANA_ERROR__INSTRUCTION_ERROR__ACCOUNT_NOT_EXECUTABLE]: "instruction expected an executable account",
  [SOLANA_ERROR__INSTRUCTION_ERROR__ACCOUNT_NOT_RENT_EXEMPT]: "An account does not have enough lamports to be rent-exempt",
  [SOLANA_ERROR__INSTRUCTION_ERROR__ARITHMETIC_OVERFLOW]: "Program arithmetic overflowed",
  [SOLANA_ERROR__INSTRUCTION_ERROR__BORSH_IO_ERROR]: "Failed to serialize or deserialize account data: $encodedData",
  [SOLANA_ERROR__INSTRUCTION_ERROR__BUILTIN_PROGRAMS_MUST_CONSUME_COMPUTE_UNITS]: "Builtin programs must consume compute units",
  [SOLANA_ERROR__INSTRUCTION_ERROR__CALL_DEPTH]: "Cross-program invocation call depth too deep",
  [SOLANA_ERROR__INSTRUCTION_ERROR__COMPUTATIONAL_BUDGET_EXCEEDED]: "Computational budget exceeded",
  [SOLANA_ERROR__INSTRUCTION_ERROR__CUSTOM]: "custom program error: #$code",
  [SOLANA_ERROR__INSTRUCTION_ERROR__DUPLICATE_ACCOUNT_INDEX]: "instruction contains duplicate accounts",
  [SOLANA_ERROR__INSTRUCTION_ERROR__DUPLICATE_ACCOUNT_OUT_OF_SYNC]: "instruction modifications of multiply-passed account differ",
  [SOLANA_ERROR__INSTRUCTION_ERROR__EXECUTABLE_ACCOUNT_NOT_RENT_EXEMPT]: "executable accounts must be rent exempt",
  [SOLANA_ERROR__INSTRUCTION_ERROR__EXECUTABLE_DATA_MODIFIED]: "instruction changed executable accounts data",
  [SOLANA_ERROR__INSTRUCTION_ERROR__EXECUTABLE_LAMPORT_CHANGE]: "instruction changed the balance of an executable account",
  [SOLANA_ERROR__INSTRUCTION_ERROR__EXECUTABLE_MODIFIED]: "instruction changed executable bit of an account",
  [SOLANA_ERROR__INSTRUCTION_ERROR__EXTERNAL_ACCOUNT_DATA_MODIFIED]: "instruction modified data of an account it does not own",
  [SOLANA_ERROR__INSTRUCTION_ERROR__EXTERNAL_ACCOUNT_LAMPORT_SPEND]: "instruction spent from the balance of an account it does not own",
  [SOLANA_ERROR__INSTRUCTION_ERROR__GENERIC_ERROR]: "generic instruction error",
  [SOLANA_ERROR__INSTRUCTION_ERROR__ILLEGAL_OWNER]: "Provided owner is not allowed",
  [SOLANA_ERROR__INSTRUCTION_ERROR__IMMUTABLE]: "Account is immutable",
  [SOLANA_ERROR__INSTRUCTION_ERROR__INCORRECT_AUTHORITY]: "Incorrect authority provided",
  [SOLANA_ERROR__INSTRUCTION_ERROR__INCORRECT_PROGRAM_ID]: "incorrect program id for instruction",
  [SOLANA_ERROR__INSTRUCTION_ERROR__INSUFFICIENT_FUNDS]: "insufficient funds for instruction",
  [SOLANA_ERROR__INSTRUCTION_ERROR__INVALID_ACCOUNT_DATA]: "invalid account data for instruction",
  [SOLANA_ERROR__INSTRUCTION_ERROR__INVALID_ACCOUNT_OWNER]: "Invalid account owner",
  [SOLANA_ERROR__INSTRUCTION_ERROR__INVALID_ARGUMENT]: "invalid program argument",
  [SOLANA_ERROR__INSTRUCTION_ERROR__INVALID_ERROR]: "program returned invalid error code",
  [SOLANA_ERROR__INSTRUCTION_ERROR__INVALID_INSTRUCTION_DATA]: "invalid instruction data",
  [SOLANA_ERROR__INSTRUCTION_ERROR__INVALID_REALLOC]: "Failed to reallocate account data",
  [SOLANA_ERROR__INSTRUCTION_ERROR__INVALID_SEEDS]: "Provided seeds do not result in a valid address",
  [SOLANA_ERROR__INSTRUCTION_ERROR__MAX_ACCOUNTS_DATA_ALLOCATIONS_EXCEEDED]: "Accounts data allocations exceeded the maximum allowed per transaction",
  [SOLANA_ERROR__INSTRUCTION_ERROR__MAX_ACCOUNTS_EXCEEDED]: "Max accounts exceeded",
  [SOLANA_ERROR__INSTRUCTION_ERROR__MAX_INSTRUCTION_TRACE_LENGTH_EXCEEDED]: "Max instruction trace length exceeded",
  [SOLANA_ERROR__INSTRUCTION_ERROR__MAX_SEED_LENGTH_EXCEEDED]: "Length of the seed is too long for address generation",
  [SOLANA_ERROR__INSTRUCTION_ERROR__MISSING_ACCOUNT]: "An account required by the instruction is missing",
  [SOLANA_ERROR__INSTRUCTION_ERROR__MISSING_REQUIRED_SIGNATURE]: "missing required signature for instruction",
  [SOLANA_ERROR__INSTRUCTION_ERROR__MODIFIED_PROGRAM_ID]: "instruction illegally modified the program id of an account",
  [SOLANA_ERROR__INSTRUCTION_ERROR__NOT_ENOUGH_ACCOUNT_KEYS]: "insufficient account keys for instruction",
  [SOLANA_ERROR__INSTRUCTION_ERROR__PRIVILEGE_ESCALATION]: "Cross-program invocation with unauthorized signer or writable account",
  [SOLANA_ERROR__INSTRUCTION_ERROR__PROGRAM_ENVIRONMENT_SETUP_FAILURE]: "Failed to create program execution environment",
  [SOLANA_ERROR__INSTRUCTION_ERROR__PROGRAM_FAILED_TO_COMPILE]: "Program failed to compile",
  [SOLANA_ERROR__INSTRUCTION_ERROR__PROGRAM_FAILED_TO_COMPLETE]: "Program failed to complete",
  [SOLANA_ERROR__INSTRUCTION_ERROR__READONLY_DATA_MODIFIED]: "instruction modified data of a read-only account",
  [SOLANA_ERROR__INSTRUCTION_ERROR__READONLY_LAMPORT_CHANGE]: "instruction changed the balance of a read-only account",
  [SOLANA_ERROR__INSTRUCTION_ERROR__REENTRANCY_NOT_ALLOWED]: "Cross-program invocation reentrancy not allowed for this instruction",
  [SOLANA_ERROR__INSTRUCTION_ERROR__RENT_EPOCH_MODIFIED]: "instruction modified rent epoch of an account",
  [SOLANA_ERROR__INSTRUCTION_ERROR__UNBALANCED_INSTRUCTION]: "sum of account balances before and after instruction do not match",
  [SOLANA_ERROR__INSTRUCTION_ERROR__UNINITIALIZED_ACCOUNT]: "instruction requires an initialized account",
  [SOLANA_ERROR__INSTRUCTION_ERROR__UNKNOWN]: "",
  [SOLANA_ERROR__INSTRUCTION_ERROR__UNSUPPORTED_PROGRAM_ID]: "Unsupported program id",
  [SOLANA_ERROR__INSTRUCTION_ERROR__UNSUPPORTED_SYSVAR]: "Unsupported sysvar",
  [SOLANA_ERROR__INVARIANT_VIOLATION__INVALID_INSTRUCTION_PLAN_KIND]: "Invalid instruction plan kind: $kind.",
  [SOLANA_ERROR__INSTRUCTION_PLANS__EMPTY_INSTRUCTION_PLAN]: "The provided instruction plan is empty.",
  [SOLANA_ERROR__INSTRUCTION_PLANS__FAILED_SINGLE_TRANSACTION_PLAN_RESULT_NOT_FOUND]: "No failed transaction plan result was found in the provided transaction plan result.",
  [SOLANA_ERROR__INSTRUCTION_PLANS__NON_DIVISIBLE_TRANSACTION_PLANS_NOT_SUPPORTED]: "This transaction plan executor does not support non-divisible sequential plans. To support them, you may create your own executor such that multi-transaction atomicity is preserved \u2014 e.g. by targetting RPCs that support transaction bundles.",
  [SOLANA_ERROR__INSTRUCTION_PLANS__FAILED_TO_EXECUTE_TRANSACTION_PLAN]: "The provided transaction plan failed to execute. See the `transactionPlanResult` attribute for more details. Note that the `cause` property is deprecated, and a future version will not set it.",
  [SOLANA_ERROR__INSTRUCTION_PLANS__MESSAGE_CANNOT_ACCOMMODATE_PLAN]: "The provided message has insufficient capacity to accommodate the next instruction(s) in this plan. Expected at least $numBytesRequired free byte(s), got $numFreeBytes byte(s).",
  [SOLANA_ERROR__INVARIANT_VIOLATION__INVALID_TRANSACTION_PLAN_KIND]: "Invalid transaction plan kind: $kind.",
  [SOLANA_ERROR__INSTRUCTION_PLANS__MESSAGE_PACKER_ALREADY_COMPLETE]: "No more instructions to pack; the message packer has completed the instruction plan.",
  [SOLANA_ERROR__INSTRUCTION_PLANS__UNEXPECTED_INSTRUCTION_PLAN]: "Unexpected instruction plan. Expected $expectedKind plan, got $actualKind plan.",
  [SOLANA_ERROR__INSTRUCTION_PLANS__UNEXPECTED_TRANSACTION_PLAN]: "Unexpected transaction plan. Expected $expectedKind plan, got $actualKind plan.",
  [SOLANA_ERROR__INSTRUCTION_PLANS__UNEXPECTED_TRANSACTION_PLAN_RESULT]: "Unexpected transaction plan result. Expected $expectedKind plan, got $actualKind plan.",
  [SOLANA_ERROR__INSTRUCTION_PLANS__EXPECTED_SUCCESSFUL_TRANSACTION_PLAN_RESULT]: "Expected a successful transaction plan result. I.e. there is at least one failed or cancelled transaction in the plan.",
  [SOLANA_ERROR__INSTRUCTION__EXPECTED_TO_HAVE_ACCOUNTS]: "The instruction does not have any accounts.",
  [SOLANA_ERROR__INSTRUCTION__EXPECTED_TO_HAVE_DATA]: "The instruction does not have any data.",
  [SOLANA_ERROR__INSTRUCTION__PROGRAM_ID_MISMATCH]: "Expected instruction to have progress address $expectedProgramAddress, got $actualProgramAddress.",
  [SOLANA_ERROR__INVALID_BLOCKHASH_BYTE_LENGTH]: "Expected base58 encoded blockhash to decode to a byte array of length 32. Actual length: $actualLength.",
  [SOLANA_ERROR__INVALID_NONCE]: "The nonce `$expectedNonceValue` is no longer valid. It has advanced to `$actualNonceValue`",
  [SOLANA_ERROR__INVARIANT_VIOLATION__CACHED_ABORTABLE_ITERABLE_CACHE_ENTRY_MISSING]: "Invariant violation: Found no abortable iterable cache entry for key `$cacheKey`. It should be impossible to hit this error; please file an issue at https://sola.na/web3invariant",
  [SOLANA_ERROR__INVARIANT_VIOLATION__DATA_PUBLISHER_CHANNEL_UNIMPLEMENTED]: "Invariant violation: This data publisher does not publish to the channel named `$channelName`. Supported channels include $supportedChannelNames.",
  [SOLANA_ERROR__INVARIANT_VIOLATION__SUBSCRIPTION_ITERATOR_MUST_NOT_POLL_BEFORE_RESOLVING_EXISTING_MESSAGE_PROMISE]: "Invariant violation: WebSocket message iterator state is corrupt; iterated without first resolving existing message promise. It should be impossible to hit this error; please file an issue at https://sola.na/web3invariant",
  [SOLANA_ERROR__INVARIANT_VIOLATION__SUBSCRIPTION_ITERATOR_STATE_MISSING]: "Invariant violation: WebSocket message iterator is missing state storage. It should be impossible to hit this error; please file an issue at https://sola.na/web3invariant",
  [SOLANA_ERROR__INVARIANT_VIOLATION__SWITCH_MUST_BE_EXHAUSTIVE]: "Invariant violation: Switch statement non-exhaustive. Received unexpected value `$unexpectedValue`. It should be impossible to hit this error; please file an issue at https://sola.na/web3invariant",
  [SOLANA_ERROR__JSON_RPC__INTERNAL_ERROR]: "JSON-RPC error: Internal JSON-RPC error ($__serverMessage)",
  [SOLANA_ERROR__JSON_RPC__INVALID_PARAMS]: "JSON-RPC error: Invalid method parameter(s) ($__serverMessage)",
  [SOLANA_ERROR__JSON_RPC__INVALID_REQUEST]: "JSON-RPC error: The JSON sent is not a valid `Request` object ($__serverMessage)",
  [SOLANA_ERROR__JSON_RPC__METHOD_NOT_FOUND]: "JSON-RPC error: The method does not exist / is not available ($__serverMessage)",
  [SOLANA_ERROR__JSON_RPC__PARSE_ERROR]: "JSON-RPC error: An error occurred on the server while parsing the JSON text ($__serverMessage)",
  [SOLANA_ERROR__JSON_RPC__SCAN_ERROR]: "$__serverMessage",
  [SOLANA_ERROR__JSON_RPC__SERVER_ERROR_BLOCK_CLEANED_UP]: "$__serverMessage",
  [SOLANA_ERROR__JSON_RPC__SERVER_ERROR_BLOCK_NOT_AVAILABLE]: "$__serverMessage",
  [SOLANA_ERROR__JSON_RPC__SERVER_ERROR_BLOCK_STATUS_NOT_AVAILABLE_YET]: "$__serverMessage",
  [SOLANA_ERROR__JSON_RPC__SERVER_ERROR_EPOCH_REWARDS_PERIOD_ACTIVE]: "Epoch rewards period still active at slot $slot",
  [SOLANA_ERROR__JSON_RPC__SERVER_ERROR_KEY_EXCLUDED_FROM_SECONDARY_INDEX]: "$__serverMessage",
  [SOLANA_ERROR__JSON_RPC__SERVER_ERROR_LONG_TERM_STORAGE_SLOT_SKIPPED]: "$__serverMessage",
  [SOLANA_ERROR__JSON_RPC__SERVER_ERROR_LONG_TERM_STORAGE_UNREACHABLE]: "Failed to query long-term storage; please try again",
  [SOLANA_ERROR__JSON_RPC__SERVER_ERROR_MIN_CONTEXT_SLOT_NOT_REACHED]: "Minimum context slot has not been reached",
  [SOLANA_ERROR__JSON_RPC__SERVER_ERROR_NODE_UNHEALTHY]: "Node is unhealthy; behind by $numSlotsBehind slots",
  [SOLANA_ERROR__JSON_RPC__SERVER_ERROR_NO_SNAPSHOT]: "No snapshot",
  [SOLANA_ERROR__JSON_RPC__SERVER_ERROR_SEND_TRANSACTION_PREFLIGHT_FAILURE]: "Transaction simulation failed",
  [SOLANA_ERROR__JSON_RPC__SERVER_ERROR_SLOT_NOT_EPOCH_BOUNDARY]: "Rewards cannot be found because slot $slot is not the epoch boundary. This may be due to gap in the queried node's local ledger or long-term storage",
  [SOLANA_ERROR__JSON_RPC__SERVER_ERROR_SLOT_SKIPPED]: "$__serverMessage",
  [SOLANA_ERROR__JSON_RPC__SERVER_ERROR_TRANSACTION_HISTORY_NOT_AVAILABLE]: "Transaction history is not available from this node",
  [SOLANA_ERROR__JSON_RPC__SERVER_ERROR_TRANSACTION_PRECOMPILE_VERIFICATION_FAILURE]: "$__serverMessage",
  [SOLANA_ERROR__JSON_RPC__SERVER_ERROR_TRANSACTION_SIGNATURE_LEN_MISMATCH]: "Transaction signature length mismatch",
  [SOLANA_ERROR__JSON_RPC__SERVER_ERROR_TRANSACTION_SIGNATURE_VERIFICATION_FAILURE]: "Transaction signature verification failure",
  [SOLANA_ERROR__JSON_RPC__SERVER_ERROR_UNSUPPORTED_TRANSACTION_VERSION]: "$__serverMessage",
  [SOLANA_ERROR__KEYS__INVALID_KEY_PAIR_BYTE_LENGTH]: "Key pair bytes must be of length 64, got $byteLength.",
  [SOLANA_ERROR__KEYS__INVALID_PRIVATE_KEY_BYTE_LENGTH]: "Expected private key bytes with length 32. Actual length: $actualLength.",
  [SOLANA_ERROR__KEYS__INVALID_SIGNATURE_BYTE_LENGTH]: "Expected base58-encoded signature to decode to a byte array of length 64. Actual length: $actualLength.",
  [SOLANA_ERROR__KEYS__PUBLIC_KEY_MUST_MATCH_PRIVATE_KEY]: "The provided private key does not match the provided public key.",
  [SOLANA_ERROR__KEYS__SIGNATURE_STRING_LENGTH_OUT_OF_RANGE]: "Expected base58-encoded signature string of length in the range [64, 88]. Actual length: $actualLength.",
  [SOLANA_ERROR__LAMPORTS_OUT_OF_RANGE]: "Lamports value must be in the range [0, 2e64-1]",
  [SOLANA_ERROR__MALFORMED_BIGINT_STRING]: "`$value` cannot be parsed as a `BigInt`",
  [SOLANA_ERROR__MALFORMED_JSON_RPC_ERROR]: "$message",
  [SOLANA_ERROR__MALFORMED_NUMBER_STRING]: "`$value` cannot be parsed as a `Number`",
  [SOLANA_ERROR__NONCE_ACCOUNT_NOT_FOUND]: "No nonce account could be found at address `$nonceAccountAddress`",
  [SOLANA_ERROR__OFFCHAIN_MESSAGE__INVALID_APPLICATION_DOMAIN_BYTE_LENGTH]: "Expected base58 encoded application domain to decode to a byte array of length 32. Actual length: $actualLength.",
  [SOLANA_ERROR__OFFCHAIN_MESSAGE__ADDRESSES_CANNOT_SIGN_OFFCHAIN_MESSAGE]: "Attempted to sign an offchain message with an address that is not a signer for it",
  [SOLANA_ERROR__OFFCHAIN_MESSAGE__APPLICATION_DOMAIN_STRING_LENGTH_OUT_OF_RANGE]: "Expected base58-encoded application domain string of length in the range [32, 44]. Actual length: $actualLength.",
  [SOLANA_ERROR__OFFCHAIN_MESSAGE__ENVELOPE_SIGNERS_MISMATCH]: "The signer addresses in this offchain message envelope do not match the list of required signers in the message preamble. These unexpected signers were present in the envelope: `[$unexpectedSigners]`. These required signers were missing from the envelope `[$missingSigners]`.",
  [SOLANA_ERROR__OFFCHAIN_MESSAGE__MAXIMUM_LENGTH_EXCEEDED]: "The message body provided has a byte-length of $actualBytes. The maximum allowable byte-length is $maxBytes",
  [SOLANA_ERROR__OFFCHAIN_MESSAGE__MESSAGE_FORMAT_MISMATCH]: "Expected message format $expectedMessageFormat, got $actualMessageFormat",
  [SOLANA_ERROR__OFFCHAIN_MESSAGE__MESSAGE_LENGTH_MISMATCH]: "The message length specified in the message preamble is $specifiedLength bytes. The actual length of the message is $actualLength bytes.",
  [SOLANA_ERROR__OFFCHAIN_MESSAGE__MESSAGE_MUST_BE_NON_EMPTY]: "Offchain message content must be non-empty",
  [SOLANA_ERROR__OFFCHAIN_MESSAGE__NUM_REQUIRED_SIGNERS_CANNOT_BE_ZERO]: "Offchain message must specify the address of at least one required signer",
  [SOLANA_ERROR__OFFCHAIN_MESSAGE__NUM_ENVELOPE_SIGNATURES_CANNOT_BE_ZERO]: "Offchain message envelope must reserve space for at least one signature",
  [SOLANA_ERROR__OFFCHAIN_MESSAGE__NUM_SIGNATURES_MISMATCH]: "The offchain message preamble specifies $numRequiredSignatures required signature(s), got $signaturesLength.",
  [SOLANA_ERROR__OFFCHAIN_MESSAGE__SIGNATORIES_MUST_BE_SORTED]: "The signatories of this offchain message must be listed in lexicographical order",
  [SOLANA_ERROR__OFFCHAIN_MESSAGE__SIGNATORIES_MUST_BE_UNIQUE]: "An address must be listed no more than once among the signatories of an offchain message",
  [SOLANA_ERROR__OFFCHAIN_MESSAGE__SIGNATURES_MISSING]: "Offchain message is missing signatures for addresses: $addresses.",
  [SOLANA_ERROR__OFFCHAIN_MESSAGE__SIGNATURE_VERIFICATION_FAILURE]: "Offchain message signature verification failed. Signature mismatch for required signatories [$signatoriesWithInvalidSignatures]. Missing signatures for signatories [$signatoriesWithMissingSignatures]",
  [SOLANA_ERROR__OFFCHAIN_MESSAGE__RESTRICTED_ASCII_BODY_CHARACTER_OUT_OF_RANGE]: "The message body provided contains characters whose codes fall outside the allowed range. In order to ensure clear-signing compatiblity with hardware wallets, the message may only contain line feeds and characters in the range [\\x20-\\x7e].",
  [SOLANA_ERROR__OFFCHAIN_MESSAGE__UNEXPECTED_VERSION]: "Expected offchain message version $expectedVersion. Got $actualVersion.",
  [SOLANA_ERROR__OFFCHAIN_MESSAGE__VERSION_NUMBER_NOT_SUPPORTED]: "This version of Kit does not support decoding offchain messages with version $unsupportedVersion. The current max supported version is 0.",
  [SOLANA_ERROR__PROGRAM_CLIENTS__FAILED_TO_IDENTIFY_ACCOUNT]: "The provided account could not be identified as an account from the $programName program.",
  [SOLANA_ERROR__PROGRAM_CLIENTS__FAILED_TO_IDENTIFY_INSTRUCTION]: "The provided instruction could not be identified as an instruction from the $programName program.",
  [SOLANA_ERROR__PROGRAM_CLIENTS__INSUFFICIENT_ACCOUNT_METAS]: "The provided instruction is missing some accounts. Expected at least $expectedAccountMetas account(s), got $actualAccountMetas.",
  [SOLANA_ERROR__PROGRAM_CLIENTS__RESOLVED_INSTRUCTION_INPUT_MUST_BE_NON_NULL]: "Expected resolved instruction input '$inputName' to be non-null.",
  [SOLANA_ERROR__PROGRAM_CLIENTS__UNEXPECTED_RESOLVED_INSTRUCTION_INPUT_TYPE]: "Expected resolved instruction input '$inputName' to be of type `$expectedType`.",
  [SOLANA_ERROR__PROGRAM_CLIENTS__UNRECOGNIZED_ACCOUNT_TYPE]: "Unrecognized account type '$accountType' for the $programName program.",
  [SOLANA_ERROR__PROGRAM_CLIENTS__UNRECOGNIZED_INSTRUCTION_TYPE]: "Unrecognized instruction type '$instructionType' for the $programName program.",
  [SOLANA_ERROR__RPC_SUBSCRIPTIONS__CANNOT_CREATE_SUBSCRIPTION_PLAN]: "The notification name must end in 'Notifications' and the API must supply a subscription plan creator function for the notification '$notificationName'.",
  [SOLANA_ERROR__RPC_SUBSCRIPTIONS__CHANNEL_CLOSED_BEFORE_MESSAGE_BUFFERED]: "WebSocket was closed before payload could be added to the send buffer",
  [SOLANA_ERROR__RPC_SUBSCRIPTIONS__CHANNEL_CONNECTION_CLOSED]: "WebSocket connection closed",
  [SOLANA_ERROR__RPC_SUBSCRIPTIONS__CHANNEL_FAILED_TO_CONNECT]: "WebSocket failed to connect",
  [SOLANA_ERROR__RPC_SUBSCRIPTIONS__EXPECTED_SERVER_SUBSCRIPTION_ID]: "Failed to obtain a subscription id from the server",
  [SOLANA_ERROR__RPC__API_PLAN_MISSING_FOR_RPC_METHOD]: "Could not find an API plan for RPC method: `$method`",
  [SOLANA_ERROR__RPC__INTEGER_OVERFLOW]: "The $argumentLabel argument to the `$methodName` RPC method$optionalPathLabel was `$value`. This number is unsafe for use with the Solana JSON-RPC because it exceeds `Number.MAX_SAFE_INTEGER`.",
  [SOLANA_ERROR__RPC__TRANSPORT_HTTP_ERROR]: "HTTP error ($statusCode): $message",
  [SOLANA_ERROR__RPC__TRANSPORT_HTTP_HEADER_FORBIDDEN]: "HTTP header(s) forbidden: $headers. Learn more at https://developer.mozilla.org/en-US/docs/Glossary/Forbidden_header_name.",
  [SOLANA_ERROR__SIGNER__ADDRESS_CANNOT_HAVE_MULTIPLE_SIGNERS]: "Multiple distinct signers were identified for address `$address`. Please ensure that you are using the same signer instance for each address.",
  [SOLANA_ERROR__SIGNER__EXPECTED_KEY_PAIR_SIGNER]: "The provided value does not implement the `KeyPairSigner` interface",
  [SOLANA_ERROR__SIGNER__EXPECTED_MESSAGE_MODIFYING_SIGNER]: "The provided value does not implement the `MessageModifyingSigner` interface",
  [SOLANA_ERROR__SIGNER__EXPECTED_MESSAGE_PARTIAL_SIGNER]: "The provided value does not implement the `MessagePartialSigner` interface",
  [SOLANA_ERROR__SIGNER__EXPECTED_MESSAGE_SIGNER]: "The provided value does not implement any of the `MessageSigner` interfaces",
  [SOLANA_ERROR__SIGNER__EXPECTED_TRANSACTION_MODIFYING_SIGNER]: "The provided value does not implement the `TransactionModifyingSigner` interface",
  [SOLANA_ERROR__SIGNER__EXPECTED_TRANSACTION_PARTIAL_SIGNER]: "The provided value does not implement the `TransactionPartialSigner` interface",
  [SOLANA_ERROR__SIGNER__EXPECTED_TRANSACTION_SENDING_SIGNER]: "The provided value does not implement the `TransactionSendingSigner` interface",
  [SOLANA_ERROR__SIGNER__EXPECTED_TRANSACTION_SIGNER]: "The provided value does not implement any of the `TransactionSigner` interfaces",
  [SOLANA_ERROR__SIGNER__TRANSACTION_CANNOT_HAVE_MULTIPLE_SENDING_SIGNERS]: "More than one `TransactionSendingSigner` was identified.",
  [SOLANA_ERROR__SIGNER__TRANSACTION_SENDING_SIGNER_MISSING]: "No `TransactionSendingSigner` was identified. Please provide a valid `TransactionWithSingleSendingSigner` transaction.",
  [SOLANA_ERROR__SIGNER__WALLET_MULTISIGN_UNIMPLEMENTED]: "Wallet account signers do not support signing multiple messages/transactions in a single operation",
  [SOLANA_ERROR__SUBTLE_CRYPTO__CANNOT_EXPORT_NON_EXTRACTABLE_KEY]: "Cannot export a non-extractable key.",
  [SOLANA_ERROR__SUBTLE_CRYPTO__DIGEST_UNIMPLEMENTED]: "No digest implementation could be found.",
  [SOLANA_ERROR__SUBTLE_CRYPTO__DISALLOWED_IN_INSECURE_CONTEXT]: "Cryptographic operations are only allowed in secure browser contexts. Read more here: https://developer.mozilla.org/en-US/docs/Web/Security/Secure_Contexts.",
  [SOLANA_ERROR__SUBTLE_CRYPTO__ED25519_ALGORITHM_UNIMPLEMENTED]: "This runtime does not support the generation of Ed25519 key pairs.\n\nInstall @solana/webcrypto-ed25519-polyfill and call its `install` function before generating keys in environments that do not support Ed25519.\n\nFor a list of runtimes that currently support Ed25519 operations, visit https://github.com/WICG/webcrypto-secure-curves/issues/20.",
  [SOLANA_ERROR__SUBTLE_CRYPTO__EXPORT_FUNCTION_UNIMPLEMENTED]: "No signature verification implementation could be found.",
  [SOLANA_ERROR__SUBTLE_CRYPTO__GENERATE_FUNCTION_UNIMPLEMENTED]: "No key generation implementation could be found.",
  [SOLANA_ERROR__SUBTLE_CRYPTO__SIGN_FUNCTION_UNIMPLEMENTED]: "No signing implementation could be found.",
  [SOLANA_ERROR__SUBTLE_CRYPTO__VERIFY_FUNCTION_UNIMPLEMENTED]: "No key export implementation could be found.",
  [SOLANA_ERROR__TIMESTAMP_OUT_OF_RANGE]: "Timestamp value must be in the range [-(2n ** 63n), (2n ** 63n) - 1]. `$value` given",
  [SOLANA_ERROR__TRANSACTION_ERROR__ACCOUNT_BORROW_OUTSTANDING]: "Transaction processing left an account with an outstanding borrowed reference",
  [SOLANA_ERROR__TRANSACTION_ERROR__ACCOUNT_IN_USE]: "Account in use",
  [SOLANA_ERROR__TRANSACTION_ERROR__ACCOUNT_LOADED_TWICE]: "Account loaded twice",
  [SOLANA_ERROR__TRANSACTION_ERROR__ACCOUNT_NOT_FOUND]: "Attempt to debit an account but found no record of a prior credit.",
  [SOLANA_ERROR__TRANSACTION_ERROR__ADDRESS_LOOKUP_TABLE_NOT_FOUND]: "Transaction loads an address table account that doesn't exist",
  [SOLANA_ERROR__TRANSACTION_ERROR__ALREADY_PROCESSED]: "This transaction has already been processed",
  [SOLANA_ERROR__TRANSACTION_ERROR__BLOCKHASH_NOT_FOUND]: "Blockhash not found",
  [SOLANA_ERROR__TRANSACTION_ERROR__CALL_CHAIN_TOO_DEEP]: "Loader call chain is too deep",
  [SOLANA_ERROR__TRANSACTION_ERROR__CLUSTER_MAINTENANCE]: "Transactions are currently disabled due to cluster maintenance",
  [SOLANA_ERROR__TRANSACTION_ERROR__DUPLICATE_INSTRUCTION]: "Transaction contains a duplicate instruction ($index) that is not allowed",
  [SOLANA_ERROR__TRANSACTION_ERROR__INSUFFICIENT_FUNDS_FOR_FEE]: "Insufficient funds for fee",
  [SOLANA_ERROR__TRANSACTION_ERROR__INSUFFICIENT_FUNDS_FOR_RENT]: "Transaction results in an account ($accountIndex) with insufficient funds for rent",
  [SOLANA_ERROR__TRANSACTION_ERROR__INVALID_ACCOUNT_FOR_FEE]: "This account may not be used to pay transaction fees",
  [SOLANA_ERROR__TRANSACTION_ERROR__INVALID_ACCOUNT_INDEX]: "Transaction contains an invalid account reference",
  [SOLANA_ERROR__TRANSACTION_ERROR__INVALID_ADDRESS_LOOKUP_TABLE_DATA]: "Transaction loads an address table account with invalid data",
  [SOLANA_ERROR__TRANSACTION_ERROR__INVALID_ADDRESS_LOOKUP_TABLE_INDEX]: "Transaction address table lookup uses an invalid index",
  [SOLANA_ERROR__TRANSACTION_ERROR__INVALID_ADDRESS_LOOKUP_TABLE_OWNER]: "Transaction loads an address table account with an invalid owner",
  [SOLANA_ERROR__TRANSACTION_ERROR__INVALID_LOADED_ACCOUNTS_DATA_SIZE_LIMIT]: "LoadedAccountsDataSizeLimit set for transaction must be greater than 0.",
  [SOLANA_ERROR__TRANSACTION_ERROR__INVALID_PROGRAM_FOR_EXECUTION]: "This program may not be used for executing instructions",
  [SOLANA_ERROR__TRANSACTION_ERROR__INVALID_RENT_PAYING_ACCOUNT]: "Transaction leaves an account with a lower balance than rent-exempt minimum",
  [SOLANA_ERROR__TRANSACTION_ERROR__INVALID_WRITABLE_ACCOUNT]: "Transaction loads a writable account that cannot be written",
  [SOLANA_ERROR__TRANSACTION_ERROR__MAX_LOADED_ACCOUNTS_DATA_SIZE_EXCEEDED]: "Transaction exceeded max loaded accounts data size cap",
  [SOLANA_ERROR__TRANSACTION_ERROR__MISSING_SIGNATURE_FOR_FEE]: "Transaction requires a fee but has no signature present",
  [SOLANA_ERROR__TRANSACTION_ERROR__PROGRAM_ACCOUNT_NOT_FOUND]: "Attempt to load a program that does not exist",
  [SOLANA_ERROR__TRANSACTION_ERROR__PROGRAM_EXECUTION_TEMPORARILY_RESTRICTED]: "Execution of the program referenced by account at index $accountIndex is temporarily restricted.",
  [SOLANA_ERROR__TRANSACTION_ERROR__RESANITIZATION_NEEDED]: "ResanitizationNeeded",
  [SOLANA_ERROR__TRANSACTION_ERROR__SANITIZE_FAILURE]: "Transaction failed to sanitize accounts offsets correctly",
  [SOLANA_ERROR__TRANSACTION_ERROR__SIGNATURE_FAILURE]: "Transaction did not pass signature verification",
  [SOLANA_ERROR__TRANSACTION_ERROR__TOO_MANY_ACCOUNT_LOCKS]: "Transaction locked too many accounts",
  [SOLANA_ERROR__TRANSACTION_ERROR__UNBALANCED_TRANSACTION]: "Sum of account balances before and after transaction do not match",
  [SOLANA_ERROR__TRANSACTION_ERROR__UNKNOWN]: "The transaction failed with the error `$errorName`",
  [SOLANA_ERROR__TRANSACTION_ERROR__UNSUPPORTED_VERSION]: "Transaction version is unsupported",
  [SOLANA_ERROR__TRANSACTION_ERROR__WOULD_EXCEED_ACCOUNT_DATA_BLOCK_LIMIT]: "Transaction would exceed account data limit within the block",
  [SOLANA_ERROR__TRANSACTION_ERROR__WOULD_EXCEED_ACCOUNT_DATA_TOTAL_LIMIT]: "Transaction would exceed total account data limit",
  [SOLANA_ERROR__TRANSACTION_ERROR__WOULD_EXCEED_MAX_ACCOUNT_COST_LIMIT]: "Transaction would exceed max account limit within the block",
  [SOLANA_ERROR__TRANSACTION_ERROR__WOULD_EXCEED_MAX_BLOCK_COST_LIMIT]: "Transaction would exceed max Block Cost Limit",
  [SOLANA_ERROR__TRANSACTION_ERROR__WOULD_EXCEED_MAX_VOTE_COST_LIMIT]: "Transaction would exceed max Vote Cost Limit",
  [SOLANA_ERROR__TRANSACTION__ADDRESSES_CANNOT_SIGN_TRANSACTION]: "Attempted to sign a transaction with an address that is not a signer for it",
  [SOLANA_ERROR__TRANSACTION__ADDRESS_MISSING]: "Transaction is missing an address at index: $index.",
  [SOLANA_ERROR__TRANSACTION__CANNOT_ENCODE_WITH_EMPTY_SIGNATURES]: "Transaction has no expected signers therefore it cannot be encoded",
  [SOLANA_ERROR__TRANSACTION__EXCEEDS_SIZE_LIMIT]: "Transaction size $transactionSize exceeds limit of $transactionSizeLimit bytes",
  [SOLANA_ERROR__TRANSACTION__EXPECTED_BLOCKHASH_LIFETIME]: "Transaction does not have a blockhash lifetime",
  [SOLANA_ERROR__TRANSACTION__EXPECTED_NONCE_LIFETIME]: "Transaction is not a durable nonce transaction",
  [SOLANA_ERROR__TRANSACTION__FAILED_TO_DECOMPILE_ADDRESS_LOOKUP_TABLE_CONTENTS_MISSING]: "Contents of these address lookup tables unknown: $lookupTableAddresses",
  [SOLANA_ERROR__TRANSACTION__FAILED_TO_DECOMPILE_ADDRESS_LOOKUP_TABLE_INDEX_OUT_OF_RANGE]: "Lookup of address at index $highestRequestedIndex failed for lookup table `$lookupTableAddress`. Highest known index is $highestKnownIndex. The lookup table may have been extended since its contents were retrieved",
  [SOLANA_ERROR__TRANSACTION__FAILED_TO_DECOMPILE_FEE_PAYER_MISSING]: "No fee payer set in CompiledTransaction",
  [SOLANA_ERROR__TRANSACTION__FAILED_TO_DECOMPILE_INSTRUCTION_PROGRAM_ADDRESS_NOT_FOUND]: "Could not find program address at index $index",
  [SOLANA_ERROR__TRANSACTION__FAILED_TO_ESTIMATE_COMPUTE_LIMIT]: "Failed to estimate the compute unit consumption for this transaction message. This is likely because simulating the transaction failed. Inspect the `cause` property of this error to learn more",
  [SOLANA_ERROR__TRANSACTION__FAILED_WHEN_SIMULATING_TO_ESTIMATE_COMPUTE_LIMIT]: "Transaction failed when it was simulated in order to estimate the compute unit consumption. The compute unit estimate provided is for a transaction that failed when simulated and may not be representative of the compute units this transaction would consume if successful. Inspect the `cause` property of this error to learn more",
  [SOLANA_ERROR__TRANSACTION__FEE_PAYER_MISSING]: "Transaction is missing a fee payer.",
  [SOLANA_ERROR__TRANSACTION__FEE_PAYER_SIGNATURE_MISSING]: "Could not determine this transaction's signature. Make sure that the transaction has been signed by its fee payer.",
  [SOLANA_ERROR__TRANSACTION__INVALID_NONCE_TRANSACTION_FIRST_INSTRUCTION_MUST_BE_ADVANCE_NONCE]: "Transaction first instruction is not advance nonce account instruction.",
  [SOLANA_ERROR__TRANSACTION__INVALID_NONCE_TRANSACTION_INSTRUCTIONS_MISSING]: "Transaction with no instructions cannot be durable nonce transaction.",
  [SOLANA_ERROR__TRANSACTION__INVOKED_PROGRAMS_CANNOT_PAY_FEES]: "This transaction includes an address (`$programAddress`) which is both invoked and set as the fee payer. Program addresses may not pay fees",
  [SOLANA_ERROR__TRANSACTION__INVOKED_PROGRAMS_MUST_NOT_BE_WRITABLE]: "This transaction includes an address (`$programAddress`) which is both invoked and marked writable. Program addresses may not be writable",
  [SOLANA_ERROR__TRANSACTION__MESSAGE_SIGNATURES_MISMATCH]: "The transaction message expected the transaction to have $numRequiredSignatures signatures, got $signaturesLength.",
  [SOLANA_ERROR__TRANSACTION__SIGNATURES_MISSING]: "Transaction is missing signatures for addresses: $addresses.",
  [SOLANA_ERROR__TRANSACTION__VERSION_NUMBER_OUT_OF_RANGE]: "Transaction version must be in the range [0, 127]. `$actualVersion` given",
  [SOLANA_ERROR__TRANSACTION__VERSION_NUMBER_NOT_SUPPORTED]: "This version of Kit does not support decoding transactions with version $unsupportedVersion. The current max supported version is 0.",
  [SOLANA_ERROR__TRANSACTION__NONCE_ACCOUNT_CANNOT_BE_IN_LOOKUP_TABLE]: "The transaction has a durable nonce lifetime (with nonce `$nonce`), but the nonce account address is in a lookup table. The lifetime constraint cannot be constructed without fetching the lookup tables for the transaction.",
  [SOLANA_ERROR__TRANSACTION__MALFORMED_MESSAGE_BYTES]: "Transaction message bytes are malformed: $messageBytes"
};
var START_INDEX = "i";
var TYPE = "t";
function getHumanReadableErrorMessage(code, context = {}) {
  const messageFormatString = SolanaErrorMessages[code];
  if (messageFormatString.length === 0) {
    return "";
  }
  let state;
  function commitStateUpTo(endIndex) {
    if (state[TYPE] === 2) {
      const variableName = messageFormatString.slice(state[START_INDEX] + 1, endIndex);
      fragments.push(
        variableName in context ? (
          // eslint-disable-next-line @typescript-eslint/restrict-template-expressions
          `${context[variableName]}`
        ) : `$${variableName}`
      );
    } else if (state[TYPE] === 1) {
      fragments.push(messageFormatString.slice(state[START_INDEX], endIndex));
    }
  }
  const fragments = [];
  messageFormatString.split("").forEach((char, ii) => {
    if (ii === 0) {
      state = {
        [START_INDEX]: 0,
        [TYPE]: messageFormatString[0] === "\\" ? 0 : messageFormatString[0] === "$" ? 2 : 1
        /* Text */
      };
      return;
    }
    let nextState;
    switch (state[TYPE]) {
      case 0:
        nextState = {
          [START_INDEX]: ii,
          [TYPE]: 1
          /* Text */
        };
        break;
      case 1:
        if (char === "\\") {
          nextState = {
            [START_INDEX]: ii,
            [TYPE]: 0
            /* EscapeSequence */
          };
        } else if (char === "$") {
          nextState = {
            [START_INDEX]: ii,
            [TYPE]: 2
            /* Variable */
          };
        }
        break;
      case 2:
        if (char === "\\") {
          nextState = {
            [START_INDEX]: ii,
            [TYPE]: 0
            /* EscapeSequence */
          };
        } else if (char === "$") {
          nextState = {
            [START_INDEX]: ii,
            [TYPE]: 2
            /* Variable */
          };
        } else if (!char.match(/\w/)) {
          nextState = {
            [START_INDEX]: ii,
            [TYPE]: 1
            /* Text */
          };
        }
        break;
    }
    if (nextState) {
      if (state !== nextState) {
        commitStateUpTo(ii);
      }
      state = nextState;
    }
  });
  commitStateUpTo();
  return fragments.join("");
}
function getErrorMessage(code, context = {}) {
  if (process.env.NODE_ENV !== "production") {
    return getHumanReadableErrorMessage(code, context);
  } else {
    let decodingAdviceMessage = `Solana error #${code}; Decode this error by running \`npx @solana/errors decode -- ${code}`;
    if (Object.keys(context).length) {
      decodingAdviceMessage += ` '${encodeContextObject(context)}'`;
    }
    return `${decodingAdviceMessage}\``;
  }
}
function isSolanaError(e5, code) {
  const isSolanaError2 = e5 instanceof Error && e5.name === "SolanaError";
  if (isSolanaError2) {
    if (code !== void 0) {
      return e5.context.__code === code;
    }
    return true;
  }
  return false;
}
var SolanaError = class extends Error {
  /**
   * Indicates the root cause of this {@link SolanaError}, if any.
   *
   * For example, a transaction error might have an instruction error as its root cause. In this
   * case, you will be able to access the instruction error on the transaction error as `cause`.
   */
  cause = this.cause;
  /**
   * Contains context that can assist in understanding or recovering from a {@link SolanaError}.
   */
  context;
  constructor(...[code, contextAndErrorOptions]) {
    let context;
    let errorOptions;
    if (contextAndErrorOptions) {
      Object.entries(Object.getOwnPropertyDescriptors(contextAndErrorOptions)).forEach(([name, descriptor]) => {
        if (name === "cause") {
          errorOptions = { cause: descriptor.value };
        } else {
          if (context === void 0) {
            context = {
              __code: code
            };
          }
          Object.defineProperty(context, name, descriptor);
        }
      });
    }
    const message = getErrorMessage(code, context);
    super(message, errorOptions);
    this.context = Object.freeze(
      context === void 0 ? {
        __code: code
      } : context
    );
    this.name = "SolanaError";
  }
};
function safeCaptureStackTrace(...args) {
  if ("captureStackTrace" in Error && typeof Error.captureStackTrace === "function") {
    Error.captureStackTrace(...args);
  }
}
function getSolanaErrorFromRpcError({ errorCodeBaseOffset, getErrorContext, orderedErrorNames, rpcEnumError }, constructorOpt) {
  let rpcErrorName;
  let rpcErrorContext;
  if (typeof rpcEnumError === "string") {
    rpcErrorName = rpcEnumError;
  } else {
    rpcErrorName = Object.keys(rpcEnumError)[0];
    rpcErrorContext = rpcEnumError[rpcErrorName];
  }
  const codeOffset = orderedErrorNames.indexOf(rpcErrorName);
  const errorCode = errorCodeBaseOffset + codeOffset;
  const errorContext = getErrorContext(errorCode, rpcErrorName, rpcErrorContext);
  const err = new SolanaError(errorCode, errorContext);
  safeCaptureStackTrace(err, constructorOpt);
  return err;
}
var ORDERED_ERROR_NAMES = [
  // Keep synced with RPC source: https://github.com/anza-xyz/solana-sdk/blob/master/instruction-error/src/lib.rs
  // If this list ever gets too large, consider implementing a compression strategy like this:
  // https://gist.github.com/steveluscher/aaa7cbbb5433b1197983908a40860c47
  "GenericError",
  "InvalidArgument",
  "InvalidInstructionData",
  "InvalidAccountData",
  "AccountDataTooSmall",
  "InsufficientFunds",
  "IncorrectProgramId",
  "MissingRequiredSignature",
  "AccountAlreadyInitialized",
  "UninitializedAccount",
  "UnbalancedInstruction",
  "ModifiedProgramId",
  "ExternalAccountLamportSpend",
  "ExternalAccountDataModified",
  "ReadonlyLamportChange",
  "ReadonlyDataModified",
  "DuplicateAccountIndex",
  "ExecutableModified",
  "RentEpochModified",
  "NotEnoughAccountKeys",
  "AccountDataSizeChanged",
  "AccountNotExecutable",
  "AccountBorrowFailed",
  "AccountBorrowOutstanding",
  "DuplicateAccountOutOfSync",
  "Custom",
  "InvalidError",
  "ExecutableDataModified",
  "ExecutableLamportChange",
  "ExecutableAccountNotRentExempt",
  "UnsupportedProgramId",
  "CallDepth",
  "MissingAccount",
  "ReentrancyNotAllowed",
  "MaxSeedLengthExceeded",
  "InvalidSeeds",
  "InvalidRealloc",
  "ComputationalBudgetExceeded",
  "PrivilegeEscalation",
  "ProgramEnvironmentSetupFailure",
  "ProgramFailedToComplete",
  "ProgramFailedToCompile",
  "Immutable",
  "IncorrectAuthority",
  "BorshIoError",
  "AccountNotRentExempt",
  "InvalidAccountOwner",
  "ArithmeticOverflow",
  "UnsupportedSysvar",
  "IllegalOwner",
  "MaxAccountsDataAllocationsExceeded",
  "MaxAccountsExceeded",
  "MaxInstructionTraceLengthExceeded",
  "BuiltinProgramsMustConsumeComputeUnits"
];
function getSolanaErrorFromInstructionError(index, instructionError) {
  const numberIndex = Number(index);
  return getSolanaErrorFromRpcError(
    {
      errorCodeBaseOffset: 4615001,
      getErrorContext(errorCode, rpcErrorName, rpcErrorContext) {
        if (errorCode === SOLANA_ERROR__INSTRUCTION_ERROR__UNKNOWN) {
          return {
            errorName: rpcErrorName,
            index: numberIndex,
            ...rpcErrorContext !== void 0 ? { instructionErrorContext: rpcErrorContext } : null
          };
        } else if (errorCode === SOLANA_ERROR__INSTRUCTION_ERROR__CUSTOM) {
          return {
            code: Number(rpcErrorContext),
            index: numberIndex
          };
        }
        return { index: numberIndex };
      },
      orderedErrorNames: ORDERED_ERROR_NAMES,
      rpcEnumError: instructionError
    },
    getSolanaErrorFromInstructionError
  );
}
var ORDERED_ERROR_NAMES2 = [
  // Keep synced with RPC source: https://github.com/anza-xyz/agave/blob/master/sdk/src/transaction/error.rs
  // If this list ever gets too large, consider implementing a compression strategy like this:
  // https://gist.github.com/steveluscher/aaa7cbbb5433b1197983908a40860c47
  "AccountInUse",
  "AccountLoadedTwice",
  "AccountNotFound",
  "ProgramAccountNotFound",
  "InsufficientFundsForFee",
  "InvalidAccountForFee",
  "AlreadyProcessed",
  "BlockhashNotFound",
  // `InstructionError` intentionally omitted; delegated to `getSolanaErrorFromInstructionError`
  "CallChainTooDeep",
  "MissingSignatureForFee",
  "InvalidAccountIndex",
  "SignatureFailure",
  "InvalidProgramForExecution",
  "SanitizeFailure",
  "ClusterMaintenance",
  "AccountBorrowOutstanding",
  "WouldExceedMaxBlockCostLimit",
  "UnsupportedVersion",
  "InvalidWritableAccount",
  "WouldExceedMaxAccountCostLimit",
  "WouldExceedAccountDataBlockLimit",
  "TooManyAccountLocks",
  "AddressLookupTableNotFound",
  "InvalidAddressLookupTableOwner",
  "InvalidAddressLookupTableData",
  "InvalidAddressLookupTableIndex",
  "InvalidRentPayingAccount",
  "WouldExceedMaxVoteCostLimit",
  "WouldExceedAccountDataTotalLimit",
  "DuplicateInstruction",
  "InsufficientFundsForRent",
  "MaxLoadedAccountsDataSizeExceeded",
  "InvalidLoadedAccountsDataSizeLimit",
  "ResanitizationNeeded",
  "ProgramExecutionTemporarilyRestricted",
  "UnbalancedTransaction"
];
function getSolanaErrorFromTransactionError(transactionError) {
  if (typeof transactionError === "object" && "InstructionError" in transactionError) {
    return getSolanaErrorFromInstructionError(
      ...transactionError.InstructionError
    );
  }
  return getSolanaErrorFromRpcError(
    {
      errorCodeBaseOffset: 7050001,
      getErrorContext(errorCode, rpcErrorName, rpcErrorContext) {
        if (errorCode === SOLANA_ERROR__TRANSACTION_ERROR__UNKNOWN) {
          return {
            errorName: rpcErrorName,
            ...rpcErrorContext !== void 0 ? { transactionErrorContext: rpcErrorContext } : null
          };
        } else if (errorCode === SOLANA_ERROR__TRANSACTION_ERROR__DUPLICATE_INSTRUCTION) {
          return {
            index: Number(rpcErrorContext)
          };
        } else if (errorCode === SOLANA_ERROR__TRANSACTION_ERROR__INSUFFICIENT_FUNDS_FOR_RENT || errorCode === SOLANA_ERROR__TRANSACTION_ERROR__PROGRAM_EXECUTION_TEMPORARILY_RESTRICTED) {
          return {
            accountIndex: Number(rpcErrorContext.account_index)
          };
        }
      },
      orderedErrorNames: ORDERED_ERROR_NAMES2,
      rpcEnumError: transactionError
    },
    getSolanaErrorFromTransactionError
  );
}
function getSolanaErrorFromJsonRpcError(putativeErrorResponse) {
  let out;
  if (isRpcErrorResponse(putativeErrorResponse)) {
    const { code: rawCode, data, message } = putativeErrorResponse;
    const code = Number(rawCode);
    if (code === SOLANA_ERROR__JSON_RPC__SERVER_ERROR_SEND_TRANSACTION_PREFLIGHT_FAILURE) {
      const { err, ...preflightErrorContext } = data;
      const causeObject = err ? { cause: getSolanaErrorFromTransactionError(err) } : null;
      out = new SolanaError(SOLANA_ERROR__JSON_RPC__SERVER_ERROR_SEND_TRANSACTION_PREFLIGHT_FAILURE, {
        ...preflightErrorContext,
        ...causeObject
      });
    } else {
      let errorContext;
      switch (code) {
        case SOLANA_ERROR__JSON_RPC__INTERNAL_ERROR:
        case SOLANA_ERROR__JSON_RPC__INVALID_PARAMS:
        case SOLANA_ERROR__JSON_RPC__INVALID_REQUEST:
        case SOLANA_ERROR__JSON_RPC__METHOD_NOT_FOUND:
        case SOLANA_ERROR__JSON_RPC__PARSE_ERROR:
        case SOLANA_ERROR__JSON_RPC__SCAN_ERROR:
        case SOLANA_ERROR__JSON_RPC__SERVER_ERROR_BLOCK_CLEANED_UP:
        case SOLANA_ERROR__JSON_RPC__SERVER_ERROR_BLOCK_NOT_AVAILABLE:
        case SOLANA_ERROR__JSON_RPC__SERVER_ERROR_BLOCK_STATUS_NOT_AVAILABLE_YET:
        case SOLANA_ERROR__JSON_RPC__SERVER_ERROR_KEY_EXCLUDED_FROM_SECONDARY_INDEX:
        case SOLANA_ERROR__JSON_RPC__SERVER_ERROR_LONG_TERM_STORAGE_SLOT_SKIPPED:
        case SOLANA_ERROR__JSON_RPC__SERVER_ERROR_SLOT_SKIPPED:
        case SOLANA_ERROR__JSON_RPC__SERVER_ERROR_TRANSACTION_PRECOMPILE_VERIFICATION_FAILURE:
        case SOLANA_ERROR__JSON_RPC__SERVER_ERROR_UNSUPPORTED_TRANSACTION_VERSION:
          errorContext = { __serverMessage: message };
          break;
        default:
          if (typeof data === "object" && !Array.isArray(data)) {
            errorContext = data;
          }
      }
      out = new SolanaError(code, errorContext);
    }
  } else {
    const message = typeof putativeErrorResponse === "object" && putativeErrorResponse !== null && "message" in putativeErrorResponse && typeof putativeErrorResponse.message === "string" ? putativeErrorResponse.message : "Malformed JSON-RPC error with no message attribute";
    out = new SolanaError(SOLANA_ERROR__MALFORMED_JSON_RPC_ERROR, { error: putativeErrorResponse, message });
  }
  safeCaptureStackTrace(out, getSolanaErrorFromJsonRpcError);
  return out;
}
function isRpcErrorResponse(value) {
  return typeof value === "object" && value !== null && "code" in value && "message" in value && (typeof value.code === "number" || typeof value.code === "bigint") && typeof value.message === "string";
}

// node_modules/@solana/codecs-strings/dist/index.node.mjs
init_define_BUNDLED_UI();

// node_modules/@solana/codecs-core/dist/index.node.mjs
init_define_BUNDLED_UI();
function padBytes(bytes2, length) {
  if (bytes2.length >= length) return bytes2;
  const paddedBytes = new Uint8Array(length).fill(0);
  paddedBytes.set(bytes2);
  return paddedBytes;
}
var fixBytes = (bytes2, length) => padBytes(bytes2.length <= length ? bytes2 : bytes2.slice(0, length), length);
function bytesEqual(bytes1, bytes2) {
  return bytes1.length === bytes2.length && bytes1.every((value, index) => value === bytes2[index]);
}
function getEncodedSize(value, encoder) {
  return "fixedSize" in encoder ? encoder.fixedSize : encoder.getSizeFromValue(value);
}
function createEncoder(encoder) {
  return Object.freeze({
    ...encoder,
    encode: (value) => {
      const bytes2 = new Uint8Array(getEncodedSize(value, encoder));
      encoder.write(value, bytes2, 0);
      return bytes2;
    }
  });
}
function createDecoder(decoder) {
  return Object.freeze({
    ...decoder,
    decode: (bytes2, offset = 0) => decoder.read(bytes2, offset)[0]
  });
}
function isFixedSize(codec) {
  return "fixedSize" in codec && typeof codec.fixedSize === "number";
}
function isVariableSize(codec) {
  return !isFixedSize(codec);
}
function combineCodec(encoder, decoder) {
  if (isFixedSize(encoder) !== isFixedSize(decoder)) {
    throw new SolanaError(SOLANA_ERROR__CODECS__ENCODER_DECODER_SIZE_COMPATIBILITY_MISMATCH);
  }
  if (isFixedSize(encoder) && isFixedSize(decoder) && encoder.fixedSize !== decoder.fixedSize) {
    throw new SolanaError(SOLANA_ERROR__CODECS__ENCODER_DECODER_FIXED_SIZE_MISMATCH, {
      decoderFixedSize: decoder.fixedSize,
      encoderFixedSize: encoder.fixedSize
    });
  }
  if (!isFixedSize(encoder) && !isFixedSize(decoder) && encoder.maxSize !== decoder.maxSize) {
    throw new SolanaError(SOLANA_ERROR__CODECS__ENCODER_DECODER_MAX_SIZE_MISMATCH, {
      decoderMaxSize: decoder.maxSize,
      encoderMaxSize: encoder.maxSize
    });
  }
  return {
    ...decoder,
    ...encoder,
    decode: decoder.decode,
    encode: encoder.encode,
    read: decoder.read,
    write: encoder.write
  };
}
function assertByteArrayHasEnoughBytesForCodec(codecDescription, expected, bytes2, offset = 0) {
  const bytesLength = bytes2.length - offset;
  if (bytesLength < expected) {
    throw new SolanaError(SOLANA_ERROR__CODECS__INVALID_BYTE_LENGTH, {
      bytesLength,
      codecDescription,
      expected
    });
  }
}
function addEncoderSizePrefix(encoder, prefix) {
  const write = ((value, bytes2, offset) => {
    const encoderBytes = encoder.encode(value);
    offset = prefix.write(encoderBytes.length, bytes2, offset);
    bytes2.set(encoderBytes, offset);
    return offset + encoderBytes.length;
  });
  if (isFixedSize(prefix) && isFixedSize(encoder)) {
    return createEncoder({ ...encoder, fixedSize: prefix.fixedSize + encoder.fixedSize, write });
  }
  const prefixMaxSize = isFixedSize(prefix) ? prefix.fixedSize : prefix.maxSize ?? null;
  const encoderMaxSize = isFixedSize(encoder) ? encoder.fixedSize : encoder.maxSize ?? null;
  const maxSize2 = prefixMaxSize !== null && encoderMaxSize !== null ? prefixMaxSize + encoderMaxSize : null;
  return createEncoder({
    ...encoder,
    ...maxSize2 !== null ? { maxSize: maxSize2 } : {},
    getSizeFromValue: (value) => {
      const encoderSize = getEncodedSize(value, encoder);
      return getEncodedSize(encoderSize, prefix) + encoderSize;
    },
    write
  });
}
function toArrayBuffer(bytes2, offset, length) {
  const bytesOffset = bytes2.byteOffset + (offset ?? 0);
  const bytesLength = length ?? bytes2.byteLength;
  let buffer;
  if (typeof SharedArrayBuffer === "undefined") {
    buffer = bytes2.buffer;
  } else if (bytes2.buffer instanceof SharedArrayBuffer) {
    buffer = new ArrayBuffer(bytes2.length);
    new Uint8Array(buffer).set(new Uint8Array(bytes2));
  } else {
    buffer = bytes2.buffer;
  }
  return (bytesOffset === 0 || bytesOffset === -bytes2.byteLength) && bytesLength === bytes2.byteLength ? buffer : buffer.slice(bytesOffset, bytesOffset + bytesLength);
}
function fixEncoderSize(encoder, fixedBytes) {
  return createEncoder({
    fixedSize: fixedBytes,
    write: (value, bytes2, offset) => {
      const variableByteArray = encoder.encode(value);
      const fixedByteArray = variableByteArray.length > fixedBytes ? variableByteArray.slice(0, fixedBytes) : variableByteArray;
      bytes2.set(fixedByteArray, offset);
      return offset + fixedBytes;
    }
  });
}
function fixDecoderSize(decoder, fixedBytes) {
  return createDecoder({
    fixedSize: fixedBytes,
    read: (bytes2, offset) => {
      assertByteArrayHasEnoughBytesForCodec("fixCodecSize", fixedBytes, bytes2, offset);
      if (offset > 0 || bytes2.length > fixedBytes) {
        bytes2 = bytes2.slice(offset, offset + fixedBytes);
      }
      if (isFixedSize(decoder)) {
        bytes2 = fixBytes(bytes2, decoder.fixedSize);
      }
      const [value] = decoder.read(bytes2, 0);
      return [value, offset + fixedBytes];
    }
  });
}
function transformEncoder(encoder, unmap) {
  return createEncoder({
    ...isVariableSize(encoder) ? { ...encoder, getSizeFromValue: (value) => encoder.getSizeFromValue(unmap(value)) } : encoder,
    write: (value, bytes2, offset) => encoder.write(unmap(value), bytes2, offset)
  });
}

// node_modules/@solana/codecs-strings/dist/index.node.mjs
function assertValidBaseString(alphabet4, testValue, givenValue = testValue) {
  if (!testValue.match(new RegExp(`^[${alphabet4}]*$`))) {
    throw new SolanaError(SOLANA_ERROR__CODECS__INVALID_STRING_FOR_BASE, {
      alphabet: alphabet4,
      base: alphabet4.length,
      value: givenValue
    });
  }
}
var getBaseXEncoder = (alphabet4) => {
  return createEncoder({
    getSizeFromValue: (value) => {
      const [leadingZeroes, tailChars] = partitionLeadingZeroes(value, alphabet4[0]);
      if (!tailChars) return value.length;
      const base10Number = getBigIntFromBaseX(tailChars, alphabet4);
      return leadingZeroes.length + Math.ceil(base10Number.toString(16).length / 2);
    },
    write(value, bytes2, offset) {
      assertValidBaseString(alphabet4, value);
      if (value === "") return offset;
      const [leadingZeroes, tailChars] = partitionLeadingZeroes(value, alphabet4[0]);
      if (!tailChars) {
        bytes2.set(new Uint8Array(leadingZeroes.length).fill(0), offset);
        return offset + leadingZeroes.length;
      }
      let base10Number = getBigIntFromBaseX(tailChars, alphabet4);
      const tailBytes = [];
      while (base10Number > 0n) {
        tailBytes.unshift(Number(base10Number % 256n));
        base10Number /= 256n;
      }
      const bytesToAdd = [...Array(leadingZeroes.length).fill(0), ...tailBytes];
      bytes2.set(bytesToAdd, offset);
      return offset + bytesToAdd.length;
    }
  });
};
var getBaseXDecoder = (alphabet4) => {
  return createDecoder({
    read(rawBytes, offset) {
      const bytes2 = offset === 0 ? rawBytes : rawBytes.slice(offset);
      if (bytes2.length === 0) return ["", 0];
      let trailIndex = bytes2.findIndex((n) => n !== 0);
      trailIndex = trailIndex === -1 ? bytes2.length : trailIndex;
      const leadingZeroes = alphabet4[0].repeat(trailIndex);
      if (trailIndex === bytes2.length) return [leadingZeroes, rawBytes.length];
      const base10Number = bytes2.slice(trailIndex).reduce((sum, byte) => sum * 256n + BigInt(byte), 0n);
      const tailChars = getBaseXFromBigInt(base10Number, alphabet4);
      return [leadingZeroes + tailChars, rawBytes.length];
    }
  });
};
function partitionLeadingZeroes(value, zeroCharacter) {
  const [leadingZeros, tailChars] = value.split(new RegExp(`((?!${zeroCharacter}).*)`));
  return [leadingZeros, tailChars];
}
function getBigIntFromBaseX(value, alphabet4) {
  const base = BigInt(alphabet4.length);
  let sum = 0n;
  for (const char of value) {
    sum *= base;
    sum += BigInt(alphabet4.indexOf(char));
  }
  return sum;
}
function getBaseXFromBigInt(value, alphabet4) {
  const base = BigInt(alphabet4.length);
  const tailChars = [];
  while (value > 0n) {
    tailChars.unshift(alphabet4[Number(value % base)]);
    value /= base;
  }
  return tailChars.join("");
}
var alphabet2 = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";
var getBase58Encoder = () => getBaseXEncoder(alphabet2);
var getBase58Decoder = () => getBaseXDecoder(alphabet2);
var getBase64Decoder = () => {
  {
    return createDecoder({
      read: (bytes2, offset = 0) => [Buffer.from(toArrayBuffer(bytes2), offset).toString("base64"), bytes2.length]
    });
  }
};
var e = globalThis.TextDecoder;
var o = globalThis.TextEncoder;

// node_modules/@solana/addresses/dist/index.node.mjs
init_define_BUNDLED_UI();

// node_modules/@solana/assertions/dist/index.node.mjs
init_define_BUNDLED_UI();
function assertPRNGIsAvailable() {
  if (typeof globalThis.crypto === "undefined" || typeof globalThis.crypto.getRandomValues !== "function") {
    throw new SolanaError(SOLANA_ERROR__CRYPTO__RANDOM_VALUES_FUNCTION_UNIMPLEMENTED);
  }
}
function assertDigestCapabilityIsAvailable() {
  if (typeof globalThis.crypto === "undefined" || typeof globalThis.crypto.subtle?.digest !== "function") {
    throw new SolanaError(SOLANA_ERROR__SUBTLE_CRYPTO__DIGEST_UNIMPLEMENTED);
  }
}
function assertKeyExporterIsAvailable() {
  if (typeof globalThis.crypto === "undefined" || typeof globalThis.crypto.subtle?.exportKey !== "function") {
    throw new SolanaError(SOLANA_ERROR__SUBTLE_CRYPTO__EXPORT_FUNCTION_UNIMPLEMENTED);
  }
}
function assertSigningCapabilityIsAvailable() {
  if (typeof globalThis.crypto === "undefined" || typeof globalThis.crypto.subtle?.sign !== "function") {
    throw new SolanaError(SOLANA_ERROR__SUBTLE_CRYPTO__SIGN_FUNCTION_UNIMPLEMENTED);
  }
}
function assertVerificationCapabilityIsAvailable() {
  if (typeof globalThis.crypto === "undefined" || typeof globalThis.crypto.subtle?.verify !== "function") {
    throw new SolanaError(SOLANA_ERROR__SUBTLE_CRYPTO__VERIFY_FUNCTION_UNIMPLEMENTED);
  }
}

// node_modules/@solana/addresses/dist/index.node.mjs
var memoizedBase58Encoder;
var memoizedBase58Decoder;
function getMemoizedBase58Encoder() {
  if (!memoizedBase58Encoder) memoizedBase58Encoder = getBase58Encoder();
  return memoizedBase58Encoder;
}
function getMemoizedBase58Decoder() {
  if (!memoizedBase58Decoder) memoizedBase58Decoder = getBase58Decoder();
  return memoizedBase58Decoder;
}
function isAddress(putativeAddress) {
  if (
    // Lowest address (32 bytes of zeroes)
    putativeAddress.length < 32 || // Highest address (32 bytes of 255)
    putativeAddress.length > 44
  ) {
    return false;
  }
  const base58Encoder = getMemoizedBase58Encoder();
  try {
    return base58Encoder.encode(putativeAddress).byteLength === 32;
  } catch {
    return false;
  }
}
function assertIsAddress(putativeAddress) {
  if (
    // Lowest address (32 bytes of zeroes)
    putativeAddress.length < 32 || // Highest address (32 bytes of 255)
    putativeAddress.length > 44
  ) {
    throw new SolanaError(SOLANA_ERROR__ADDRESSES__STRING_LENGTH_OUT_OF_RANGE, {
      actualLength: putativeAddress.length
    });
  }
  const base58Encoder = getMemoizedBase58Encoder();
  const bytes2 = base58Encoder.encode(putativeAddress);
  const numBytes = bytes2.byteLength;
  if (numBytes !== 32) {
    throw new SolanaError(SOLANA_ERROR__ADDRESSES__INVALID_BYTE_LENGTH, {
      actualLength: numBytes
    });
  }
}
function address(putativeAddress) {
  assertIsAddress(putativeAddress);
  return putativeAddress;
}
function getAddressEncoder() {
  return transformEncoder(
    fixEncoderSize(getMemoizedBase58Encoder(), 32),
    (putativeAddress) => address(putativeAddress)
  );
}
function getAddressDecoder() {
  return fixDecoderSize(getMemoizedBase58Decoder(), 32);
}
function getAddressCodec() {
  return combineCodec(getAddressEncoder(), getAddressDecoder());
}
function getAddressComparator() {
  return new Intl.Collator("en", {
    caseFirst: "lower",
    ignorePunctuation: false,
    localeMatcher: "best fit",
    numeric: false,
    sensitivity: "variant",
    usage: "sort"
  }).compare;
}
var D = 37095705934669439343138083508754565189542113879843219016388785533085940283555n;
var P = 57896044618658097711785492504343953926634992332820282019728792003956564819949n;
var RM1 = 19681161376707505956807079304988542015446066515923890162744021073123829784752n;
function mod(a) {
  const r = a % P;
  return r >= 0n ? r : P + r;
}
function pow2(x3, power) {
  let r = x3;
  while (power-- > 0n) {
    r *= r;
    r %= P;
  }
  return r;
}
function pow_2_252_3(x3) {
  const x22 = x3 * x3 % P;
  const b2 = x22 * x3 % P;
  const b42 = pow2(b2, 2n) * b2 % P;
  const b52 = pow2(b42, 1n) * x3 % P;
  const b10 = pow2(b52, 5n) * b52 % P;
  const b20 = pow2(b10, 10n) * b10 % P;
  const b40 = pow2(b20, 20n) * b20 % P;
  const b80 = pow2(b40, 40n) * b40 % P;
  const b160 = pow2(b80, 80n) * b80 % P;
  const b240 = pow2(b160, 80n) * b80 % P;
  const b250 = pow2(b240, 10n) * b10 % P;
  const pow_p_5_8 = pow2(b250, 2n) * x3 % P;
  return pow_p_5_8;
}
function uvRatio(u2, v2) {
  const v32 = mod(v2 * v2 * v2);
  const v72 = mod(v32 * v32 * v2);
  const pow3 = pow_2_252_3(u2 * v72);
  let x3 = mod(u2 * v32 * pow3);
  const vx2 = mod(v2 * x3 * x3);
  const root1 = x3;
  const root2 = mod(x3 * RM1);
  const useRoot1 = vx2 === u2;
  const useRoot2 = vx2 === mod(-u2);
  const noRoot = vx2 === mod(-u2 * RM1);
  if (useRoot1) x3 = root1;
  if (useRoot2 || noRoot) x3 = root2;
  if ((mod(x3) & 1n) === 1n) x3 = mod(-x3);
  if (!useRoot1 && !useRoot2) {
    return null;
  }
  return x3;
}
function pointIsOnCurve(y2, lastByte) {
  const y22 = mod(y2 * y2);
  const u2 = mod(y22 - 1n);
  const v2 = mod(D * y22 + 1n);
  const x3 = uvRatio(u2, v2);
  if (x3 === null) {
    return false;
  }
  const isLastByteOdd = (lastByte & 128) !== 0;
  if (x3 === 0n && isLastByteOdd) {
    return false;
  }
  return true;
}
function byteToHex(byte) {
  const hexString = byte.toString(16);
  if (hexString.length === 1) {
    return `0${hexString}`;
  } else {
    return hexString;
  }
}
function decompressPointBytes(bytes2) {
  const hexString = bytes2.reduce((acc, byte, ii) => `${byteToHex(ii === 31 ? byte & -129 : byte)}${acc}`, "");
  const integerLiteralString = `0x${hexString}`;
  return BigInt(integerLiteralString);
}
function compressedPointBytesAreOnCurve(bytes2) {
  if (bytes2.byteLength !== 32) {
    return false;
  }
  const y2 = decompressPointBytes(bytes2);
  return pointIsOnCurve(y2, bytes2[31]);
}
var MAX_SEED_LENGTH = 32;
var MAX_SEEDS = 16;
var PDA_MARKER_BYTES = [
  // The string 'ProgramDerivedAddress'
  80,
  114,
  111,
  103,
  114,
  97,
  109,
  68,
  101,
  114,
  105,
  118,
  101,
  100,
  65,
  100,
  100,
  114,
  101,
  115,
  115
];
async function createProgramDerivedAddress({ programAddress, seeds }) {
  assertDigestCapabilityIsAvailable();
  if (seeds.length > MAX_SEEDS) {
    throw new SolanaError(SOLANA_ERROR__ADDRESSES__MAX_NUMBER_OF_PDA_SEEDS_EXCEEDED, {
      actual: seeds.length,
      maxSeeds: MAX_SEEDS
    });
  }
  let textEncoder;
  const seedBytes = seeds.reduce((acc, seed, ii) => {
    const bytes2 = typeof seed === "string" ? (textEncoder ||= new TextEncoder()).encode(seed) : seed;
    if (bytes2.byteLength > MAX_SEED_LENGTH) {
      throw new SolanaError(SOLANA_ERROR__ADDRESSES__MAX_PDA_SEED_LENGTH_EXCEEDED, {
        actual: bytes2.byteLength,
        index: ii,
        maxSeedLength: MAX_SEED_LENGTH
      });
    }
    acc.push(...bytes2);
    return acc;
  }, []);
  const base58EncodedAddressCodec = getAddressCodec();
  const programAddressBytes = base58EncodedAddressCodec.encode(programAddress);
  const addressBytesBuffer = await crypto.subtle.digest(
    "SHA-256",
    new Uint8Array([...seedBytes, ...programAddressBytes, ...PDA_MARKER_BYTES])
  );
  const addressBytes2 = new Uint8Array(addressBytesBuffer);
  if (compressedPointBytesAreOnCurve(addressBytes2)) {
    throw new SolanaError(SOLANA_ERROR__ADDRESSES__INVALID_SEEDS_POINT_ON_CURVE);
  }
  return base58EncodedAddressCodec.decode(addressBytes2);
}
async function getProgramDerivedAddress({
  programAddress,
  seeds
}) {
  let bumpSeed = 255;
  while (bumpSeed > 0) {
    try {
      const address2 = await createProgramDerivedAddress({
        programAddress,
        seeds: [...seeds, new Uint8Array([bumpSeed])]
      });
      return [address2, bumpSeed];
    } catch (e5) {
      if (isSolanaError(e5, SOLANA_ERROR__ADDRESSES__INVALID_SEEDS_POINT_ON_CURVE)) {
        bumpSeed--;
      } else {
        throw e5;
      }
    }
  }
  throw new SolanaError(SOLANA_ERROR__ADDRESSES__FAILED_TO_FIND_VIABLE_PDA_BUMP_SEED);
}
async function getAddressFromPublicKey(publicKey) {
  assertKeyExporterIsAvailable();
  if (publicKey.type !== "public" || publicKey.algorithm.name !== "Ed25519") {
    throw new SolanaError(SOLANA_ERROR__ADDRESSES__INVALID_ED25519_PUBLIC_KEY);
  }
  const publicKeyBytes = await crypto.subtle.exportKey("raw", publicKey);
  return getAddressDecoder().decode(new Uint8Array(publicKeyBytes));
}

// node_modules/@solana/codecs-data-structures/dist/index.node.mjs
init_define_BUNDLED_UI();

// node_modules/@solana/codecs-numbers/dist/index.node.mjs
init_define_BUNDLED_UI();
function assertNumberIsBetweenForCodec(codecDescription, min, max, value) {
  if (value < min || value > max) {
    throw new SolanaError(SOLANA_ERROR__CODECS__NUMBER_OUT_OF_RANGE, {
      codecDescription,
      max,
      min,
      value
    });
  }
}
function isLittleEndian(config) {
  return config?.endian === 1 ? false : true;
}
function numberEncoderFactory(input) {
  return createEncoder({
    fixedSize: input.size,
    write(value, bytes2, offset) {
      if (input.range) {
        assertNumberIsBetweenForCodec(input.name, input.range[0], input.range[1], value);
      }
      const arrayBuffer = new ArrayBuffer(input.size);
      input.set(new DataView(arrayBuffer), value, isLittleEndian(input.config));
      bytes2.set(new Uint8Array(arrayBuffer), offset);
      return offset + input.size;
    }
  });
}
var getShortU16Encoder = () => createEncoder({
  getSizeFromValue: (value) => {
    if (value <= 127) return 1;
    if (value <= 16383) return 2;
    return 3;
  },
  maxSize: 3,
  write: (value, bytes2, offset) => {
    assertNumberIsBetweenForCodec("shortU16", 0, 65535, value);
    const shortU16Bytes = [0];
    for (let ii = 0; ; ii += 1) {
      const alignedValue = Number(value) >> ii * 7;
      if (alignedValue === 0) {
        break;
      }
      const nextSevenBits = 127 & alignedValue;
      shortU16Bytes[ii] = nextSevenBits;
      if (ii > 0) {
        shortU16Bytes[ii - 1] |= 128;
      }
    }
    bytes2.set(shortU16Bytes, offset);
    return offset + shortU16Bytes.length;
  }
});
var getU32Encoder = (config = {}) => numberEncoderFactory({
  config,
  name: "u32",
  range: [0, Number("0xffffffff")],
  set: (view, value, le) => view.setUint32(0, Number(value), le),
  size: 4
});
var getU8Encoder = () => numberEncoderFactory({
  name: "u8",
  range: [0, Number("0xff")],
  set: (view, value) => view.setUint8(0, Number(value)),
  size: 1
});

// node_modules/@solana/codecs-data-structures/dist/index.node.mjs
function assertValidNumberOfItemsForCodec(codecDescription, expected, actual) {
  if (expected !== actual) {
    throw new SolanaError(SOLANA_ERROR__CODECS__INVALID_NUMBER_OF_ITEMS, {
      actual,
      codecDescription,
      expected
    });
  }
}
function maxCodecSizes(sizes) {
  return sizes.reduce(
    (all, size) => all === null || size === null ? null : Math.max(all, size),
    0
  );
}
function sumCodecSizes(sizes) {
  return sizes.reduce((all, size) => all === null || size === null ? null : all + size, 0);
}
function getFixedSize(codec) {
  return isFixedSize(codec) ? codec.fixedSize : null;
}
function getMaxSize(codec) {
  return isFixedSize(codec) ? codec.fixedSize : codec.maxSize ?? null;
}
function getArrayEncoder(item, config = {}) {
  const size = config.size ?? getU32Encoder();
  const fixedSize = computeArrayLikeCodecSize(size, getFixedSize(item));
  const maxSize2 = computeArrayLikeCodecSize(size, getMaxSize(item)) ?? void 0;
  return createEncoder({
    ...fixedSize !== null ? { fixedSize } : {
      getSizeFromValue: (array) => {
        const prefixSize = typeof size === "object" ? getEncodedSize(array.length, size) : 0;
        return prefixSize + [...array].reduce((all, value) => all + getEncodedSize(value, item), 0);
      },
      maxSize: maxSize2
    },
    write: (array, bytes2, offset) => {
      if (typeof size === "number") {
        assertValidNumberOfItemsForCodec(config.description ?? "array", size, array.length);
      }
      if (typeof size === "object") {
        offset = size.write(array.length, bytes2, offset);
      }
      array.forEach((value) => {
        offset = item.write(value, bytes2, offset);
      });
      return offset;
    }
  });
}
function computeArrayLikeCodecSize(size, itemSize) {
  if (typeof size !== "number") return null;
  if (size === 0) return 0;
  return itemSize === null ? null : itemSize * size;
}
function getBytesEncoder() {
  return createEncoder({
    getSizeFromValue: (value) => value.length,
    write: (value, bytes2, offset) => {
      bytes2.set(value, offset);
      return offset + value.length;
    }
  });
}
function getConstantEncoder(constant) {
  return createEncoder({
    fixedSize: constant.length,
    write: (_2, bytes2, offset) => {
      bytes2.set(constant, offset);
      return offset + constant.length;
    }
  });
}
function getUnionEncoder(variants, getIndexFromValue) {
  const fixedSize = getUnionFixedSize(variants);
  const write = (variant, bytes2, offset) => {
    const index = getIndexFromValue(variant);
    assertValidVariantIndex(variants, index);
    return variants[index].write(variant, bytes2, offset);
  };
  if (fixedSize !== null) {
    return createEncoder({ fixedSize, write });
  }
  const maxSize2 = getUnionMaxSize(variants);
  return createEncoder({
    ...maxSize2 !== null ? { maxSize: maxSize2 } : {},
    getSizeFromValue: (variant) => {
      const index = getIndexFromValue(variant);
      assertValidVariantIndex(variants, index);
      return getEncodedSize(variant, variants[index]);
    },
    write
  });
}
function assertValidVariantIndex(variants, index) {
  if (typeof variants[index] === "undefined") {
    throw new SolanaError(SOLANA_ERROR__CODECS__UNION_VARIANT_OUT_OF_RANGE, {
      maxRange: variants.length - 1,
      minRange: 0,
      variant: index
    });
  }
}
function getUnionFixedSize(variants) {
  if (variants.length === 0) return 0;
  if (!isFixedSize(variants[0])) return null;
  const variantSize = variants[0].fixedSize;
  const sameSizedVariants = variants.every((variant) => isFixedSize(variant) && variant.fixedSize === variantSize);
  return sameSizedVariants ? variantSize : null;
}
function getUnionMaxSize(variants) {
  return maxCodecSizes(variants.map((variant) => getMaxSize(variant)));
}
function getPredicateEncoder(predicate, ifTrue, ifFalse) {
  return getUnionEncoder([ifTrue, ifFalse], (value) => predicate(value) ? 0 : 1);
}
function getStructEncoder(fields) {
  const fieldCodecs = fields.map(([, codec]) => codec);
  const fixedSize = sumCodecSizes(fieldCodecs.map(getFixedSize));
  const maxSize2 = sumCodecSizes(fieldCodecs.map(getMaxSize)) ?? void 0;
  return createEncoder({
    ...fixedSize === null ? {
      getSizeFromValue: (value) => fields.map(([key, codec]) => getEncodedSize(value[key], codec)).reduce((all, one) => all + one, 0),
      maxSize: maxSize2
    } : { fixedSize },
    write: (struct, bytes2, offset) => {
      fields.forEach(([key, codec]) => {
        offset = codec.write(struct[key], bytes2, offset);
      });
      return offset;
    }
  });
}

// node_modules/@solana/functional/dist/index.node.mjs
init_define_BUNDLED_UI();
function pipe(init, ...fns) {
  return fns.reduce((acc, fn2) => fn2(acc), init);
}

// node_modules/@solana/instructions/dist/index.node.mjs
init_define_BUNDLED_UI();
var AccountRole = /* @__PURE__ */ ((AccountRole2) => {
  AccountRole2[AccountRole2["WRITABLE_SIGNER"] = /* 3 */
  3] = "WRITABLE_SIGNER";
  AccountRole2[AccountRole2["READONLY_SIGNER"] = /* 2 */
  2] = "READONLY_SIGNER";
  AccountRole2[AccountRole2["WRITABLE"] = /* 1 */
  1] = "WRITABLE";
  AccountRole2[AccountRole2["READONLY"] = /* 0 */
  0] = "READONLY";
  return AccountRole2;
})(AccountRole || {});
var IS_WRITABLE_BITMASK = 1;
function isSignerRole(role2) {
  return role2 >= 2;
}
function isWritableRole(role2) {
  return (role2 & IS_WRITABLE_BITMASK) !== 0;
}
function mergeRoles(roleA, roleB) {
  return roleA | roleB;
}

// node_modules/@solana/transaction-messages/dist/index.node.mjs
init_define_BUNDLED_UI();

// node_modules/@solana/rpc-types/dist/index.node.mjs
init_define_BUNDLED_UI();
function isBlockhash(putativeBlockhash) {
  return isAddress(putativeBlockhash);
}

// node_modules/@solana/transaction-messages/dist/index.node.mjs
function isTransactionMessageWithBlockhashLifetime(transactionMessage) {
  return "lifetimeConstraint" in transactionMessage && typeof transactionMessage.lifetimeConstraint.blockhash === "string" && typeof transactionMessage.lifetimeConstraint.lastValidBlockHeight === "bigint" && isBlockhash(transactionMessage.lifetimeConstraint.blockhash);
}
function setTransactionMessageLifetimeUsingBlockhash(blockhashLifetimeConstraint, transactionMessage) {
  if ("lifetimeConstraint" in transactionMessage && transactionMessage.lifetimeConstraint && "blockhash" in transactionMessage.lifetimeConstraint && transactionMessage.lifetimeConstraint.blockhash === blockhashLifetimeConstraint.blockhash && transactionMessage.lifetimeConstraint.lastValidBlockHeight === blockhashLifetimeConstraint.lastValidBlockHeight) {
    return transactionMessage;
  }
  return Object.freeze({
    ...transactionMessage,
    lifetimeConstraint: Object.freeze(blockhashLifetimeConstraint)
  });
}
function assertValidBaseString2(alphabet4, testValue, givenValue = testValue) {
  if (!testValue.match(new RegExp(`^[${alphabet4}]*$`))) {
    throw new SolanaError(SOLANA_ERROR__CODECS__INVALID_STRING_FOR_BASE, {
      alphabet: alphabet4,
      base: alphabet4.length,
      value: givenValue
    });
  }
}
var getBaseXEncoder2 = (alphabet4) => {
  return createEncoder({
    getSizeFromValue: (value) => {
      const [leadingZeroes, tailChars] = partitionLeadingZeroes2(value, alphabet4[0]);
      if (!tailChars) return value.length;
      const base10Number = getBigIntFromBaseX2(tailChars, alphabet4);
      return leadingZeroes.length + Math.ceil(base10Number.toString(16).length / 2);
    },
    write(value, bytes2, offset) {
      assertValidBaseString2(alphabet4, value);
      if (value === "") return offset;
      const [leadingZeroes, tailChars] = partitionLeadingZeroes2(value, alphabet4[0]);
      if (!tailChars) {
        bytes2.set(new Uint8Array(leadingZeroes.length).fill(0), offset);
        return offset + leadingZeroes.length;
      }
      let base10Number = getBigIntFromBaseX2(tailChars, alphabet4);
      const tailBytes = [];
      while (base10Number > 0n) {
        tailBytes.unshift(Number(base10Number % 256n));
        base10Number /= 256n;
      }
      const bytesToAdd = [...Array(leadingZeroes.length).fill(0), ...tailBytes];
      bytes2.set(bytesToAdd, offset);
      return offset + bytesToAdd.length;
    }
  });
};
function partitionLeadingZeroes2(value, zeroCharacter) {
  const [leadingZeros, tailChars] = value.split(new RegExp(`((?!${zeroCharacter}).*)`));
  return [leadingZeros, tailChars];
}
function getBigIntFromBaseX2(value, alphabet4) {
  const base = BigInt(alphabet4.length);
  let sum = 0n;
  for (const char of value) {
    sum *= base;
    sum += BigInt(alphabet4.indexOf(char));
  }
  return sum;
}
var alphabet22 = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";
var getBase58Encoder2 = () => getBaseXEncoder2(alphabet22);
var memoizedAddressTableLookupEncoder;
function getAddressTableLookupEncoder() {
  if (!memoizedAddressTableLookupEncoder) {
    const indexEncoder = getArrayEncoder(getU8Encoder(), { size: getShortU16Encoder() });
    memoizedAddressTableLookupEncoder = getStructEncoder([
      ["lookupTableAddress", getAddressEncoder()],
      ["writableIndexes", indexEncoder],
      ["readonlyIndexes", indexEncoder]
    ]);
  }
  return memoizedAddressTableLookupEncoder;
}
var memoizedU8Encoder;
function getMemoizedU8Encoder() {
  if (!memoizedU8Encoder) memoizedU8Encoder = getU8Encoder();
  return memoizedU8Encoder;
}
function getMessageHeaderEncoder() {
  return getStructEncoder([
    ["numSignerAccounts", getMemoizedU8Encoder()],
    ["numReadonlySignerAccounts", getMemoizedU8Encoder()],
    ["numReadonlyNonSignerAccounts", getMemoizedU8Encoder()]
  ]);
}
var memoizedGetInstructionEncoder;
function getInstructionEncoder() {
  if (!memoizedGetInstructionEncoder) {
    memoizedGetInstructionEncoder = transformEncoder(
      getStructEncoder([
        ["programAddressIndex", getU8Encoder()],
        ["accountIndices", getArrayEncoder(getU8Encoder(), { size: getShortU16Encoder() })],
        ["data", addEncoderSizePrefix(getBytesEncoder(), getShortU16Encoder())]
      ]),
      // Convert an instruction to have all fields defined
      (instruction) => {
        if (instruction.accountIndices !== void 0 && instruction.data !== void 0) {
          return instruction;
        }
        return {
          ...instruction,
          accountIndices: instruction.accountIndices ?? [],
          data: instruction.data ?? new Uint8Array(0)
        };
      }
    );
  }
  return memoizedGetInstructionEncoder;
}
var MAX_SUPPORTED_TRANSACTION_VERSION = 0;
var VERSION_FLAG_MASK = 128;
function getTransactionVersionEncoder() {
  return createEncoder({
    getSizeFromValue: (value) => value === "legacy" ? 0 : 1,
    maxSize: 1,
    write: (value, bytes2, offset) => {
      if (value === "legacy") {
        return offset;
      }
      if (value < 0 || value > 127) {
        throw new SolanaError(SOLANA_ERROR__TRANSACTION__VERSION_NUMBER_OUT_OF_RANGE, {
          actualVersion: value
        });
      }
      if (value > MAX_SUPPORTED_TRANSACTION_VERSION) {
        throw new SolanaError(SOLANA_ERROR__TRANSACTION__VERSION_NUMBER_NOT_SUPPORTED, {
          unsupportedVersion: value
        });
      }
      bytes2.set([value | VERSION_FLAG_MASK], offset);
      return offset + 1;
    }
  });
}
function getCompiledMessageLegacyEncoder() {
  return getStructEncoder(getPreludeStructEncoderTuple());
}
function getCompiledMessageVersionedEncoder() {
  return transformEncoder(
    getStructEncoder([
      ...getPreludeStructEncoderTuple(),
      ["addressTableLookups", getAddressTableLookupArrayEncoder()]
    ]),
    (value) => {
      if (value.version === "legacy") {
        return value;
      }
      return {
        ...value,
        addressTableLookups: value.addressTableLookups ?? []
      };
    }
  );
}
function getPreludeStructEncoderTuple() {
  const lifetimeTokenEncoder = getUnionEncoder(
    [
      // Use a 32-byte constant encoder for a missing lifetime token (index 0).
      getConstantEncoder(new Uint8Array(32)),
      // Use a 32-byte base58 encoder for a valid lifetime token (index 1).
      fixEncoderSize(getBase58Encoder2(), 32)
    ],
    (value) => value === void 0 ? 0 : 1
  );
  return [
    ["version", getTransactionVersionEncoder()],
    ["header", getMessageHeaderEncoder()],
    ["staticAccounts", getArrayEncoder(getAddressEncoder(), { size: getShortU16Encoder() })],
    ["lifetimeToken", lifetimeTokenEncoder],
    ["instructions", getArrayEncoder(getInstructionEncoder(), { size: getShortU16Encoder() })]
  ];
}
function getAddressTableLookupArrayEncoder() {
  return getArrayEncoder(getAddressTableLookupEncoder(), { size: getShortU16Encoder() });
}
function getCompiledTransactionMessageEncoder() {
  return createEncoder({
    getSizeFromValue: (compiledMessage) => {
      if (compiledMessage.version === "legacy") {
        return getCompiledMessageLegacyEncoder().getSizeFromValue(compiledMessage);
      } else {
        return getCompiledMessageVersionedEncoder().getSizeFromValue(compiledMessage);
      }
    },
    write: (compiledMessage, bytes2, offset) => {
      if (compiledMessage.version === "legacy") {
        return getCompiledMessageLegacyEncoder().write(compiledMessage, bytes2, offset);
      } else {
        return getCompiledMessageVersionedEncoder().write(compiledMessage, bytes2, offset);
      }
    }
  });
}
function upsert(addressMap, address2, update2) {
  addressMap[address2] = update2(addressMap[address2] ?? { role: AccountRole.READONLY });
}
var TYPE2 = Symbol("AddressMapTypeProperty");
function getAddressMapFromInstructions(feePayer, instructions) {
  const addressMap = {
    [feePayer]: { [TYPE2]: 0, role: AccountRole.WRITABLE_SIGNER }
  };
  const addressesOfInvokedPrograms = /* @__PURE__ */ new Set();
  for (const instruction of instructions) {
    upsert(addressMap, instruction.programAddress, (entry) => {
      addressesOfInvokedPrograms.add(instruction.programAddress);
      if (TYPE2 in entry) {
        if (isWritableRole(entry.role)) {
          switch (entry[TYPE2]) {
            case 0:
              throw new SolanaError(SOLANA_ERROR__TRANSACTION__INVOKED_PROGRAMS_CANNOT_PAY_FEES, {
                programAddress: instruction.programAddress
              });
            default:
              throw new SolanaError(SOLANA_ERROR__TRANSACTION__INVOKED_PROGRAMS_MUST_NOT_BE_WRITABLE, {
                programAddress: instruction.programAddress
              });
          }
        }
        if (entry[TYPE2] === 2) {
          return entry;
        }
      }
      return { [TYPE2]: 2, role: AccountRole.READONLY };
    });
    let addressComparator;
    if (!instruction.accounts) {
      continue;
    }
    for (const account of instruction.accounts) {
      upsert(addressMap, account.address, (entry) => {
        const {
          // eslint-disable-next-line @typescript-eslint/no-unused-vars
          address: _2,
          ...accountMeta
        } = account;
        if (TYPE2 in entry) {
          switch (entry[TYPE2]) {
            case 0:
              return entry;
            case 1: {
              const nextRole = mergeRoles(entry.role, accountMeta.role);
              if ("lookupTableAddress" in accountMeta) {
                const shouldReplaceEntry = (
                  // Consider using the new LOOKUP_TABLE if its address is different...
                  entry.lookupTableAddress !== accountMeta.lookupTableAddress && // ...and sorts before the existing one.
                  (addressComparator ||= getAddressComparator())(
                    accountMeta.lookupTableAddress,
                    entry.lookupTableAddress
                  ) < 0
                );
                if (shouldReplaceEntry) {
                  return {
                    [TYPE2]: 1,
                    ...accountMeta,
                    role: nextRole
                  };
                }
              } else if (isSignerRole(accountMeta.role)) {
                return {
                  [TYPE2]: 2,
                  role: nextRole
                };
              }
              if (entry.role !== nextRole) {
                return {
                  ...entry,
                  role: nextRole
                };
              } else {
                return entry;
              }
            }
            case 2: {
              const nextRole = mergeRoles(entry.role, accountMeta.role);
              if (
                // Check to see if this address represents a program that is invoked
                // in this transaction.
                addressesOfInvokedPrograms.has(account.address)
              ) {
                if (isWritableRole(accountMeta.role)) {
                  throw new SolanaError(
                    SOLANA_ERROR__TRANSACTION__INVOKED_PROGRAMS_MUST_NOT_BE_WRITABLE,
                    {
                      programAddress: account.address
                    }
                  );
                }
                if (entry.role !== nextRole) {
                  return {
                    ...entry,
                    role: nextRole
                  };
                } else {
                  return entry;
                }
              } else if ("lookupTableAddress" in accountMeta && // Static accounts can be 'upgraded' to lookup table accounts as
              // long as they are not require to sign the transaction.
              !isSignerRole(entry.role)) {
                return {
                  ...accountMeta,
                  [TYPE2]: 1,
                  role: nextRole
                };
              } else {
                if (entry.role !== nextRole) {
                  return {
                    ...entry,
                    role: nextRole
                  };
                } else {
                  return entry;
                }
              }
            }
          }
        }
        if ("lookupTableAddress" in accountMeta) {
          return {
            ...accountMeta,
            [TYPE2]: 1
            /* LOOKUP_TABLE */
          };
        } else {
          return {
            ...accountMeta,
            [TYPE2]: 2
            /* STATIC */
          };
        }
      });
    }
  }
  return addressMap;
}
function getOrderedAccountsFromAddressMap(addressMap) {
  let addressComparator;
  const orderedAccounts = Object.entries(addressMap).sort(([leftAddress, leftEntry], [rightAddress, rightEntry]) => {
    if (leftEntry[TYPE2] !== rightEntry[TYPE2]) {
      if (leftEntry[TYPE2] === 0) {
        return -1;
      } else if (rightEntry[TYPE2] === 0) {
        return 1;
      } else if (leftEntry[TYPE2] === 2) {
        return -1;
      } else if (rightEntry[TYPE2] === 2) {
        return 1;
      }
    }
    const leftIsSigner = isSignerRole(leftEntry.role);
    if (leftIsSigner !== isSignerRole(rightEntry.role)) {
      return leftIsSigner ? -1 : 1;
    }
    const leftIsWritable = isWritableRole(leftEntry.role);
    if (leftIsWritable !== isWritableRole(rightEntry.role)) {
      return leftIsWritable ? -1 : 1;
    }
    addressComparator ||= getAddressComparator();
    if (leftEntry[TYPE2] === 1 && rightEntry[TYPE2] === 1 && leftEntry.lookupTableAddress !== rightEntry.lookupTableAddress) {
      return addressComparator(leftEntry.lookupTableAddress, rightEntry.lookupTableAddress);
    } else {
      return addressComparator(leftAddress, rightAddress);
    }
  }).map(([address2, addressMeta]) => ({
    address: address2,
    ...addressMeta
  }));
  return orderedAccounts;
}
function getCompiledAddressTableLookups(orderedAccounts) {
  const index = {};
  for (const account of orderedAccounts) {
    if (!("lookupTableAddress" in account)) {
      continue;
    }
    const entry = index[account.lookupTableAddress] ||= {
      readonlyIndexes: [],
      writableIndexes: []
    };
    if (account.role === AccountRole.WRITABLE) {
      entry.writableIndexes.push(account.addressIndex);
    } else {
      entry.readonlyIndexes.push(account.addressIndex);
    }
  }
  return Object.keys(index).sort(getAddressComparator()).map((lookupTableAddress) => ({
    lookupTableAddress,
    ...index[lookupTableAddress]
  }));
}
function getCompiledMessageHeader(orderedAccounts) {
  let numReadonlyNonSignerAccounts = 0;
  let numReadonlySignerAccounts = 0;
  let numSignerAccounts = 0;
  for (const account of orderedAccounts) {
    if ("lookupTableAddress" in account) {
      break;
    }
    const accountIsWritable = isWritableRole(account.role);
    if (isSignerRole(account.role)) {
      numSignerAccounts++;
      if (!accountIsWritable) {
        numReadonlySignerAccounts++;
      }
    } else if (!accountIsWritable) {
      numReadonlyNonSignerAccounts++;
    }
  }
  return {
    numReadonlyNonSignerAccounts,
    numReadonlySignerAccounts,
    numSignerAccounts
  };
}
function getAccountIndex(orderedAccounts) {
  const out = {};
  for (const [index, account] of orderedAccounts.entries()) {
    out[account.address] = index;
  }
  return out;
}
function getCompiledInstructions(instructions, orderedAccounts) {
  const accountIndex = getAccountIndex(orderedAccounts);
  return instructions.map(({ accounts, data, programAddress }) => {
    return {
      programAddressIndex: accountIndex[programAddress],
      ...accounts ? { accountIndices: accounts.map(({ address: address2 }) => accountIndex[address2]) } : null,
      ...data ? { data } : null
    };
  });
}
function getCompiledLifetimeToken(lifetimeConstraint) {
  if ("nonce" in lifetimeConstraint) {
    return lifetimeConstraint.nonce;
  }
  return lifetimeConstraint.blockhash;
}
function getCompiledStaticAccounts(orderedAccounts) {
  const firstLookupTableAccountIndex = orderedAccounts.findIndex((account) => "lookupTableAddress" in account);
  const orderedStaticAccounts = firstLookupTableAccountIndex === -1 ? orderedAccounts : orderedAccounts.slice(0, firstLookupTableAccountIndex);
  return orderedStaticAccounts.map(({ address: address2 }) => address2);
}
function compileTransactionMessage(transactionMessage) {
  const addressMap = getAddressMapFromInstructions(
    transactionMessage.feePayer.address,
    transactionMessage.instructions
  );
  const orderedAccounts = getOrderedAccountsFromAddressMap(addressMap);
  const lifetimeConstraint = transactionMessage.lifetimeConstraint;
  return {
    ...transactionMessage.version !== "legacy" ? { addressTableLookups: getCompiledAddressTableLookups(orderedAccounts) } : null,
    ...lifetimeConstraint ? { lifetimeToken: getCompiledLifetimeToken(lifetimeConstraint) } : null,
    header: getCompiledMessageHeader(orderedAccounts),
    instructions: getCompiledInstructions(transactionMessage.instructions, orderedAccounts),
    staticAccounts: getCompiledStaticAccounts(orderedAccounts),
    version: transactionMessage.version
  };
}
function createTransactionMessage(config) {
  return Object.freeze({
    instructions: Object.freeze([]),
    version: config.version
  });
}
var RECENT_BLOCKHASHES_SYSVAR_ADDRESS = "SysvarRecentB1ockHashes11111111111111111111";
var SYSTEM_PROGRAM_ADDRESS = "11111111111111111111111111111111";
function isAdvanceNonceAccountInstruction(instruction) {
  return instruction.programAddress === SYSTEM_PROGRAM_ADDRESS && // Test for `AdvanceNonceAccount` instruction data
  instruction.data != null && isAdvanceNonceAccountInstructionData(instruction.data) && // Test for exactly 3 accounts
  instruction.accounts?.length === 3 && // First account is nonce account address
  instruction.accounts[0].address != null && instruction.accounts[0].role === AccountRole.WRITABLE && // Second account is recent blockhashes sysvar
  instruction.accounts[1].address === RECENT_BLOCKHASHES_SYSVAR_ADDRESS && instruction.accounts[1].role === AccountRole.READONLY && // Third account is nonce authority account
  instruction.accounts[2].address != null && isSignerRole(instruction.accounts[2].role);
}
function isAdvanceNonceAccountInstructionData(data) {
  return data.byteLength === 4 && data[0] === 4 && data[1] === 0 && data[2] === 0 && data[3] === 0;
}
function isTransactionMessageWithDurableNonceLifetime(transactionMessage) {
  return "lifetimeConstraint" in transactionMessage && typeof transactionMessage.lifetimeConstraint.nonce === "string" && transactionMessage.instructions[0] != null && isAdvanceNonceAccountInstruction(transactionMessage.instructions[0]);
}
function appendTransactionMessageInstructions(instructions, transactionMessage) {
  return Object.freeze({
    ...transactionMessage,
    instructions: Object.freeze([
      ...transactionMessage.instructions,
      ...instructions
    ])
  });
}

// node_modules/@solana/transactions/dist/index.node.mjs
init_define_BUNDLED_UI();

// node_modules/@solana/keys/dist/index.node.mjs
init_define_BUNDLED_UI();
var ED25519_ALGORITHM_IDENTIFIER = (
  // Resist the temptation to convert this to a simple string; As of version 133.0.3, Firefox
  // requires the object form of `AlgorithmIdentifier` and will throw a `DOMException` otherwise.
  Object.freeze({ name: "Ed25519" })
);
function addPkcs8Header(bytes2) {
  return new Uint8Array([
    /**
     * PKCS#8 header
     */
    48,
    // ASN.1 sequence tag
    46,
    // Length of sequence (46 more bytes)
    2,
    // ASN.1 integer tag
    1,
    // Length of integer
    0,
    // Version number
    48,
    // ASN.1 sequence tag
    5,
    // Length of sequence
    6,
    // ASN.1 object identifier tag
    3,
    // Length of object identifier
    // Edwards curve algorithms identifier https://oid-rep.orange-labs.fr/get/1.3.101.112
    43,
    // iso(1) / identified-organization(3) (The first node is multiplied by the decimal 40 and the result is added to the value of the second node)
    101,
    // thawte(101)
    // Ed25519 identifier
    112,
    // id-Ed25519(112)
    /**
     * Private key payload
     */
    4,
    // ASN.1 octet string tag
    34,
    // String length (34 more bytes)
    // Private key bytes as octet string
    4,
    // ASN.1 octet string tag
    32,
    // String length (32 bytes)
    ...bytes2
  ]);
}
async function createPrivateKeyFromBytes(bytes2, extractable = false) {
  const actualLength = bytes2.byteLength;
  if (actualLength !== 32) {
    throw new SolanaError(SOLANA_ERROR__KEYS__INVALID_PRIVATE_KEY_BYTE_LENGTH, {
      actualLength
    });
  }
  const privateKeyBytesPkcs8 = addPkcs8Header(bytes2);
  return await crypto.subtle.importKey("pkcs8", privateKeyBytesPkcs8, ED25519_ALGORITHM_IDENTIFIER, extractable, [
    "sign"
  ]);
}
async function getPublicKeyFromPrivateKey(privateKey, extractable = false) {
  assertKeyExporterIsAvailable();
  if (privateKey.extractable === false) {
    throw new SolanaError(SOLANA_ERROR__SUBTLE_CRYPTO__CANNOT_EXPORT_NON_EXTRACTABLE_KEY, { key: privateKey });
  }
  const jwk = await crypto.subtle.exportKey("jwk", privateKey);
  return await crypto.subtle.importKey(
    "jwk",
    {
      crv: "Ed25519",
      ext: extractable,
      key_ops: ["verify"],
      kty: "OKP",
      x: jwk.x
    },
    "Ed25519",
    extractable,
    ["verify"]
  );
}
async function signBytes(key, data) {
  assertSigningCapabilityIsAvailable();
  const signedData = await crypto.subtle.sign(ED25519_ALGORITHM_IDENTIFIER, key, toArrayBuffer(data));
  return new Uint8Array(signedData);
}
async function verifySignature(key, signature2, data) {
  assertVerificationCapabilityIsAvailable();
  return await crypto.subtle.verify(ED25519_ALGORITHM_IDENTIFIER, key, toArrayBuffer(signature2), toArrayBuffer(data));
}
async function createKeyPairFromBytes(bytes2, extractable = false) {
  assertPRNGIsAvailable();
  if (bytes2.byteLength !== 64) {
    throw new SolanaError(SOLANA_ERROR__KEYS__INVALID_KEY_PAIR_BYTE_LENGTH, { byteLength: bytes2.byteLength });
  }
  const [publicKey, privateKey] = await Promise.all([
    crypto.subtle.importKey(
      "raw",
      bytes2.slice(32),
      ED25519_ALGORITHM_IDENTIFIER,
      /* extractable */
      true,
      [
        "verify"
      ]
    ),
    createPrivateKeyFromBytes(bytes2.slice(0, 32), extractable)
  ]);
  const randomBytes4 = new Uint8Array(32);
  crypto.getRandomValues(randomBytes4);
  const signedData = await signBytes(privateKey, randomBytes4);
  const isValid = await verifySignature(publicKey, signedData, randomBytes4);
  if (!isValid) {
    throw new SolanaError(SOLANA_ERROR__KEYS__PUBLIC_KEY_MUST_MATCH_PRIVATE_KEY);
  }
  return { privateKey, publicKey };
}
async function createKeyPairFromPrivateKeyBytes(bytes2, extractable = false) {
  const privateKeyPromise = createPrivateKeyFromBytes(bytes2, extractable);
  const [publicKey, privateKey] = await Promise.all([
    // This nested promise makes things efficient by
    // creating the public key in parallel with the
    // second private key creation, if it is needed.
    (extractable ? privateKeyPromise : createPrivateKeyFromBytes(
      bytes2,
      true
      /* extractable */
    )).then(
      async (privateKey2) => await getPublicKeyFromPrivateKey(
        privateKey2,
        true
        /* extractable */
      )
    ),
    privateKeyPromise
  ]);
  return { privateKey, publicKey };
}

// node_modules/@solana/transactions/dist/index.node.mjs
function getSignaturesToEncode(signaturesMap) {
  const signatures = Object.values(signaturesMap);
  if (signatures.length === 0) {
    throw new SolanaError(SOLANA_ERROR__TRANSACTION__CANNOT_ENCODE_WITH_EMPTY_SIGNATURES);
  }
  return signatures.map((signature) => {
    if (!signature) {
      return new Uint8Array(64).fill(0);
    }
    return signature;
  });
}
function getSignaturesEncoderWithSizePrefix() {
  return transformEncoder(
    getArrayEncoder(fixEncoderSize(getBytesEncoder(), 64), { size: getShortU16Encoder() }),
    getSignaturesToEncode
  );
}
function getSignaturesEncoderWithLength(size) {
  return transformEncoder(
    getArrayEncoder(fixEncoderSize(getBytesEncoder(), 64), { description: "signatures", size }),
    getSignaturesToEncode
  );
}
var LEGACY_VERSION_FLAG_MASK = 128;
var VERSION_FLAG_MASK2 = 127;
function getEncodeShapeForMessageBytes(messageBytes) {
  const firstByte = messageBytes[0];
  if ((firstByte & LEGACY_VERSION_FLAG_MASK) === 0) {
    return "signaturesFirst";
  }
  const version = firstByte & VERSION_FLAG_MASK2;
  if (version === 0) {
    return "signaturesFirst";
  }
  if (version === 1) {
    return "messageFirst";
  }
  throw new SolanaError(SOLANA_ERROR__TRANSACTION__VERSION_NUMBER_NOT_SUPPORTED, {
    unsupportedVersion: version
  });
}
function getTransactionEncoder() {
  return getPredicateEncoder(
    (transaction) => getEncodeShapeForMessageBytes(transaction.messageBytes) === "signaturesFirst",
    getTransactionEncoderWithSignaturesFirst(),
    getTransactionEncoderWithMessageFirst()
  );
}
function getTransactionEncoderWithSignaturesFirst() {
  return getStructEncoder([
    ["signatures", getSignaturesEncoderWithSizePrefix()],
    ["messageBytes", getBytesEncoder()]
  ]);
}
function getSignatureCountForVersionedOrThrow(messageBytes) {
  if (messageBytes.length < 2) {
    throw new SolanaError(SOLANA_ERROR__TRANSACTION__MALFORMED_MESSAGE_BYTES, {
      messageBytes
    });
  }
  return messageBytes[1];
}
function getTransactionEncoderWithMessageFirst() {
  const bytesEncoder = getBytesEncoder();
  return createEncoder({
    getSizeFromValue: (transaction) => {
      const signatureCount = getSignatureCountForVersionedOrThrow(transaction.messageBytes);
      return transaction.messageBytes.length + signatureCount * 64;
    },
    write: (transaction, bytes2, offset) => {
      offset = bytesEncoder.write(transaction.messageBytes, bytes2, offset);
      const signatureCount = getSignatureCountForVersionedOrThrow(transaction.messageBytes);
      const signaturesEncoder = getSignaturesEncoderWithLength(signatureCount);
      offset = signaturesEncoder.write(transaction.signatures, bytes2, offset);
      return offset;
    }
  });
}
function compileTransaction(transactionMessage) {
  const compiledMessage = compileTransactionMessage(transactionMessage);
  const messageBytes = getCompiledTransactionMessageEncoder().encode(compiledMessage);
  const transactionSigners = compiledMessage.staticAccounts.slice(0, compiledMessage.header.numSignerAccounts);
  const signatures = {};
  for (const signerAddress of transactionSigners) {
    signatures[signerAddress] = null;
  }
  let lifetimeConstraint;
  if (isTransactionMessageWithBlockhashLifetime(transactionMessage)) {
    lifetimeConstraint = {
      blockhash: transactionMessage.lifetimeConstraint.blockhash,
      lastValidBlockHeight: transactionMessage.lifetimeConstraint.lastValidBlockHeight
    };
  } else if (isTransactionMessageWithDurableNonceLifetime(transactionMessage)) {
    lifetimeConstraint = {
      nonce: transactionMessage.lifetimeConstraint.nonce,
      nonceAccountAddress: transactionMessage.instructions[0].accounts[0].address
    };
  }
  return Object.freeze({
    ...lifetimeConstraint ? { lifetimeConstraint } : void 0,
    messageBytes,
    signatures: Object.freeze(signatures)
  });
}
var base58Decoder;
function getSignatureFromTransaction(transaction) {
  if (!base58Decoder) base58Decoder = getBase58Decoder();
  const signatureBytes = Object.values(transaction.signatures)[0];
  if (!signatureBytes) {
    throw new SolanaError(SOLANA_ERROR__TRANSACTION__FEE_PAYER_SIGNATURE_MISSING);
  }
  const transactionSignature = base58Decoder.decode(signatureBytes);
  return transactionSignature;
}
async function partiallySignTransaction(keyPairs, transaction) {
  let newSignatures;
  let unexpectedSigners;
  await Promise.all(
    keyPairs.map(async (keyPair) => {
      const address2 = await getAddressFromPublicKey(keyPair.publicKey);
      const existingSignature = transaction.signatures[address2];
      if (existingSignature === void 0) {
        unexpectedSigners ||= /* @__PURE__ */ new Set();
        unexpectedSigners.add(address2);
        return;
      }
      if (unexpectedSigners) {
        return;
      }
      const newSignature = await signBytes(keyPair.privateKey, transaction.messageBytes);
      if (existingSignature !== null && bytesEqual(newSignature, existingSignature)) {
        return;
      }
      newSignatures ||= {};
      newSignatures[address2] = newSignature;
    })
  );
  if (unexpectedSigners && unexpectedSigners.size > 0) {
    const expectedSigners = Object.keys(transaction.signatures);
    throw new SolanaError(SOLANA_ERROR__TRANSACTION__ADDRESSES_CANNOT_SIGN_TRANSACTION, {
      expectedAddresses: expectedSigners,
      unexpectedAddresses: [...unexpectedSigners]
    });
  }
  if (!newSignatures) {
    return transaction;
  }
  return Object.freeze({
    ...transaction,
    signatures: Object.freeze({
      ...transaction.signatures,
      ...newSignatures
    })
  });
}
function assertIsFullySignedTransaction(transaction) {
  const missingSigs = [];
  Object.entries(transaction.signatures).forEach(([address2, signatureBytes]) => {
    if (!signatureBytes) {
      missingSigs.push(address2);
    }
  });
  if (missingSigs.length > 0) {
    throw new SolanaError(SOLANA_ERROR__TRANSACTION__SIGNATURES_MISSING, {
      addresses: missingSigs
    });
  }
}
function getBase64EncodedWireTransaction(transaction) {
  const wireTransactionBytes = getTransactionEncoder().encode(transaction);
  return getBase64Decoder().decode(wireTransactionBytes);
}
var TRANSACTION_PACKET_SIZE = 1280;
var TRANSACTION_PACKET_HEADER = 40 + 8;
var TRANSACTION_SIZE_LIMIT = TRANSACTION_PACKET_SIZE - TRANSACTION_PACKET_HEADER;

// node_modules/@solana/rpc/dist/index.node.mjs
init_define_BUNDLED_UI();

// node_modules/@solana/rpc-api/dist/index.node.mjs
init_define_BUNDLED_UI();

// node_modules/@solana/rpc-spec/dist/index.node.mjs
init_define_BUNDLED_UI();

// node_modules/@solana/rpc-spec-types/dist/index.node.mjs
init_define_BUNDLED_UI();
function parseJsonWithBigInts(json2) {
  return JSON.parse(wrapIntegersInBigIntValueObject(json2), (_2, value) => {
    return isBigIntValueObject(value) ? unwrapBigIntValueObject(value) : value;
  });
}
function wrapIntegersInBigIntValueObject(json2) {
  const out = [];
  let inQuote = false;
  for (let ii = 0; ii < json2.length; ii++) {
    let isEscaped = false;
    if (json2[ii] === "\\") {
      out.push(json2[ii++]);
      isEscaped = !isEscaped;
    }
    if (json2[ii] === '"') {
      out.push(json2[ii]);
      if (!isEscaped) {
        inQuote = !inQuote;
      }
      continue;
    }
    if (!inQuote) {
      const consumedNumber = consumeNumber(json2, ii);
      if (consumedNumber?.length) {
        ii += consumedNumber.length - 1;
        if (consumedNumber.match(/\.|[eE]-/)) {
          out.push(consumedNumber);
        } else {
          out.push(wrapBigIntValueObject(consumedNumber));
        }
        continue;
      }
    }
    out.push(json2[ii]);
  }
  return out.join("");
}
function consumeNumber(json2, ii) {
  const JSON_NUMBER_REGEX = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?/;
  if (!json2[ii]?.match(/[-\d]/)) {
    return null;
  }
  const numberMatch = json2.slice(ii).match(JSON_NUMBER_REGEX);
  return numberMatch ? numberMatch[0] : null;
}
function wrapBigIntValueObject(value) {
  return `{"$n":"${value}"}`;
}
function unwrapBigIntValueObject({ $n: $n2 }) {
  if ($n2.match(/[eE]/)) {
    const [units, exponent] = $n2.split(/[eE]/);
    return BigInt(units) * BigInt(10) ** BigInt(exponent);
  }
  return BigInt($n2);
}
function isBigIntValueObject(value) {
  return !!value && typeof value === "object" && "$n" in value && typeof value.$n === "string";
}
var _nextMessageId = 0n;
function getNextMessageId() {
  const id = _nextMessageId;
  _nextMessageId++;
  return id.toString();
}
function createRpcMessage(request) {
  return {
    id: getNextMessageId(),
    jsonrpc: "2.0",
    method: request.methodName,
    params: request.params
  };
}
function stringifyJsonWithBigInts(value, space) {
  return unwrapBigIntValueObject2(
    JSON.stringify(value, (_2, v2) => typeof v2 === "bigint" ? wrapBigIntValueObject2(v2) : v2, space)
  );
}
function wrapBigIntValueObject2(value) {
  return { $n: `${value}` };
}
function unwrapBigIntValueObject2(value) {
  return value.replace(/\{\s*"\$n"\s*:\s*"(-?\d+)"\s*\}/g, "$1");
}

// node_modules/@solana/rpc-spec/dist/index.node.mjs
function createRpc(rpcConfig) {
  return makeProxy(rpcConfig);
}
function makeProxy(rpcConfig) {
  return new Proxy(rpcConfig.api, {
    defineProperty() {
      return false;
    },
    deleteProperty() {
      return false;
    },
    get(target, p3, receiver) {
      if (p3 === "then") {
        return void 0;
      }
      return function(...rawParams) {
        const methodName = p3.toString();
        const getApiPlan = Reflect.get(target, methodName, receiver);
        if (!getApiPlan) {
          throw new SolanaError(SOLANA_ERROR__RPC__API_PLAN_MISSING_FOR_RPC_METHOD, {
            method: methodName,
            params: rawParams
          });
        }
        const apiPlan = getApiPlan(...rawParams);
        return createPendingRpcRequest(rpcConfig, apiPlan);
      };
    }
  });
}
function createPendingRpcRequest({ transport }, plan) {
  return {
    async send(options2) {
      return await plan.execute({ signal: options2?.abortSignal, transport });
    }
  };
}
function createJsonRpcApi(config) {
  return new Proxy({}, {
    defineProperty() {
      return false;
    },
    deleteProperty() {
      return false;
    },
    get(...args) {
      const [_2, p3] = args;
      const methodName = p3.toString();
      return function(...rawParams) {
        const rawRequest = Object.freeze({ methodName, params: rawParams });
        const request = config?.requestTransformer ? config?.requestTransformer(rawRequest) : rawRequest;
        return Object.freeze({
          execute: async ({ signal, transport }) => {
            const payload = createRpcMessage(request);
            const response = await transport({ payload, signal });
            if (!config?.responseTransformer) {
              return response;
            }
            return config.responseTransformer(response, request);
          }
        });
      };
    }
  });
}
function isJsonRpcPayload(payload) {
  if (payload == null || typeof payload !== "object" || Array.isArray(payload)) {
    return false;
  }
  return "jsonrpc" in payload && payload.jsonrpc === "2.0" && "method" in payload && typeof payload.method === "string" && "params" in payload;
}

// node_modules/@solana/rpc-transformers/dist/index.node.mjs
init_define_BUNDLED_UI();
function downcastNodeToNumberIfBigint(value) {
  return typeof value === "bigint" ? (
    // FIXME(solana-labs/solana/issues/30341) Create a data type to represent u64 in the Solana
    // JSON RPC implementation so that we can throw away this entire patcher instead of unsafely
    // downcasting `bigints` to `numbers`.
    Number(value)
  ) : value;
}
var KEYPATH_WILDCARD = {};
function getTreeWalker(visitors) {
  return function traverse(node, state) {
    if (Array.isArray(node)) {
      return node.map((element, ii) => {
        const nextState = {
          ...state,
          keyPath: [...state.keyPath, ii]
        };
        return traverse(element, nextState);
      });
    } else if (typeof node === "object" && node !== null) {
      const out = {};
      for (const propName in node) {
        if (!Object.prototype.hasOwnProperty.call(node, propName)) {
          continue;
        }
        const nextState = {
          ...state,
          keyPath: [...state.keyPath, propName]
        };
        out[propName] = traverse(node[propName], nextState);
      }
      return out;
    } else {
      return visitors.reduce((acc, visitNode) => visitNode(acc, state), node);
    }
  };
}
function getTreeWalkerRequestTransformer(visitors, initialState) {
  return (request) => {
    const traverse = getTreeWalker(visitors);
    return Object.freeze({
      ...request,
      params: traverse(request.params, initialState)
    });
  };
}
function getTreeWalkerResponseTransformer(visitors, initialState) {
  return (json2) => getTreeWalker(visitors)(json2, initialState);
}
function getBigIntDowncastRequestTransformer() {
  return getTreeWalkerRequestTransformer([downcastNodeToNumberIfBigint], { keyPath: [] });
}
function applyDefaultCommitment({
  commitmentPropertyName,
  params,
  optionsObjectPositionInParams,
  overrideCommitment
}) {
  const paramInTargetPosition = params[optionsObjectPositionInParams];
  if (
    // There's no config.
    paramInTargetPosition === void 0 || // There is a config object.
    paramInTargetPosition && typeof paramInTargetPosition === "object" && !Array.isArray(paramInTargetPosition)
  ) {
    if (
      // The config object already has a commitment set.
      paramInTargetPosition && commitmentPropertyName in paramInTargetPosition
    ) {
      if (!paramInTargetPosition[commitmentPropertyName] || paramInTargetPosition[commitmentPropertyName] === "finalized") {
        const nextParams = [...params];
        const {
          [commitmentPropertyName]: _2,
          // eslint-disable-line @typescript-eslint/no-unused-vars
          ...rest
        } = paramInTargetPosition;
        if (Object.keys(rest).length > 0) {
          nextParams[optionsObjectPositionInParams] = rest;
        } else {
          if (optionsObjectPositionInParams === nextParams.length - 1) {
            nextParams.length--;
          } else {
            nextParams[optionsObjectPositionInParams] = void 0;
          }
        }
        return nextParams;
      }
    } else if (overrideCommitment !== "finalized") {
      const nextParams = [...params];
      nextParams[optionsObjectPositionInParams] = {
        ...paramInTargetPosition,
        [commitmentPropertyName]: overrideCommitment
      };
      return nextParams;
    }
  }
  return params;
}
function getDefaultCommitmentRequestTransformer({
  defaultCommitment,
  optionsObjectPositionByMethod
}) {
  return (request) => {
    const { params, methodName } = request;
    if (!Array.isArray(params)) {
      return request;
    }
    const optionsObjectPositionInParams = optionsObjectPositionByMethod[methodName];
    if (optionsObjectPositionInParams == null) {
      return request;
    }
    return Object.freeze({
      methodName,
      params: applyDefaultCommitment({
        commitmentPropertyName: methodName === "sendTransaction" ? "preflightCommitment" : "commitment",
        optionsObjectPositionInParams,
        overrideCommitment: defaultCommitment,
        params
      })
    });
  };
}
function getIntegerOverflowNodeVisitor(onIntegerOverflow) {
  return (value, { keyPath }) => {
    if (typeof value === "bigint") {
      if (onIntegerOverflow && (value > Number.MAX_SAFE_INTEGER || value < -Number.MAX_SAFE_INTEGER)) {
        onIntegerOverflow(keyPath, value);
      }
    }
    return value;
  };
}
function getIntegerOverflowRequestTransformer(onIntegerOverflow) {
  return (request) => {
    const transformer = getTreeWalkerRequestTransformer(
      [getIntegerOverflowNodeVisitor((...args) => onIntegerOverflow(request, ...args))],
      { keyPath: [] }
    );
    return transformer(request);
  };
}
var OPTIONS_OBJECT_POSITION_BY_METHOD = {
  accountNotifications: 1,
  blockNotifications: 1,
  getAccountInfo: 1,
  getBalance: 1,
  getBlock: 1,
  getBlockHeight: 0,
  getBlockProduction: 0,
  getBlocks: 2,
  getBlocksWithLimit: 2,
  getEpochInfo: 0,
  getFeeForMessage: 1,
  getInflationGovernor: 0,
  getInflationReward: 1,
  getLargestAccounts: 0,
  getLatestBlockhash: 0,
  getLeaderSchedule: 1,
  getMinimumBalanceForRentExemption: 1,
  getMultipleAccounts: 1,
  getProgramAccounts: 1,
  getSignaturesForAddress: 1,
  getSlot: 0,
  getSlotLeader: 0,
  getStakeMinimumDelegation: 0,
  getSupply: 0,
  getTokenAccountBalance: 1,
  getTokenAccountsByDelegate: 2,
  getTokenAccountsByOwner: 2,
  getTokenLargestAccounts: 1,
  getTokenSupply: 1,
  getTransaction: 1,
  getTransactionCount: 0,
  getVoteAccounts: 0,
  isBlockhashValid: 1,
  logsNotifications: 1,
  programNotifications: 1,
  requestAirdrop: 2,
  sendTransaction: 1,
  signatureNotifications: 1,
  simulateTransaction: 1
};
function getDefaultRequestTransformerForSolanaRpc(config) {
  const handleIntegerOverflow = config?.onIntegerOverflow;
  return (request) => {
    return pipe(
      request,
      handleIntegerOverflow ? getIntegerOverflowRequestTransformer(handleIntegerOverflow) : (r) => r,
      getBigIntDowncastRequestTransformer(),
      getDefaultCommitmentRequestTransformer({
        defaultCommitment: config?.defaultCommitment,
        optionsObjectPositionByMethod: OPTIONS_OBJECT_POSITION_BY_METHOD
      })
    );
  };
}
function getBigIntUpcastVisitor(allowedNumericKeyPaths) {
  return function upcastNodeToBigIntIfNumber(value, { keyPath }) {
    const isInteger = typeof value === "number" && Number.isInteger(value) || typeof value === "bigint";
    if (!isInteger) return value;
    if (keyPathIsAllowedToBeNumeric(keyPath, allowedNumericKeyPaths)) {
      return Number(value);
    } else {
      return BigInt(value);
    }
  };
}
function keyPathIsAllowedToBeNumeric(keyPath, allowedNumericKeyPaths) {
  return allowedNumericKeyPaths.some((prohibitedKeyPath) => {
    if (prohibitedKeyPath.length !== keyPath.length) {
      return false;
    }
    for (let ii = keyPath.length - 1; ii >= 0; ii--) {
      const keyPathPart = keyPath[ii];
      const prohibitedKeyPathPart = prohibitedKeyPath[ii];
      if (prohibitedKeyPathPart !== keyPathPart && (prohibitedKeyPathPart !== KEYPATH_WILDCARD || typeof keyPathPart !== "number")) {
        return false;
      }
    }
    return true;
  });
}
function getBigIntUpcastResponseTransformer(allowedNumericKeyPaths) {
  return getTreeWalkerResponseTransformer([getBigIntUpcastVisitor(allowedNumericKeyPaths)], { keyPath: [] });
}
function getResultResponseTransformer() {
  return (json2) => json2.result;
}
var jsonParsedTokenAccountsConfigs = [
  // parsed Token/Token22 token account
  ["data", "parsed", "info", "tokenAmount", "decimals"],
  ["data", "parsed", "info", "tokenAmount", "uiAmount"],
  ["data", "parsed", "info", "rentExemptReserve", "decimals"],
  ["data", "parsed", "info", "rentExemptReserve", "uiAmount"],
  ["data", "parsed", "info", "delegatedAmount", "decimals"],
  ["data", "parsed", "info", "delegatedAmount", "uiAmount"],
  ["data", "parsed", "info", "extensions", KEYPATH_WILDCARD, "state", "olderTransferFee", "transferFeeBasisPoints"],
  ["data", "parsed", "info", "extensions", KEYPATH_WILDCARD, "state", "newerTransferFee", "transferFeeBasisPoints"],
  ["data", "parsed", "info", "extensions", KEYPATH_WILDCARD, "state", "preUpdateAverageRate"],
  ["data", "parsed", "info", "extensions", KEYPATH_WILDCARD, "state", "currentRate"]
];
var jsonParsedAccountsConfigs = [
  ...jsonParsedTokenAccountsConfigs,
  // parsed AddressTableLookup account
  ["data", "parsed", "info", "lastExtendedSlotStartIndex"],
  // parsed Config account
  ["data", "parsed", "info", "slashPenalty"],
  ["data", "parsed", "info", "warmupCooldownRate"],
  // parsed Token/Token22 mint account
  ["data", "parsed", "info", "decimals"],
  // parsed Token/Token22 multisig account
  ["data", "parsed", "info", "numRequiredSigners"],
  ["data", "parsed", "info", "numValidSigners"],
  // parsed Stake account
  ["data", "parsed", "info", "stake", "delegation", "warmupCooldownRate"],
  // parsed Sysvar rent account
  ["data", "parsed", "info", "exemptionThreshold"],
  ["data", "parsed", "info", "burnPercent"],
  // parsed Vote account
  ["data", "parsed", "info", "commission"],
  ["data", "parsed", "info", "votes", KEYPATH_WILDCARD, "confirmationCount"]
];
var innerInstructionsConfigs = [
  ["index"],
  ["instructions", KEYPATH_WILDCARD, "accounts", KEYPATH_WILDCARD],
  ["instructions", KEYPATH_WILDCARD, "programIdIndex"],
  ["instructions", KEYPATH_WILDCARD, "stackHeight"]
];
var messageConfig = [
  ["addressTableLookups", KEYPATH_WILDCARD, "writableIndexes", KEYPATH_WILDCARD],
  ["addressTableLookups", KEYPATH_WILDCARD, "readonlyIndexes", KEYPATH_WILDCARD],
  ["header", "numReadonlySignedAccounts"],
  ["header", "numReadonlyUnsignedAccounts"],
  ["header", "numRequiredSignatures"],
  ["instructions", KEYPATH_WILDCARD, "accounts", KEYPATH_WILDCARD],
  ["instructions", KEYPATH_WILDCARD, "programIdIndex"],
  ["instructions", KEYPATH_WILDCARD, "stackHeight"]
];
function getSimulateTransactionAllowedNumericKeypaths() {
  return [
    ["loadedAccountsDataSize"],
    ...jsonParsedAccountsConfigs.map((c) => ["accounts", KEYPATH_WILDCARD, ...c]),
    ...innerInstructionsConfigs.map((c) => ["innerInstructions", KEYPATH_WILDCARD, ...c])
  ];
}
function getThrowSolanaErrorResponseTransformer() {
  return (json2, request) => {
    const jsonRpcResponse = json2;
    if ("error" in jsonRpcResponse) {
      const { error } = jsonRpcResponse;
      const isSendTransactionPreflightFailure = error && typeof error === "object" && "code" in error && (error.code === -32002 || error.code === -32002n);
      if (isSendTransactionPreflightFailure && "data" in error && error.data) {
        const treeWalker = getTreeWalkerResponseTransformer(
          [getBigIntUpcastVisitor(getSimulateTransactionAllowedNumericKeypaths())],
          { keyPath: [] }
        );
        const transformedData = treeWalker(error.data, request);
        const transformedError = { ...error, data: transformedData };
        throw getSolanaErrorFromJsonRpcError(transformedError);
      }
      throw getSolanaErrorFromJsonRpcError(jsonRpcResponse.error);
    }
    return jsonRpcResponse;
  };
}
function getDefaultResponseTransformerForSolanaRpc(config) {
  return (response, request) => {
    const methodName = request.methodName;
    const keyPaths = config?.allowedNumericKeyPaths && methodName ? config.allowedNumericKeyPaths[methodName] : void 0;
    return pipe(
      response,
      (r) => getThrowSolanaErrorResponseTransformer()(r, request),
      (r) => getResultResponseTransformer()(r, request),
      (r) => getBigIntUpcastResponseTransformer(keyPaths ?? [])(r, request)
    );
  };
}

// node_modules/@solana/rpc-api/dist/index.node.mjs
function createSolanaRpcApi(config) {
  return createJsonRpcApi({
    requestTransformer: getDefaultRequestTransformerForSolanaRpc(config),
    responseTransformer: getDefaultResponseTransformerForSolanaRpc({
      allowedNumericKeyPaths: getAllowedNumericKeypaths()
    })
  });
}
var memoizedKeypaths;
function getAllowedNumericKeypaths() {
  if (!memoizedKeypaths) {
    memoizedKeypaths = {
      getAccountInfo: jsonParsedAccountsConfigs.map((c) => ["value", ...c]),
      getBlock: [
        ["transactions", KEYPATH_WILDCARD, "meta", "preTokenBalances", KEYPATH_WILDCARD, "accountIndex"],
        [
          "transactions",
          KEYPATH_WILDCARD,
          "meta",
          "preTokenBalances",
          KEYPATH_WILDCARD,
          "uiTokenAmount",
          "decimals"
        ],
        ["transactions", KEYPATH_WILDCARD, "meta", "postTokenBalances", KEYPATH_WILDCARD, "accountIndex"],
        [
          "transactions",
          KEYPATH_WILDCARD,
          "meta",
          "postTokenBalances",
          KEYPATH_WILDCARD,
          "uiTokenAmount",
          "decimals"
        ],
        ["transactions", KEYPATH_WILDCARD, "meta", "rewards", KEYPATH_WILDCARD, "commission"],
        ...innerInstructionsConfigs.map((c) => [
          "transactions",
          KEYPATH_WILDCARD,
          "meta",
          "innerInstructions",
          KEYPATH_WILDCARD,
          ...c
        ]),
        ...messageConfig.map((c) => ["transactions", KEYPATH_WILDCARD, "transaction", "message", ...c]),
        ["rewards", KEYPATH_WILDCARD, "commission"]
      ],
      getClusterNodes: [
        [KEYPATH_WILDCARD, "featureSet"],
        [KEYPATH_WILDCARD, "shredVersion"]
      ],
      getInflationGovernor: [["initial"], ["foundation"], ["foundationTerm"], ["taper"], ["terminal"]],
      getInflationRate: [["foundation"], ["total"], ["validator"]],
      getInflationReward: [[KEYPATH_WILDCARD, "commission"]],
      getMultipleAccounts: jsonParsedAccountsConfigs.map((c) => ["value", KEYPATH_WILDCARD, ...c]),
      getProgramAccounts: jsonParsedAccountsConfigs.flatMap((c) => [
        ["value", KEYPATH_WILDCARD, "account", ...c],
        [KEYPATH_WILDCARD, "account", ...c]
      ]),
      getRecentPerformanceSamples: [[KEYPATH_WILDCARD, "samplePeriodSecs"]],
      getTokenAccountBalance: [
        ["value", "decimals"],
        ["value", "uiAmount"]
      ],
      getTokenAccountsByDelegate: jsonParsedTokenAccountsConfigs.map((c) => [
        "value",
        KEYPATH_WILDCARD,
        "account",
        ...c
      ]),
      getTokenAccountsByOwner: jsonParsedTokenAccountsConfigs.map((c) => [
        "value",
        KEYPATH_WILDCARD,
        "account",
        ...c
      ]),
      getTokenLargestAccounts: [
        ["value", KEYPATH_WILDCARD, "decimals"],
        ["value", KEYPATH_WILDCARD, "uiAmount"]
      ],
      getTokenSupply: [
        ["value", "decimals"],
        ["value", "uiAmount"]
      ],
      getTransaction: [
        ["meta", "preTokenBalances", KEYPATH_WILDCARD, "accountIndex"],
        ["meta", "preTokenBalances", KEYPATH_WILDCARD, "uiTokenAmount", "decimals"],
        ["meta", "postTokenBalances", KEYPATH_WILDCARD, "accountIndex"],
        ["meta", "postTokenBalances", KEYPATH_WILDCARD, "uiTokenAmount", "decimals"],
        ["meta", "rewards", KEYPATH_WILDCARD, "commission"],
        ...innerInstructionsConfigs.map((c) => ["meta", "innerInstructions", KEYPATH_WILDCARD, ...c]),
        ...messageConfig.map((c) => ["transaction", "message", ...c])
      ],
      getVersion: [["feature-set"]],
      getVoteAccounts: [
        ["current", KEYPATH_WILDCARD, "commission"],
        ["delinquent", KEYPATH_WILDCARD, "commission"]
      ],
      simulateTransaction: [
        ["value", "loadedAccountsDataSize"],
        ...jsonParsedAccountsConfigs.map((c) => ["value", "accounts", KEYPATH_WILDCARD, ...c]),
        ...innerInstructionsConfigs.map((c) => ["value", "innerInstructions", KEYPATH_WILDCARD, ...c])
      ]
    };
  }
  return memoizedKeypaths;
}

// node_modules/@solana/rpc-transport-http/dist/index.node.mjs
init_define_BUNDLED_UI();
var DISALLOWED_HEADERS = {
  accept: true,
  "content-length": true,
  "content-type": true
};
var FORBIDDEN_HEADERS = /* @__PURE__ */ Object.assign(
  {
    "accept-charset": true,
    "access-control-request-headers": true,
    "access-control-request-method": true,
    connection: true,
    "content-length": true,
    cookie: true,
    date: true,
    dnt: true,
    expect: true,
    host: true,
    "keep-alive": true,
    "permissions-policy": true,
    // Prefix matching is implemented in code, below.
    // 'proxy-': true,
    // 'sec-': true,
    referer: true,
    te: true,
    trailer: true,
    "transfer-encoding": true,
    upgrade: true,
    via: true
  },
  void 0,
  void 0
);
function assertIsAllowedHttpRequestHeaders(headers2) {
  const badHeaders = Object.keys(headers2).filter((headerName) => {
    const lowercaseHeaderName = headerName.toLowerCase();
    return DISALLOWED_HEADERS[headerName.toLowerCase()] === true || FORBIDDEN_HEADERS[headerName.toLowerCase()] === true || lowercaseHeaderName.startsWith("proxy-") || lowercaseHeaderName.startsWith("sec-");
  });
  if (badHeaders.length > 0) {
    throw new SolanaError(SOLANA_ERROR__RPC__TRANSPORT_HTTP_HEADER_FORBIDDEN, {
      headers: badHeaders
    });
  }
}
function normalizeHeaders(headers2) {
  const out = {};
  for (const headerName in headers2) {
    out[headerName.toLowerCase()] = headers2[headerName];
  }
  return out;
}
function createHttpTransport(config) {
  if (process.env.NODE_ENV !== "production" && false) ;
  const { fromJson, headers: headers2, toJson, url } = config;
  if (process.env.NODE_ENV !== "production" && headers2) {
    assertIsAllowedHttpRequestHeaders(headers2);
  }
  let dispatcherConfig;
  if ("dispatcher_NODE_ONLY" in config) {
    dispatcherConfig = { dispatcher: config.dispatcher_NODE_ONLY };
  }
  const customHeaders = headers2 && normalizeHeaders(headers2);
  return async function makeHttpRequest({
    payload,
    signal
  }) {
    const body = toJson ? toJson(payload) : JSON.stringify(payload);
    const requestInfo = {
      ...dispatcherConfig,
      body,
      headers: {
        ...customHeaders,
        // Keep these headers lowercase so they will override any user-supplied headers above.
        accept: "application/json",
        "content-length": body.length.toString(),
        "content-type": "application/json; charset=utf-8"
      },
      method: "POST",
      signal
    };
    const response = await fetch(url, requestInfo);
    if (!response.ok) {
      throw new SolanaError(SOLANA_ERROR__RPC__TRANSPORT_HTTP_ERROR, {
        headers: response.headers,
        message: response.statusText,
        statusCode: response.status
      });
    }
    if (fromJson) {
      return fromJson(await response.text(), payload);
    }
    return await response.json();
  };
}
var SOLANA_RPC_METHODS = [
  "getAccountInfo",
  "getBalance",
  "getBlock",
  "getBlockCommitment",
  "getBlockHeight",
  "getBlockProduction",
  "getBlocks",
  "getBlocksWithLimit",
  "getBlockTime",
  "getClusterNodes",
  "getEpochInfo",
  "getEpochSchedule",
  "getFeeForMessage",
  "getFirstAvailableBlock",
  "getGenesisHash",
  "getHealth",
  "getHighestSnapshotSlot",
  "getIdentity",
  "getInflationGovernor",
  "getInflationRate",
  "getInflationReward",
  "getLargestAccounts",
  "getLatestBlockhash",
  "getLeaderSchedule",
  "getMaxRetransmitSlot",
  "getMaxShredInsertSlot",
  "getMinimumBalanceForRentExemption",
  "getMultipleAccounts",
  "getProgramAccounts",
  "getRecentPerformanceSamples",
  "getRecentPrioritizationFees",
  "getSignaturesForAddress",
  "getSignatureStatuses",
  "getSlot",
  "getSlotLeader",
  "getSlotLeaders",
  "getStakeMinimumDelegation",
  "getSupply",
  "getTokenAccountBalance",
  "getTokenAccountsByDelegate",
  "getTokenAccountsByOwner",
  "getTokenLargestAccounts",
  "getTokenSupply",
  "getTransaction",
  "getTransactionCount",
  "getVersion",
  "getVoteAccounts",
  "index",
  "isBlockhashValid",
  "minimumLedgerSlot",
  "requestAirdrop",
  "sendTransaction",
  "simulateTransaction"
];
function isSolanaRequest(payload) {
  return isJsonRpcPayload(payload) && SOLANA_RPC_METHODS.includes(payload.method);
}
function createHttpTransportForSolanaRpc(config) {
  return createHttpTransport({
    ...config,
    fromJson: (rawResponse, payload) => isSolanaRequest(payload) ? parseJsonWithBigInts(rawResponse) : JSON.parse(rawResponse),
    toJson: (payload) => isSolanaRequest(payload) ? stringifyJsonWithBigInts(payload) : JSON.stringify(payload)
  });
}

// node_modules/@solana/rpc/dist/index.node.mjs
import { setMaxListeners } from "events";

// node_modules/@solana/fast-stable-stringify/dist/index.node.mjs
init_define_BUNDLED_UI();
var objToString = Object.prototype.toString;
var objKeys = Object.keys || function(obj) {
  const keys = [];
  for (const name in obj) {
    keys.push(name);
  }
  return keys;
};
function stringify(val, isArrayProp) {
  let i2, max, str, keys, key, propVal, toStr;
  if (val === true) {
    return "true";
  }
  if (val === false) {
    return "false";
  }
  switch (typeof val) {
    case "object":
      if (val === null) {
        return null;
      } else if ("toJSON" in val && typeof val.toJSON === "function") {
        return stringify(val.toJSON(), isArrayProp);
      } else {
        toStr = objToString.call(val);
        if (toStr === "[object Array]") {
          str = "[";
          max = val.length - 1;
          for (i2 = 0; i2 < max; i2++) {
            str += stringify(val[i2], true) + ",";
          }
          if (max > -1) {
            str += stringify(val[i2], true);
          }
          return str + "]";
        } else if (toStr === "[object Object]") {
          keys = objKeys(val).sort();
          max = keys.length;
          str = "";
          i2 = 0;
          while (i2 < max) {
            key = keys[i2];
            propVal = stringify(val[key], false);
            if (propVal !== void 0) {
              if (str) {
                str += ",";
              }
              str += JSON.stringify(key) + ":" + propVal;
            }
            i2++;
          }
          return "{" + str + "}";
        } else {
          return JSON.stringify(val);
        }
      }
    case "function":
    case "undefined":
      return isArrayProp ? null : void 0;
    case "bigint":
      return `${val.toString()}n`;
    case "string":
      return JSON.stringify(val);
    default:
      return isFinite(val) ? val : null;
  }
}
function index_default(val) {
  const returnVal = stringify(val, false);
  if (returnVal !== void 0) {
    return "" + returnVal;
  }
}

// node_modules/@solana/rpc/dist/index.node.mjs
function createSolanaJsonRpcIntegerOverflowError(methodName, keyPath, value) {
  let argumentLabel = "";
  if (typeof keyPath[0] === "number") {
    const argPosition = keyPath[0] + 1;
    const lastDigit = argPosition % 10;
    const lastTwoDigits = argPosition % 100;
    if (lastDigit == 1 && lastTwoDigits != 11) {
      argumentLabel = argPosition + "st";
    } else if (lastDigit == 2 && lastTwoDigits != 12) {
      argumentLabel = argPosition + "nd";
    } else if (lastDigit == 3 && lastTwoDigits != 13) {
      argumentLabel = argPosition + "rd";
    } else {
      argumentLabel = argPosition + "th";
    }
  } else {
    argumentLabel = `\`${keyPath[0].toString()}\``;
  }
  const path = keyPath.length > 1 ? keyPath.slice(1).map((pathPart) => typeof pathPart === "number" ? `[${pathPart}]` : pathPart).join(".") : void 0;
  const error = new SolanaError(SOLANA_ERROR__RPC__INTEGER_OVERFLOW, {
    argumentLabel,
    keyPath,
    methodName,
    optionalPathLabel: path ? ` at path \`${path}\`` : "",
    value,
    ...path !== void 0 ? { path } : void 0
  });
  safeCaptureStackTrace(error, createSolanaJsonRpcIntegerOverflowError);
  return error;
}
var DEFAULT_RPC_CONFIG = {
  defaultCommitment: "confirmed",
  onIntegerOverflow(request, keyPath, value) {
    throw createSolanaJsonRpcIntegerOverflowError(request.methodName, keyPath, value);
  }
};
var e2 = class extends globalThis.AbortController {
  constructor(...t) {
    super(...t), setMaxListeners(Number.MAX_SAFE_INTEGER, this.signal);
  }
};
var EXPLICIT_ABORT_TOKEN;
function createExplicitAbortToken() {
  return process.env.NODE_ENV !== "production" ? {
    EXPLICIT_ABORT_TOKEN: "This object is thrown from the request that underlies a series of coalesced requests when the last request in that series aborts"
  } : {};
}
function getRpcTransportWithRequestCoalescing(transport, getDeduplicationKey) {
  let coalescedRequestsByDeduplicationKey;
  return async function makeCoalescedHttpRequest(request) {
    const { payload, signal } = request;
    const deduplicationKey = getDeduplicationKey(payload);
    if (deduplicationKey === void 0) {
      return await transport(request);
    }
    if (!coalescedRequestsByDeduplicationKey) {
      queueMicrotask(() => {
        coalescedRequestsByDeduplicationKey = void 0;
      });
      coalescedRequestsByDeduplicationKey = {};
    }
    if (coalescedRequestsByDeduplicationKey[deduplicationKey] == null) {
      const abortController = new e2();
      const responsePromise = (async () => {
        try {
          return await transport({
            ...request,
            signal: abortController.signal
          });
        } catch (e22) {
          if (e22 === (EXPLICIT_ABORT_TOKEN ||= createExplicitAbortToken())) {
            return;
          }
          throw e22;
        }
      })();
      coalescedRequestsByDeduplicationKey[deduplicationKey] = {
        abortController,
        numConsumers: 0,
        responsePromise
      };
    }
    const coalescedRequest = coalescedRequestsByDeduplicationKey[deduplicationKey];
    coalescedRequest.numConsumers++;
    if (signal) {
      const responsePromise = coalescedRequest.responsePromise;
      return await new Promise((resolve2, reject) => {
        const handleAbort = (e22) => {
          signal.removeEventListener("abort", handleAbort);
          coalescedRequest.numConsumers -= 1;
          queueMicrotask(() => {
            if (coalescedRequest.numConsumers === 0) {
              const abortController = coalescedRequest.abortController;
              abortController.abort(EXPLICIT_ABORT_TOKEN ||= createExplicitAbortToken());
            }
          });
          reject(e22.target.reason);
        };
        signal.addEventListener("abort", handleAbort);
        responsePromise.then(resolve2).catch(reject).finally(() => {
          signal.removeEventListener("abort", handleAbort);
        });
      });
    } else {
      return await coalescedRequest.responsePromise;
    }
  };
}
function getSolanaRpcPayloadDeduplicationKey(payload) {
  return isJsonRpcPayload(payload) ? index_default([payload.method, payload.params]) : void 0;
}
function normalizeHeaders2(headers2) {
  const out = {};
  for (const headerName in headers2) {
    out[headerName.toLowerCase()] = headers2[headerName];
  }
  return out;
}
function createDefaultRpcTransport(config) {
  return pipe(
    createHttpTransportForSolanaRpc({
      ...config,
      headers: {
        ...{
          // Keep these headers lowercase so they will be overridden by any user-supplied headers below.
          "accept-encoding": (
            // Natively supported by Node LTS v20.18.0 and above.
            "br,gzip,deflate"
          )
          // Brotli, gzip, and Deflate, in that order.
        },
        ...config.headers ? normalizeHeaders2(config.headers) : void 0,
        ...{
          // Keep these headers lowercase so they will override any user-supplied headers above.
          "solana-client": `js/${"6.1.0"}`
        }
      }
    }),
    (transport) => getRpcTransportWithRequestCoalescing(transport, getSolanaRpcPayloadDeduplicationKey)
  );
}
function createSolanaRpcFromTransport(transport) {
  return createRpc({
    api: createSolanaRpcApi(DEFAULT_RPC_CONFIG),
    transport
  });
}

// node_modules/@solana/signers/dist/index.node.mjs
init_define_BUNDLED_UI();
function deduplicateSigners(signers) {
  const deduplicated = {};
  signers.forEach((signer2) => {
    if (!deduplicated[signer2.address]) {
      deduplicated[signer2.address] = signer2;
    } else if (deduplicated[signer2.address] !== signer2) {
      throw new SolanaError(SOLANA_ERROR__SIGNER__ADDRESS_CANNOT_HAVE_MULTIPLE_SIGNERS, {
        address: signer2.address
      });
    }
  });
  return Object.values(deduplicated);
}
function isTransactionModifyingSigner(value) {
  return "modifyAndSignTransactions" in value && typeof value.modifyAndSignTransactions === "function";
}
function isTransactionPartialSigner(value) {
  return "signTransactions" in value && typeof value.signTransactions === "function";
}
function isTransactionSendingSigner(value) {
  return "signAndSendTransactions" in value && typeof value.signAndSendTransactions === "function";
}
function isTransactionSigner(value) {
  return isTransactionPartialSigner(value) || isTransactionModifyingSigner(value) || isTransactionSendingSigner(value);
}
function getSignersFromInstruction(instruction) {
  return deduplicateSigners(
    (instruction.accounts ?? []).flatMap((account) => "signer" in account ? account.signer : [])
  );
}
function getSignersFromTransactionMessage(transaction) {
  return deduplicateSigners([
    ...transaction.feePayer && isTransactionSigner(transaction.feePayer) ? [transaction.feePayer] : [],
    ...transaction.instructions.flatMap(getSignersFromInstruction)
  ]);
}
function setTransactionMessageFeePayerSigner(feePayer, transactionMessage) {
  Object.freeze(feePayer);
  const out = { ...transactionMessage, feePayer };
  Object.freeze(out);
  return out;
}
async function createSignerFromKeyPair(keyPair) {
  const address2 = await getAddressFromPublicKey(keyPair.publicKey);
  const out = {
    address: address2,
    keyPair,
    signMessages: (messages) => Promise.all(
      messages.map(
        async (message) => Object.freeze({ [address2]: await signBytes(keyPair.privateKey, message.content) })
      )
    ),
    signTransactions: (transactions) => Promise.all(
      transactions.map(async (transaction) => {
        const signedTransaction = await partiallySignTransaction([keyPair], transaction);
        return Object.freeze({ [address2]: signedTransaction.signatures[address2] });
      })
    )
  };
  return Object.freeze(out);
}
async function createKeyPairSignerFromBytes(bytes2, extractable) {
  return await createSignerFromKeyPair(await createKeyPairFromBytes(bytes2, extractable));
}
async function createKeyPairSignerFromPrivateKeyBytes(bytes2, extractable) {
  return await createSignerFromKeyPair(await createKeyPairFromPrivateKeyBytes(bytes2, extractable));
}
function createNoopSigner(address2) {
  const out = {
    address: address2,
    signMessages: (messages) => Promise.resolve(messages.map(() => Object.freeze({}))),
    signTransactions: (transactions) => Promise.resolve(transactions.map(() => Object.freeze({})))
  };
  return Object.freeze(out);
}
async function partiallySignTransactionMessageWithSigners(transactionMessage, config) {
  const { partialSigners, modifyingSigners } = categorizeTransactionSigners(
    deduplicateSigners(getSignersFromTransactionMessage(transactionMessage).filter(isTransactionSigner)),
    { identifySendingSigner: false }
  );
  return await signModifyingAndPartialTransactionSigners(
    transactionMessage,
    modifyingSigners,
    partialSigners,
    config
  );
}
async function signTransactionMessageWithSigners(transactionMessage, config) {
  const signedTransaction = await partiallySignTransactionMessageWithSigners(transactionMessage, config);
  assertIsFullySignedTransaction(signedTransaction);
  return signedTransaction;
}
function categorizeTransactionSigners(signers, config = {}) {
  const identifySendingSigner = config.identifySendingSigner ?? true;
  const sendingSigner = identifySendingSigner ? identifyTransactionSendingSigner(signers) : null;
  const otherSigners = signers.filter(
    (signer2) => signer2 !== sendingSigner && (isTransactionModifyingSigner(signer2) || isTransactionPartialSigner(signer2))
  );
  const modifyingSigners = identifyTransactionModifyingSigners(otherSigners);
  const partialSigners = otherSigners.filter(isTransactionPartialSigner).filter((signer2) => !modifyingSigners.includes(signer2));
  return Object.freeze({ modifyingSigners, partialSigners, sendingSigner });
}
function identifyTransactionSendingSigner(signers) {
  const sendingSigners = signers.filter(isTransactionSendingSigner);
  if (sendingSigners.length === 0) return null;
  const sendingOnlySigners = sendingSigners.filter(
    (signer2) => !isTransactionModifyingSigner(signer2) && !isTransactionPartialSigner(signer2)
  );
  if (sendingOnlySigners.length > 0) {
    return sendingOnlySigners[0];
  }
  return sendingSigners[0];
}
function identifyTransactionModifyingSigners(signers) {
  const modifyingSigners = signers.filter(isTransactionModifyingSigner);
  if (modifyingSigners.length === 0) return [];
  const nonPartialSigners = modifyingSigners.filter((signer2) => !isTransactionPartialSigner(signer2));
  if (nonPartialSigners.length > 0) return nonPartialSigners;
  return [modifyingSigners[0]];
}
async function signModifyingAndPartialTransactionSigners(transactionMessage, modifyingSigners = [], partialSigners = [], config) {
  const transaction = compileTransaction(transactionMessage);
  const modifiedTransaction = await modifyingSigners.reduce(
    async (transaction2, modifyingSigner) => {
      config?.abortSignal?.throwIfAborted();
      const [tx] = await modifyingSigner.modifyAndSignTransactions([await transaction2], config);
      return Object.freeze(tx);
    },
    Promise.resolve(transaction)
  );
  config?.abortSignal?.throwIfAborted();
  const signatureDictionaries = await Promise.all(
    partialSigners.map(async (partialSigner) => {
      const [signatures] = await partialSigner.signTransactions([modifiedTransaction], config);
      return signatures;
    })
  );
  return Object.freeze({
    ...modifiedTransaction,
    signatures: Object.freeze(
      signatureDictionaries.reduce((signatures, signatureDictionary) => {
        return { ...signatures, ...signatureDictionary };
      }, modifiedTransaction.signatures ?? {})
    )
  });
}
var o2 = globalThis.TextEncoder;

// chain.mjs
init_define_BUNDLED_UI();

// node_modules/@staratlas/dev-player-profile/dist/dist.es.js
init_define_BUNDLED_UI();
var Pn = 1;
var Un = 2;
var wn = 3;
var xn = 4;
var Fn = 5;
var $n = 6;
var Bn = 7;
var Gn = 8;
var Vn = 9;
var zn = 10;
var Yn = 11;
var kn = 12;
var Wn = -32700;
var Hn = -32603;
var Kn = -32602;
var Xn = -32601;
var jn = -32600;
var Jn = -32019;
var Zn = -32018;
var qn = -32017;
var Qn = -32016;
var er = -32015;
var tr = -32014;
var nr = -32013;
var rr = -32012;
var ar = -32011;
var or = -32010;
var sr = -32009;
var cr = -32008;
var ir = -32007;
var _r = -32006;
var Rr = -32005;
var Ar = -32004;
var ur = -32003;
var dr = -32002;
var lr = -32001;
var Pe = 28e5;
var Ue = 2800001;
var Er = 2800002;
var Or = 2800003;
var Nr = 2800004;
var Sr = 2800005;
var we = 2800006;
var xe = 2800007;
var Ee = 2800008;
var Fe = 2800009;
var mr = 2800010;
var Ir = 2800011;
var $e = 323e4;
var Be = 32300001;
var Ge = 3230002;
var Tr = 3230003;
var fr = 3230004;
var Ve = 361e4;
var ze = 3610001;
var gr = 3610002;
var Lr = 3610003;
var Cr = 3610004;
var hr = 3610005;
var pr = 3610006;
var vr = 3610007;
var br = 3611e3;
var Dr = 3704e3;
var yr = 3704001;
var Mr = 3704002;
var Pr = 3704003;
var Ur = 3704004;
var wr = 3704005;
var xr = 3704006;
var Fr = 3712e3;
var Ye = 4128e3;
var $r = 4128001;
var Br = 4128002;
var ue = 4615e3;
var Gr = 4615001;
var Vr = 4615002;
var zr = 4615003;
var Yr = 4615004;
var kr = 4615005;
var Wr = 4615006;
var Hr = 4615007;
var Kr = 4615008;
var Xr = 4615009;
var jr = 4615010;
var Jr = 4615011;
var Zr = 4615012;
var qr = 4615013;
var Qr = 4615014;
var ea = 4615015;
var ta = 4615016;
var na = 4615017;
var ra = 4615018;
var aa = 4615019;
var oa = 4615020;
var sa = 4615021;
var ca = 4615022;
var ia = 4615023;
var _a = 4615024;
var Ra = 4615025;
var ke = 4615026;
var Aa = 4615027;
var ua = 4615028;
var da = 4615029;
var la = 4615030;
var Ea = 4615031;
var Oa = 4615032;
var Na = 4615033;
var Sa = 4615034;
var ma = 4615035;
var Ia = 4615036;
var Ta = 4615037;
var fa = 4615038;
var ga = 4615039;
var La = 4615040;
var Ca = 4615041;
var ha = 4615042;
var pa = 4615043;
var va = 4615044;
var ba = 4615045;
var Da = 4615046;
var ya = 4615047;
var Ma = 4615048;
var Pa = 4615049;
var Ua = 4615050;
var wa = 4615051;
var xa = 4615052;
var Fa = 4615053;
var $a = 4615054;
var Ba = 5508e3;
var Ga = 5508001;
var Va = 5508002;
var za = 5508003;
var Ya = 5508004;
var ka = 5508005;
var Wa = 5508006;
var Ha = 5508007;
var Ka = 5508008;
var Xa = 5508009;
var ja = 5508010;
var Ja = 5508011;
var Za = 5508012;
var qa = 5607e3;
var Qa = 5607001;
var eo = 5607002;
var to = 5607003;
var no = 5607004;
var ro = 5607005;
var ao = 5607006;
var oo = 5607007;
var so = 5607008;
var co = 5607009;
var io = 5607010;
var _o = 5607011;
var Ro = 5607012;
var Ao = 5607013;
var uo = 5607014;
var lo = 5607015;
var Eo = 5607016;
var Oo = 5607017;
var No = 5663e3;
var So = 5663001;
var mo = 5663002;
var Io = 5663003;
var To = 5663004;
var fo = 5663005;
var go = 5663006;
var Lo = 5663007;
var Co = 5663008;
var ho = 5663009;
var po = 5663010;
var vo = 5663011;
var bo = 5663012;
var Do = 5663013;
var yo = 5663014;
var Mo = 5663015;
var Po = 5663016;
var Uo = 5663017;
var wo = 5663018;
var xo = 5663019;
var Fo = 5663020;
var $o = 5663021;
var Bo = 5663022;
var Go = 5663023;
var Vo = 5663024;
var zo = 5663025;
var Yo = 5663026;
var ko = 5663027;
var Wo = 5663028;
var Ho = 5663029;
var Ko = 5663030;
var Xo = 5663031;
var jo = 5663032;
var Jo = 5663033;
var Zo = 5663034;
var qo = 5663035;
var Qo = 705e4;
var es = 7050001;
var ts = 7050002;
var ns = 7050003;
var rs = 7050004;
var as = 7050005;
var os = 7050006;
var ss = 7050007;
var cs = 7050008;
var is = 7050009;
var _s = 7050010;
var Rs = 7050011;
var As = 7050012;
var us = 7050013;
var ds = 7050014;
var ls = 7050015;
var Es = 7050016;
var Os = 7050017;
var Ns = 7050018;
var Ss = 7050019;
var ms = 7050020;
var Is = 7050021;
var Ts = 7050022;
var fs = 7050023;
var gs = 7050024;
var Ls = 7050025;
var Cs = 7050026;
var hs = 7050027;
var ps = 7050028;
var vs = 7050029;
var bs = 7050030;
var Ds = 7050031;
var ys = 7050032;
var Ms = 7050033;
var Ps = 7050034;
var Us = 7050035;
var ws = 7050036;
var xs = 7618e3;
var Fs = 7618001;
var $s = 7618002;
var Bs = 7618003;
var Gs = 7618004;
var Vs = 7618005;
var zs = 7618006;
var Ys = 7618007;
var ks = 7618008;
var Ws = 7618009;
var We = 8078e3;
var He = 8078001;
var Hs = 8078002;
var Ks = 8078003;
var Ke = 8078004;
var Xe = 8078005;
var je = 8078006;
var Je = 8078007;
var Ze = 8078008;
var Xs = 8078009;
var qe = 8078010;
var Qe = 8078011;
var te = 8078012;
var js = 8078013;
var Js = 8078014;
var Zs = 8078015;
var qs = 8078016;
var Qs = 8078017;
var ec = 8078018;
var tc = 8078019;
var nc = 8078020;
var rc = 8078021;
var Oe = 8078022;
var ac = 8078023;
var oc = 8078024;
var sc = 8078025;
var cc = 809e4;
var ic = 8090001;
var _c = 8090002;
var Rc = 8090003;
var Ac = 8090004;
var uc = 8090005;
var dc = 8090006;
var lc = 8090007;
var Ec = 8090008;
var Oc = 8090009;
var Nc = 8090010;
var Sc = 8090011;
var mc = 8090012;
var Ic = 81e5;
var Tc = 8100001;
var fc = 8100002;
var gc = 8100003;
var Lc = 819e4;
var Cc = 8190001;
var hc = 8190002;
var pc = 8190003;
var vc = 8190004;
var h = 85e5;
var et = 8500001;
var tt = 8500002;
var bc = 8500003;
var nt = 8500004;
var Dc = 8500005;
var rt = 8500006;
var yc = 89e5;
var Mc = 8900001;
var Pc = 8900002;
var Uc = 99e5;
var wc = 9900001;
var xc = 9900002;
var Fc = 9900003;
var $c = 9900004;
var Bc = 9900005;
var Gc = 9900006;
function at(e5) {
  return Array.isArray(e5) ? "%5B" + e5.map(at).join(
    "%2C%20"
    /* ", " */
  ) + /* "]" */
  "%5D" : typeof e5 == "bigint" ? `${e5}n` : encodeURIComponent(
    String(
      e5 != null && Object.getPrototypeOf(e5) === null ? (
        // Plain objects with no prototype don't have a `toString` method.
        // Convert them before stringifying them.
        { ...e5 }
      ) : e5
    )
  );
}
function Vc([e5, t]) {
  return `${e5}=${at(t)}`;
}
function zc(e5) {
  const t = Object.entries(e5).map(Vc).join("&");
  return btoa(t);
}
var Yc = {
  [$e]: "Account not found at address: $address",
  [fr]: "Not all accounts were decoded. Encoded accounts found at addresses: $addresses.",
  [Tr]: "Expected decoded account at address: $address",
  [Ge]: "Failed to decode account data at address: $address",
  [Be]: "Accounts not found at addresses: $addresses",
  [Fe]: "Unable to find a viable program address bump seed.",
  [Er]: "$putativeAddress is not a base58-encoded address.",
  [Pe]: "Expected base58 encoded address to decode to a byte array of length 32. Actual length: $actualLength.",
  [Or]: "The `CryptoKey` must be an `Ed25519` public key.",
  [Ir]: "$putativeOffCurveAddress is not a base58-encoded off-curve address.",
  [Ee]: "Invalid seeds; point must fall off the Ed25519 curve.",
  [Nr]: "Expected given program derived address to have the following format: [Address, ProgramDerivedAddressBump].",
  [we]: "A maximum of $maxSeeds seeds, including the bump seed, may be supplied when creating an address. Received: $actual.",
  [xe]: "The seed at index $index with length $actual exceeds the maximum length of $maxSeedLength bytes.",
  [Sr]: "Expected program derived address bump to be in the range [0, 255], got: $bump.",
  [mr]: "Program address cannot end with PDA marker.",
  [Ue]: "Expected base58-encoded address string of length in the range [32, 44]. Actual length: $actualLength.",
  [xn]: "Expected base58-encoded blockhash string of length in the range [32, 44]. Actual length: $actualLength.",
  [Pn]: "The network has progressed past the last block for which this transaction could have been committed.",
  [We]: "Codec [$codecDescription] cannot decode empty byte arrays.",
  [Oe]: "Enum codec cannot use lexical values [$stringValues] as discriminators. Either remove all lexical values or set `useValuesAsDiscriminators` to `false`.",
  [nc]: "Sentinel [$hexSentinel] must not be present in encoded bytes [$hexEncodedBytes].",
  [Xe]: "Encoder and decoder must have the same fixed size, got [$encoderFixedSize] and [$decoderFixedSize].",
  [je]: "Encoder and decoder must have the same max size, got [$encoderMaxSize] and [$decoderMaxSize].",
  [Ke]: "Encoder and decoder must either both be fixed-size or variable-size.",
  [Ze]: "Enum discriminator out of range. Expected a number in [$formattedValidDiscriminators], got $discriminator.",
  [Hs]: "Expected a fixed-size codec, got a variable-size one.",
  [js]: "Codec [$codecDescription] expected a positive byte length, got $bytesLength.",
  [Ks]: "Expected a variable-size codec, got a fixed-size one.",
  [tc]: "Codec [$codecDescription] expected zero-value [$hexZeroValue] to have the same size as the provided fixed-size item [$expectedSize bytes].",
  [He]: "Codec [$codecDescription] expected $expected bytes, got $bytesLength.",
  [ec]: "Expected byte array constant [$hexConstant] to be present in data [$hexData] at offset [$offset].",
  [Xs]: "Invalid discriminated union variant. Expected one of [$variants], got $value.",
  [qe]: "Invalid enum variant. Expected one of [$stringValues] or a number in [$formattedNumericalValues], got $variant.",
  [Zs]: "Invalid literal union variant. Expected one of [$variants], got $value.",
  [Je]: "Expected [$codecDescription] to have $expected items, got $actual.",
  [te]: "Invalid value $value for base $base with alphabet $alphabet.",
  [qs]: "Literal union discriminator out of range. Expected a number between $minRange and $maxRange, got $discriminator.",
  [Qe]: "Codec [$codecDescription] expected number to be in the range [$min, $max], got $value.",
  [Js]: "Codec [$codecDescription] expected offset to be in the range [0, $bytesLength], got $offset.",
  [rc]: "Expected sentinel [$hexSentinel] to be present in decoded bytes [$hexDecodedBytes].",
  [Qs]: "Union variant out of range. Expected an index between $minRange and $maxRange, got $variant.",
  [ac]: "This decoder expected a byte array of exactly $expectedLength bytes, but $numExcessBytes unexpected excess bytes remained after decoding. Are you sure that you have chosen the correct decoder for this data?",
  [oc]: "Invalid pattern match value. The provided value does not match any of the specified patterns.",
  [sc]: "Invalid pattern match bytes. The provided byte array does not match any of the specified patterns.",
  [br]: "No random values implementation could be found.",
  [Yn]: "Failed to send transaction$causeMessage",
  [kn]: "Failed to send transactions$causeMessages",
  [lc]: "Fixed-point operation `$operation` of kind `$kind` overflowed. Expected a raw bigint in [$min, $max], got $result.",
  [Oc]: "Fixed-point division by zero for value of kind `$kind` ($signedness, $totalBits bits).",
  [Rc]: "`fractionalBits` ($fractionalBits) must not exceed `totalBits` ($totalBits).",
  [_c]: "Invalid `decimals`. Expected a non-negative integer, got $decimals.",
  [ic]: "Invalid `fractionalBits`. Expected a non-negative integer, got $fractionalBits.",
  [uc]: "Invalid string `$input` for fixed-point value of kind `$kind`.",
  [cc]: "Invalid `totalBits`. Expected a positive integer, got $totalBits.",
  [dc]: "Invalid ratio $numerator/$denominator for fixed-point value of kind `$kind`. Denominator must be non-zero.",
  [Sc]: "Fixed-point value of kind `$kind` has a malformed `raw` field. Expected a bigint, got `$raw`.",
  [Ec]: "Fixed-point `$operation` operation expected $expectedKind ($expectedSignedness, $expectedTotalBits bits, $expectedScale $expectedScaleLabel); got $actualKind ($actualSignedness, $actualTotalBits bits, $actualScale $actualScaleLabel).",
  [Nc]: "Fixed-point operation `$operation` of kind `$kind` cannot be performed exactly; pass a rounding mode other than `strict` to allow a rounded result.",
  [mc]: "Fixed-point codec of kind `$kind` requires `totalBits` to be a multiple of 8; got $totalBits.",
  [Ac]: "Fixed-point value of kind `$kind` is out of range for $signedness $totalBits-bit storage. Expected a raw bigint in [$min, $max], got $raw.",
  [Fr]: "Filesystem operation `$operation` is not supported in this environment.",
  [Xr]: "Instruction requires an uninitialized account",
  [ia]: "Instruction tries to borrow reference for an account which is already borrowed",
  [_a]: "Instruction left account with an outstanding borrowed reference",
  [sa]: "Program other than the account's owner changed the size of the account data",
  [kr]: "Account data too small for instruction",
  [ca]: "Instruction expected an executable account",
  [Da]: "An account does not have enough lamports to be rent-exempt",
  [Ma]: "Program arithmetic overflowed",
  [ba]: "Failed to serialize or deserialize account data",
  [$a]: "Builtin programs must consume compute units",
  [Oa]: "Cross-program invocation call depth too deep",
  [fa]: "Computational budget exceeded",
  [ke]: "Custom program error: #$code",
  [na]: "Instruction contains duplicate accounts",
  [Ra]: "Instruction modifications of multiply-passed account differ",
  [la]: "Executable accounts must be rent exempt",
  [ua]: "Instruction changed executable accounts data",
  [da]: "Instruction changed the balance of an executable account",
  [ra]: "Instruction changed executable bit of an account",
  [Qr]: "Instruction modified data of an account it does not own",
  [qr]: "Instruction spent from the balance of an account it does not own",
  [Gr]: "Generic instruction error",
  [Ua]: "Provided owner is not allowed",
  [pa]: "Account is immutable",
  [va]: "Incorrect authority provided",
  [Hr]: "Incorrect program id for instruction",
  [Wr]: "Insufficient funds for instruction",
  [Yr]: "Invalid account data for instruction",
  [ya]: "Invalid account owner",
  [Vr]: "Invalid program argument",
  [Aa]: "Program returned invalid error code",
  [zr]: "Invalid instruction data",
  [Ta]: "Failed to reallocate account data",
  [Ia]: "Provided seeds do not result in a valid address",
  [wa]: "Accounts data allocations exceeded the maximum allowed per transaction",
  [xa]: "Max accounts exceeded",
  [Fa]: "Max instruction trace length exceeded",
  [ma]: "Length of the seed is too long for address generation",
  [Na]: "An account required by the instruction is missing",
  [Kr]: "Missing required signature for instruction",
  [Zr]: "Instruction illegally modified the program id of an account",
  [oa]: "Insufficient account keys for instruction",
  [ga]: "Cross-program invocation with unauthorized signer or writable account",
  [La]: "Failed to create program execution environment",
  [ha]: "Program failed to compile",
  [Ca]: "Program failed to complete",
  [ta]: "Instruction modified data of a read-only account",
  [ea]: "Instruction changed the balance of a read-only account",
  [Sa]: "Cross-program invocation reentrancy not allowed for this instruction",
  [aa]: "Instruction modified rent epoch of an account",
  [Jr]: "Sum of account balances before and after instruction do not match",
  [jr]: "Instruction requires an initialized account",
  [ue]: "The instruction failed with the error: $errorName",
  [Ea]: "Unsupported program id",
  [Pa]: "Unsupported sysvar",
  [Bc]: "Invalid instruction plan kind: $kind.",
  [$s]: "The provided instruction plan is empty.",
  [Vs]: "No failed transaction plan result was found in the provided transaction plan result.",
  [Gs]: "This transaction plan executor does not support non-divisible sequential plans. To support them, you may create your own executor such that multi-transaction atomicity is preserved \u2014 e.g. by targetting RPCs that support transaction bundles.",
  [Bs]: "The provided transaction plan failed to execute. See the `transactionPlanResult` attribute for more details. Note that the `cause` property is deprecated, and a future version will not set it.",
  [xs]: "The provided message has insufficient capacity to accommodate the next instruction(s) in this plan. Expected at least $numBytesRequired free byte(s), got $numFreeBytes byte(s).",
  [Gc]: "Invalid transaction plan kind: $kind.",
  [Fs]: "No more instructions to pack; the message packer has completed the instruction plan.",
  [zs]: "Unexpected instruction plan. Expected $expectedKind plan, got $actualKind plan.",
  [Ys]: "Unexpected transaction plan. Expected $expectedKind plan, got $actualKind plan.",
  [ks]: "Unexpected transaction plan result. Expected $expectedKind plan, got $actualKind plan.",
  [Ws]: "Expected a successful transaction plan result. I.e. there is at least one failed or cancelled transaction in the plan.",
  [Ye]: "The instruction does not have any accounts.",
  [$r]: "The instruction does not have any data.",
  [Br]: "Expected instruction to have progress address $expectedProgramAddress, got $actualProgramAddress.",
  [Fn]: "Expected base58 encoded blockhash to decode to a byte array of length 32. Actual length: $actualLength.",
  [Un]: "The nonce `$expectedNonceValue` is no longer valid. It has advanced to `$actualNonceValue`",
  [xc]: "Invariant violation: Found no abortable iterable cache entry for key `$cacheKey`. It should be impossible to hit this error; please file an issue at https://sola.na/web3invariant",
  [$c]: "Invariant violation: This data publisher does not publish to the channel named `$channelName`. Supported channels include $supportedChannelNames.",
  [wc]: "Invariant violation: WebSocket message iterator state is corrupt; iterated without first resolving existing message promise. It should be impossible to hit this error; please file an issue at https://sola.na/web3invariant",
  [Uc]: "Invariant violation: WebSocket message iterator is missing state storage. It should be impossible to hit this error; please file an issue at https://sola.na/web3invariant",
  [Fc]: "Invariant violation: Switch statement non-exhaustive. Received unexpected value `$unexpectedValue`. It should be impossible to hit this error; please file an issue at https://sola.na/web3invariant",
  [Hn]: "JSON-RPC error: Internal JSON-RPC error ($__serverMessage)",
  [Kn]: "JSON-RPC error: Invalid method parameter(s) ($__serverMessage)",
  [jn]: "JSON-RPC error: The JSON sent is not a valid `Request` object ($__serverMessage)",
  [Xn]: "JSON-RPC error: The method does not exist / is not available ($__serverMessage)",
  [Wn]: "JSON-RPC error: An error occurred on the server while parsing the JSON text ($__serverMessage)",
  [rr]: "$__serverMessage",
  [lr]: "$__serverMessage",
  [Ar]: "$__serverMessage",
  [tr]: "$__serverMessage",
  [qn]: "Epoch rewards period still active at slot $slot",
  [or]: "$__serverMessage",
  [sr]: "$__serverMessage",
  [Jn]: "Failed to query long-term storage; please try again",
  [Qn]: "Minimum context slot has not been reached",
  [Rr]: "Node is unhealthy; behind by $numSlotsBehind slots",
  [cr]: "No snapshot",
  [dr]: "Transaction simulation failed",
  [Zn]: "Rewards cannot be found because slot $slot is not the epoch boundary. This may be due to gap in the queried node's local ledger or long-term storage",
  [ir]: "$__serverMessage",
  [ar]: "Transaction history is not available from this node",
  [_r]: "$__serverMessage",
  [nr]: "Transaction signature length mismatch",
  [ur]: "Transaction signature verification failure",
  [er]: "$__serverMessage",
  [wr]: "The grind regex `/$source/` contains the character `$character`, which is not in the base58 alphabet and can never match a Solana address.",
  [Dr]: "Key pair bytes must be of length 64, got $byteLength.",
  [yr]: "Expected private key bytes with length 32. Actual length: $actualLength.",
  [Mr]: "Expected base58-encoded signature to decode to a byte array of length 64. Actual length: $actualLength.",
  [Ur]: "The provided private key does not match the provided public key.",
  [Pr]: "Expected base58-encoded signature string of length in the range [64, 88]. Actual length: $actualLength.",
  [xr]: "Writing a key pair to disk is not supported in this environment.",
  [$n]: "Lamports value must be in the range [0, 2e64-1]",
  [Bn]: "`$value` cannot be parsed as a `BigInt`",
  [zn]: "$message",
  [Gn]: "`$value` cannot be parsed as a `Number`",
  [wn]: "No nonce account could be found at address `$nonceAccountAddress`",
  [to]: "Expected base58 encoded application domain to decode to a byte array of length 32. Actual length: $actualLength.",
  [Ao]: "Attempted to sign an offchain message with an address that is not a signer for it",
  [eo]: "Expected base58-encoded application domain string of length in the range [32, 44]. Actual length: $actualLength.",
  [Ro]: "The signer addresses in this offchain message envelope do not match the list of required signers in the message preamble. These unexpected signers were present in the envelope: `[$unexpectedSigners]`. These required signers were missing from the envelope `[$missingSigners]`.",
  [qa]: "The message body provided has a byte-length of $actualBytes. The maximum allowable byte-length is $maxBytes",
  [oo]: "Expected message format $expectedMessageFormat, got $actualMessageFormat",
  [so]: "The message length specified in the message preamble is $specifiedLength bytes. The actual length of the message is $actualLength bytes.",
  [co]: "Offchain message content must be non-empty",
  [ro]: "Offchain message must specify the address of at least one required signer",
  [io]: "Offchain message envelope must reserve space for at least one signature",
  [no]: "The offchain message preamble specifies $numRequiredSignatures required signature(s), got $signaturesLength.",
  [lo]: "The signatories of this offchain message must be listed in lexicographical order",
  [Eo]: "An address must be listed no more than once among the signatories of an offchain message",
  [_o]: "Offchain message is missing signatures for addresses: $addresses.",
  [Oo]: "Offchain message signature verification failed. Signature mismatch for required signatories [$signatoriesWithInvalidSignatures]. Missing signatures for signatories [$signatoriesWithMissingSignatures]",
  [Qa]: "The message body provided contains characters whose codes fall outside the allowed range. In order to ensure clear-signing compatiblity with hardware wallets, the message may only contain line feeds and characters in the range [\\x20-\\x7e].",
  [uo]: "Expected offchain message version $expectedVersion. Got $actualVersion.",
  [ao]: "This version of Kit does not support decoding offchain messages with version $unsupportedVersion. The current max supported version is 0.",
  [rt]: "The provided account could not be identified as an account from the $programName program.",
  [tt]: "The provided instruction could not be identified as an instruction from the $programName program.",
  [h]: "The provided instruction is missing some accounts. Expected at least $expectedAccountMetas account(s), got $actualAccountMetas.",
  [nt]: "Expected resolved instruction input '$inputName' to be non-null.",
  [bc]: "Expected resolved instruction input '$inputName' to be of type `$expectedType`.",
  [Dc]: "Unrecognized account type '$accountType' for the $programName program.",
  [et]: "Unrecognized instruction type '$instructionType' for the $programName program.",
  [Lc]: "The notification name must end in 'Notifications' and the API must supply a subscription plan creator function for the notification '$notificationName'.",
  [hc]: "WebSocket was closed before payload could be added to the send buffer",
  [pc]: "WebSocket connection closed",
  [vc]: "WebSocket failed to connect",
  [Cc]: "Failed to obtain a subscription id from the server",
  [gc]: "Could not find an API plan for RPC method: `$method`",
  [Ic]: "The $argumentLabel argument to the `$methodName` RPC method$optionalPathLabel was `$value`. This number is unsafe for use with the Solana JSON-RPC because it exceeds `Number.MAX_SAFE_INTEGER`.",
  [fc]: "HTTP error ($statusCode): $message",
  [Tc]: "HTTP header(s) forbidden: $headers. Learn more at https://developer.mozilla.org/en-US/docs/Glossary/Forbidden_header_name.",
  [Ba]: "Multiple distinct signers were identified for address `$address`. Please ensure that you are using the same signer instance for each address.",
  [Ga]: "The provided value does not implement the `KeyPairSigner` interface",
  [za]: "The provided value does not implement the `MessageModifyingSigner` interface",
  [Ya]: "The provided value does not implement the `MessagePartialSigner` interface",
  [Va]: "The provided value does not implement any of the `MessageSigner` interfaces",
  [Wa]: "The provided value does not implement the `TransactionModifyingSigner` interface",
  [Ha]: "The provided value does not implement the `TransactionPartialSigner` interface",
  [Ka]: "The provided value does not implement the `TransactionSendingSigner` interface",
  [ka]: "The provided value does not implement any of the `TransactionSigner` interfaces",
  [Xa]: "More than one `TransactionSendingSigner` was identified.",
  [ja]: "No `TransactionSendingSigner` was identified. Please provide a valid `TransactionWithSingleSendingSigner` transaction.",
  [Za]: "The wallet account $address cannot be used to create a transaction signer because it does not implement either the `solana:signTransaction` or `solana:signAndSendTransaction` feature. At least one of these features is required. The account supports the following features: $supportedFeatures.",
  [Ja]: "Wallet account signers do not support signing multiple messages/transactions in a single operation",
  [vr]: "Cannot export a non-extractable key.",
  [ze]: "No digest implementation could be found.",
  [Ve]: "Cryptographic operations are only allowed in secure browser contexts. Read more here: https://developer.mozilla.org/en-US/docs/Web/Security/Secure_Contexts.",
  [gr]: `This runtime does not support the generation of Ed25519 key pairs.

Install @solana/webcrypto-ed25519-polyfill and call its \`install\` function before generating keys in environments that do not support Ed25519.

For a list of runtimes that currently support Ed25519 operations, visit https://github.com/WICG/webcrypto-secure-curves/issues/20.`,
  [Lr]: "No key export implementation could be found.",
  [Cr]: "No key generation implementation could be found.",
  [hr]: "No signing implementation could be found.",
  [pr]: "No signature verification implementation could be found.",
  [Vn]: "Timestamp value must be in the range [-(2n ** 63n), (2n ** 63n) - 1]. `$value` given",
  [Es]: "Transaction processing left an account with an outstanding borrowed reference",
  [es]: "Account in use",
  [ts]: "Account loaded twice",
  [ns]: "Attempt to debit an account but found no record of a prior credit.",
  [fs]: "Transaction loads an address table account that doesn't exist",
  [ss]: "This transaction has already been processed",
  [cs]: "Blockhash not found",
  [is]: "Loader call chain is too deep",
  [ls]: "Transactions are currently disabled due to cluster maintenance",
  [bs]: "Transaction contains a duplicate instruction ($index) that is not allowed",
  [as]: "Insufficient funds for fee",
  [Ds]: "Transaction results in an account ($accountIndex) with insufficient funds for rent",
  [os]: "This account may not be used to pay transaction fees",
  [Rs]: "Transaction contains an invalid account reference",
  [Ls]: "Transaction loads an address table account with invalid data",
  [Cs]: "Transaction address table lookup uses an invalid index",
  [gs]: "Transaction loads an address table account with an invalid owner",
  [Ms]: "LoadedAccountsDataSizeLimit set for transaction must be greater than 0.",
  [us]: "This program may not be used for executing instructions",
  [hs]: "Transaction leaves an account with a lower balance than rent-exempt minimum",
  [Ss]: "Transaction loads a writable account that cannot be written",
  [ys]: "Transaction exceeded max loaded accounts data size cap",
  [_s]: "Transaction requires a fee but has no signature present",
  [rs]: "Attempt to load a program that does not exist",
  [Us]: "Execution of the program referenced by account at index $accountIndex is temporarily restricted.",
  [Ps]: "ResanitizationNeeded",
  [ds]: "Transaction failed to sanitize accounts offsets correctly",
  [As]: "Transaction did not pass signature verification",
  [Ts]: "Transaction locked too many accounts",
  [ws]: "Sum of account balances before and after transaction do not match",
  [Qo]: "The transaction failed with the error `$errorName`",
  [Ns]: "Transaction version is unsupported",
  [Is]: "Transaction would exceed account data limit within the block",
  [vs]: "Transaction would exceed total account data limit",
  [ms]: "Transaction would exceed max account limit within the block",
  [Os]: "Transaction would exceed max Block Cost Limit",
  [ps]: "Transaction would exceed max Vote Cost Limit",
  [Mo]: "Attempted to sign a transaction with an address that is not a signer for it",
  [po]: "Transaction is missing an address at index: $index.",
  [Po]: "Transaction has no expected signers therefore it cannot be encoded",
  [Fo]: "Transaction size $transactionSize exceeds limit of $transactionSizeLimit bytes",
  [mo]: "Transaction does not have a blockhash lifetime",
  [Io]: "Transaction is not a durable nonce transaction",
  [fo]: "Contents of these address lookup tables unknown: $lookupTableAddresses",
  [go]: "Lookup of address at index $highestRequestedIndex failed for lookup table `$lookupTableAddress`. Highest known index is $highestKnownIndex. The lookup table may have been extended since its contents were retrieved",
  [Co]: "No fee payer set in CompiledTransaction",
  [Lo]: "Could not find program address at index $index",
  [wo]: "Failed to estimate the compute unit consumption for this transaction message. This is likely because simulating the transaction failed. Inspect the `cause` property of this error to learn more",
  [xo]: "Transaction failed when it was simulated in order to estimate the compute unit consumption. The compute unit estimate provided is for a transaction that failed when simulated and may not be representative of the compute units this transaction would consume if successful. Inspect the `cause` property of this error to learn more",
  [vo]: "Transaction is missing a fee payer.",
  [bo]: "Could not determine this transaction's signature. Make sure that the transaction has been signed by its fee payer.",
  [yo]: "Transaction first instruction is not advance nonce account instruction.",
  [Do]: "Transaction with no instructions cannot be durable nonce transaction.",
  [No]: "This transaction includes an address (`$programAddress`) which is both invoked and set as the fee payer. Program addresses may not pay fees",
  [So]: "This transaction includes an address (`$programAddress`) which is both invoked and marked writable. Program addresses may not be writable",
  [Uo]: "The transaction message expected the transaction to have $numRequiredSignatures signatures, got $signaturesLength.",
  [ho]: "Transaction is missing signatures for addresses: $addresses.",
  [To]: "Transaction version must be in the range [0, 127]. `$actualVersion` given",
  [$o]: "This version of Kit does not support decoding transactions with version $unsupportedVersion. The current max supported version is 1.",
  [Bo]: "The transaction has a durable nonce lifetime (with nonce `$nonce`), but the nonce account address is in a lookup table. The lifetime constraint cannot be constructed without fetching the lookup tables for the transaction.",
  [Wo]: "Invalid transaction config mask: $mask. Bits 0 and 1 must match (both set or both unset)",
  [Go]: "Transaction message bytes are malformed: $messageBytes",
  [Vo]: "Transaction message bytes are empty, so the transaction cannot be encoded",
  [zo]: "Transaction bytes are empty, so no transaction can be decoded",
  [Yo]: "Transaction version 0 must be encoded with signatures first. This transaction was encoded with first byte $firstByte, which is expected to be a signature count for v0 transactions.",
  [ko]: "The provided transaction bytes expect that there should be $numExpectedSignatures signatures, but the bytes are not long enough to contain a transaction message with this many signatures. The provided bytes are $transactionBytesLength bytes long.",
  [Ho]: "The transaction has a durable nonce lifetime, but the nonce account index is invalid. Expected a nonce account index less than $numberOfStaticAccounts, got $nonceAccountIndex.",
  [Ko]: "The transaction config value for $configName has the incorrect kind. Expected $expectedKind, got $actualKind.",
  [Xo]: "The transaction does not have the same number of instruction headers and instruction payloads. Got $numInstructionHeaders instruction headers, and $numInstructionPayloads instruction payloads.",
  [jo]: "Transaction has $actualCount unique signer addresses but the maximum allowed is $maxAllowed",
  [Jo]: "Transaction has $actualCount unique account addresses but the maximum allowed is $maxAllowed",
  [Zo]: "Transaction has $actualCount instructions but the maximum allowed is $maxAllowed",
  [qo]: "The instruction at index $instructionIndex has $actualCount account references but the maximum allowed is $maxAllowed",
  [yc]: "Cannot $operation: no wallet connected",
  [Mc]: "No signing wallet connected (status: $status)",
  [Pc]: "Connected wallet does not support signing"
};
var kc = 1e3;
var V = "i";
var F = "t";
function Wc(e5, t = {}) {
  const n = Yc[e5];
  if (n.length === 0)
    return "";
  let a;
  function r(o3) {
    if (a[F] === 2) {
      const i2 = n.slice(a[V] + 1, o3);
      s2.push(
        i2 in t ? (
          // eslint-disable-next-line @typescript-eslint/restrict-template-expressions
          `${t[i2]}`
        ) : `$${i2}`
      );
    } else a[F] === 1 && s2.push(n.slice(a[V], o3));
  }
  const s2 = [];
  n.split("").forEach((o3, i2) => {
    if (i2 === 0) {
      a = {
        [V]: 0,
        [F]: n[0] === "\\" ? 0 : n[0] === "$" ? 2 : 1
        /* Text */
      };
      return;
    }
    let u2;
    switch (a[F]) {
      case 0:
        u2 = {
          [V]: i2,
          [F]: 1
          /* Text */
        };
        break;
      case 1:
        o3 === "\\" ? u2 = {
          [V]: i2,
          [F]: 0
          /* EscapeSequence */
        } : o3 === "$" && (u2 = {
          [V]: i2,
          [F]: 2
          /* Variable */
        });
        break;
      case 2:
        o3 === "\\" ? u2 = {
          [V]: i2,
          [F]: 0
          /* EscapeSequence */
        } : o3 === "$" ? u2 = {
          [V]: i2,
          [F]: 2
          /* Variable */
        } : o3.match(/\w/) || (u2 = {
          [V]: i2,
          [F]: 1
          /* Text */
        });
        break;
    }
    u2 && (a !== u2 && r(i2), a = u2);
  }), r();
  let c = s2.join("");
  return e5 >= ue && e5 < ue + kc && "index" in t && (c += ` (instruction #${t.index + 1})`), c;
}
function Hc(e5, t = {}) {
  if (process.env.NODE_ENV !== "production")
    return Wc(e5, t);
  {
    let n = `Solana error #${e5}; Decode this error by running \`npx @solana/errors decode -- ${e5}`;
    return Object.keys(t).length && (n += ` '${zc(t)}'`), `${n}\``;
  }
}
var A = class extends Error {
  /**
   * Indicates the root cause of this {@link SolanaError}, if any.
   *
   * For example, a transaction error might have an instruction error as its root cause. In this
   * case, you will be able to access the instruction error on the transaction error as `cause`.
   */
  cause = this.cause;
  /**
   * Contains context that can assist in understanding or recovering from a {@link SolanaError}.
   */
  context;
  constructor(...[e5, t]) {
    let n, a;
    t && Object.entries(Object.getOwnPropertyDescriptors(t)).forEach(([s2, c]) => {
      s2 === "cause" ? a = { cause: c.value } : (n === void 0 && (n = {
        __code: e5
      }), Object.defineProperty(n, s2, c));
    });
    const r = Hc(e5, n);
    super(r, a), this.context = Object.freeze(
      n === void 0 ? {
        __code: e5
      } : n
    ), this.name = "SolanaError";
  }
};
function Kc(e5, t) {
  if (e5.length >= t) return e5;
  const n = new Uint8Array(t).fill(0);
  return n.set(e5), n;
}
var Xc = (e5, t) => Kc(e5.length <= t ? e5 : e5.slice(0, t), t);
function W(e5) {
  return Object.freeze({
    ...e5,
    decode: (t, n = 0) => e5.read(t, n)[0]
  });
}
function B(e5) {
  return "fixedSize" in e5 && typeof e5.fixedSize == "number";
}
function Zc(e5, t, n = 0) {
  if (t.length - n <= 0)
    throw new A(We, {
      codecDescription: e5
    });
}
function st(e5, t, n, a = 0) {
  const r = n.length - a;
  if (r < t)
    throw new A(He, {
      bytesLength: r,
      codecDescription: e5,
      expected: t
    });
}
function qc(e5, t, n) {
  const a = e5.byteOffset + (t ?? 0), r = n ?? e5.byteLength;
  let s2;
  return typeof SharedArrayBuffer > "u" ? s2 = e5.buffer : e5.buffer instanceof SharedArrayBuffer ? (s2 = new ArrayBuffer(e5.length), new Uint8Array(s2).set(new Uint8Array(e5))) : s2 = e5.buffer, (a === 0 || a === -e5.byteLength) && r === e5.byteLength ? s2 : s2.slice(a, a + r);
}
function T(e5, t) {
  return W({
    fixedSize: t,
    read: (n, a) => {
      st("fixCodecSize", t, n, a), (a > 0 || n.length > t) && (n = n.slice(a, a + t)), B(e5) && (n = Xc(n, e5.fixedSize));
      const [r] = e5.read(n, 0);
      return [r, a + t];
    }
  });
}
var ti = (e5) => W({
  read(t, n) {
    const a = n === 0 || n <= -t.byteLength ? t : t.slice(n);
    if (a.length === 0) return ["", 0];
    let r = a.findIndex((i2) => i2 !== 0);
    r = r === -1 ? a.length : r;
    const s2 = e5[0].repeat(r);
    if (r === a.length) return [s2, t.length];
    const c = a.slice(r).reduce((i2, u2) => i2 * 256n + BigInt(u2), 0n), o3 = ni(c, e5);
    return [s2 + o3, t.length];
  }
});
function ni(e5, t) {
  const n = BigInt(t.length), a = [];
  for (; e5 > 0n; )
    a.unshift(t[Number(e5 % n)]), e5 /= n;
  return a.join("");
}
var it = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";
var ai = () => ti(it);
var Ae;
function _i() {
  return Ae || (Ae = ai()), Ae;
}
function G() {
  return T(_i(), 32);
}
function At(e5) {
  return e5?.endian !== 1;
}
function q(e5) {
  return W({
    fixedSize: e5.size,
    read(t, n = 0) {
      Zc(e5.name, t, n), st(e5.name, e5.size, t, n);
      const a = new DataView(qc(t, n, e5.size));
      return [e5.get(a, At(e5.config)), n + e5.size];
    }
  });
}
var Se = (e5 = {}) => q({
  config: e5,
  get: (t, n) => t.getBigInt64(0, n),
  name: "i64",
  size: 8
});
var l = (e5 = {}) => q({
  config: e5,
  get: (t, n) => t.getUint16(0, n),
  name: "u16",
  size: 2
});
var Li = (e5 = {}) => q({
  config: e5,
  get: (t, n) => t.getUint32(0, n),
  name: "u32",
  size: 4
});
var me = (e5 = {}) => q({
  config: e5,
  get: (t, n) => t.getBigUint64(0, n),
  name: "u64",
  size: 8
});
var D2 = () => q({
  get: (e5) => e5.getUint8(0),
  name: "u8",
  size: 1
});
function re(e5) {
  return e5.reduce((t, n) => t === null || n === null ? null : t + n, 0);
}
function se(e5) {
  return B(e5) ? e5.fixedSize : null;
}
function ce(e5) {
  return B(e5) ? e5.fixedSize : e5.maxSize ?? null;
}
function U(e5, t = {}) {
  const n = t.size ?? Li(), a = se(e5), r = ae(n, a), s2 = ae(n, ce(e5)) ?? void 0;
  return W({
    ...r !== null ? { fixedSize: r } : { maxSize: s2 },
    read: (c, o3) => {
      const i2 = [];
      if (typeof n == "object" && c.slice(o3).length === 0)
        return [i2, o3];
      if (n === "remainder") {
        for (; o3 < c.length; ) {
          const [w2, Q] = e5.read(c, o3);
          o3 = Q, i2.push(w2);
        }
        return [i2, o3];
      }
      const [u2, y2] = typeof n == "number" ? [n, o3] : n.read(c, o3);
      o3 = y2;
      for (let w2 = 0; w2 < u2; w2 += 1) {
        const [Q, Mn] = e5.read(c, o3);
        o3 = Mn, i2.push(Q);
      }
      return [i2, o3];
    }
  });
}
function ae(e5, t) {
  return typeof e5 != "number" ? null : e5 === 0 ? 0 : t === null ? null : t * e5;
}
function g() {
  return W({
    read: (e5, t) => {
      const n = e5.slice(t);
      return [n, t + n.length];
    }
  });
}
function m(e5) {
  const t = e5.map(([, r]) => r), n = re(t.map(se)), a = re(t.map(ce)) ?? void 0;
  return W({
    ...n === null ? { maxSize: a } : { fixedSize: n },
    read: (r, s2) => {
      const c = {};
      return e5.forEach(([o3, i2]) => {
        const [u2, y2] = i2.read(r, s2);
        s2 = y2, c[o3] = u2;
      }), [c, s2];
    }
  });
}
var Et = new Uint8Array([
  102,
  9,
  241,
  98,
  96,
  196,
  212,
  161
]);
function ft() {
  return m([
    ["key", G()],
    ["scope", G()],
    ["expireTime", Se()],
    ["permissions", U(D2(), { size: 8 })]
  ]);
}
var gt = new Uint8Array([
  184,
  101,
  165,
  188,
  95,
  63,
  127,
  188
]);
function Lt() {
  return m([
    ["discriminator", T(g(), 8)],
    ["version", D2()],
    ["authKeyCount", l()],
    ["keyThreshold", D2()],
    ["nextSeqId", me()],
    ["createdAt", Se()],
    [
      "profileKeys",
      U(ft(), { size: l() })
    ]
  ]);
}
var ht = new Uint8Array([
  45,
  2,
  86,
  111,
  110,
  121,
  5,
  1
]);
var Dt = new Uint8Array([
  46,
  219,
  197,
  24,
  233,
  249,
  253,
  154
]);
var Ut = new Uint8Array([
  254,
  252,
  153,
  44,
  41,
  232,
  56,
  107
]);
var Ft = new Uint8Array([
  154,
  225,
  16,
  176,
  146,
  76,
  78,
  105
]);
var Gt = new Uint8Array([
  85,
  51,
  158,
  41,
  144,
  7,
  103,
  87
]);
var zt = new Uint8Array([
  6,
  254,
  177,
  87,
  111,
  72,
  12,
  211
]);
var Wt = new Uint8Array([
  225,
  205,
  234,
  143,
  17,
  186,
  50,
  220
]);
var Xt = new Uint8Array([
  170,
  147,
  127,
  223,
  222,
  112,
  205,
  163
]);
var Zt = new Uint8Array([
  30,
  107,
  197,
  95,
  79,
  153,
  194,
  32
]);
var en = new Uint8Array([
  253,
  134,
  248,
  50,
  88,
  11,
  141,
  144
]);
var nn = new Uint8Array([
  134,
  185,
  219,
  182,
  219,
  126,
  24,
  157
]);
var on = new Uint8Array([
  120,
  198,
  103,
  107,
  14,
  193,
  102,
  79
]);
var _n = new Uint8Array([
  172,
  65,
  100,
  63,
  31,
  208,
  57,
  71
]);
var un = new Uint8Array([
  74,
  69,
  168,
  163,
  248,
  3,
  130,
  0
]);
var ln = new Uint8Array([
  125,
  78,
  77,
  208,
  207,
  127,
  246,
  14
]);
var On = new Uint8Array([
  78,
  194,
  111,
  229,
  198,
  169,
  162,
  106
]);
var mn = new Uint8Array([
  255,
  132,
  76,
  171,
  145,
  213,
  127,
  214
]);
var fn = new Uint8Array([
  74,
  219,
  208,
  248,
  237,
  153,
  188,
  229
]);
var Cn = new Uint8Array([
  9,
  97,
  176,
  36,
  28,
  19,
  41,
  93
]);
var vn = new Uint8Array([
  230,
  151,
  152,
  4,
  238,
  11,
  100,
  15
]);
var I = "C4PRoFNroxxzdgeCoM31LJjYRg7kT6ymogSTAT99iD1u";
var H_ = 1367932928;
var K_ = 1367932929;
var X_ = 1367932930;
var j_ = 1367932931;
var J_ = 1367932932;
var Z_ = 1367932933;
var q_ = 1367932934;
var Q_ = 1367932935;
var eR = 1367932936;
var tR = 1367932937;
var nR = 1367932938;
var rR = 1367932939;
var aR = 1367932940;
var oR = 1367932941;
var sR = 1367932942;
var cR = 1367932943;
var iR = 1367932944;
var _R = 1367932945;
var RR = 1367932946;
var AR = 1367932947;
var uR = 1367932948;
var dR = 1367932949;
var lR = 1367932950;
var ER = 1367932951;
var OR = 1367932952;
var yn;
process.env.NODE_ENV !== "production" && (yn = {
  [eR]: "Auth keys cannot expire",
  [tR]: "New auth keys must be signers",
  [uR]: "Cannot add authority key with add_key",
  [AR]: "Cannot remove authority key",
  [_R]: "DrainSolVault CPI failed",
  [nR]: "Duplicate key when adjusting auth keys",
  [OR]: "This feature is not yet support",
  [iR]: "Insufficient funds in SOL vault",
  [lR]: "Key threshold must be greater than 0",
  [Z_]: "Key expired",
  [K_]: "Key index not set",
  [H_]: "Key index out of bounds",
  [j_]: "Key did not match profile key",
  [q_]: "Key is missing permissions",
  [dR]: "No keys provided",
  [Q_]: "Permissions don't match available",
  [X_]: "Profile did not match profile key",
  [rR]: "Role authority has already been set",
  [cR]: "Cannot remove role with members",
  [sR]: "Role limit exceeded",
  [oR]: "Role membership is not as expected",
  [aR]: "Role is not accepting new members",
  [J_]: "Scope did not match profile scope",
  [RR]: "Key cannot remove itself",
  [ER]: "Too few authority keys to satisfy threshold"
});
var NR = {
  /**
   * Key is an auth key and can update the profile.
   * Key can also edit any permissions on it's own other than AUTH.
   * To edit AUTH permissions must meet the threshold.
   * Key must not expire.
   */
  AUTH: 1n << 0n,
  /**
   * Key can add non-auth keys.
   * May only add permissions that the key already has.
   */
  ADD_KEYS: 1n << 1n,
  /** Key can remove non-auth keys. */
  REMOVE_KEYS: 1n << 2n,
  /** Key can change the profile's player name. */
  CHANGE_NAME: 1n << 3n,
  /** Key can create a new role on the profile. */
  CREATE_ROLE: 1n << 4n,
  /** Key can remove a role from the profile. */
  REMOVE_ROLE: 1n << 5n,
  /** Key can set a role's authorizer. */
  SET_AUTHORIZER: 1n << 6n,
  /** Key can add profile to a role. */
  JOIN_ROLE: 1n << 7n,
  /** Key can remove profile from a role. */
  LEAVE_ROLE: 1n << 8n,
  /** Key can toggle accepting new members. */
  TOGGLE_ACCEPTING_NEW_MEMBERS: 1n << 9n,
  /** Key can add a member to a role. */
  ADD_MEMBER: 1n << 10n,
  /** Key can remove a member from a role. */
  REMOVE_MEMBER: 1n << 11n,
  /** * Key can withdraw from the SOL Vault.
   * This permission is intended to work for any scope.
   * Mapped to bit 63.
   */
  DRAIN_SOL_VAULT: 1n << 63n
};

// node_modules/@staratlas/dev-sage/dist/dist.es.js
init_define_BUNDLED_UI();
var s6 = 1;
var u6 = 2;
var d6 = 3;
var f6 = 4;
var g6 = 5;
var m6 = 6;
var y6 = 7;
var A6 = 8;
var p6 = 9;
var P6 = 10;
var b6 = 11;
var C6 = 12;
var v6 = -32700;
var S6 = -32603;
var R6 = -32602;
var I6 = -32601;
var h6 = -32600;
var D6 = -32019;
var T6 = -32018;
var w6 = -32017;
var V6 = -32016;
var W6 = -32015;
var E6 = -32014;
var M6 = -32013;
var _6 = -32012;
var x6 = -32011;
var O6 = -32010;
var N6 = -32009;
var k6 = -32008;
var L6 = -32007;
var F6 = -32006;
var U6 = -32005;
var B6 = -32004;
var z6 = -32003;
var H6 = -32002;
var G6 = -32001;
var j6 = 28e5;
var Y6 = 2800001;
var X6 = 2800002;
var $6 = 2800003;
var K6 = 2800004;
var J6 = 2800005;
var q6 = 2800006;
var Z6 = 2800007;
var Q6 = 2800008;
var ek = 2800009;
var rk = 2800010;
var ak = 2800011;
var tk = 323e4;
var nk = 32300001;
var ok = 3230002;
var ik = 3230003;
var ck = 3230004;
var lk = 361e4;
var sk = 3610001;
var uk = 3610002;
var dk = 3610003;
var fk = 3610004;
var gk = 3610005;
var mk = 3610006;
var yk = 3610007;
var Ak = 3611e3;
var pk = 3704e3;
var Pk = 3704001;
var bk = 3704002;
var Ck = 3704003;
var vk = 3704004;
var Sk = 3704005;
var Rk = 3704006;
var Ik = 3712e3;
var hk = 4128e3;
var Dk = 4128001;
var Tk = 4128002;
var ct = 4615e3;
var wk = 4615001;
var Vk = 4615002;
var Wk = 4615003;
var Ek = 4615004;
var Mk = 4615005;
var _k = 4615006;
var xk = 4615007;
var Ok = 4615008;
var Nk = 4615009;
var kk = 4615010;
var Lk = 4615011;
var Fk = 4615012;
var Uk = 4615013;
var Bk = 4615014;
var zk = 4615015;
var Hk = 4615016;
var Gk = 4615017;
var jk = 4615018;
var Yk = 4615019;
var Xk = 4615020;
var $k = 4615021;
var Kk = 4615022;
var Jk = 4615023;
var qk = 4615024;
var Zk = 4615025;
var Qk = 4615026;
var e4 = 4615027;
var r4 = 4615028;
var a4 = 4615029;
var t4 = 4615030;
var n4 = 4615031;
var o4 = 4615032;
var i4 = 4615033;
var c4 = 4615034;
var l4 = 4615035;
var s4 = 4615036;
var u4 = 4615037;
var d4 = 4615038;
var f4 = 4615039;
var g4 = 4615040;
var m4 = 4615041;
var y4 = 4615042;
var A4 = 4615043;
var p4 = 4615044;
var P4 = 4615045;
var b4 = 4615046;
var C4 = 4615047;
var v4 = 4615048;
var S4 = 4615049;
var R4 = 4615050;
var I4 = 4615051;
var h4 = 4615052;
var D4 = 4615053;
var T4 = 4615054;
var w4 = 5508e3;
var V4 = 5508001;
var W4 = 5508002;
var E4 = 5508003;
var M4 = 5508004;
var _4 = 5508005;
var x4 = 5508006;
var O4 = 5508007;
var N4 = 5508008;
var k4 = 5508009;
var L4 = 5508010;
var F4 = 5508011;
var U4 = 5508012;
var B4 = 5607e3;
var z4 = 5607001;
var H4 = 5607002;
var G4 = 5607003;
var j4 = 5607004;
var Y4 = 5607005;
var X4 = 5607006;
var $4 = 5607007;
var K4 = 5607008;
var J4 = 5607009;
var q4 = 5607010;
var Z4 = 5607011;
var Q4 = 5607012;
var e7 = 5607013;
var r7 = 5607014;
var a7 = 5607015;
var t7 = 5607016;
var n7 = 5607017;
var o7 = 5663e3;
var i7 = 5663001;
var c7 = 5663002;
var l7 = 5663003;
var s7 = 5663004;
var u7 = 5663005;
var d7 = 5663006;
var f7 = 5663007;
var g7 = 5663008;
var m7 = 5663009;
var y7 = 5663010;
var A7 = 5663011;
var p7 = 5663012;
var P7 = 5663013;
var b7 = 5663014;
var C7 = 5663015;
var v7 = 5663016;
var S7 = 5663017;
var R7 = 5663018;
var I7 = 5663019;
var h7 = 5663020;
var D7 = 5663021;
var T7 = 5663022;
var w7 = 5663023;
var V7 = 5663024;
var W7 = 5663025;
var E7 = 5663026;
var M7 = 5663027;
var _7 = 5663028;
var x7 = 5663029;
var O7 = 5663030;
var N7 = 5663031;
var k7 = 5663032;
var L7 = 5663033;
var F7 = 5663034;
var U7 = 5663035;
var B7 = 705e4;
var z7 = 7050001;
var H7 = 7050002;
var G7 = 7050003;
var j7 = 7050004;
var Y7 = 7050005;
var X7 = 7050006;
var $7 = 7050007;
var K7 = 7050008;
var J7 = 7050009;
var q7 = 7050010;
var Z7 = 7050011;
var Q7 = 7050012;
var eL = 7050013;
var rL = 7050014;
var aL = 7050015;
var tL = 7050016;
var nL = 7050017;
var oL = 7050018;
var iL = 7050019;
var cL = 7050020;
var lL = 7050021;
var sL = 7050022;
var uL = 7050023;
var dL = 7050024;
var fL = 7050025;
var gL = 7050026;
var mL = 7050027;
var yL = 7050028;
var AL = 7050029;
var pL = 7050030;
var PL = 7050031;
var bL = 7050032;
var CL = 7050033;
var vL = 7050034;
var SL = 7050035;
var RL = 7050036;
var IL = 7618e3;
var hL = 7618001;
var DL = 7618002;
var TL = 7618003;
var wL = 7618004;
var VL = 7618005;
var WL = 7618006;
var EL = 7618007;
var ML = 7618008;
var _L = 7618009;
var kc2 = 8078e3;
var Lc2 = 8078001;
var xL = 8078002;
var OL = 8078003;
var NL = 8078004;
var kL = 8078005;
var LL = 8078006;
var FL = 8078007;
var Fc2 = 8078008;
var UL = 8078009;
var Uc2 = 8078010;
var Bc2 = 8078011;
var BL = 8078012;
var zL = 8078013;
var HL = 8078014;
var GL = 8078015;
var jL = 8078016;
var YL = 8078017;
var XL = 8078018;
var $L = 8078019;
var KL = 8078020;
var JL = 8078021;
var Wt2 = 8078022;
var qL = 8078023;
var ZL = 8078024;
var QL = 8078025;
var eF = 809e4;
var rF = 8090001;
var aF = 8090002;
var tF = 8090003;
var nF = 8090004;
var oF = 8090005;
var iF = 8090006;
var cF = 8090007;
var lF = 8090008;
var sF = 8090009;
var uF = 8090010;
var dF = 8090011;
var fF = 8090012;
var gF = 81e5;
var mF = 8100001;
var yF = 8100002;
var AF = 8100003;
var pF = 819e4;
var PF = 8190001;
var bF = 8190002;
var CF = 8190003;
var vF = 8190004;
var SF = 85e5;
var RF = 8500001;
var IF = 8500002;
var hF = 8500003;
var DF = 8500004;
var TF = 8500005;
var wF = 8500006;
var VF = 89e5;
var WF = 8900001;
var EF = 8900002;
var MF = 99e5;
var _F = 9900001;
var xF = 9900002;
var OF = 9900003;
var NF = 9900004;
var kF = 9900005;
var LF = 9900006;
function zc2(e5) {
  return Array.isArray(e5) ? "%5B" + e5.map(zc2).join(
    "%2C%20"
    /* ", " */
  ) + /* "]" */
  "%5D" : typeof e5 == "bigint" ? `${e5}n` : encodeURIComponent(
    String(
      e5 != null && Object.getPrototypeOf(e5) === null ? (
        // Plain objects with no prototype don't have a `toString` method.
        // Convert them before stringifying them.
        { ...e5 }
      ) : e5
    )
  );
}
function FF([e5, t]) {
  return `${e5}=${zc2(t)}`;
}
function UF(e5) {
  const t = Object.entries(e5).map(FF).join("&");
  return btoa(t);
}
var BF = {
  [tk]: "Account not found at address: $address",
  [ck]: "Not all accounts were decoded. Encoded accounts found at addresses: $addresses.",
  [ik]: "Expected decoded account at address: $address",
  [ok]: "Failed to decode account data at address: $address",
  [nk]: "Accounts not found at addresses: $addresses",
  [ek]: "Unable to find a viable program address bump seed.",
  [X6]: "$putativeAddress is not a base58-encoded address.",
  [j6]: "Expected base58 encoded address to decode to a byte array of length 32. Actual length: $actualLength.",
  [$6]: "The `CryptoKey` must be an `Ed25519` public key.",
  [ak]: "$putativeOffCurveAddress is not a base58-encoded off-curve address.",
  [Q6]: "Invalid seeds; point must fall off the Ed25519 curve.",
  [K6]: "Expected given program derived address to have the following format: [Address, ProgramDerivedAddressBump].",
  [q6]: "A maximum of $maxSeeds seeds, including the bump seed, may be supplied when creating an address. Received: $actual.",
  [Z6]: "The seed at index $index with length $actual exceeds the maximum length of $maxSeedLength bytes.",
  [J6]: "Expected program derived address bump to be in the range [0, 255], got: $bump.",
  [rk]: "Program address cannot end with PDA marker.",
  [Y6]: "Expected base58-encoded address string of length in the range [32, 44]. Actual length: $actualLength.",
  [f6]: "Expected base58-encoded blockhash string of length in the range [32, 44]. Actual length: $actualLength.",
  [s6]: "The network has progressed past the last block for which this transaction could have been committed.",
  [kc2]: "Codec [$codecDescription] cannot decode empty byte arrays.",
  [Wt2]: "Enum codec cannot use lexical values [$stringValues] as discriminators. Either remove all lexical values or set `useValuesAsDiscriminators` to `false`.",
  [KL]: "Sentinel [$hexSentinel] must not be present in encoded bytes [$hexEncodedBytes].",
  [kL]: "Encoder and decoder must have the same fixed size, got [$encoderFixedSize] and [$decoderFixedSize].",
  [LL]: "Encoder and decoder must have the same max size, got [$encoderMaxSize] and [$decoderMaxSize].",
  [NL]: "Encoder and decoder must either both be fixed-size or variable-size.",
  [Fc2]: "Enum discriminator out of range. Expected a number in [$formattedValidDiscriminators], got $discriminator.",
  [xL]: "Expected a fixed-size codec, got a variable-size one.",
  [zL]: "Codec [$codecDescription] expected a positive byte length, got $bytesLength.",
  [OL]: "Expected a variable-size codec, got a fixed-size one.",
  [$L]: "Codec [$codecDescription] expected zero-value [$hexZeroValue] to have the same size as the provided fixed-size item [$expectedSize bytes].",
  [Lc2]: "Codec [$codecDescription] expected $expected bytes, got $bytesLength.",
  [XL]: "Expected byte array constant [$hexConstant] to be present in data [$hexData] at offset [$offset].",
  [UL]: "Invalid discriminated union variant. Expected one of [$variants], got $value.",
  [Uc2]: "Invalid enum variant. Expected one of [$stringValues] or a number in [$formattedNumericalValues], got $variant.",
  [GL]: "Invalid literal union variant. Expected one of [$variants], got $value.",
  [FL]: "Expected [$codecDescription] to have $expected items, got $actual.",
  [BL]: "Invalid value $value for base $base with alphabet $alphabet.",
  [jL]: "Literal union discriminator out of range. Expected a number between $minRange and $maxRange, got $discriminator.",
  [Bc2]: "Codec [$codecDescription] expected number to be in the range [$min, $max], got $value.",
  [HL]: "Codec [$codecDescription] expected offset to be in the range [0, $bytesLength], got $offset.",
  [JL]: "Expected sentinel [$hexSentinel] to be present in decoded bytes [$hexDecodedBytes].",
  [YL]: "Union variant out of range. Expected an index between $minRange and $maxRange, got $variant.",
  [qL]: "This decoder expected a byte array of exactly $expectedLength bytes, but $numExcessBytes unexpected excess bytes remained after decoding. Are you sure that you have chosen the correct decoder for this data?",
  [ZL]: "Invalid pattern match value. The provided value does not match any of the specified patterns.",
  [QL]: "Invalid pattern match bytes. The provided byte array does not match any of the specified patterns.",
  [Ak]: "No random values implementation could be found.",
  [b6]: "Failed to send transaction$causeMessage",
  [C6]: "Failed to send transactions$causeMessages",
  [cF]: "Fixed-point operation `$operation` of kind `$kind` overflowed. Expected a raw bigint in [$min, $max], got $result.",
  [sF]: "Fixed-point division by zero for value of kind `$kind` ($signedness, $totalBits bits).",
  [tF]: "`fractionalBits` ($fractionalBits) must not exceed `totalBits` ($totalBits).",
  [aF]: "Invalid `decimals`. Expected a non-negative integer, got $decimals.",
  [rF]: "Invalid `fractionalBits`. Expected a non-negative integer, got $fractionalBits.",
  [oF]: "Invalid string `$input` for fixed-point value of kind `$kind`.",
  [eF]: "Invalid `totalBits`. Expected a positive integer, got $totalBits.",
  [iF]: "Invalid ratio $numerator/$denominator for fixed-point value of kind `$kind`. Denominator must be non-zero.",
  [dF]: "Fixed-point value of kind `$kind` has a malformed `raw` field. Expected a bigint, got `$raw`.",
  [lF]: "Fixed-point `$operation` operation expected $expectedKind ($expectedSignedness, $expectedTotalBits bits, $expectedScale $expectedScaleLabel); got $actualKind ($actualSignedness, $actualTotalBits bits, $actualScale $actualScaleLabel).",
  [uF]: "Fixed-point operation `$operation` of kind `$kind` cannot be performed exactly; pass a rounding mode other than `strict` to allow a rounded result.",
  [fF]: "Fixed-point codec of kind `$kind` requires `totalBits` to be a multiple of 8; got $totalBits.",
  [nF]: "Fixed-point value of kind `$kind` is out of range for $signedness $totalBits-bit storage. Expected a raw bigint in [$min, $max], got $raw.",
  [Ik]: "Filesystem operation `$operation` is not supported in this environment.",
  [Nk]: "Instruction requires an uninitialized account",
  [Jk]: "Instruction tries to borrow reference for an account which is already borrowed",
  [qk]: "Instruction left account with an outstanding borrowed reference",
  [$k]: "Program other than the account's owner changed the size of the account data",
  [Mk]: "Account data too small for instruction",
  [Kk]: "Instruction expected an executable account",
  [b4]: "An account does not have enough lamports to be rent-exempt",
  [v4]: "Program arithmetic overflowed",
  [P4]: "Failed to serialize or deserialize account data",
  [T4]: "Builtin programs must consume compute units",
  [o4]: "Cross-program invocation call depth too deep",
  [d4]: "Computational budget exceeded",
  [Qk]: "Custom program error: #$code",
  [Gk]: "Instruction contains duplicate accounts",
  [Zk]: "Instruction modifications of multiply-passed account differ",
  [t4]: "Executable accounts must be rent exempt",
  [r4]: "Instruction changed executable accounts data",
  [a4]: "Instruction changed the balance of an executable account",
  [jk]: "Instruction changed executable bit of an account",
  [Bk]: "Instruction modified data of an account it does not own",
  [Uk]: "Instruction spent from the balance of an account it does not own",
  [wk]: "Generic instruction error",
  [R4]: "Provided owner is not allowed",
  [A4]: "Account is immutable",
  [p4]: "Incorrect authority provided",
  [xk]: "Incorrect program id for instruction",
  [_k]: "Insufficient funds for instruction",
  [Ek]: "Invalid account data for instruction",
  [C4]: "Invalid account owner",
  [Vk]: "Invalid program argument",
  [e4]: "Program returned invalid error code",
  [Wk]: "Invalid instruction data",
  [u4]: "Failed to reallocate account data",
  [s4]: "Provided seeds do not result in a valid address",
  [I4]: "Accounts data allocations exceeded the maximum allowed per transaction",
  [h4]: "Max accounts exceeded",
  [D4]: "Max instruction trace length exceeded",
  [l4]: "Length of the seed is too long for address generation",
  [i4]: "An account required by the instruction is missing",
  [Ok]: "Missing required signature for instruction",
  [Fk]: "Instruction illegally modified the program id of an account",
  [Xk]: "Insufficient account keys for instruction",
  [f4]: "Cross-program invocation with unauthorized signer or writable account",
  [g4]: "Failed to create program execution environment",
  [y4]: "Program failed to compile",
  [m4]: "Program failed to complete",
  [Hk]: "Instruction modified data of a read-only account",
  [zk]: "Instruction changed the balance of a read-only account",
  [c4]: "Cross-program invocation reentrancy not allowed for this instruction",
  [Yk]: "Instruction modified rent epoch of an account",
  [Lk]: "Sum of account balances before and after instruction do not match",
  [kk]: "Instruction requires an initialized account",
  [ct]: "The instruction failed with the error: $errorName",
  [n4]: "Unsupported program id",
  [S4]: "Unsupported sysvar",
  [kF]: "Invalid instruction plan kind: $kind.",
  [DL]: "The provided instruction plan is empty.",
  [VL]: "No failed transaction plan result was found in the provided transaction plan result.",
  [wL]: "This transaction plan executor does not support non-divisible sequential plans. To support them, you may create your own executor such that multi-transaction atomicity is preserved \u2014 e.g. by targetting RPCs that support transaction bundles.",
  [TL]: "The provided transaction plan failed to execute. See the `transactionPlanResult` attribute for more details. Note that the `cause` property is deprecated, and a future version will not set it.",
  [IL]: "The provided message has insufficient capacity to accommodate the next instruction(s) in this plan. Expected at least $numBytesRequired free byte(s), got $numFreeBytes byte(s).",
  [LF]: "Invalid transaction plan kind: $kind.",
  [hL]: "No more instructions to pack; the message packer has completed the instruction plan.",
  [WL]: "Unexpected instruction plan. Expected $expectedKind plan, got $actualKind plan.",
  [EL]: "Unexpected transaction plan. Expected $expectedKind plan, got $actualKind plan.",
  [ML]: "Unexpected transaction plan result. Expected $expectedKind plan, got $actualKind plan.",
  [_L]: "Expected a successful transaction plan result. I.e. there is at least one failed or cancelled transaction in the plan.",
  [hk]: "The instruction does not have any accounts.",
  [Dk]: "The instruction does not have any data.",
  [Tk]: "Expected instruction to have progress address $expectedProgramAddress, got $actualProgramAddress.",
  [g6]: "Expected base58 encoded blockhash to decode to a byte array of length 32. Actual length: $actualLength.",
  [u6]: "The nonce `$expectedNonceValue` is no longer valid. It has advanced to `$actualNonceValue`",
  [xF]: "Invariant violation: Found no abortable iterable cache entry for key `$cacheKey`. It should be impossible to hit this error; please file an issue at https://sola.na/web3invariant",
  [NF]: "Invariant violation: This data publisher does not publish to the channel named `$channelName`. Supported channels include $supportedChannelNames.",
  [_F]: "Invariant violation: WebSocket message iterator state is corrupt; iterated without first resolving existing message promise. It should be impossible to hit this error; please file an issue at https://sola.na/web3invariant",
  [MF]: "Invariant violation: WebSocket message iterator is missing state storage. It should be impossible to hit this error; please file an issue at https://sola.na/web3invariant",
  [OF]: "Invariant violation: Switch statement non-exhaustive. Received unexpected value `$unexpectedValue`. It should be impossible to hit this error; please file an issue at https://sola.na/web3invariant",
  [S6]: "JSON-RPC error: Internal JSON-RPC error ($__serverMessage)",
  [R6]: "JSON-RPC error: Invalid method parameter(s) ($__serverMessage)",
  [h6]: "JSON-RPC error: The JSON sent is not a valid `Request` object ($__serverMessage)",
  [I6]: "JSON-RPC error: The method does not exist / is not available ($__serverMessage)",
  [v6]: "JSON-RPC error: An error occurred on the server while parsing the JSON text ($__serverMessage)",
  [_6]: "$__serverMessage",
  [G6]: "$__serverMessage",
  [B6]: "$__serverMessage",
  [E6]: "$__serverMessage",
  [w6]: "Epoch rewards period still active at slot $slot",
  [O6]: "$__serverMessage",
  [N6]: "$__serverMessage",
  [D6]: "Failed to query long-term storage; please try again",
  [V6]: "Minimum context slot has not been reached",
  [U6]: "Node is unhealthy; behind by $numSlotsBehind slots",
  [k6]: "No snapshot",
  [H6]: "Transaction simulation failed",
  [T6]: "Rewards cannot be found because slot $slot is not the epoch boundary. This may be due to gap in the queried node's local ledger or long-term storage",
  [L6]: "$__serverMessage",
  [x6]: "Transaction history is not available from this node",
  [F6]: "$__serverMessage",
  [M6]: "Transaction signature length mismatch",
  [z6]: "Transaction signature verification failure",
  [W6]: "$__serverMessage",
  [Sk]: "The grind regex `/$source/` contains the character `$character`, which is not in the base58 alphabet and can never match a Solana address.",
  [pk]: "Key pair bytes must be of length 64, got $byteLength.",
  [Pk]: "Expected private key bytes with length 32. Actual length: $actualLength.",
  [bk]: "Expected base58-encoded signature to decode to a byte array of length 64. Actual length: $actualLength.",
  [vk]: "The provided private key does not match the provided public key.",
  [Ck]: "Expected base58-encoded signature string of length in the range [64, 88]. Actual length: $actualLength.",
  [Rk]: "Writing a key pair to disk is not supported in this environment.",
  [m6]: "Lamports value must be in the range [0, 2e64-1]",
  [y6]: "`$value` cannot be parsed as a `BigInt`",
  [P6]: "$message",
  [A6]: "`$value` cannot be parsed as a `Number`",
  [d6]: "No nonce account could be found at address `$nonceAccountAddress`",
  [G4]: "Expected base58 encoded application domain to decode to a byte array of length 32. Actual length: $actualLength.",
  [e7]: "Attempted to sign an offchain message with an address that is not a signer for it",
  [H4]: "Expected base58-encoded application domain string of length in the range [32, 44]. Actual length: $actualLength.",
  [Q4]: "The signer addresses in this offchain message envelope do not match the list of required signers in the message preamble. These unexpected signers were present in the envelope: `[$unexpectedSigners]`. These required signers were missing from the envelope `[$missingSigners]`.",
  [B4]: "The message body provided has a byte-length of $actualBytes. The maximum allowable byte-length is $maxBytes",
  [$4]: "Expected message format $expectedMessageFormat, got $actualMessageFormat",
  [K4]: "The message length specified in the message preamble is $specifiedLength bytes. The actual length of the message is $actualLength bytes.",
  [J4]: "Offchain message content must be non-empty",
  [Y4]: "Offchain message must specify the address of at least one required signer",
  [q4]: "Offchain message envelope must reserve space for at least one signature",
  [j4]: "The offchain message preamble specifies $numRequiredSignatures required signature(s), got $signaturesLength.",
  [a7]: "The signatories of this offchain message must be listed in lexicographical order",
  [t7]: "An address must be listed no more than once among the signatories of an offchain message",
  [Z4]: "Offchain message is missing signatures for addresses: $addresses.",
  [n7]: "Offchain message signature verification failed. Signature mismatch for required signatories [$signatoriesWithInvalidSignatures]. Missing signatures for signatories [$signatoriesWithMissingSignatures]",
  [z4]: "The message body provided contains characters whose codes fall outside the allowed range. In order to ensure clear-signing compatiblity with hardware wallets, the message may only contain line feeds and characters in the range [\\x20-\\x7e].",
  [r7]: "Expected offchain message version $expectedVersion. Got $actualVersion.",
  [X4]: "This version of Kit does not support decoding offchain messages with version $unsupportedVersion. The current max supported version is 0.",
  [wF]: "The provided account could not be identified as an account from the $programName program.",
  [IF]: "The provided instruction could not be identified as an instruction from the $programName program.",
  [SF]: "The provided instruction is missing some accounts. Expected at least $expectedAccountMetas account(s), got $actualAccountMetas.",
  [DF]: "Expected resolved instruction input '$inputName' to be non-null.",
  [hF]: "Expected resolved instruction input '$inputName' to be of type `$expectedType`.",
  [TF]: "Unrecognized account type '$accountType' for the $programName program.",
  [RF]: "Unrecognized instruction type '$instructionType' for the $programName program.",
  [pF]: "The notification name must end in 'Notifications' and the API must supply a subscription plan creator function for the notification '$notificationName'.",
  [bF]: "WebSocket was closed before payload could be added to the send buffer",
  [CF]: "WebSocket connection closed",
  [vF]: "WebSocket failed to connect",
  [PF]: "Failed to obtain a subscription id from the server",
  [AF]: "Could not find an API plan for RPC method: `$method`",
  [gF]: "The $argumentLabel argument to the `$methodName` RPC method$optionalPathLabel was `$value`. This number is unsafe for use with the Solana JSON-RPC because it exceeds `Number.MAX_SAFE_INTEGER`.",
  [yF]: "HTTP error ($statusCode): $message",
  [mF]: "HTTP header(s) forbidden: $headers. Learn more at https://developer.mozilla.org/en-US/docs/Glossary/Forbidden_header_name.",
  [w4]: "Multiple distinct signers were identified for address `$address`. Please ensure that you are using the same signer instance for each address.",
  [V4]: "The provided value does not implement the `KeyPairSigner` interface",
  [E4]: "The provided value does not implement the `MessageModifyingSigner` interface",
  [M4]: "The provided value does not implement the `MessagePartialSigner` interface",
  [W4]: "The provided value does not implement any of the `MessageSigner` interfaces",
  [x4]: "The provided value does not implement the `TransactionModifyingSigner` interface",
  [O4]: "The provided value does not implement the `TransactionPartialSigner` interface",
  [N4]: "The provided value does not implement the `TransactionSendingSigner` interface",
  [_4]: "The provided value does not implement any of the `TransactionSigner` interfaces",
  [k4]: "More than one `TransactionSendingSigner` was identified.",
  [L4]: "No `TransactionSendingSigner` was identified. Please provide a valid `TransactionWithSingleSendingSigner` transaction.",
  [U4]: "The wallet account $address cannot be used to create a transaction signer because it does not implement either the `solana:signTransaction` or `solana:signAndSendTransaction` feature. At least one of these features is required. The account supports the following features: $supportedFeatures.",
  [F4]: "Wallet account signers do not support signing multiple messages/transactions in a single operation",
  [yk]: "Cannot export a non-extractable key.",
  [sk]: "No digest implementation could be found.",
  [lk]: "Cryptographic operations are only allowed in secure browser contexts. Read more here: https://developer.mozilla.org/en-US/docs/Web/Security/Secure_Contexts.",
  [uk]: `This runtime does not support the generation of Ed25519 key pairs.

Install @solana/webcrypto-ed25519-polyfill and call its \`install\` function before generating keys in environments that do not support Ed25519.

For a list of runtimes that currently support Ed25519 operations, visit https://github.com/WICG/webcrypto-secure-curves/issues/20.`,
  [dk]: "No key export implementation could be found.",
  [fk]: "No key generation implementation could be found.",
  [gk]: "No signing implementation could be found.",
  [mk]: "No signature verification implementation could be found.",
  [p6]: "Timestamp value must be in the range [-(2n ** 63n), (2n ** 63n) - 1]. `$value` given",
  [tL]: "Transaction processing left an account with an outstanding borrowed reference",
  [z7]: "Account in use",
  [H7]: "Account loaded twice",
  [G7]: "Attempt to debit an account but found no record of a prior credit.",
  [uL]: "Transaction loads an address table account that doesn't exist",
  [$7]: "This transaction has already been processed",
  [K7]: "Blockhash not found",
  [J7]: "Loader call chain is too deep",
  [aL]: "Transactions are currently disabled due to cluster maintenance",
  [pL]: "Transaction contains a duplicate instruction ($index) that is not allowed",
  [Y7]: "Insufficient funds for fee",
  [PL]: "Transaction results in an account ($accountIndex) with insufficient funds for rent",
  [X7]: "This account may not be used to pay transaction fees",
  [Z7]: "Transaction contains an invalid account reference",
  [fL]: "Transaction loads an address table account with invalid data",
  [gL]: "Transaction address table lookup uses an invalid index",
  [dL]: "Transaction loads an address table account with an invalid owner",
  [CL]: "LoadedAccountsDataSizeLimit set for transaction must be greater than 0.",
  [eL]: "This program may not be used for executing instructions",
  [mL]: "Transaction leaves an account with a lower balance than rent-exempt minimum",
  [iL]: "Transaction loads a writable account that cannot be written",
  [bL]: "Transaction exceeded max loaded accounts data size cap",
  [q7]: "Transaction requires a fee but has no signature present",
  [j7]: "Attempt to load a program that does not exist",
  [SL]: "Execution of the program referenced by account at index $accountIndex is temporarily restricted.",
  [vL]: "ResanitizationNeeded",
  [rL]: "Transaction failed to sanitize accounts offsets correctly",
  [Q7]: "Transaction did not pass signature verification",
  [sL]: "Transaction locked too many accounts",
  [RL]: "Sum of account balances before and after transaction do not match",
  [B7]: "The transaction failed with the error `$errorName`",
  [oL]: "Transaction version is unsupported",
  [lL]: "Transaction would exceed account data limit within the block",
  [AL]: "Transaction would exceed total account data limit",
  [cL]: "Transaction would exceed max account limit within the block",
  [nL]: "Transaction would exceed max Block Cost Limit",
  [yL]: "Transaction would exceed max Vote Cost Limit",
  [C7]: "Attempted to sign a transaction with an address that is not a signer for it",
  [y7]: "Transaction is missing an address at index: $index.",
  [v7]: "Transaction has no expected signers therefore it cannot be encoded",
  [h7]: "Transaction size $transactionSize exceeds limit of $transactionSizeLimit bytes",
  [c7]: "Transaction does not have a blockhash lifetime",
  [l7]: "Transaction is not a durable nonce transaction",
  [u7]: "Contents of these address lookup tables unknown: $lookupTableAddresses",
  [d7]: "Lookup of address at index $highestRequestedIndex failed for lookup table `$lookupTableAddress`. Highest known index is $highestKnownIndex. The lookup table may have been extended since its contents were retrieved",
  [g7]: "No fee payer set in CompiledTransaction",
  [f7]: "Could not find program address at index $index",
  [R7]: "Failed to estimate the compute unit consumption for this transaction message. This is likely because simulating the transaction failed. Inspect the `cause` property of this error to learn more",
  [I7]: "Transaction failed when it was simulated in order to estimate the compute unit consumption. The compute unit estimate provided is for a transaction that failed when simulated and may not be representative of the compute units this transaction would consume if successful. Inspect the `cause` property of this error to learn more",
  [A7]: "Transaction is missing a fee payer.",
  [p7]: "Could not determine this transaction's signature. Make sure that the transaction has been signed by its fee payer.",
  [b7]: "Transaction first instruction is not advance nonce account instruction.",
  [P7]: "Transaction with no instructions cannot be durable nonce transaction.",
  [o7]: "This transaction includes an address (`$programAddress`) which is both invoked and set as the fee payer. Program addresses may not pay fees",
  [i7]: "This transaction includes an address (`$programAddress`) which is both invoked and marked writable. Program addresses may not be writable",
  [S7]: "The transaction message expected the transaction to have $numRequiredSignatures signatures, got $signaturesLength.",
  [m7]: "Transaction is missing signatures for addresses: $addresses.",
  [s7]: "Transaction version must be in the range [0, 127]. `$actualVersion` given",
  [D7]: "This version of Kit does not support decoding transactions with version $unsupportedVersion. The current max supported version is 1.",
  [T7]: "The transaction has a durable nonce lifetime (with nonce `$nonce`), but the nonce account address is in a lookup table. The lifetime constraint cannot be constructed without fetching the lookup tables for the transaction.",
  [_7]: "Invalid transaction config mask: $mask. Bits 0 and 1 must match (both set or both unset)",
  [w7]: "Transaction message bytes are malformed: $messageBytes",
  [V7]: "Transaction message bytes are empty, so the transaction cannot be encoded",
  [W7]: "Transaction bytes are empty, so no transaction can be decoded",
  [E7]: "Transaction version 0 must be encoded with signatures first. This transaction was encoded with first byte $firstByte, which is expected to be a signature count for v0 transactions.",
  [M7]: "The provided transaction bytes expect that there should be $numExpectedSignatures signatures, but the bytes are not long enough to contain a transaction message with this many signatures. The provided bytes are $transactionBytesLength bytes long.",
  [x7]: "The transaction has a durable nonce lifetime, but the nonce account index is invalid. Expected a nonce account index less than $numberOfStaticAccounts, got $nonceAccountIndex.",
  [O7]: "The transaction config value for $configName has the incorrect kind. Expected $expectedKind, got $actualKind.",
  [N7]: "The transaction does not have the same number of instruction headers and instruction payloads. Got $numInstructionHeaders instruction headers, and $numInstructionPayloads instruction payloads.",
  [k7]: "Transaction has $actualCount unique signer addresses but the maximum allowed is $maxAllowed",
  [L7]: "Transaction has $actualCount unique account addresses but the maximum allowed is $maxAllowed",
  [F7]: "Transaction has $actualCount instructions but the maximum allowed is $maxAllowed",
  [U7]: "The instruction at index $instructionIndex has $actualCount account references but the maximum allowed is $maxAllowed",
  [VF]: "Cannot $operation: no wallet connected",
  [WF]: "No signing wallet connected (status: $status)",
  [EF]: "Connected wallet does not support signing"
};
var zF = 1e3;
var Pr2 = "i";
var fr2 = "t";
function HF(e5, t = {}) {
  const a = BF[e5];
  if (a.length === 0)
    return "";
  let o3;
  function r(g2) {
    if (o3[fr2] === 2) {
      const L = a.slice(o3[Pr2] + 1, g2);
      c.push(
        L in t ? (
          // eslint-disable-next-line @typescript-eslint/restrict-template-expressions
          `${t[L]}`
        ) : `$${L}`
      );
    } else o3[fr2] === 1 && c.push(a.slice(o3[Pr2], g2));
  }
  const c = [];
  a.split("").forEach((g2, L) => {
    if (L === 0) {
      o3 = {
        [Pr2]: 0,
        [fr2]: a[0] === "\\" ? 0 : a[0] === "$" ? 2 : 1
        /* Text */
      };
      return;
    }
    let J;
    switch (o3[fr2]) {
      case 0:
        J = {
          [Pr2]: L,
          [fr2]: 1
          /* Text */
        };
        break;
      case 1:
        g2 === "\\" ? J = {
          [Pr2]: L,
          [fr2]: 0
          /* EscapeSequence */
        } : g2 === "$" && (J = {
          [Pr2]: L,
          [fr2]: 2
          /* Variable */
        });
        break;
      case 2:
        g2 === "\\" ? J = {
          [Pr2]: L,
          [fr2]: 0
          /* EscapeSequence */
        } : g2 === "$" ? J = {
          [Pr2]: L,
          [fr2]: 2
          /* Variable */
        } : g2.match(/\w/) || (J = {
          [Pr2]: L,
          [fr2]: 1
          /* Text */
        });
        break;
    }
    J && (o3 !== J && r(L), o3 = J);
  }), r();
  let n = c.join("");
  return e5 >= ct && e5 < ct + zF && "index" in t && (n += ` (instruction #${t.index + 1})`), n;
}
function GF(e5, t = {}) {
  if (process.env.NODE_ENV !== "production")
    return HF(e5, t);
  {
    let a = `Solana error #${e5}; Decode this error by running \`npx @solana/errors decode -- ${e5}`;
    return Object.keys(t).length && (a += ` '${UF(t)}'`), `${a}\``;
  }
}
var Br2 = class extends Error {
  /**
   * Indicates the root cause of this {@link SolanaError}, if any.
   *
   * For example, a transaction error might have an instruction error as its root cause. In this
   * case, you will be able to access the instruction error on the transaction error as `cause`.
   */
  cause = this.cause;
  /**
   * Contains context that can assist in understanding or recovering from a {@link SolanaError}.
   */
  context;
  constructor(...[e5, t]) {
    let a, o3;
    t && Object.entries(Object.getOwnPropertyDescriptors(t)).forEach(([c, n]) => {
      c === "cause" ? o3 = { cause: n.value } : (a === void 0 && (a = {
        __code: e5
      }), Object.defineProperty(a, c, n));
    });
    const r = GF(e5, a);
    super(r, o3), this.context = Object.freeze(
      a === void 0 ? {
        __code: e5
      } : a
    ), this.name = "SolanaError";
  }
};
function Gc2(e5) {
  return Object.freeze({
    ...e5,
    decode: (t, a = 0) => e5.read(t, a)[0]
  });
}
function $F(e5, t, a = 0) {
  if (t.length - a <= 0)
    throw new Br2(kc2, {
      codecDescription: e5
    });
}
function KF(e5, t, a, o3 = 0) {
  const r = a.length - o3;
  if (r < t)
    throw new Br2(Lc2, {
      bytesLength: r,
      codecDescription: e5,
      expected: t
    });
}
function JF(e5, t, a) {
  const o3 = e5.byteOffset + (t ?? 0), r = a ?? e5.byteLength;
  let c;
  return typeof SharedArrayBuffer > "u" ? c = e5.buffer : e5.buffer instanceof SharedArrayBuffer ? (c = new ArrayBuffer(e5.length), new Uint8Array(c).set(new Uint8Array(e5))) : c = e5.buffer, (o3 === 0 || o3 === -e5.byteLength) && r === e5.byteLength ? c : c.slice(o3, o3 + r);
}
function ZF(e5, t) {
  return Gc2({
    ...e5,
    read: (a, o3) => {
      const [r, c] = e5.read(a, o3);
      return [t(r, a, o3), c];
    }
  });
}
function jc(e5) {
  return e5?.endian !== 1;
}
function r5(e5) {
  return Gc2({
    fixedSize: e5.size,
    read(t, a = 0) {
      $F(e5.name, t, a), KF(e5.name, e5.size, t, a);
      const o3 = new DataView(JF(t, a, e5.size));
      return [e5.get(o3, jc(e5.config)), a + e5.size];
    }
  });
}
var t5 = () => r5({
  get: (e5) => e5.getUint8(0),
  name: "u8",
  size: 1
});
function Yc2(e5) {
  const t = [...new Set(Object.values(e5).filter((n) => typeof n == "number"))].sort(), a = Object.fromEntries(Object.entries(e5).slice(t.length)), o3 = Object.keys(a), r = Object.values(a), c = [
    .../* @__PURE__ */ new Set([...o3, ...r.filter((n) => typeof n == "string")])
  ];
  return { enumKeys: o3, enumRecord: a, enumValues: r, numericalValues: t, stringValues: c };
}
function o5({
  discriminator: e5,
  enumKeys: t,
  enumValues: a,
  useValuesAsDiscriminators: o3
}) {
  return o3 ? Xc2(a, (r) => r === e5) : e5 >= 0 && e5 < t.length ? e5 : -1;
}
function Xc2(e5, t) {
  let a = e5.length;
  for (; a--; )
    if (t(e5[a], a, e5)) return a;
  return -1;
}
function $c2(e5) {
  if (e5.length === 0) return "";
  let t = [e5[0], e5[0]];
  const a = [];
  for (let o3 = 1; o3 < e5.length; o3++) {
    const r = e5[o3];
    t[1] + 1 === r ? t[1] = r : (a.push(t[0] === t[1] ? `${t[0]}` : `${t[0]}-${t[1]}`), t = [r, r]);
  }
  return a.push(t[0] === t[1] ? `${t[0]}` : `${t[0]}-${t[1]}`), a.join(", ");
}
function c5(e5, t = {}) {
  const a = t.size ?? t5(), o3 = t.useValuesAsDiscriminators ?? false, { enumKeys: r, enumValues: c, numericalValues: n } = Yc2(e5);
  if (o3 && c.some((g2) => typeof g2 == "string"))
    throw new Br2(Wt2, {
      stringValues: c.filter((g2) => typeof g2 == "string")
    });
  return ZF(a, (g2) => {
    const L = Number(g2), J = o5({
      discriminator: L,
      enumKeys: r,
      enumValues: c,
      useValuesAsDiscriminators: o3
    });
    if (J < 0) {
      const le = o3 ? n : [...Array(r.length).keys()];
      throw new Br2(Fc2, {
        discriminator: L,
        formattedValidDiscriminators: $c2(le),
        validDiscriminators: le
      });
    }
    return c[J];
  });
}
var Da2 = /* @__PURE__ */ ((e5) => (e5[e5.Unaligned = 0] = "Unaligned", e5[e5.Mud = 1] = "Mud", e5[e5.Oni = 2] = "Oni", e5[e5.Ustur = 3] = "Ustur", e5))(Da2 || {});
function ur2() {
  return c5(Da2);
}
var l5 = 1367932951;
process.env.NODE_ENV !== "production" && l5 + "";
var s5 = 1;
var u5 = 2;
var d5 = 3;
var f5 = 4;
var g5 = 5;
var m5 = 6;
var y5 = 7;
var A5 = 8;
var p5 = 9;
var P5 = 10;
var b5 = 11;
var C5 = 12;
var v5 = -32700;
var S5 = -32603;
var R5 = -32602;
var I5 = -32601;
var h5 = -32600;
var D5 = -32019;
var T5 = -32018;
var w5 = -32017;
var V5 = -32016;
var W5 = -32015;
var E5 = -32014;
var M5 = -32013;
var _5 = -32012;
var x5 = -32011;
var O5 = -32010;
var N5 = -32009;
var k5 = -32008;
var L5 = -32007;
var F5 = -32006;
var U5 = -32005;
var B5 = -32004;
var z5 = -32003;
var H5 = -32002;
var G5 = -32001;
var Kc2 = 28e5;
var Jc = 2800001;
var j5 = 2800002;
var Y5 = 2800003;
var X5 = 2800004;
var $5 = 2800005;
var qc2 = 2800006;
var Zc2 = 2800007;
var Et2 = 2800008;
var Qc = 2800009;
var K5 = 2800010;
var J5 = 2800011;
var el = 323e4;
var rl = 32300001;
var al = 3230002;
var q5 = 3230003;
var Z5 = 3230004;
var tl = 361e4;
var nl = 3610001;
var Q5 = 3610002;
var eU = 3610003;
var rU = 3610004;
var aU = 3610005;
var tU = 3610006;
var nU = 3610007;
var oU = 3611e3;
var iU = 3704e3;
var cU = 3704001;
var lU = 3704002;
var sU = 3704003;
var uU = 3704004;
var dU = 3704005;
var fU = 3704006;
var gU = 3712e3;
var ol = 4128e3;
var mU = 4128001;
var yU = 4128002;
var lt = 4615e3;
var AU = 4615001;
var pU = 4615002;
var PU = 4615003;
var bU = 4615004;
var CU = 4615005;
var vU = 4615006;
var SU = 4615007;
var RU = 4615008;
var IU = 4615009;
var hU = 4615010;
var DU = 4615011;
var TU = 4615012;
var wU = 4615013;
var VU = 4615014;
var WU = 4615015;
var EU = 4615016;
var MU = 4615017;
var _U = 4615018;
var xU = 4615019;
var OU = 4615020;
var NU = 4615021;
var kU = 4615022;
var LU = 4615023;
var FU = 4615024;
var UU = 4615025;
var il = 4615026;
var BU = 4615027;
var zU = 4615028;
var HU = 4615029;
var GU = 4615030;
var jU = 4615031;
var YU = 4615032;
var XU = 4615033;
var $U = 4615034;
var KU = 4615035;
var JU = 4615036;
var qU = 4615037;
var ZU = 4615038;
var QU = 4615039;
var eB = 4615040;
var rB = 4615041;
var aB = 4615042;
var tB = 4615043;
var nB = 4615044;
var oB = 4615045;
var iB = 4615046;
var cB = 4615047;
var lB = 4615048;
var sB = 4615049;
var uB = 4615050;
var dB = 4615051;
var fB = 4615052;
var gB = 4615053;
var mB = 4615054;
var yB = 5508e3;
var AB = 5508001;
var pB = 5508002;
var PB = 5508003;
var bB = 5508004;
var CB = 5508005;
var vB = 5508006;
var SB = 5508007;
var RB = 5508008;
var IB = 5508009;
var hB = 5508010;
var DB = 5508011;
var TB = 5508012;
var wB = 5607e3;
var VB = 5607001;
var WB = 5607002;
var EB = 5607003;
var MB = 5607004;
var _B = 5607005;
var xB = 5607006;
var OB = 5607007;
var NB = 5607008;
var kB = 5607009;
var LB = 5607010;
var FB = 5607011;
var UB = 5607012;
var BB = 5607013;
var zB = 5607014;
var HB = 5607015;
var GB = 5607016;
var jB = 5607017;
var YB = 5663e3;
var XB = 5663001;
var $B = 5663002;
var KB = 5663003;
var JB = 5663004;
var qB = 5663005;
var ZB = 5663006;
var QB = 5663007;
var ez = 5663008;
var rz = 5663009;
var az = 5663010;
var tz = 5663011;
var nz = 5663012;
var oz = 5663013;
var iz = 5663014;
var cz = 5663015;
var lz = 5663016;
var sz = 5663017;
var uz = 5663018;
var dz = 5663019;
var fz = 5663020;
var gz = 5663021;
var mz = 5663022;
var yz = 5663023;
var Az = 5663024;
var pz = 5663025;
var Pz = 5663026;
var bz = 5663027;
var Cz = 5663028;
var vz = 5663029;
var Sz = 5663030;
var Rz = 5663031;
var Iz = 5663032;
var hz = 5663033;
var Dz = 5663034;
var Tz = 5663035;
var wz = 705e4;
var Vz = 7050001;
var Wz = 7050002;
var Ez = 7050003;
var Mz = 7050004;
var _z = 7050005;
var xz = 7050006;
var Oz = 7050007;
var Nz = 7050008;
var kz = 7050009;
var Lz = 7050010;
var Fz = 7050011;
var Uz = 7050012;
var Bz = 7050013;
var zz = 7050014;
var Hz = 7050015;
var Gz = 7050016;
var jz = 7050017;
var Yz = 7050018;
var Xz = 7050019;
var $z = 7050020;
var Kz = 7050021;
var Jz = 7050022;
var qz = 7050023;
var Zz = 7050024;
var Qz = 7050025;
var eH = 7050026;
var rH = 7050027;
var aH = 7050028;
var tH = 7050029;
var nH = 7050030;
var oH = 7050031;
var iH = 7050032;
var cH = 7050033;
var lH = 7050034;
var sH = 7050035;
var uH = 7050036;
var dH = 7618e3;
var fH = 7618001;
var gH = 7618002;
var mH = 7618003;
var yH = 7618004;
var AH = 7618005;
var pH = 7618006;
var PH = 7618007;
var bH = 7618008;
var CH = 7618009;
var cl = 8078e3;
var ll = 8078001;
var sl = 8078002;
var vH = 8078003;
var ul = 8078004;
var dl = 8078005;
var fl = 8078006;
var gl = 8078007;
var ml = 8078008;
var yl = 8078009;
var Al = 8078010;
var pl = 8078011;
var Aa2 = 8078012;
var SH = 8078013;
var RH = 8078014;
var IH = 8078015;
var hH = 8078016;
var Pl = 8078017;
var bl = 8078018;
var DH = 8078019;
var TH = 8078020;
var wH = 8078021;
var Mt = 8078022;
var VH = 8078023;
var WH = 8078024;
var EH = 8078025;
var MH = 809e4;
var _H = 8090001;
var xH = 8090002;
var OH = 8090003;
var NH = 8090004;
var kH = 8090005;
var LH = 8090006;
var FH = 8090007;
var UH = 8090008;
var BH = 8090009;
var zH = 8090010;
var HH = 8090011;
var GH = 8090012;
var jH = 81e5;
var YH = 8100001;
var XH = 8100002;
var $H = 8100003;
var KH = 819e4;
var JH = 8190001;
var qH = 8190002;
var ZH = 8190003;
var QH = 8190004;
var V2 = 85e5;
var Cl = 8500001;
var vl = 8500002;
var eG = 8500003;
var Sl = 8500004;
var rG = 8500005;
var Rl = 8500006;
var aG = 89e5;
var tG = 8900001;
var nG = 8900002;
var oG = 99e5;
var iG = 9900001;
var cG = 9900002;
var lG = 9900003;
var sG = 9900004;
var uG = 9900005;
var dG = 9900006;
function Il(e5) {
  return Array.isArray(e5) ? "%5B" + e5.map(Il).join(
    "%2C%20"
    /* ", " */
  ) + /* "]" */
  "%5D" : typeof e5 == "bigint" ? `${e5}n` : encodeURIComponent(
    String(
      e5 != null && Object.getPrototypeOf(e5) === null ? (
        // Plain objects with no prototype don't have a `toString` method.
        // Convert them before stringifying them.
        { ...e5 }
      ) : e5
    )
  );
}
function fG([e5, t]) {
  return `${e5}=${Il(t)}`;
}
function gG(e5) {
  const t = Object.entries(e5).map(fG).join("&");
  return btoa(t);
}
var mG = {
  [el]: "Account not found at address: $address",
  [Z5]: "Not all accounts were decoded. Encoded accounts found at addresses: $addresses.",
  [q5]: "Expected decoded account at address: $address",
  [al]: "Failed to decode account data at address: $address",
  [rl]: "Accounts not found at addresses: $addresses",
  [Qc]: "Unable to find a viable program address bump seed.",
  [j5]: "$putativeAddress is not a base58-encoded address.",
  [Kc2]: "Expected base58 encoded address to decode to a byte array of length 32. Actual length: $actualLength.",
  [Y5]: "The `CryptoKey` must be an `Ed25519` public key.",
  [J5]: "$putativeOffCurveAddress is not a base58-encoded off-curve address.",
  [Et2]: "Invalid seeds; point must fall off the Ed25519 curve.",
  [X5]: "Expected given program derived address to have the following format: [Address, ProgramDerivedAddressBump].",
  [qc2]: "A maximum of $maxSeeds seeds, including the bump seed, may be supplied when creating an address. Received: $actual.",
  [Zc2]: "The seed at index $index with length $actual exceeds the maximum length of $maxSeedLength bytes.",
  [$5]: "Expected program derived address bump to be in the range [0, 255], got: $bump.",
  [K5]: "Program address cannot end with PDA marker.",
  [Jc]: "Expected base58-encoded address string of length in the range [32, 44]. Actual length: $actualLength.",
  [f5]: "Expected base58-encoded blockhash string of length in the range [32, 44]. Actual length: $actualLength.",
  [s5]: "The network has progressed past the last block for which this transaction could have been committed.",
  [cl]: "Codec [$codecDescription] cannot decode empty byte arrays.",
  [Mt]: "Enum codec cannot use lexical values [$stringValues] as discriminators. Either remove all lexical values or set `useValuesAsDiscriminators` to `false`.",
  [TH]: "Sentinel [$hexSentinel] must not be present in encoded bytes [$hexEncodedBytes].",
  [dl]: "Encoder and decoder must have the same fixed size, got [$encoderFixedSize] and [$decoderFixedSize].",
  [fl]: "Encoder and decoder must have the same max size, got [$encoderMaxSize] and [$decoderMaxSize].",
  [ul]: "Encoder and decoder must either both be fixed-size or variable-size.",
  [ml]: "Enum discriminator out of range. Expected a number in [$formattedValidDiscriminators], got $discriminator.",
  [sl]: "Expected a fixed-size codec, got a variable-size one.",
  [SH]: "Codec [$codecDescription] expected a positive byte length, got $bytesLength.",
  [vH]: "Expected a variable-size codec, got a fixed-size one.",
  [DH]: "Codec [$codecDescription] expected zero-value [$hexZeroValue] to have the same size as the provided fixed-size item [$expectedSize bytes].",
  [ll]: "Codec [$codecDescription] expected $expected bytes, got $bytesLength.",
  [bl]: "Expected byte array constant [$hexConstant] to be present in data [$hexData] at offset [$offset].",
  [yl]: "Invalid discriminated union variant. Expected one of [$variants], got $value.",
  [Al]: "Invalid enum variant. Expected one of [$stringValues] or a number in [$formattedNumericalValues], got $variant.",
  [IH]: "Invalid literal union variant. Expected one of [$variants], got $value.",
  [gl]: "Expected [$codecDescription] to have $expected items, got $actual.",
  [Aa2]: "Invalid value $value for base $base with alphabet $alphabet.",
  [hH]: "Literal union discriminator out of range. Expected a number between $minRange and $maxRange, got $discriminator.",
  [pl]: "Codec [$codecDescription] expected number to be in the range [$min, $max], got $value.",
  [RH]: "Codec [$codecDescription] expected offset to be in the range [0, $bytesLength], got $offset.",
  [wH]: "Expected sentinel [$hexSentinel] to be present in decoded bytes [$hexDecodedBytes].",
  [Pl]: "Union variant out of range. Expected an index between $minRange and $maxRange, got $variant.",
  [VH]: "This decoder expected a byte array of exactly $expectedLength bytes, but $numExcessBytes unexpected excess bytes remained after decoding. Are you sure that you have chosen the correct decoder for this data?",
  [WH]: "Invalid pattern match value. The provided value does not match any of the specified patterns.",
  [EH]: "Invalid pattern match bytes. The provided byte array does not match any of the specified patterns.",
  [oU]: "No random values implementation could be found.",
  [b5]: "Failed to send transaction$causeMessage",
  [C5]: "Failed to send transactions$causeMessages",
  [FH]: "Fixed-point operation `$operation` of kind `$kind` overflowed. Expected a raw bigint in [$min, $max], got $result.",
  [BH]: "Fixed-point division by zero for value of kind `$kind` ($signedness, $totalBits bits).",
  [OH]: "`fractionalBits` ($fractionalBits) must not exceed `totalBits` ($totalBits).",
  [xH]: "Invalid `decimals`. Expected a non-negative integer, got $decimals.",
  [_H]: "Invalid `fractionalBits`. Expected a non-negative integer, got $fractionalBits.",
  [kH]: "Invalid string `$input` for fixed-point value of kind `$kind`.",
  [MH]: "Invalid `totalBits`. Expected a positive integer, got $totalBits.",
  [LH]: "Invalid ratio $numerator/$denominator for fixed-point value of kind `$kind`. Denominator must be non-zero.",
  [HH]: "Fixed-point value of kind `$kind` has a malformed `raw` field. Expected a bigint, got `$raw`.",
  [UH]: "Fixed-point `$operation` operation expected $expectedKind ($expectedSignedness, $expectedTotalBits bits, $expectedScale $expectedScaleLabel); got $actualKind ($actualSignedness, $actualTotalBits bits, $actualScale $actualScaleLabel).",
  [zH]: "Fixed-point operation `$operation` of kind `$kind` cannot be performed exactly; pass a rounding mode other than `strict` to allow a rounded result.",
  [GH]: "Fixed-point codec of kind `$kind` requires `totalBits` to be a multiple of 8; got $totalBits.",
  [NH]: "Fixed-point value of kind `$kind` is out of range for $signedness $totalBits-bit storage. Expected a raw bigint in [$min, $max], got $raw.",
  [gU]: "Filesystem operation `$operation` is not supported in this environment.",
  [IU]: "Instruction requires an uninitialized account",
  [LU]: "Instruction tries to borrow reference for an account which is already borrowed",
  [FU]: "Instruction left account with an outstanding borrowed reference",
  [NU]: "Program other than the account's owner changed the size of the account data",
  [CU]: "Account data too small for instruction",
  [kU]: "Instruction expected an executable account",
  [iB]: "An account does not have enough lamports to be rent-exempt",
  [lB]: "Program arithmetic overflowed",
  [oB]: "Failed to serialize or deserialize account data",
  [mB]: "Builtin programs must consume compute units",
  [YU]: "Cross-program invocation call depth too deep",
  [ZU]: "Computational budget exceeded",
  [il]: "Custom program error: #$code",
  [MU]: "Instruction contains duplicate accounts",
  [UU]: "Instruction modifications of multiply-passed account differ",
  [GU]: "Executable accounts must be rent exempt",
  [zU]: "Instruction changed executable accounts data",
  [HU]: "Instruction changed the balance of an executable account",
  [_U]: "Instruction changed executable bit of an account",
  [VU]: "Instruction modified data of an account it does not own",
  [wU]: "Instruction spent from the balance of an account it does not own",
  [AU]: "Generic instruction error",
  [uB]: "Provided owner is not allowed",
  [tB]: "Account is immutable",
  [nB]: "Incorrect authority provided",
  [SU]: "Incorrect program id for instruction",
  [vU]: "Insufficient funds for instruction",
  [bU]: "Invalid account data for instruction",
  [cB]: "Invalid account owner",
  [pU]: "Invalid program argument",
  [BU]: "Program returned invalid error code",
  [PU]: "Invalid instruction data",
  [qU]: "Failed to reallocate account data",
  [JU]: "Provided seeds do not result in a valid address",
  [dB]: "Accounts data allocations exceeded the maximum allowed per transaction",
  [fB]: "Max accounts exceeded",
  [gB]: "Max instruction trace length exceeded",
  [KU]: "Length of the seed is too long for address generation",
  [XU]: "An account required by the instruction is missing",
  [RU]: "Missing required signature for instruction",
  [TU]: "Instruction illegally modified the program id of an account",
  [OU]: "Insufficient account keys for instruction",
  [QU]: "Cross-program invocation with unauthorized signer or writable account",
  [eB]: "Failed to create program execution environment",
  [aB]: "Program failed to compile",
  [rB]: "Program failed to complete",
  [EU]: "Instruction modified data of a read-only account",
  [WU]: "Instruction changed the balance of a read-only account",
  [$U]: "Cross-program invocation reentrancy not allowed for this instruction",
  [xU]: "Instruction modified rent epoch of an account",
  [DU]: "Sum of account balances before and after instruction do not match",
  [hU]: "Instruction requires an initialized account",
  [lt]: "The instruction failed with the error: $errorName",
  [jU]: "Unsupported program id",
  [sB]: "Unsupported sysvar",
  [uG]: "Invalid instruction plan kind: $kind.",
  [gH]: "The provided instruction plan is empty.",
  [AH]: "No failed transaction plan result was found in the provided transaction plan result.",
  [yH]: "This transaction plan executor does not support non-divisible sequential plans. To support them, you may create your own executor such that multi-transaction atomicity is preserved \u2014 e.g. by targetting RPCs that support transaction bundles.",
  [mH]: "The provided transaction plan failed to execute. See the `transactionPlanResult` attribute for more details. Note that the `cause` property is deprecated, and a future version will not set it.",
  [dH]: "The provided message has insufficient capacity to accommodate the next instruction(s) in this plan. Expected at least $numBytesRequired free byte(s), got $numFreeBytes byte(s).",
  [dG]: "Invalid transaction plan kind: $kind.",
  [fH]: "No more instructions to pack; the message packer has completed the instruction plan.",
  [pH]: "Unexpected instruction plan. Expected $expectedKind plan, got $actualKind plan.",
  [PH]: "Unexpected transaction plan. Expected $expectedKind plan, got $actualKind plan.",
  [bH]: "Unexpected transaction plan result. Expected $expectedKind plan, got $actualKind plan.",
  [CH]: "Expected a successful transaction plan result. I.e. there is at least one failed or cancelled transaction in the plan.",
  [ol]: "The instruction does not have any accounts.",
  [mU]: "The instruction does not have any data.",
  [yU]: "Expected instruction to have progress address $expectedProgramAddress, got $actualProgramAddress.",
  [g5]: "Expected base58 encoded blockhash to decode to a byte array of length 32. Actual length: $actualLength.",
  [u5]: "The nonce `$expectedNonceValue` is no longer valid. It has advanced to `$actualNonceValue`",
  [cG]: "Invariant violation: Found no abortable iterable cache entry for key `$cacheKey`. It should be impossible to hit this error; please file an issue at https://sola.na/web3invariant",
  [sG]: "Invariant violation: This data publisher does not publish to the channel named `$channelName`. Supported channels include $supportedChannelNames.",
  [iG]: "Invariant violation: WebSocket message iterator state is corrupt; iterated without first resolving existing message promise. It should be impossible to hit this error; please file an issue at https://sola.na/web3invariant",
  [oG]: "Invariant violation: WebSocket message iterator is missing state storage. It should be impossible to hit this error; please file an issue at https://sola.na/web3invariant",
  [lG]: "Invariant violation: Switch statement non-exhaustive. Received unexpected value `$unexpectedValue`. It should be impossible to hit this error; please file an issue at https://sola.na/web3invariant",
  [S5]: "JSON-RPC error: Internal JSON-RPC error ($__serverMessage)",
  [R5]: "JSON-RPC error: Invalid method parameter(s) ($__serverMessage)",
  [h5]: "JSON-RPC error: The JSON sent is not a valid `Request` object ($__serverMessage)",
  [I5]: "JSON-RPC error: The method does not exist / is not available ($__serverMessage)",
  [v5]: "JSON-RPC error: An error occurred on the server while parsing the JSON text ($__serverMessage)",
  [_5]: "$__serverMessage",
  [G5]: "$__serverMessage",
  [B5]: "$__serverMessage",
  [E5]: "$__serverMessage",
  [w5]: "Epoch rewards period still active at slot $slot",
  [O5]: "$__serverMessage",
  [N5]: "$__serverMessage",
  [D5]: "Failed to query long-term storage; please try again",
  [V5]: "Minimum context slot has not been reached",
  [U5]: "Node is unhealthy; behind by $numSlotsBehind slots",
  [k5]: "No snapshot",
  [H5]: "Transaction simulation failed",
  [T5]: "Rewards cannot be found because slot $slot is not the epoch boundary. This may be due to gap in the queried node's local ledger or long-term storage",
  [L5]: "$__serverMessage",
  [x5]: "Transaction history is not available from this node",
  [F5]: "$__serverMessage",
  [M5]: "Transaction signature length mismatch",
  [z5]: "Transaction signature verification failure",
  [W5]: "$__serverMessage",
  [dU]: "The grind regex `/$source/` contains the character `$character`, which is not in the base58 alphabet and can never match a Solana address.",
  [iU]: "Key pair bytes must be of length 64, got $byteLength.",
  [cU]: "Expected private key bytes with length 32. Actual length: $actualLength.",
  [lU]: "Expected base58-encoded signature to decode to a byte array of length 64. Actual length: $actualLength.",
  [uU]: "The provided private key does not match the provided public key.",
  [sU]: "Expected base58-encoded signature string of length in the range [64, 88]. Actual length: $actualLength.",
  [fU]: "Writing a key pair to disk is not supported in this environment.",
  [m5]: "Lamports value must be in the range [0, 2e64-1]",
  [y5]: "`$value` cannot be parsed as a `BigInt`",
  [P5]: "$message",
  [A5]: "`$value` cannot be parsed as a `Number`",
  [d5]: "No nonce account could be found at address `$nonceAccountAddress`",
  [EB]: "Expected base58 encoded application domain to decode to a byte array of length 32. Actual length: $actualLength.",
  [BB]: "Attempted to sign an offchain message with an address that is not a signer for it",
  [WB]: "Expected base58-encoded application domain string of length in the range [32, 44]. Actual length: $actualLength.",
  [UB]: "The signer addresses in this offchain message envelope do not match the list of required signers in the message preamble. These unexpected signers were present in the envelope: `[$unexpectedSigners]`. These required signers were missing from the envelope `[$missingSigners]`.",
  [wB]: "The message body provided has a byte-length of $actualBytes. The maximum allowable byte-length is $maxBytes",
  [OB]: "Expected message format $expectedMessageFormat, got $actualMessageFormat",
  [NB]: "The message length specified in the message preamble is $specifiedLength bytes. The actual length of the message is $actualLength bytes.",
  [kB]: "Offchain message content must be non-empty",
  [_B]: "Offchain message must specify the address of at least one required signer",
  [LB]: "Offchain message envelope must reserve space for at least one signature",
  [MB]: "The offchain message preamble specifies $numRequiredSignatures required signature(s), got $signaturesLength.",
  [HB]: "The signatories of this offchain message must be listed in lexicographical order",
  [GB]: "An address must be listed no more than once among the signatories of an offchain message",
  [FB]: "Offchain message is missing signatures for addresses: $addresses.",
  [jB]: "Offchain message signature verification failed. Signature mismatch for required signatories [$signatoriesWithInvalidSignatures]. Missing signatures for signatories [$signatoriesWithMissingSignatures]",
  [VB]: "The message body provided contains characters whose codes fall outside the allowed range. In order to ensure clear-signing compatiblity with hardware wallets, the message may only contain line feeds and characters in the range [\\x20-\\x7e].",
  [zB]: "Expected offchain message version $expectedVersion. Got $actualVersion.",
  [xB]: "This version of Kit does not support decoding offchain messages with version $unsupportedVersion. The current max supported version is 0.",
  [Rl]: "The provided account could not be identified as an account from the $programName program.",
  [vl]: "The provided instruction could not be identified as an instruction from the $programName program.",
  [V2]: "The provided instruction is missing some accounts. Expected at least $expectedAccountMetas account(s), got $actualAccountMetas.",
  [Sl]: "Expected resolved instruction input '$inputName' to be non-null.",
  [eG]: "Expected resolved instruction input '$inputName' to be of type `$expectedType`.",
  [rG]: "Unrecognized account type '$accountType' for the $programName program.",
  [Cl]: "Unrecognized instruction type '$instructionType' for the $programName program.",
  [KH]: "The notification name must end in 'Notifications' and the API must supply a subscription plan creator function for the notification '$notificationName'.",
  [qH]: "WebSocket was closed before payload could be added to the send buffer",
  [ZH]: "WebSocket connection closed",
  [QH]: "WebSocket failed to connect",
  [JH]: "Failed to obtain a subscription id from the server",
  [$H]: "Could not find an API plan for RPC method: `$method`",
  [jH]: "The $argumentLabel argument to the `$methodName` RPC method$optionalPathLabel was `$value`. This number is unsafe for use with the Solana JSON-RPC because it exceeds `Number.MAX_SAFE_INTEGER`.",
  [XH]: "HTTP error ($statusCode): $message",
  [YH]: "HTTP header(s) forbidden: $headers. Learn more at https://developer.mozilla.org/en-US/docs/Glossary/Forbidden_header_name.",
  [yB]: "Multiple distinct signers were identified for address `$address`. Please ensure that you are using the same signer instance for each address.",
  [AB]: "The provided value does not implement the `KeyPairSigner` interface",
  [PB]: "The provided value does not implement the `MessageModifyingSigner` interface",
  [bB]: "The provided value does not implement the `MessagePartialSigner` interface",
  [pB]: "The provided value does not implement any of the `MessageSigner` interfaces",
  [vB]: "The provided value does not implement the `TransactionModifyingSigner` interface",
  [SB]: "The provided value does not implement the `TransactionPartialSigner` interface",
  [RB]: "The provided value does not implement the `TransactionSendingSigner` interface",
  [CB]: "The provided value does not implement any of the `TransactionSigner` interfaces",
  [IB]: "More than one `TransactionSendingSigner` was identified.",
  [hB]: "No `TransactionSendingSigner` was identified. Please provide a valid `TransactionWithSingleSendingSigner` transaction.",
  [TB]: "The wallet account $address cannot be used to create a transaction signer because it does not implement either the `solana:signTransaction` or `solana:signAndSendTransaction` feature. At least one of these features is required. The account supports the following features: $supportedFeatures.",
  [DB]: "Wallet account signers do not support signing multiple messages/transactions in a single operation",
  [nU]: "Cannot export a non-extractable key.",
  [nl]: "No digest implementation could be found.",
  [tl]: "Cryptographic operations are only allowed in secure browser contexts. Read more here: https://developer.mozilla.org/en-US/docs/Web/Security/Secure_Contexts.",
  [Q5]: `This runtime does not support the generation of Ed25519 key pairs.

Install @solana/webcrypto-ed25519-polyfill and call its \`install\` function before generating keys in environments that do not support Ed25519.

For a list of runtimes that currently support Ed25519 operations, visit https://github.com/WICG/webcrypto-secure-curves/issues/20.`,
  [eU]: "No key export implementation could be found.",
  [rU]: "No key generation implementation could be found.",
  [aU]: "No signing implementation could be found.",
  [tU]: "No signature verification implementation could be found.",
  [p5]: "Timestamp value must be in the range [-(2n ** 63n), (2n ** 63n) - 1]. `$value` given",
  [Gz]: "Transaction processing left an account with an outstanding borrowed reference",
  [Vz]: "Account in use",
  [Wz]: "Account loaded twice",
  [Ez]: "Attempt to debit an account but found no record of a prior credit.",
  [qz]: "Transaction loads an address table account that doesn't exist",
  [Oz]: "This transaction has already been processed",
  [Nz]: "Blockhash not found",
  [kz]: "Loader call chain is too deep",
  [Hz]: "Transactions are currently disabled due to cluster maintenance",
  [nH]: "Transaction contains a duplicate instruction ($index) that is not allowed",
  [_z]: "Insufficient funds for fee",
  [oH]: "Transaction results in an account ($accountIndex) with insufficient funds for rent",
  [xz]: "This account may not be used to pay transaction fees",
  [Fz]: "Transaction contains an invalid account reference",
  [Qz]: "Transaction loads an address table account with invalid data",
  [eH]: "Transaction address table lookup uses an invalid index",
  [Zz]: "Transaction loads an address table account with an invalid owner",
  [cH]: "LoadedAccountsDataSizeLimit set for transaction must be greater than 0.",
  [Bz]: "This program may not be used for executing instructions",
  [rH]: "Transaction leaves an account with a lower balance than rent-exempt minimum",
  [Xz]: "Transaction loads a writable account that cannot be written",
  [iH]: "Transaction exceeded max loaded accounts data size cap",
  [Lz]: "Transaction requires a fee but has no signature present",
  [Mz]: "Attempt to load a program that does not exist",
  [sH]: "Execution of the program referenced by account at index $accountIndex is temporarily restricted.",
  [lH]: "ResanitizationNeeded",
  [zz]: "Transaction failed to sanitize accounts offsets correctly",
  [Uz]: "Transaction did not pass signature verification",
  [Jz]: "Transaction locked too many accounts",
  [uH]: "Sum of account balances before and after transaction do not match",
  [wz]: "The transaction failed with the error `$errorName`",
  [Yz]: "Transaction version is unsupported",
  [Kz]: "Transaction would exceed account data limit within the block",
  [tH]: "Transaction would exceed total account data limit",
  [$z]: "Transaction would exceed max account limit within the block",
  [jz]: "Transaction would exceed max Block Cost Limit",
  [aH]: "Transaction would exceed max Vote Cost Limit",
  [cz]: "Attempted to sign a transaction with an address that is not a signer for it",
  [az]: "Transaction is missing an address at index: $index.",
  [lz]: "Transaction has no expected signers therefore it cannot be encoded",
  [fz]: "Transaction size $transactionSize exceeds limit of $transactionSizeLimit bytes",
  [$B]: "Transaction does not have a blockhash lifetime",
  [KB]: "Transaction is not a durable nonce transaction",
  [qB]: "Contents of these address lookup tables unknown: $lookupTableAddresses",
  [ZB]: "Lookup of address at index $highestRequestedIndex failed for lookup table `$lookupTableAddress`. Highest known index is $highestKnownIndex. The lookup table may have been extended since its contents were retrieved",
  [ez]: "No fee payer set in CompiledTransaction",
  [QB]: "Could not find program address at index $index",
  [uz]: "Failed to estimate the compute unit consumption for this transaction message. This is likely because simulating the transaction failed. Inspect the `cause` property of this error to learn more",
  [dz]: "Transaction failed when it was simulated in order to estimate the compute unit consumption. The compute unit estimate provided is for a transaction that failed when simulated and may not be representative of the compute units this transaction would consume if successful. Inspect the `cause` property of this error to learn more",
  [tz]: "Transaction is missing a fee payer.",
  [nz]: "Could not determine this transaction's signature. Make sure that the transaction has been signed by its fee payer.",
  [iz]: "Transaction first instruction is not advance nonce account instruction.",
  [oz]: "Transaction with no instructions cannot be durable nonce transaction.",
  [YB]: "This transaction includes an address (`$programAddress`) which is both invoked and set as the fee payer. Program addresses may not pay fees",
  [XB]: "This transaction includes an address (`$programAddress`) which is both invoked and marked writable. Program addresses may not be writable",
  [sz]: "The transaction message expected the transaction to have $numRequiredSignatures signatures, got $signaturesLength.",
  [rz]: "Transaction is missing signatures for addresses: $addresses.",
  [JB]: "Transaction version must be in the range [0, 127]. `$actualVersion` given",
  [gz]: "This version of Kit does not support decoding transactions with version $unsupportedVersion. The current max supported version is 1.",
  [mz]: "The transaction has a durable nonce lifetime (with nonce `$nonce`), but the nonce account address is in a lookup table. The lifetime constraint cannot be constructed without fetching the lookup tables for the transaction.",
  [Cz]: "Invalid transaction config mask: $mask. Bits 0 and 1 must match (both set or both unset)",
  [yz]: "Transaction message bytes are malformed: $messageBytes",
  [Az]: "Transaction message bytes are empty, so the transaction cannot be encoded",
  [pz]: "Transaction bytes are empty, so no transaction can be decoded",
  [Pz]: "Transaction version 0 must be encoded with signatures first. This transaction was encoded with first byte $firstByte, which is expected to be a signature count for v0 transactions.",
  [bz]: "The provided transaction bytes expect that there should be $numExpectedSignatures signatures, but the bytes are not long enough to contain a transaction message with this many signatures. The provided bytes are $transactionBytesLength bytes long.",
  [vz]: "The transaction has a durable nonce lifetime, but the nonce account index is invalid. Expected a nonce account index less than $numberOfStaticAccounts, got $nonceAccountIndex.",
  [Sz]: "The transaction config value for $configName has the incorrect kind. Expected $expectedKind, got $actualKind.",
  [Rz]: "The transaction does not have the same number of instruction headers and instruction payloads. Got $numInstructionHeaders instruction headers, and $numInstructionPayloads instruction payloads.",
  [Iz]: "Transaction has $actualCount unique signer addresses but the maximum allowed is $maxAllowed",
  [hz]: "Transaction has $actualCount unique account addresses but the maximum allowed is $maxAllowed",
  [Dz]: "Transaction has $actualCount instructions but the maximum allowed is $maxAllowed",
  [Tz]: "The instruction at index $instructionIndex has $actualCount account references but the maximum allowed is $maxAllowed",
  [aG]: "Cannot $operation: no wallet connected",
  [tG]: "No signing wallet connected (status: $status)",
  [nG]: "Connected wallet does not support signing"
};
var yG = 1e3;
var br2 = "i";
var gr2 = "t";
function AG(e5, t = {}) {
  const a = mG[e5];
  if (a.length === 0)
    return "";
  let o3;
  function r(g2) {
    if (o3[gr2] === 2) {
      const L = a.slice(o3[br2] + 1, g2);
      c.push(
        L in t ? (
          // eslint-disable-next-line @typescript-eslint/restrict-template-expressions
          `${t[L]}`
        ) : `$${L}`
      );
    } else o3[gr2] === 1 && c.push(a.slice(o3[br2], g2));
  }
  const c = [];
  a.split("").forEach((g2, L) => {
    if (L === 0) {
      o3 = {
        [br2]: 0,
        [gr2]: a[0] === "\\" ? 0 : a[0] === "$" ? 2 : 1
        /* Text */
      };
      return;
    }
    let J;
    switch (o3[gr2]) {
      case 0:
        J = {
          [br2]: L,
          [gr2]: 1
          /* Text */
        };
        break;
      case 1:
        g2 === "\\" ? J = {
          [br2]: L,
          [gr2]: 0
          /* EscapeSequence */
        } : g2 === "$" && (J = {
          [br2]: L,
          [gr2]: 2
          /* Variable */
        });
        break;
      case 2:
        g2 === "\\" ? J = {
          [br2]: L,
          [gr2]: 0
          /* EscapeSequence */
        } : g2 === "$" ? J = {
          [br2]: L,
          [gr2]: 2
          /* Variable */
        } : g2.match(/\w/) || (J = {
          [br2]: L,
          [gr2]: 1
          /* Text */
        });
        break;
    }
    J && (o3 !== J && r(L), o3 = J);
  }), r();
  let n = c.join("");
  return e5 >= lt && e5 < lt + yG && "index" in t && (n += ` (instruction #${t.index + 1})`), n;
}
function pG(e5, t = {}) {
  if (process.env.NODE_ENV !== "production")
    return AG(e5, t);
  {
    let a = `Solana error #${e5}; Decode this error by running \`npx @solana/errors decode -- ${e5}`;
    return Object.keys(t).length && (a += ` '${gG(t)}'`), `${a}\``;
  }
}
function hl(e5, t) {
  return e5 instanceof Error && e5.name === "SolanaError" ? t !== void 0 ? e5.context.__code === t : true : false;
}
var w = class extends Error {
  /**
   * Indicates the root cause of this {@link SolanaError}, if any.
   *
   * For example, a transaction error might have an instruction error as its root cause. In this
   * case, you will be able to access the instruction error on the transaction error as `cause`.
   */
  cause = this.cause;
  /**
   * Contains context that can assist in understanding or recovering from a {@link SolanaError}.
   */
  context;
  constructor(...[e5, t]) {
    let a, o3;
    t && Object.entries(Object.getOwnPropertyDescriptors(t)).forEach(([c, n]) => {
      c === "cause" ? o3 = { cause: n.value } : (a === void 0 && (a = {
        __code: e5
      }), Object.defineProperty(a, c, n));
    });
    const r = pG(e5, a);
    super(r, o3), this.context = Object.freeze(
      a === void 0 ? {
        __code: e5
      } : a
    ), this.name = "SolanaError";
  }
};
function PG(e5, t) {
  if (e5.length >= t) return e5;
  const a = new Uint8Array(t).fill(0);
  return a.set(e5), a;
}
var bG = (e5, t) => PG(e5.length <= t ? e5 : e5.slice(0, t), t);
function R(e5, t, a) {
  const o3 = (a === 0 || a <= -e5.byteLength) && e5.length === t.length ? e5 : e5.slice(a, a + t.length);
  return CG(o3, t);
}
function CG(e5, t) {
  return e5.length === t.length && e5.every((a, o3) => a === t[o3]);
}
function zr2(e5, t) {
  return "fixedSize" in t ? t.fixedSize : t.getSizeFromValue(e5);
}
function qe2(e5) {
  return Object.freeze({
    ...e5,
    encode: (t) => {
      const a = new Uint8Array(zr2(t, e5));
      return e5.write(t, a, 0), a;
    }
  });
}
function Ze2(e5) {
  return Object.freeze({
    ...e5,
    decode: (t, a = 0) => e5.read(t, a)[0]
  });
}
function vG(e5) {
  return Object.freeze({
    ...e5,
    decode: (t, a = 0) => e5.read(t, a)[0],
    encode: (t) => {
      const a = new Uint8Array(zr2(t, e5));
      return e5.write(t, a, 0), a;
    }
  });
}
function rr2(e5) {
  return "fixedSize" in e5 && typeof e5.fixedSize == "number";
}
function Dl(e5) {
  if (!rr2(e5))
    throw new w(sl);
}
function SG(e5) {
  return !rr2(e5);
}
function u(e5, t) {
  if (rr2(e5) !== rr2(t))
    throw new w(ul);
  if (rr2(e5) && rr2(t) && e5.fixedSize !== t.fixedSize)
    throw new w(dl, {
      decoderFixedSize: t.fixedSize,
      encoderFixedSize: e5.fixedSize
    });
  if (!rr2(e5) && !rr2(t) && e5.maxSize !== t.maxSize)
    throw new w(fl, {
      decoderMaxSize: t.maxSize,
      encoderMaxSize: e5.maxSize
    });
  return {
    ...t,
    ...e5,
    decode: t.decode,
    encode: e5.encode,
    read: t.read,
    write: e5.write
  };
}
function RG(e5, t, a = 0) {
  if (t.length - a <= 0)
    throw new w(cl, {
      codecDescription: e5
    });
}
function Tl(e5, t, a, o3 = 0) {
  const r = a.length - o3;
  if (r < t)
    throw new w(ll, {
      bytesLength: r,
      codecDescription: e5,
      expected: t
    });
}
function IG(e5, t, a) {
  const o3 = e5.byteOffset + (t ?? 0), r = a ?? e5.byteLength;
  let c;
  return typeof SharedArrayBuffer > "u" ? c = e5.buffer : e5.buffer instanceof SharedArrayBuffer ? (c = new ArrayBuffer(e5.length), new Uint8Array(c).set(new Uint8Array(e5))) : c = e5.buffer, (o3 === 0 || o3 === -e5.byteLength) && r === e5.byteLength ? c : c.slice(o3, o3 + r);
}
function l2(e5, t) {
  return qe2({
    fixedSize: t,
    write: (a, o3, r) => {
      const c = e5.encode(a), n = c.length > t ? c.slice(0, t) : c;
      return o3.set(n, r), r + t;
    }
  });
}
function S(e5, t) {
  return Ze2({
    fixedSize: t,
    read: (a, o3) => {
      Tl("fixCodecSize", t, a, o3), (o3 > 0 || a.length > t) && (a = a.slice(o3, o3 + t)), rr2(e5) && (a = bG(a, e5.fixedSize));
      const [r] = e5.read(a, 0);
      return [r, o3 + t];
    }
  });
}
function v(e5, t) {
  return qe2({
    ...SG(e5) ? { ...e5, getSizeFromValue: (a) => e5.getSizeFromValue(t(a)) } : e5,
    write: (a, o3, r) => e5.write(t(a), o3, r)
  });
}
function Je2(e5, t) {
  return Ze2({
    ...e5,
    read: (a, o3) => {
      const [r, c] = e5.read(a, o3);
      return [t(r, a, o3), c];
    }
  });
}
function hG(e5, t, a) {
  return vG({
    ...v(e5, t),
    read: a ? Je2(e5, a).read : e5.read
  });
}
function DG(e5, t, a = t) {
  if (!t.match(new RegExp(`^[${e5}]*$`)))
    throw new w(Aa2, {
      alphabet: e5,
      base: e5.length,
      value: a
    });
}
var TG = (e5) => qe2({
  getSizeFromValue: (t) => {
    const [a, o3] = Dc2(t, e5[0]);
    if (!o3) return t.length;
    const r = Tc2(o3, e5);
    return a.length + Math.ceil(r.toString(16).length / 2);
  },
  write(t, a, o3) {
    if (DG(e5, t), t === "") return o3;
    const [r, c] = Dc2(t, e5[0]);
    if (!c)
      return a.set(new Uint8Array(r.length).fill(0), o3), o3 + r.length;
    let n = Tc2(c, e5);
    const g2 = [];
    for (; n > 0n; )
      g2.unshift(Number(n % 256n)), n /= 256n;
    const L = [...Array(r.length).fill(0), ...g2];
    return a.set(L, o3), o3 + L.length;
  }
});
var wG = (e5) => Ze2({
  read(t, a) {
    const o3 = a === 0 || a <= -t.byteLength ? t : t.slice(a);
    if (o3.length === 0) return ["", 0];
    let r = o3.findIndex((L) => L !== 0);
    r = r === -1 ? o3.length : r;
    const c = e5[0].repeat(r);
    if (r === o3.length) return [c, t.length];
    const n = o3.slice(r).reduce((L, J) => L * 256n + BigInt(J), 0n), g2 = VG(n, e5);
    return [c + g2, t.length];
  }
});
function Dc2(e5, t) {
  const [a, o3] = e5.split(new RegExp(`((?!${t}).*)`));
  return [a, o3];
}
function Tc2(e5, t) {
  const a = BigInt(t.length);
  let o3 = 0n;
  for (const r of e5)
    o3 *= a, o3 += BigInt(t.indexOf(r));
  return o3;
}
function VG(e5, t) {
  const a = BigInt(t.length), o3 = [];
  for (; e5 > 0n; )
    o3.unshift(t[Number(e5 % a)]), e5 /= a;
  return o3.join("");
}
var wl = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";
var WG = () => TG(wl);
var EG = () => wG(wl);
var _G = (e5) => (
  // eslint-disable-next-line no-control-regex
  e5.replace(/\u0000/g, "")
);
var xG = globalThis.TextDecoder;
var Vc2 = globalThis.TextEncoder;
var NG = () => {
  let e5;
  return Ze2({
    read(t, a) {
      const o3 = (e5 ||= new xG()).decode(t.slice(a));
      return [_G(o3), t.length];
    }
  });
};
function LG() {
  if (!globalThis.isSecureContext)
    throw new w(tl);
}
function FG() {
  if (LG(), typeof globalThis.crypto > "u" || typeof globalThis.crypto.subtle?.digest != "function")
    throw new w(nl);
}
var at2;
var tt2;
function Wl() {
  return at2 || (at2 = WG()), at2;
}
function UG() {
  return tt2 || (tt2 = EG()), tt2;
}
function BG(e5) {
  if (
    // Lowest address (32 bytes of zeroes)
    e5.length < 32 || // Highest address (32 bytes of 255)
    e5.length > 44
  )
    throw new w(Jc, {
      actualLength: e5.length
    });
  const o3 = Wl().encode(e5).byteLength;
  if (o3 !== 32)
    throw new w(Kc2, {
      actualLength: o3
    });
}
function zG(e5) {
  return BG(e5), e5;
}
function m2() {
  return v(
    l2(Wl(), 32),
    (e5) => zG(e5)
  );
}
function x() {
  return S(UG(), 32);
}
function HG() {
  return u(m2(), x());
}
var GG = 37095705934669439343138083508754565189542113879843219016388785533085940283555n;
var Ye2 = 57896044618658097711785492504343953926634992332820282019728792003956564819949n;
var Wc2 = 19681161376707505956807079304988542015446066515923890162744021073123829784752n;
function cr2(e5) {
  const t = e5 % Ye2;
  return t >= 0n ? t : Ye2 + t;
}
function mr2(e5, t) {
  let a = e5;
  for (; t-- > 0n; )
    a *= a, a %= Ye2;
  return a;
}
function jG(e5) {
  const a = e5 * e5 % Ye2 * e5 % Ye2, o3 = mr2(a, 2n) * a % Ye2, r = mr2(o3, 1n) * e5 % Ye2, c = mr2(r, 5n) * r % Ye2, n = mr2(c, 10n) * c % Ye2, g2 = mr2(n, 20n) * n % Ye2, L = mr2(g2, 40n) * g2 % Ye2, J = mr2(L, 80n) * L % Ye2, le = mr2(J, 80n) * L % Ye2, Ve2 = mr2(le, 10n) * c % Ye2;
  return mr2(Ve2, 2n) * e5 % Ye2;
}
function YG(e5, t) {
  const a = cr2(t * t * t), o3 = cr2(a * a * t), r = jG(e5 * o3);
  let c = cr2(e5 * a * r);
  const n = cr2(t * c * c), g2 = c, L = cr2(c * Wc2), J = n === e5, le = n === cr2(-e5), Ve2 = n === cr2(-e5 * Wc2);
  return J && (c = g2), (le || Ve2) && (c = L), (cr2(c) & 1n) === 1n && (c = cr2(-c)), !J && !le ? null : c;
}
function XG(e5, t) {
  const a = cr2(e5 * e5), o3 = cr2(a - 1n), r = cr2(GG * a + 1n), c = YG(o3, r);
  if (c === null)
    return false;
  const n = (t & 128) !== 0;
  return !(c === 0n && n);
}
function $G(e5) {
  const t = e5.toString(16);
  return t.length === 1 ? `0${t}` : t;
}
function KG(e5) {
  const a = `0x${e5.reduce((o3, r, c) => `${$G(c === 31 ? r & -129 : r)}${o3}`, "")}`;
  return BigInt(a);
}
function JG(e5) {
  if (e5.byteLength !== 32)
    return false;
  const t = KG(e5);
  return XG(t, e5[31]);
}
var Ec2 = 32;
var Mc2 = 16;
var qG = [
  // The string 'ProgramDerivedAddress'
  80,
  114,
  111,
  103,
  114,
  97,
  109,
  68,
  101,
  114,
  105,
  118,
  101,
  100,
  65,
  100,
  100,
  114,
  101,
  115,
  115
];
async function ZG({ programAddress: e5, seeds: t }) {
  if (FG(), t.length > Mc2)
    throw new w(qc2, {
      actual: t.length,
      maxSeeds: Mc2
    });
  let a;
  const o3 = t.reduce((L, J, le) => {
    const Ve2 = typeof J == "string" ? (a ||= new TextEncoder()).encode(J) : J;
    if (Ve2.byteLength > Ec2)
      throw new w(Zc2, {
        actual: Ve2.byteLength,
        index: le,
        maxSeedLength: Ec2
      });
    return L.push(...Ve2), L;
  }, []), r = HG(), c = r.encode(e5), n = await crypto.subtle.digest(
    "SHA-256",
    new Uint8Array([...o3, ...c, ...qG])
  ), g2 = new Uint8Array(n);
  if (JG(g2))
    throw new w(Et2);
  return r.decode(g2);
}
async function O({
  programAddress: e5,
  seeds: t
}) {
  let a = 255;
  for (; a > 0; )
    try {
      return [await ZG({
        programAddress: e5,
        seeds: [...t, new Uint8Array([a])]
      }), a];
    } catch (o3) {
      if (hl(o3, Et2))
        a--;
      else
        throw o3;
    }
  throw new w(Qc);
}
function QG(e5, t, a, o3) {
  if (o3 < t || o3 > a)
    throw new w(pl, {
      codecDescription: e5,
      max: a,
      min: t,
      value: o3
    });
}
function El(e5) {
  return e5?.endian !== 1;
}
function yr2(e5) {
  return qe2({
    fixedSize: e5.size,
    write(t, a, o3) {
      e5.range && QG(e5.name, e5.range[0], e5.range[1], t);
      const r = new ArrayBuffer(e5.size);
      return e5.set(new DataView(r), t, El(e5.config)), a.set(new Uint8Array(r), o3), o3 + e5.size;
    }
  });
}
function Ar2(e5) {
  return Ze2({
    fixedSize: e5.size,
    read(t, a = 0) {
      RG(e5.name, t, a), Tl(e5.name, e5.size, t, a);
      const o3 = new DataView(IG(t, a, e5.size));
      return [e5.get(o3, El(e5.config)), a + e5.size];
    }
  });
}
var Yr2 = (e5 = {}) => Ar2({
  config: e5,
  get: (t, a) => t.getInt32(0, a),
  name: "i32",
  size: 4
});
var F2 = (e5 = {}) => yr2({
  config: e5,
  name: "i64",
  range: [-BigInt("0x7fffffffffffffff") - 1n, BigInt("0x7fffffffffffffff")],
  set: (t, a, o3) => t.setBigInt64(0, BigInt(a), o3),
  size: 8
});
var U2 = (e5 = {}) => Ar2({
  config: e5,
  get: (t, a) => t.getBigInt64(0, a),
  name: "i64",
  size: 8
});
var b = (e5 = {}) => yr2({
  config: e5,
  name: "u16",
  range: [0, +"0xffff"],
  set: (t, a, o3) => t.setUint16(0, Number(a), o3),
  size: 2
});
var C = (e5 = {}) => Ar2({
  config: e5,
  get: (t, a) => t.getUint16(0, a),
  name: "u16",
  size: 2
});
var M = (e5 = {}) => yr2({
  config: e5,
  name: "u32",
  range: [0, +"0xffffffff"],
  set: (t, a, o3) => t.setUint32(0, Number(a), o3),
  size: 4
});
var _ = (e5 = {}) => Ar2({
  config: e5,
  get: (t, a) => t.getUint32(0, a),
  name: "u32",
  size: 4
});
var y = (e5 = {}) => yr2({
  config: e5,
  name: "u64",
  range: [0n, BigInt("0xffffffffffffffff")],
  set: (t, a, o3) => t.setBigUint64(0, BigInt(a), o3),
  size: 8
});
var p = (e5 = {}) => Ar2({
  config: e5,
  get: (t, a) => t.getBigUint64(0, a),
  name: "u64",
  size: 8
});
var P2 = () => Ar2({
  get: (e5) => e5.getUint8(0),
  name: "u8",
  size: 1
});
function xl(e5, t, a) {
  if (t !== a)
    throw new w(gl, {
      actual: a,
      codecDescription: e5,
      expected: t
    });
}
function ej(e5) {
  return e5.reduce(
    (t, a) => t === null || a === null ? null : Math.max(t, a),
    0
  );
}
function _r2(e5) {
  return e5.reduce((t, a) => t === null || a === null ? null : t + a, 0);
}
function Zr2(e5) {
  return rr2(e5) ? e5.fixedSize : null;
}
function Xr2(e5) {
  return rr2(e5) ? e5.fixedSize : e5.maxSize ?? null;
}
function D3(e5, t = {}) {
  const a = t.size ?? M(), o3 = pa2(a, Zr2(e5)), r = pa2(a, Xr2(e5)) ?? void 0;
  return qe2({
    ...o3 !== null ? { fixedSize: o3 } : {
      getSizeFromValue: (c) => (typeof a == "object" ? zr2(c.length, a) : 0) + [...c].reduce((g2, L) => g2 + zr2(L, e5), 0),
      maxSize: r
    },
    write: (c, n, g2) => (typeof a == "number" && xl(t.description ?? "array", a, c.length), typeof a == "object" && (g2 = a.write(c.length, n, g2)), c.forEach((L) => {
      g2 = e5.write(L, n, g2);
    }), g2)
  });
}
function T2(e5, t = {}) {
  const a = t.size ?? _(), o3 = Zr2(e5), r = pa2(a, o3), c = pa2(a, Xr2(e5)) ?? void 0;
  return Ze2({
    ...r !== null ? { fixedSize: r } : { maxSize: c },
    read: (n, g2) => {
      const L = [];
      if (typeof a == "object" && g2 >= n.length)
        return [L, g2];
      if (a === "remainder") {
        for (; g2 < n.length; ) {
          const [Ve2, Oe2] = e5.read(n, g2);
          g2 = Oe2, L.push(Ve2);
        }
        return [L, g2];
      }
      const [J, le] = typeof a == "number" ? [a, g2] : a.read(n, g2);
      g2 = le;
      for (let Ve2 = 0; Ve2 < J; Ve2 += 1) {
        const [Oe2, Ur2] = e5.read(n, g2);
        g2 = Ur2, L.push(Oe2);
      }
      return [L, g2];
    }
  });
}
function pa2(e5, t) {
  return typeof e5 != "number" ? null : e5 === 0 ? 0 : t === null ? null : t * e5;
}
function fe(e5 = {}) {
  return Je2(e5.size ?? P2(), (t) => Number(t) === 1);
}
function i() {
  return qe2({
    getSizeFromValue: (e5) => e5.length,
    write: (e5, t, a) => (t.set(e5, a), a + e5.length)
  });
}
function I2() {
  return Ze2({
    read: (e5, t) => {
      const a = e5.slice(t);
      return [a, t + a.length];
    }
  });
}
var rj = () => Ze2({
  read(e5, t) {
    return [e5.slice(t).reduce((o3, r) => o3 + r.toString(16).padStart(2, "0"), ""), e5.length];
  }
});
function tj(e5) {
  return Ze2({
    fixedSize: e5.length,
    read: (t, a) => {
      const o3 = rj();
      if (!R(t, e5, a))
        throw new w(bl, {
          constant: e5,
          data: t,
          hexConstant: o3.decode(e5),
          hexData: o3.decode(t),
          offset: a
        });
      return [void 0, a + e5.length];
    }
  });
}
function Z(e5) {
  const t = _r2(e5.map(Zr2)), a = _r2(e5.map(Xr2)) ?? void 0;
  return Ze2({
    ...t === null ? { maxSize: a } : { fixedSize: t },
    read: (o3, r) => {
      const c = [];
      return e5.forEach((n) => {
        const [g2, L] = n.read(o3, r);
        c.push(g2), r = L;
      }), [c, r];
    }
  });
}
function Nl(e5, t) {
  const a = kl(e5), o3 = (c, n) => {
    const g2 = t(c, n);
    return dt(e5, g2), e5[g2].read(c, n);
  };
  if (a !== null)
    return Ze2({ fixedSize: a, read: o3 });
  const r = Ll(e5);
  return Ze2({ ...r !== null ? { maxSize: r } : {}, read: o3 });
}
function dt(e5, t) {
  if (typeof e5[t] > "u")
    throw new w(Pl, {
      maxRange: e5.length - 1,
      minRange: 0,
      variant: t
    });
}
function kl(e5) {
  if (e5.length === 0) return 0;
  if (!rr2(e5[0])) return null;
  const t = e5[0].fixedSize;
  return e5.every((o3) => rr2(o3) && o3.fixedSize === t) ? t : null;
}
function Ll(e5) {
  return ej(e5.map((t) => Xr2(t)));
}
function kr2(e5, t = {}) {
  const a = t.discriminator ?? "__kind", o3 = t.size ?? P2();
  return Nl(
    e5.map(
      ([r, c]) => Je2(Z([o3, c]), ([, n]) => ({
        [a]: r,
        ...n
      }))
    ),
    (r, c) => Number(o3.read(r, c)[0])
  );
}
function Fl(e5) {
  const t = [...new Set(Object.values(e5).filter((n) => typeof n == "number"))].sort(), a = Object.fromEntries(Object.entries(e5).slice(t.length)), o3 = Object.keys(a), r = Object.values(a), c = [
    .../* @__PURE__ */ new Set([...o3, ...r.filter((n) => typeof n == "string")])
  ];
  return { enumKeys: o3, enumRecord: a, enumValues: r, numericalValues: t, stringValues: c };
}
function ij({
  discriminator: e5,
  enumKeys: t,
  enumValues: a,
  useValuesAsDiscriminators: o3
}) {
  return o3 ? Ul(a, (r) => r === e5) : e5 >= 0 && e5 < t.length ? e5 : -1;
}
function Ul(e5, t) {
  let a = e5.length;
  for (; a--; )
    if (t(e5[a], a, e5)) return a;
  return -1;
}
function Bl(e5) {
  if (e5.length === 0) return "";
  let t = [e5[0], e5[0]];
  const a = [];
  for (let o3 = 1; o3 < e5.length; o3++) {
    const r = e5[o3];
    t[1] + 1 === r ? t[1] = r : (a.push(t[0] === t[1] ? `${t[0]}` : `${t[0]}-${t[1]}`), t = [r, r]);
  }
  return a.push(t[0] === t[1] ? `${t[0]}` : `${t[0]}-${t[1]}`), a.join(", ");
}
function Se2(e5, t = {}) {
  const a = t.size ?? P2(), o3 = t.useValuesAsDiscriminators ?? false, { enumKeys: r, enumValues: c, numericalValues: n } = Fl(e5);
  if (o3 && c.some((g2) => typeof g2 == "string"))
    throw new w(Mt, {
      stringValues: c.filter((g2) => typeof g2 == "string")
    });
  return Je2(a, (g2) => {
    const L = Number(g2), J = ij({
      discriminator: L,
      enumKeys: r,
      enumValues: c,
      useValuesAsDiscriminators: o3
    });
    if (J < 0) {
      const le = o3 ? n : [...Array(r.length).keys()];
      throw new w(ml, {
        discriminator: L,
        formattedValidDiscriminators: Bl(le),
        validDiscriminators: le
      });
    }
    return c[J];
  });
}
function ee(e5, t, a = {}) {
  return Je2(
    T2(Z([e5, t]), a),
    (o3) => new Map(o3)
  );
}
function Mr2() {
  return Ze2({
    fixedSize: 0,
    read: (e5, t) => [void 0, t]
  });
}
function Pe2(e5, t = {}) {
  return Je2(T2(e5, t), (a) => new Set(a));
}
function d(e5) {
  const t = e5.map(([, r]) => r), a = _r2(t.map(Zr2)), o3 = _r2(t.map(Xr2)) ?? void 0;
  return qe2({
    ...a === null ? {
      getSizeFromValue: (r) => e5.map(([c, n]) => zr2(r[c], n)).reduce((c, n) => c + n, 0),
      maxSize: o3
    } : { fixedSize: a },
    write: (r, c, n) => (e5.forEach(([g2, L]) => {
      n = L.write(r[g2], c, n);
    }), n)
  });
}
function f(e5) {
  const t = e5.map(([, r]) => r), a = _r2(t.map(Zr2)), o3 = _r2(t.map(Xr2)) ?? void 0;
  return Ze2({
    ...a === null ? { maxSize: o3 } : { fixedSize: a },
    read: (r, c) => {
      const n = {};
      return e5.forEach(([g2, L]) => {
        const [J, le] = L.read(r, c);
        c = le, n[g2] = J;
      }), [n, c];
    }
  });
}
var zl = (e5) => ({ __option: "Some", value: e5 });
var Hl = () => ({ __option: "None" });
function z(e5, t = {}) {
  const a = t.prefix === null ? Je2(Mr2(), () => false) : fe({ size: t.prefix ?? P2() }), o3 = t.noneValue === "zeroes" ? (Dl(e5), S(Mr2(), e5.fixedSize)) : t.noneValue ? tj(t.noneValue) : Mr2();
  return Nl(
    [
      Je2(Z([a, o3]), () => Hl()),
      Je2(Z([a, e5]), ([, r]) => zl(r))
    ],
    (r, c) => {
      if (t.prefix === null && !t.noneValue)
        return +(c < r.length);
      if (t.prefix === null && t.noneValue != null) {
        const n = t.noneValue === "zeroes" ? new Uint8Array(o3.fixedSize).fill(0) : t.noneValue;
        return R(r, n, c) ? 0 : 1;
      }
      return Number(a.read(r, c)[0]);
    }
  );
}
var oe = /* @__PURE__ */ ((e5) => (e5[e5.WRITABLE_SIGNER = /* 3 */
3] = "WRITABLE_SIGNER", e5[e5.READONLY_SIGNER = /* 2 */
2] = "READONLY_SIGNER", e5[e5.WRITABLE = /* 1 */
1] = "WRITABLE", e5[e5.READONLY = /* 0 */
0] = "READONLY", e5))(oe || {});
var lj = 2;
function sj(e5) {
  return e5 | lj;
}
function dj(e5) {
  return "modifyAndSignTransactions" in e5 && typeof e5.modifyAndSignTransactions == "function";
}
function fj(e5) {
  return "signTransactions" in e5 && typeof e5.signTransactions == "function";
}
function gj(e5) {
  return "signAndSendTransactions" in e5 && typeof e5.signAndSendTransactions == "function";
}
function mj(e5) {
  return fj(e5) || dj(e5) || gj(e5);
}
function rs2() {
  return f([
    [
      "resources",
      ee(K(), Ss2())
    ]
  ]);
}
var Sr2 = class _Sr {
  constructor(t, a) {
    this.raw = t, this.fractionalBits = a;
  }
  /**
   * Converts to a native number.
   * @note IEEE 754 doubles have 53 bits of precision. Large raw values (e.g. 64-bit
   * fixed) will lose some fractional precision; prefer `.raw` for calculations.
   */
  toNumber() {
    const t = 1n << BigInt(this.fractionalBits);
    return Number(this.raw) / Number(t);
  }
  toString() {
    return this.toNumber().toString();
  }
  toJSON() {
    return this.toNumber();
  }
  static fromRaw(t, a) {
    return new _Sr(t, a);
  }
  static fromNumber(t, { fractionalBits: a, totalBits: o3, signed: r }) {
    if (!Number.isFinite(t))
      throw new RangeError("FixedPoint.fromNumber requires a finite number");
    const c = 1n << BigInt(a), n = BigInt(Math.round(t * Number(c))), [g2, L] = _Sr.bounds(o3, r), J = _Sr.clamp(n, g2, L);
    return new _Sr(J, a);
  }
  static bounds(t, a) {
    if (t <= 0)
      throw new RangeError("totalBits must be positive");
    if (a) {
      const o3 = 1n << BigInt(t - 1);
      return [-o3, o3 - 1n];
    }
    return [0n, (1n << BigInt(t)) - 1n];
  }
  static clamp(t, a, o3) {
    return t < a ? a : t > o3 ? o3 : t;
  }
};
var oa2 = () => u(M(), _());
var Ta2 = () => u(y(), p());
var Nt = () => u(F2(), U2());
var Qe2 = (e5, t, a = {}) => hG(
  e5,
  (o3) => o3 instanceof Sr2 ? (a.strict && wj(o3, t, a.typeName), o3.raw) : typeof o3 == "bigint" ? (a.strict && kt(o3, t, a.typeName), Sr2.fromRaw(o3, t.fractionalBits).raw) : a.strict ? Vj(o3, t, a.typeName) : Sr2.fromNumber(o3, t).raw,
  (o3) => Sr2.fromRaw(BigInt(o3), t.fractionalBits)
);
function as2({ totalBits: e5, signed: t }) {
  if (e5 <= 0)
    throw new RangeError("totalBits must be positive");
  if (t) {
    const a = 1n << BigInt(e5 - 1);
    return [-a, a - 1n];
  }
  return [0n, (1n << BigInt(e5)) - 1n];
}
function kt(e5, t, a = "fixed-point") {
  const [o3, r] = as2(t);
  if (e5 < o3 || e5 > r)
    throw new RangeError(
      `${a} raw value ${e5} is outside [${o3}, ${r}]`
    );
}
function wj(e5, t, a = "fixed-point") {
  if (e5.fractionalBits !== t.fractionalBits)
    throw new RangeError(
      `${a} requires ${t.fractionalBits} fractional bits; got ${e5.fractionalBits}`
    );
  kt(e5.raw, t, a);
}
function Vj(e5, t, a = "fixed-point") {
  if (!Number.isFinite(e5))
    throw new RangeError(`${a} requires a finite number`);
  const [o3, r] = as2(t), c = 1n << BigInt(t.fractionalBits), n = Number(c), g2 = Number(o3) / n, L = Number(r) / n;
  if (e5 < g2 || e5 > L)
    throw new RangeError(
      `${a} value ${e5} is outside [${g2}, ${L}]`
    );
  const J = e5 * n, le = Math.floor(J), Ve2 = J - le, Oe2 = Ve2 < 0.5 ? le : Ve2 > 0.5 ? le + 1 : le % 2 === 0 ? le : le + 1, Ur2 = BigInt(Oe2);
  return kt(Ur2, t, a), Ur2;
}
var er2 = {
  U8F8: { fractionalBits: 8, totalBits: 16, signed: false },
  U16F16: {
    fractionalBits: 16,
    totalBits: 32,
    signed: false
  },
  U18F14: {
    fractionalBits: 14,
    totalBits: 32,
    signed: false
  },
  U26F6: {
    fractionalBits: 6,
    totalBits: 32,
    signed: false
  },
  U32F32: {
    fractionalBits: 32,
    totalBits: 64,
    signed: false
  },
  U16F48: {
    fractionalBits: 48,
    totalBits: 64,
    signed: false
  },
  U8F56: {
    fractionalBits: 56,
    totalBits: 64,
    signed: false
  },
  U0F32: {
    fractionalBits: 32,
    totalBits: 32,
    signed: false
  },
  U54F10: {
    fractionalBits: 10,
    totalBits: 64,
    signed: false
  },
  I32F32: {
    fractionalBits: 32,
    totalBits: 64,
    signed: true
  },
  I8F56: {
    fractionalBits: 56,
    totalBits: 64,
    signed: true
  },
  I54F10: {
    fractionalBits: 10,
    totalBits: 64,
    signed: true
  },
  I72F56: {
    fractionalBits: 56,
    totalBits: 128,
    signed: true
  }
};
var ns2 = () => Qe2(oa2(), er2.U16F16);
var is2 = () => Qe2(oa2(), er2.U26F6);
var ls2 = () => Qe2(Ta2(), er2.U32F32);
var ss2 = () => Qe2(Ta2(), er2.U16F48);
var gs2 = () => Qe2(Nt(), er2.I32F32);
var ms2 = () => Qe2(Nt(), er2.I8F56);
var ys2 = () => Qe2(Nt(), er2.I54F10);
var Or2 = ls2;
var Ft2 = ss2;
var ue2 = ns2;
var Ie = is2;
var Me = gs2;
var Ce = ms2;
var ca2 = ys2;
function Ss2() {
  return f([
    ["richness", Ft2()],
    ["amountMined", p()],
    ["miners", p()]
  ]);
}
function ir2() {
  return C();
}
function we2() {
  return C();
}
function Us2() {
  return f([
    ["xp", p()],
    ["pending", p()],
    ["basis", p()],
    ["earned", _()],
    ["spent", _()],
    ["rank", _()],
    ["unlockedVersion", _()],
    ["focus", P2()]
  ]);
}
function Kr2() {
  return C();
}
function K() {
  return C();
}
function Ir2() {
  return f([
    ["seqId", C()],
    ["storageCost", p()],
    ["amounts", ee(K(), p())]
  ]);
}
function vr2() {
  return f([
    ["spent", p()],
    ["earned", p()],
    ["level", _()]
  ]);
}
function zt2() {
  return C();
}
function Zs2() {
  return kr2([
    [
      "Planet",
      f([["fields", Z([Hf()])]])
    ],
    [
      "Asteroid",
      f([["fields", Z([rs2()])]])
    ]
  ]);
}
function eu() {
  return f([
    ["claimStakes", _()],
    ["craftingHabs", _()],
    ["fleets", _()]
  ]);
}
function Wa2() {
  return f([
    ["fleetSize", _()],
    ["fleetConcurrency", _()],
    ["respawnTimeModifier", Me()],
    ["warpLaneFeeModifier", Me()],
    ["warpSpeedModifier", Me()],
    ["subwarpSpeedModifier", Me()],
    ["warpCooldownModifier", Me()],
    ["craftingEfficiencyModifier", Me()],
    ["craftingTimeModifier", Me()],
    ["craftingJobConcurrencyBonus", C()],
    ["maxResidentialPlotTier", na2()],
    ["maxResidentialPlots", _()],
    ["maxProductivePlotTier", na2()],
    ["maxProductivePlots", _()],
    ["securityZoneAccess", Nn()],
    ["enemyFactionZoneAccess", fe()],
    ["maxDailyStreakLength", _()],
    ["maxShipSize", ya2()],
    ["scanPowerModifier", Me()],
    ["scanCoolDownModifier", Me()],
    ["researchTags", Pe2(me2())],
    ["cargoCategories", Pe2(Kr2())],
    [
      "rareMineralDiscovery",
      ee(K(), Ft2())
    ]
  ]);
}
function nu() {
  return f([
    ["seqId", _()],
    ["unupdatedCount", C()],
    ["unlockedNodes", Pe2(Gr2())],
    ["nodeLevels", ee(Gr2(), _())],
    ["modifiers", Wa2()]
  ]);
}
function lu() {
  return f([
    ["lastCheckInTime", U2()],
    ["checkInStreak", _()]
  ]);
}
function wr2() {
  return C();
}
function mu() {
  return f([
    ["chronoList", T2(x())],
    [
      "stakeMap",
      ee(x(), rt2())
    ]
  ]);
}
function xa2() {
  return f([
    ["level1", p()],
    ["level2", p()],
    ["level3", p()],
    ["level4", p()],
    ["level5", p()],
    ["css", p()]
  ]);
}
function Lu() {
  return f([
    ["chronoList", T2(x())],
    ["habMap", ee(x(), rt2())]
  ]);
}
function Nd() {
  return f([
    ["sequenceId", C()],
    ["buildings", ee(ir2(), Yr2())]
  ]);
}
function Ua2() {
  return C();
}
function Yd() {
  return f([
    ["level1", Be2()],
    ["level0", He2()]
  ]);
}
function Jd() {
  return f([
    ["level2", Be2()],
    ["level0", He2()],
    ["level1", He2()]
  ]);
}
function ef() {
  return f([
    ["level3", Be2()],
    ["level0", He2()],
    ["level1", He2()],
    ["level2", He2()]
  ]);
}
function nf() {
  return f([
    ["level4", Be2()],
    ["level0", He2()],
    ["level1", He2()],
    ["level2", He2()],
    ["level3", He2()]
  ]);
}
function sf() {
  return f([
    ["level5", Be2()],
    ["level0", He2()],
    ["level1", He2()],
    ["level2", He2()],
    ["level3", He2()],
    ["level4", He2()]
  ]);
}
function ce2() {
  return S(NG(), 64);
}
function Pn2() {
  return f([
    ["through", U2()],
    ["nanoSixthsPerSecond", p()],
    ["work", p()]
  ]);
}
var bn = /* @__PURE__ */ ((e5) => (e5[e5.None = 0] = "None", e5[e5.One = 1] = "One", e5[e5.Two = 2] = "Two", e5[e5.Three = 3] = "Three", e5[e5.Four = 4] = "Four", e5[e5.Five = 5] = "Five", e5))(bn || {});
function na2() {
  return Se2(bn);
}
function Bf() {
  return f([
    ["lastAccrualTime", U2()],
    ["available", C()],
    ["fractionalCarry", T2(P2(), { size: 6 })]
  ]);
}
function Hf() {
  return f([
    [
      "claimStakePlots",
      T2(T2(_(), { size: 5 }), {
        size: 7
      })
    ],
    [
      "baseClaimStakeRentRate",
      T2(T2(Or2(), { size: 5 }), {
        size: 7
      })
    ],
    [
      "baseClaimStakePlacementFee",
      T2(T2(Or2(), { size: 5 }), {
        size: 7
      })
    ],
    ["resources", ee(K(), Ft2())],
    ["providedTags", Pe2(we2())],
    [
      "claimedPlots",
      f([
        ["unsizedLen", _()],
        [
          "offsetList",
          T2(
            f([
              ["offset", _()],
              ["key", P2()]
            ])
          )
        ],
        ["unsizedList", T2(mu())]
      ])
    ]
  ]);
}
function In() {
  return f([
    ["lastTickTimestamp", U2()],
    ["resourceStorage", p()],
    [
      "netResourceProduction",
      ee(K(), ca2())
    ],
    ["cargoPod", Ir2()]
  ]);
}
function pr2() {
  return C();
}
function te2() {
  return C();
}
function Gr2() {
  return C();
}
function me2() {
  return C();
}
var xn2 = /* @__PURE__ */ ((e5) => (e5[e5.LowRiskZone = 0] = "LowRiskZone", e5[e5.MediumRiskZone = 1] = "MediumRiskZone", e5[e5.HighRiskZone = 2] = "HighRiskZone", e5))(xn2 || {});
function Nn() {
  return Se2(xn2);
}
function Xg() {
  return f([
    ["careers", T2(Us2(), { size: 6 })],
    ["legacyEarned", p()],
    ["legacySpent", p()],
    ["legacyPending", p()],
    ["legacyRanks", T2(_(), { size: 6 })],
    ["legacyUnlockedVersion", _()],
    ["legacyFocus", P2()]
  ]);
}
var eo2 = /* @__PURE__ */ ((e5) => (e5[e5.XxSmall = 0] = "XxSmall", e5[e5.Xsmall = 1] = "Xsmall", e5[e5.Small = 2] = "Small", e5[e5.Medium = 3] = "Medium", e5[e5.Large = 4] = "Large", e5[e5.Capital = 5] = "Capital", e5[e5.Commander = 6] = "Commander", e5[e5.Titan = 7] = "Titan", e5))(eo2 || {});
function ya2() {
  return Se2(eo2);
}
function qg() {
  return f([
    ["owner", ur2()],
    ["level", Fe2()],
    ["localMarketEnableLevel", Fe2()],
    ["repairEnableLevel", Fe2()],
    ["hp", _()],
    ["pendingHp", _()],
    ["sp", _()],
    ["shieldBreakDelayExpiresAt", U2()],
    ["lastCombatUpdate", U2()],
    ["builtDestroyedTimestamp", U2()],
    [
      "craftingHabPlots",
      T2(T2(_(), { size: 5 }), {
        size: 7
      })
    ],
    [
      "baseCraftingHabRentRate",
      T2(T2(Or2(), { size: 5 }), {
        size: 7
      })
    ],
    [
      "baseCraftingHabPlacementFee",
      T2(T2(Or2(), { size: 5 }), {
        size: 7
      })
    ],
    ["starbaseMaxLevel", Qg()],
    ["locationTags", Pe2(Ua2())],
    ["buildingTags", Pe2(we2())],
    ["validRecipes", Pe2(pr2())],
    [
      "craftingHabs",
      f([
        ["unsizedLen", _()],
        [
          "offsetList",
          T2(
            f([
              ["offset", _()],
              ["key", P2()]
            ])
          )
        ],
        ["unsizedList", T2(Lu())]
      ])
    ]
  ]);
}
function He2() {
  return f([
    ["info", Be2()],
    [
      "upgradeState",
      ee(K(), hm())
    ]
  ]);
}
var ro2 = /* @__PURE__ */ ((e5) => (e5[e5.Level0 = 0] = "Level0", e5[e5.Level1 = 1] = "Level1", e5[e5.Level2 = 2] = "Level2", e5[e5.Level3 = 3] = "Level3", e5[e5.Level4 = 4] = "Level4", e5[e5.Level5 = 5] = "Level5", e5[e5.Css = 6] = "Css", e5))(ro2 || {});
function Fe2() {
  return Se2(ro2);
}
function Be2() {
  return f([
    ["hp", _()],
    ["sp", _()],
    ["xpValue", ue2()],
    ["shieldBreakDelay", C()],
    ["shieldRechargeRate", Ie()],
    ["repairRate", Ie()],
    ["repairAbility", Ie()],
    ["repairEfficiency", Ie()],
    ["repairCost", Ie()],
    ["repairFee", p()],
    ["damagePerRound", _()]
  ]);
}
function Qg() {
  return kr2([
    [
      "Level0",
      f([
        ["fields", Z([Be2()])]
      ])
    ],
    [
      "Level1",
      f([["fields", Z([Yd()])]])
    ],
    [
      "Level2",
      f([["fields", Z([Jd()])]])
    ],
    [
      "Level3",
      f([["fields", Z([ef()])]])
    ],
    [
      "Level4",
      f([["fields", Z([nf()])]])
    ],
    [
      "Level5",
      f([["fields", Z([sf()])]])
    ],
    [
      "Css",
      f([
        ["fields", Z([Be2()])]
      ])
    ]
  ]);
}
function co2() {
  return kr2([
    ["Active", Mr2()],
    [
      "Design",
      f([
        ["fields", Z([Nd()])]
      ])
    ],
    [
      "Deactivated",
      f([
        ["fields", Z([rt2()])]
      ])
    ]
  ]);
}
function rt2() {
  return f([["deactivationTime", U2()]]);
}
function lr2() {
  return C();
}
function hm() {
  return f([
    ["needed", p()],
    ["deposited", p()],
    ["crew", C()],
    ["duration", C()]
  ]);
}
function Vm() {
  return f([
    ["bank", p()],
    ["lastSettled", U2()],
    ["regenRemainder", p()],
    ["fractionalCarry", T2(P2(), { size: 6 })]
  ]);
}
function _m() {
  return f([
    ["seqId", _()],
    ["councilRank", vr2()],
    ["dailyXp", vr2()],
    ["pilot", vr2()],
    ["dataRunner", vr2()],
    ["mining", vr2()],
    ["building", vr2()],
    ["crafting", vr2()],
    ["combat", vr2()],
    ["councilRankLevelCarry", _()],
    ["progression", Xg()]
  ]);
}
var xm = new Uint8Array([
  6,
  84,
  68,
  189,
  240,
  238,
  54,
  46
]);
var Lm = new Uint8Array([
  142,
  98,
  134,
  68,
  74,
  251,
  106,
  147
]);
var zm = new Uint8Array([
  133,
  168,
  11,
  79,
  83,
  109,
  253,
  162
]);
var Ym = new Uint8Array([
  202,
  183,
  49,
  108,
  35,
  241,
  28,
  31
]);
var Jm = new Uint8Array([
  182,
  164,
  35,
  176,
  93,
  96,
  234,
  214
]);
var e1 = new Uint8Array([
  215,
  221,
  58,
  193,
  182,
  136,
  233,
  135
]);
var n1 = new Uint8Array([
  32,
  132,
  80,
  155,
  22,
  227,
  153,
  91
]);
var l1 = new Uint8Array([
  57,
  155,
  254,
  11,
  241,
  94,
  21,
  28
]);
function s1() {
  return f([
    ["discriminator", S(I2(), 8)],
    ["version", P2()],
    ["bump", P2()],
    ["gameId", x()],
    ["characterId", x()],
    ["tracks", T2(Vm(), { size: 6 })],
    ["reconciledThresholdVersion", _()],
    ["sharedMilli", p()],
    ["refillAt", U2()],
    ["reserved", T2(P2(), { size: 6 })]
  ]);
}
var f1 = new Uint8Array([
  91,
  194,
  154,
  118,
  25,
  141,
  55,
  172
]);
var A1 = new Uint8Array([
  32,
  26,
  247,
  132,
  54,
  117,
  108,
  248
]);
var C1 = new Uint8Array([
  248,
  247,
  117,
  9,
  203,
  30,
  31,
  146
]);
var I1 = new Uint8Array([
  185,
  37,
  29,
  122,
  14,
  216,
  142,
  109
]);
function h1() {
  return f([
    ["discriminator", S(I2(), 8)],
    ["version", P2()],
    ["id", zt2()],
    ["name", ce2()],
    ["game", x()],
    ["system", x()],
    ["systemSeqId", p()],
    ["lastSyncTimestamp", U2()],
    ["celestialBodyType", Zs2()]
  ]);
}
var Io2 = new Uint8Array([
  75,
  17,
  216,
  95,
  4,
  168,
  107,
  219
]);
function w1() {
  return f([
    [
      "discriminator",
      Je2(S(I2(), 8), (e5) => {
        if (!e5.every(
          (t, a) => t === Io2[a]
        ))
          throw new RangeError(
            "Incompatible character account layout discriminator"
          );
        return e5;
      })
    ],
    ["version", P2()],
    ["playerProfile", x()],
    ["gameId", x()],
    ["bump", P2()],
    ["checkInInfo", lu()],
    ["xpInfo", _m()],
    ["atlas", p()],
    ["counts", eu()],
    ["pilotXpBudget", Bf()],
    ["characterModifiers", nu()]
  ]);
}
var E1 = new Uint8Array([
  246,
  5,
  165,
  117,
  82,
  166,
  101,
  6
]);
var O1 = new Uint8Array([
  200,
  38,
  62,
  51,
  255,
  157,
  40,
  163
]);
function N1() {
  return f([
    ["discriminator", S(I2(), 8)],
    ["version", P2()],
    ["owner", x()],
    ["gameId", x()],
    ["celestialBodyId", x()],
    ["claimStakeDefinitionId", wr2()],
    ["claimStakeDefinitionSeqId", _()],
    ["buildingDefinitionSeqId", _()],
    ["systemSeqId", p()],
    ["lastRentClockTimestamp", U2()],
    ["constructionRemaining", U2()],
    ["operationalXp", Pn2()],
    ["constructionProgressTimestamp", U2()],
    ["rentBalance", p()],
    ["neededCrew", C()],
    ["buildings", ee(ir2(), _())],
    ["state", co2()],
    ["productionCore", In()]
  ]);
}
var L1 = new Uint8Array([
  66,
  191,
  15,
  29,
  24,
  59,
  190,
  173
]);
var z1 = new Uint8Array([
  71,
  73,
  19,
  83,
  53,
  228,
  242,
  53
]);
var Y1 = new Uint8Array([
  26,
  127,
  237,
  100,
  172,
  9,
  51,
  31
]);
var K1 = new Uint8Array([
  105,
  184,
  5,
  105,
  175,
  112,
  13,
  169
]);
var Z1 = new Uint8Array([
  55,
  198,
  43,
  4,
  105,
  28,
  241,
  90
]);
var ay = new Uint8Array([
  231,
  203,
  142,
  108,
  210,
  234,
  7,
  191
]);
var iy = new Uint8Array([
  204,
  180,
  192,
  241,
  6,
  198,
  98,
  38
]);
var uy = new Uint8Array([
  23,
  85,
  6,
  210,
  76,
  252,
  45,
  47
]);
var my = new Uint8Array([
  123,
  17,
  116,
  124,
  93,
  233,
  80,
  12
]);
var Py = new Uint8Array([
  18,
  165,
  241,
  213,
  85,
  219,
  254,
  248
]);
var Sy = new Uint8Array([
  105,
  137,
  7,
  182,
  110,
  76,
  30,
  33
]);
var Dy = new Uint8Array([
  77,
  163,
  59,
  139,
  136,
  114,
  123,
  79
]);
var Wy = new Uint8Array([
  187,
  146,
  239,
  120,
  144,
  238,
  173,
  26
]);
var xy = new Uint8Array([
  70,
  250,
  91,
  244,
  119,
  155,
  102,
  180
]);
var Ly = new Uint8Array([
  122,
  143,
  85,
  43,
  64,
  27,
  117,
  239
]);
var zy = new Uint8Array([
  218,
  116,
  183,
  248,
  213,
  106,
  56,
  14
]);
var Yy = new Uint8Array([
  156,
  40,
  135,
  178,
  12,
  14,
  178,
  62
]);
var Jy = new Uint8Array([
  144,
  26,
  143,
  114,
  152,
  102,
  135,
  133
]);
var eA = new Uint8Array([
  71,
  225,
  34,
  135,
  183,
  65,
  172,
  184
]);
var nA = new Uint8Array([
  81,
  104,
  128,
  125,
  30,
  188,
  98,
  171
]);
var lA = new Uint8Array([
  140,
  39,
  208,
  225,
  132,
  162,
  14,
  227
]);
var fA = new Uint8Array([
  198,
  204,
  233,
  201,
  115,
  108,
  149,
  234
]);
var AA = new Uint8Array([
  48,
  66,
  68,
  4,
  226,
  8,
  156,
  249
]);
var CA = new Uint8Array([
  10,
  86,
  25,
  11,
  95,
  239,
  119,
  112
]);
var IA = new Uint8Array([
  205,
  145,
  134,
  250,
  200,
  59,
  236,
  68
]);
var wA = new Uint8Array([
  84,
  187,
  171,
  221,
  158,
  212,
  229,
  251
]);
var MA = new Uint8Array([
  60,
  22,
  221,
  238,
  78,
  31,
  182,
  148
]);
var NA = new Uint8Array([
  168,
  67,
  28,
  202,
  44,
  106,
  131,
  114
]);
var UA = new Uint8Array([
  6,
  199,
  201,
  37,
  234,
  164,
  12,
  98
]);
var GA = new Uint8Array([
  4,
  107,
  245,
  16,
  228,
  204,
  255,
  159
]);
var $A = new Uint8Array([
  36,
  73,
  142,
  144,
  78,
  42,
  34,
  61
]);
var ZA = new Uint8Array([
  191,
  120,
  121,
  18,
  234,
  52,
  27,
  219
]);
var ap = new Uint8Array([
  217,
  200,
  82,
  191,
  120,
  212,
  145,
  199
]);
var ip = new Uint8Array([
  18,
  114,
  75,
  104,
  129,
  163,
  197,
  111
]);
var up = new Uint8Array([
  83,
  108,
  137,
  31,
  185,
  243,
  168,
  166
]);
var mp = new Uint8Array([
  24,
  3,
  230,
  140,
  84,
  133,
  213,
  78
]);
var Pp = new Uint8Array([
  204,
  101,
  0,
  4,
  149,
  127,
  171,
  104
]);
var Sp = new Uint8Array([
  15,
  192,
  165,
  180,
  62,
  128,
  213,
  180
]);
var Dp = new Uint8Array([
  110,
  61,
  87,
  62,
  153,
  144,
  243,
  91
]);
var Wp = new Uint8Array([
  163,
  11,
  19,
  187,
  226,
  16,
  165,
  213
]);
var xp = new Uint8Array([
  50,
  203,
  177,
  219,
  42,
  182,
  49,
  121
]);
var Lp = new Uint8Array([
  193,
  212,
  9,
  107,
  127,
  37,
  40,
  160
]);
var zp = new Uint8Array([
  241,
  110,
  50,
  27,
  147,
  35,
  0,
  218
]);
var Yp = new Uint8Array([
  33,
  94,
  192,
  97,
  239,
  142,
  243,
  113
]);
var Jp = new Uint8Array([
  81,
  161,
  197,
  57,
  227,
  169,
  146,
  194
]);
var eP = new Uint8Array([
  187,
  168,
  40,
  83,
  90,
  37,
  217,
  193
]);
var nP = new Uint8Array([
  206,
  35,
  249,
  136,
  176,
  49,
  97,
  143
]);
var lP = new Uint8Array([
  94,
  145,
  95,
  33,
  171,
  111,
  184,
  7
]);
var fP = new Uint8Array([
  52,
  12,
  254,
  166,
  143,
  53,
  124,
  55
]);
var AP = new Uint8Array([
  234,
  110,
  66,
  176,
  3,
  48,
  136,
  227
]);
var CP = new Uint8Array([
  92,
  103,
  248,
  165,
  48,
  246,
  83,
  32
]);
var IP = new Uint8Array([
  161,
  70,
  46,
  105,
  57,
  57,
  238,
  2
]);
var wP = new Uint8Array([
  80,
  199,
  51,
  81,
  135,
  100,
  99,
  227
]);
var MP = new Uint8Array([
  7,
  233,
  28,
  0,
  102,
  208,
  130,
  252
]);
var NP = new Uint8Array([
  81,
  79,
  162,
  225,
  183,
  165,
  119,
  133
]);
var UP = new Uint8Array([
  65,
  117,
  44,
  5,
  129,
  79,
  91,
  49
]);
var ho2 = new Uint8Array([
  74,
  178,
  149,
  158,
  182,
  52,
  120,
  94
]);
var XP = new Uint8Array([
  203,
  64,
  149,
  37,
  111,
  204,
  184,
  181
]);
var Do2 = new Uint8Array([
  182,
  167,
  78,
  72,
  87,
  124,
  131,
  71
]);
var QP = new Uint8Array([
  80,
  237,
  110,
  51,
  17,
  63,
  137,
  44
]);
var tb = new Uint8Array([
  37,
  188,
  206,
  50,
  0,
  184,
  52,
  244
]);
var cb = new Uint8Array([
  112,
  149,
  16,
  244,
  218,
  235,
  85,
  241
]);
var db = new Uint8Array([
  71,
  179,
  161,
  250,
  81,
  30,
  49,
  216
]);
var yb = new Uint8Array([
  244,
  250,
  107,
  0,
  109,
  225,
  178,
  39
]);
var bb = new Uint8Array([
  106,
  127,
  42,
  151,
  31,
  125,
  246,
  254
]);
var Rb = new Uint8Array([
  28,
  242,
  214,
  29,
  94,
  115,
  167,
  153
]);
var Tb = new Uint8Array([
  151,
  225,
  207,
  228,
  115,
  210,
  64,
  159
]);
var Wb = new Uint8Array([
  239,
  214,
  43,
  108,
  204,
  57,
  3,
  115
]);
var xb = new Uint8Array([
  128,
  198,
  30,
  135,
  58,
  67,
  148,
  162
]);
var Lb = new Uint8Array([
  17,
  80,
  238,
  11,
  237,
  5,
  171,
  115
]);
var zb = new Uint8Array([
  81,
  38,
  83,
  186,
  107,
  35,
  161,
  137
]);
var jb = new Uint8Array([
  86,
  39,
  130,
  102,
  182,
  152,
  18,
  251
]);
var Kb = new Uint8Array([
  230,
  116,
  138,
  107,
  77,
  91,
  77,
  120
]);
var Qb = new Uint8Array([
  19,
  104,
  160,
  23,
  98,
  218,
  253,
  173
]);
var tC = new Uint8Array([
  163,
  145,
  77,
  225,
  145,
  123,
  132,
  218
]);
var cC = new Uint8Array([
  204,
  80,
  96,
  46,
  233,
  179,
  161,
  47
]);
var uC = new Uint8Array([
  10,
  162,
  156,
  100,
  56,
  193,
  205,
  77
]);
var mC = new Uint8Array([
  100,
  219,
  235,
  253,
  57,
  201,
  106,
  205
]);
var PC = new Uint8Array([
  122,
  64,
  130,
  27,
  23,
  195,
  235,
  69
]);
var SC = new Uint8Array([
  179,
  52,
  120,
  137,
  66,
  9,
  91,
  62
]);
var DC = new Uint8Array([
  23,
  29,
  27,
  223,
  71,
  152,
  0,
  225
]);
var WC = new Uint8Array([
  81,
  246,
  163,
  244,
  111,
  255,
  92,
  112
]);
var xC = new Uint8Array([
  70,
  65,
  49,
  230,
  192,
  40,
  118,
  97
]);
var LC = new Uint8Array([
  147,
  22,
  229,
  15,
  43,
  227,
  184,
  21
]);
var zC = new Uint8Array([
  23,
  215,
  250,
  71,
  104,
  31,
  59,
  91
]);
var YC = new Uint8Array([
  228,
  169,
  139,
  105,
  215,
  166,
  130,
  246
]);
var JC = new Uint8Array([
  65,
  34,
  7,
  70,
  198,
  99,
  137,
  238
]);
var ev = new Uint8Array([
  124,
  46,
  212,
  13,
  75,
  143,
  99,
  188
]);
var nv = new Uint8Array([
  53,
  211,
  97,
  30,
  123,
  229,
  46,
  55
]);
var lv = new Uint8Array([
  114,
  219,
  30,
  30,
  114,
  208,
  58,
  70
]);
var fv = new Uint8Array([
  73,
  104,
  134,
  68,
  216,
  131,
  153,
  184
]);
var Av = new Uint8Array([
  152,
  164,
  77,
  4,
  154,
  247,
  20,
  187
]);
var Cv = new Uint8Array([
  140,
  185,
  128,
  12,
  228,
  208,
  144,
  176
]);
var Iv = new Uint8Array([
  117,
  109,
  179,
  10,
  101,
  207,
  65,
  56
]);
var wv = new Uint8Array([
  72,
  237,
  20,
  111,
  92,
  131,
  191,
  151
]);
var Mv = new Uint8Array([
  17,
  195,
  13,
  235,
  148,
  16,
  22,
  180
]);
var Nv = new Uint8Array([
  192,
  234,
  144,
  86,
  72,
  19,
  5,
  99
]);
var Uv = new Uint8Array([
  3,
  184,
  34,
  13,
  195,
  64,
  187,
  141
]);
var Gv = new Uint8Array([
  243,
  137,
  76,
  235,
  9,
  242,
  175,
  134
]);
var Xv = new Uint8Array([
  207,
  32,
  123,
  9,
  9,
  251,
  221,
  169
]);
function $v() {
  return f([
    ["discriminator", S(I2(), 8)],
    ["version", P2()],
    ["gameId", x()],
    ["systemId", lr2()],
    ["name", ce2()],
    ["region", z(te2(), { noneValue: "zeroes" })],
    ["coordinates", T2(Ce(), { size: 2 })],
    ["seqId", p()],
    [
      "connections",
      ee(lr2(), xa2())
    ],
    ["celestialBodies", Pe2(x())],
    ["starbase", z(qg())]
  ]);
}
var qv = new Uint8Array([
  124,
  165,
  4,
  66,
  13,
  226,
  39,
  72
]);
var rS = new Uint8Array([
  220,
  136,
  40,
  234,
  112,
  142,
  87,
  133
]);
var oS = new Uint8Array([
  183,
  189,
  211,
  195,
  147,
  254,
  168,
  250
]);
function sae(e5, t) {
  if (t == null)
    throw new w(Sl, {
      inputName: e5
    });
  return t;
}
function N(e5, t) {
  const a = sae(e5, t);
  return typeof t == "object" && "address" in a ? a.address : Array.isArray(a) ? a[0] : a;
}
function h2(e5, t) {
  return (a, o3) => {
    if (!o3.value)
      return Object.freeze({ address: e5, role: oe.READONLY });
    const r = o3.isWritable ? oe.WRITABLE : oe.READONLY, c = uae(o3.value);
    return Object.freeze({
      address: N(a, o3.value),
      role: c ? sj(r) : r,
      ...c ? { signer: o3.value } : {}
    });
  };
}
function uae(e5) {
  return !!e5 && typeof e5 == "object" && "address" in e5 && typeof e5.address == "string" && mj(e5);
}
var sS = new Uint8Array([
  59,
  182,
  211,
  220,
  65,
  149,
  43,
  65
]);
var fS = new Uint8Array([
  155,
  59,
  204,
  42,
  232,
  237,
  60,
  140
]);
var yS = new Uint8Array([
  181,
  104,
  135,
  215,
  25,
  242,
  30,
  29
]);
var PS = new Uint8Array([
  155,
  238,
  4,
  225,
  32,
  165,
  150,
  242
]);
var vS = new Uint8Array([
  33,
  250,
  139,
  239,
  15,
  76,
  52,
  246
]);
var IS = new Uint8Array([
  205,
  215,
  154,
  155,
  157,
  213,
  231,
  35
]);
var TS = new Uint8Array([
  81,
  113,
  62,
  217,
  165,
  93,
  91,
  194
]);
var WS = new Uint8Array([
  214,
  68,
  178,
  121,
  213,
  201,
  154,
  152
]);
var _S = new Uint8Array([
  208,
  131,
  166,
  49,
  226,
  225,
  145,
  168
]);
var NS = new Uint8Array([
  193,
  235,
  246,
  243,
  69,
  105,
  16,
  187
]);
var FS = new Uint8Array([82, 121, 246, 47, 26, 103, 236, 117]);
var zS = new Uint8Array([
  39,
  179,
  114,
  201,
  45,
  52,
  82,
  142
]);
var GS = new Uint8Array([
  213,
  113,
  170,
  123,
  187,
  90,
  28,
  115
]);
var XS = new Uint8Array([
  186,
  19,
  218,
  150,
  167,
  181,
  212,
  89
]);
var KS = new Uint8Array([
  237,
  166,
  153,
  72,
  122,
  179,
  220,
  78
]);
var qS = new Uint8Array([
  208,
  222,
  135,
  59,
  129,
  174,
  244,
  247
]);
var eR2 = new Uint8Array([
  24,
  127,
  77,
  196,
  141,
  50,
  215,
  89
]);
var tR2 = new Uint8Array([
  209,
  163,
  62,
  198,
  182,
  118,
  237,
  41
]);
var iR2 = new Uint8Array([
  229,
  157,
  64,
  143,
  234,
  124,
  121,
  79
]);
var sR2 = new Uint8Array([
  80,
  211,
  97,
  222,
  233,
  151,
  141,
  38
]);
var dR2 = new Uint8Array([
  86,
  172,
  211,
  156,
  20,
  178,
  59,
  178
]);
var mR = new Uint8Array([
  34,
  168,
  44,
  60,
  70,
  250,
  33,
  109
]);
var pR = new Uint8Array([
  166,
  190,
  92,
  172,
  4,
  253,
  242,
  153
]);
var CR = new Uint8Array([141, 84, 251, 137, 175, 171, 141, 169]);
var RR2 = new Uint8Array([
  65,
  160,
  77,
  226,
  32,
  28,
  238,
  249
]);
var hR = new Uint8Array([
  242,
  181,
  58,
  233,
  9,
  62,
  209,
  58
]);
var wR = new Uint8Array([237, 91, 204, 189, 199, 69, 224, 219]);
var ER2 = new Uint8Array([
  210,
  137,
  148,
  99,
  8,
  121,
  5,
  191
]);
var xR = new Uint8Array([234, 136, 179, 50, 80, 14, 168, 171]);
var kR = new Uint8Array([
  251,
  57,
  86,
  12,
  61,
  75,
  111,
  17
]);
var UR = new Uint8Array([132, 240, 80, 235, 147, 147, 201, 0]);
var HR = new Uint8Array(
  [7, 123, 136, 144, 159, 223, 167, 198]
);
var YR = new Uint8Array([
  150,
  161,
  105,
  150,
  129,
  245,
  164,
  89
]);
var KR = new Uint8Array([
  171,
  89,
  149,
  86,
  16,
  72,
  249,
  122
]);
var ZR = new Uint8Array([
  89,
  173,
  5,
  123,
  109,
  13,
  236,
  217
]);
var eI = new Uint8Array([
  82,
  235,
  15,
  53,
  168,
  66,
  129,
  161
]);
var aI = new Uint8Array([
  6,
  211,
  254,
  108,
  35,
  254,
  67,
  222
]);
var nI = new Uint8Array([
  71,
  101,
  188,
  206,
  212,
  229,
  128,
  209
]);
var cI = new Uint8Array([
  36,
  178,
  60,
  137,
  237,
  125,
  100,
  170
]);
var uI = new Uint8Array([
  183,
  4,
  87,
  200,
  106,
  53,
  182,
  214
]);
var gI = new Uint8Array([
  17,
  232,
  125,
  231,
  164,
  78,
  130,
  42
]);
var AI = new Uint8Array(
  [130, 27, 238, 182, 238, 145, 109, 52]
);
var bI = new Uint8Array([
  234,
  158,
  152,
  86,
  219,
  130,
  185,
  104
]);
var SI = new Uint8Array([165, 216, 224, 47, 224, 236, 170, 104]);
var hI = new Uint8Array([
  126,
  92,
  230,
  181,
  124,
  240,
  78,
  205
]);
var wI = new Uint8Array([
  70,
  198,
  218,
  209,
  129,
  99,
  124,
  224
]);
var EI = new Uint8Array([
  184,
  3,
  35,
  194,
  145,
  39,
  31,
  218
]);
var xI = new Uint8Array([
  105,
  229,
  103,
  89,
  76,
  246,
  45,
  65
]);
var kI = new Uint8Array([
  53,
  52,
  99,
  64,
  81,
  235,
  90,
  247
]);
var UI = new Uint8Array([
  198,
  108,
  146,
  182,
  182,
  23,
  72,
  203
]);
var HI = new Uint8Array([
  181,
  171,
  118,
  200,
  150,
  176,
  160,
  13
]);
var jI = new Uint8Array([
  135,
  96,
  234,
  218,
  40,
  154,
  231,
  191
]);
var XI = new Uint8Array([
  215,
  30,
  129,
  128,
  91,
  231,
  249,
  78
]);
var KI = new Uint8Array([
  201,
  61,
  68,
  254,
  47,
  123,
  147,
  241
]);
var ZI = new Uint8Array([
  107,
  145,
  194,
  121,
  77,
  237,
  1,
  129
]);
var eh = new Uint8Array([
  71,
  232,
  14,
  7,
  166,
  241,
  216,
  221
]);
var ah = new Uint8Array([
  204,
  232,
  50,
  68,
  92,
  169,
  110,
  198
]);
var oh = new Uint8Array([
  10,
  175,
  96,
  127,
  209,
  33,
  195,
  51
]);
var lh = new Uint8Array([
  9,
  186,
  34,
  209,
  211,
  4,
  162,
  50
]);
var dh = new Uint8Array([
  195,
  241,
  238,
  103,
  163,
  44,
  109,
  176
]);
var mh = new Uint8Array([73, 206, 46, 230, 144, 225, 238, 49]);
var ph = new Uint8Array([
  50,
  230,
  189,
  71,
  179,
  163,
  154,
  117
]);
var Ch = new Uint8Array([212, 79, 231, 252, 241, 240, 209, 178]);
var Rh = new Uint8Array([
  107,
  122,
  221,
  24,
  12,
  249,
  70,
  193
]);
var Dh = new Uint8Array([
  107,
  181,
  102,
  247,
  207,
  212,
  251,
  24
]);
var wh = new Uint8Array([
  212,
  201,
  149,
  45,
  150,
  243,
  201,
  129
]);
var Wh = new Uint8Array([
  115,
  103,
  140,
  29,
  107,
  79,
  142,
  96
]);
var Mh = new Uint8Array([
  183,
  105,
  78,
  226,
  20,
  53,
  58,
  6
]);
var xh = new Uint8Array([
  34,
  119,
  185,
  34,
  114,
  36,
  184,
  154
]);
var Nh = new Uint8Array([
  71,
  61,
  100,
  36,
  64,
  102,
  139,
  177
]);
var Lh = new Uint8Array([
  174,
  247,
  149,
  197,
  185,
  255,
  20,
  102
]);
var Uh = new Uint8Array([
  87,
  18,
  111,
  142,
  110,
  143,
  71,
  46
]);
var Hh = new Uint8Array([
  236,
  131,
  187,
  212,
  115,
  245,
  125,
  108
]);
var jh = new Uint8Array([
  148,
  247,
  250,
  241,
  126,
  68,
  252,
  124
]);
var $h = new Uint8Array([
  18,
  216,
  248,
  220,
  24,
  175,
  197,
  102
]);
var qh = new Uint8Array([
  220,
  146,
  128,
  144,
  108,
  26,
  210,
  137
]);
var Qh = new Uint8Array([7, 40, 157, 248, 127, 105, 145, 198]);
var aD = new Uint8Array([
  116,
  128,
  134,
  146,
  205,
  92,
  4,
  202
]);
var oD = new Uint8Array([
  249,
  111,
  52,
  179,
  131,
  214,
  231,
  4
]);
var lD = new Uint8Array([229, 109, 179, 179, 35, 149, 88, 151]);
var dD = new Uint8Array([
  174,
  32,
  119,
  228,
  182,
  106,
  181,
  83
]);
var gD = new Uint8Array([
  13,
  150,
  20,
  23,
  81,
  253,
  37,
  212
]);
var AD = new Uint8Array([
  9,
  68,
  127,
  65,
  202,
  58,
  172,
  212
]);
var PD = new Uint8Array([208, 220, 157, 95, 213, 20, 90, 56]);
var vD = new Uint8Array([
  114,
  110,
  173,
  146,
  231,
  118,
  94,
  59
]);
var ID = new Uint8Array([
  34,
  45,
  223,
  141,
  38,
  244,
  112,
  3
]);
var TD = new Uint8Array([
  85,
  76,
  118,
  141,
  106,
  53,
  70,
  172
]);
var WD = new Uint8Array([
  118,
  40,
  4,
  117,
  119,
  46,
  196,
  103
]);
var _D = new Uint8Array([
  234,
  180,
  216,
  11,
  155,
  252,
  81,
  29
]);
var ND = new Uint8Array([
  31,
  156,
  74,
  61,
  191,
  83,
  87,
  203
]);
var LD = new Uint8Array([
  59,
  1,
  100,
  141,
  7,
  201,
  216,
  192
]);
var BD = new Uint8Array([143, 175, 10, 148, 97, 30, 16, 109]);
var GD = new Uint8Array(
  [88, 15, 115, 9, 46, 117, 125, 64]
);
var XD = new Uint8Array([
  97,
  222,
  149,
  83,
  124,
  103,
  197,
  26
]);
var JD = new Uint8Array([
  96,
  34,
  101,
  232,
  164,
  246,
  150,
  61
]);
var QD = new Uint8Array([
  37,
  221,
  40,
  254,
  229,
  75,
  74,
  59
]);
var aT = new Uint8Array([
  156,
  50,
  202,
  13,
  150,
  142,
  99,
  62
]);
var oT = new Uint8Array([
  174,
  79,
  251,
  16,
  140,
  135,
  203,
  56
]);
var cT = new Uint8Array([
  137,
  37,
  41,
  21,
  241,
  10,
  199,
  239
]);
var sT = new Uint8Array([
  253,
  172,
  172,
  217,
  9,
  102,
  228,
  49
]);
var fT = new Uint8Array([
  125,
  135,
  52,
  220,
  139,
  123,
  222,
  140
]);
var yT = new Uint8Array([
  74,
  50,
  244,
  80,
  165,
  59,
  19,
  67
]);
var pT = new Uint8Array([
  211,
  123,
  143,
  151,
  85,
  243,
  214,
  21
]);
var bT = new Uint8Array([
  234,
  64,
  158,
  229,
  99,
  53,
  0,
  182
]);
var vT = new Uint8Array([
  188,
  83,
  195,
  162,
  64,
  77,
  238,
  177
]);
var IT = new Uint8Array([
  175,
  36,
  166,
  72,
  174,
  108,
  110,
  60
]);
var TT = new Uint8Array([
  192,
  162,
  214,
  227,
  50,
  193,
  255,
  210
]);
var WT = new Uint8Array([
  14,
  153,
  186,
  58,
  126,
  47,
  165,
  56
]);
var _T = new Uint8Array([
  214,
  154,
  80,
  152,
  250,
  235,
  46,
  221
]);
var NT = new Uint8Array([
  243,
  165,
  188,
  115,
  250,
  147,
  251,
  14
]);
var FT = new Uint8Array([
  72,
  130,
  61,
  80,
  63,
  51,
  223,
  240
]);
var zT = new Uint8Array([
  180,
  118,
  200,
  7,
  175,
  29,
  27,
  69
]);
var jT = new Uint8Array([
  76,
  123,
  81,
  82,
  235,
  228,
  156,
  203
]);
var XT = new Uint8Array([
  19,
  246,
  183,
  35,
  27,
  120,
  73,
  19
]);
var JT = new Uint8Array([
  109,
  129,
  151,
  172,
  124,
  28,
  157,
  210
]);
var QT = new Uint8Array([
  172,
  211,
  4,
  5,
  130,
  208,
  116,
  157
]);
var aw = new Uint8Array([
  64,
  139,
  143,
  169,
  196,
  212,
  15,
  56
]);
var ow = new Uint8Array([
  108,
  252,
  183,
  41,
  46,
  77,
  84,
  66
]);
var lw = new Uint8Array([
  164,
  135,
  15,
  59,
  212,
  89,
  2,
  7
]);
var dw = new Uint8Array([
  1,
  106,
  196,
  165,
  4,
  62,
  118,
  39
]);
var mw = new Uint8Array([
  146,
  87,
  139,
  15,
  155,
  141,
  247,
  7
]);
var pw = new Uint8Array([
  7,
  227,
  227,
  186,
  200,
  129,
  33,
  253
]);
var Cw = new Uint8Array([
  59,
  209,
  220,
  218,
  99,
  253,
  251,
  82
]);
var Rw = new Uint8Array([
  233,
  216,
  204,
  127,
  77,
  192,
  27,
  158
]);
var Dw = new Uint8Array([
  7,
  249,
  90,
  84,
  67,
  33,
  254,
  197
]);
var Vw = new Uint8Array([
  6,
  165,
  180,
  246,
  148,
  42,
  78,
  206
]);
var Mw = new Uint8Array([
  90,
  4,
  68,
  254,
  161,
  226,
  145,
  192
]);
var Ow = new Uint8Array([
  98,
  111,
  198,
  206,
  70,
  84,
  67,
  98
]);
var kw = new Uint8Array([
  174,
  24,
  1,
  240,
  0,
  254,
  186,
  153
]);
var Uw = new Uint8Array([
  158,
  237,
  215,
  173,
  49,
  193,
  248,
  221
]);
var Hw = new Uint8Array([
  42,
  98,
  221,
  212,
  178,
  109,
  77,
  39
]);
var Yw = new Uint8Array([
  178,
  113,
  183,
  25,
  151,
  223,
  45,
  3
]);
var $w = new Uint8Array([
  94,
  22,
  156,
  54,
  79,
  28,
  228,
  36
]);
var Jw = new Uint8Array([
  93,
  61,
  229,
  34,
  73,
  194,
  199,
  102
]);
var Qw = new Uint8Array([
  87,
  78,
  51,
  20,
  187,
  97,
  68,
  222
]);
var r0 = new Uint8Array([
  87,
  49,
  117,
  148,
  241,
  247,
  176,
  18
]);
var t0 = new Uint8Array([
  26,
  194,
  137,
  110,
  165,
  90,
  93,
  98
]);
var i0 = new Uint8Array([
  145,
  86,
  239,
  16,
  39,
  67,
  226,
  250
]);
var l0 = new Uint8Array([
  5,
  143,
  194,
  5,
  129,
  86,
  137,
  46
]);
var u0 = new Uint8Array([
  250,
  78,
  36,
  209,
  106,
  226,
  9,
  144
]);
var g0 = new Uint8Array([77, 155, 47, 127, 235, 61, 7, 65]);
var A0 = new Uint8Array([
  174,
  184,
  35,
  205,
  204,
  103,
  189,
  164
]);
var P0 = new Uint8Array([
  80,
  244,
  41,
  68,
  72,
  169,
  26,
  207
]);
var v0 = new Uint8Array([
  103,
  13,
  77,
  233,
  123,
  12,
  142,
  69
]);
var I0 = new Uint8Array([
  19,
  23,
  175,
  166,
  199,
  61,
  90,
  209
]);
var T0 = new Uint8Array([
  173,
  151,
  101,
  99,
  84,
  150,
  255,
  120
]);
var W0 = new Uint8Array([
  30,
  102,
  130,
  27,
  61,
  136,
  76,
  145
]);
var M0 = new Uint8Array([
  39,
  139,
  14,
  85,
  45,
  16,
  215,
  152
]);
var x0 = new Uint8Array([
  20,
  5,
  193,
  141,
  198,
  245,
  81,
  188
]);
var k0 = new Uint8Array([
  123,
  42,
  204,
  105,
  192,
  168,
  248,
  123
]);
var F0 = new Uint8Array([
  121,
  28,
  22,
  166,
  33,
  174,
  3,
  143
]);
var z0 = new Uint8Array([
  29,
  132,
  59,
  6,
  14,
  204,
  167,
  111
]);
var G0 = new Uint8Array([
  214,
  113,
  185,
  10,
  57,
  171,
  13,
  152
]);
var Y0 = new Uint8Array([
  115,
  121,
  17,
  110,
  29,
  100,
  250,
  11
]);
var $0 = new Uint8Array([
  145,
  12,
  245,
  103,
  49,
  84,
  68,
  188
]);
var J0 = new Uint8Array([
  14,
  229,
  95,
  115,
  71,
  40,
  175,
  76
]);
var Q0 = new Uint8Array([
  134,
  221,
  22,
  139,
  156,
  20,
  169,
  103
]);
var r8 = new Uint8Array([
  252,
  70,
  147,
  22,
  218,
  96,
  85,
  145
]);
var n8 = new Uint8Array([
  124,
  106,
  163,
  149,
  103,
  117,
  160,
  157
]);
var i8 = new Uint8Array([
  159,
  217,
  112,
  27,
  210,
  17,
  1,
  223
]);
var s8 = new Uint8Array([
  18,
  245,
  53,
  119,
  155,
  57,
  1,
  78
]);
var d8 = new Uint8Array([249, 214, 127, 208, 159, 31, 179, 240]);
var m8 = new Uint8Array([
  252,
  181,
  51,
  246,
  106,
  59,
  146,
  41
]);
var p8 = new Uint8Array([
  69,
  106,
  188,
  174,
  25,
  63,
  240,
  48
]);
var C8 = new Uint8Array([
  248,
  196,
  44,
  52,
  43,
  55,
  93,
  140
]);
var R8 = new Uint8Array([
  51,
  86,
  56,
  31,
  136,
  184,
  132,
  129
]);
var D8 = new Uint8Array([
  111,
  118,
  36,
  225,
  234,
  17,
  103,
  231
]);
var V8 = new Uint8Array([
  6,
  48,
  172,
  215,
  123,
  148,
  200,
  160
]);
var E8 = new Uint8Array([
  213,
  96,
  169,
  121,
  247,
  208,
  175,
  28
]);
var _8 = new Uint8Array([
  203,
  116,
  164,
  188,
  86,
  184,
  145,
  68
]);
var N8 = new Uint8Array([
  90,
  155,
  85,
  40,
  126,
  105,
  44,
  232
]);
var F8 = new Uint8Array([
  223,
  147,
  25,
  252,
  91,
  237,
  124,
  213
]);
var B8 = new Uint8Array([
  80,
  240,
  6,
  69,
  156,
  48,
  37,
  147
]);
var G8 = new Uint8Array([
  235,
  207,
  200,
  174,
  161,
  116,
  91,
  168
]);
var Y8 = new Uint8Array([66, 225, 181, 120, 200, 49, 182, 232]);
var K8 = new Uint8Array([
  227,
  142,
  60,
  11,
  25,
  139,
  37,
  246
]);
var q8 = new Uint8Array([
  46,
  58,
  56,
  32,
  190,
  100,
  244,
  158
]);
var eV = new Uint8Array([
  126,
  41,
  19,
  54,
  32,
  148,
  149,
  238
]);
var tV = new Uint8Array([
  138,
  96,
  207,
  95,
  122,
  148,
  128,
  193
]);
var iV = new Uint8Array([
  134,
  201,
  175,
  168,
  254,
  127,
  216,
  206
]);
var sV = new Uint8Array([
  63,
  22,
  141,
  170,
  86,
  13,
  237,
  25
]);
var fV = new Uint8Array([
  165,
  78,
  165,
  235,
  139,
  214,
  219,
  187
]);
var yV = new Uint8Array([
  161,
  109,
  53,
  209,
  203,
  154,
  45,
  2
]);
var PV = new Uint8Array([
  115,
  138,
  168,
  205,
  208,
  70,
  75,
  181
]);
var vV = new Uint8Array([
  143,
  113,
  41,
  192,
  195,
  64,
  54,
  214
]);
var IV = new Uint8Array([
  37,
  193,
  134,
  79,
  195,
  4,
  211,
  239
]);
var TV = new Uint8Array([
  72,
  115,
  98,
  176,
  187,
  53,
  116,
  14
]);
var WV = new Uint8Array([
  3,
  176,
  217,
  26,
  175,
  239,
  80,
  234
]);
var _V = new Uint8Array([
  174,
  115,
  82,
  181,
  121,
  244,
  234,
  92
]);
var NV = new Uint8Array([
  134,
  75,
  32,
  138,
  121,
  11,
  168,
  108
]);
var FV = new Uint8Array([
  186,
  31,
  152,
  175,
  70,
  89,
  87,
  84
]);
var zV = new Uint8Array([83, 93, 121, 200, 169, 255, 17, 119]);
var jV = new Uint8Array([
  249,
  149,
  165,
  9,
  243,
  81,
  109,
  173
]);
var $V = new Uint8Array([
  245,
  5,
  20,
  167,
  105,
  99,
  67,
  57
]);
var qV = new Uint8Array([
  61,
  242,
  207,
  100,
  67,
  22,
  93,
  63
]);
var eW = new Uint8Array([
  230,
  27,
  72,
  254,
  112,
  236,
  3,
  75
]);
var tW = new Uint8Array([
  191,
  16,
  25,
  212,
  46,
  36,
  122,
  233
]);
var iW = new Uint8Array([
  133,
  3,
  187,
  45,
  240,
  113,
  85,
  197
]);
var sW = new Uint8Array([
  59,
  234,
  59,
  113,
  90,
  201,
  149,
  155
]);
var fW = new Uint8Array([
  251,
  46,
  12,
  208,
  184,
  148,
  157,
  73
]);
var yW = new Uint8Array([
  139,
  144,
  151,
  160,
  43,
  126,
  121,
  193
]);
var PW = new Uint8Array([
  53,
  182,
  243,
  86,
  125,
  121,
  137,
  216
]);
var vW = new Uint8Array([
  79,
  53,
  82,
  57,
  205,
  119,
  164,
  79
]);
var IW = new Uint8Array([
  112,
  99,
  251,
  142,
  134,
  48,
  222,
  183
]);
var TW = new Uint8Array([
  193,
  238,
  98,
  209,
  5,
  122,
  242,
  8
]);
var WW = new Uint8Array([
  119,
  252,
  142,
  88,
  23,
  159,
  229,
  35
]);
var _W = new Uint8Array([
  226,
  216,
  159,
  173,
  192,
  12,
  124,
  218
]);
var NW = new Uint8Array([
  141,
  37,
  254,
  179,
  30,
  237,
  210,
  199
]);
var LW = new Uint8Array([
  68,
  101,
  73,
  81,
  109,
  69,
  98,
  26
]);
var UW = new Uint8Array([
  23,
  195,
  44,
  216,
  48,
  82,
  250,
  87
]);
var HW = new Uint8Array(
  [209, 82, 217, 174, 114, 6, 186, 204]
);
var YW = new Uint8Array([
  152,
  176,
  99,
  29,
  240,
  6,
  163,
  111
]);
var KW = new Uint8Array([
  180,
  183,
  106,
  153,
  255,
  8,
  232,
  178
]);
var ZW = new Uint8Array([
  77,
  244,
  14,
  199,
  207,
  191,
  85,
  214
]);
var rE = new Uint8Array([
  61,
  115,
  30,
  52,
  55,
  229,
  27,
  254
]);
var tE = new Uint8Array([
  122,
  148,
  216,
  94,
  222,
  128,
  238,
  126
]);
var iE = new Uint8Array([
  39,
  9,
  212,
  218,
  167,
  107,
  137,
  208
]);
var sE = new Uint8Array([
  226,
  64,
  151,
  190,
  30,
  121,
  221,
  205
]);
var dE = new Uint8Array([
  47,
  127,
  19,
  71,
  96,
  6,
  235,
  218
]);
var mE = new Uint8Array([
  118,
  172,
  60,
  252,
  242,
  148,
  142,
  207
]);
var pE = new Uint8Array([
  107,
  249,
  4,
  55,
  136,
  207,
  204,
  154
]);
var bE = new Uint8Array([
  248,
  13,
  173,
  186,
  220,
  242,
  184,
  219
]);
var SE = new Uint8Array([
  208,
  63,
  135,
  108,
  218,
  252,
  36,
  0
]);
var IE = new Uint8Array([
  36,
  59,
  8,
  4,
  4,
  16,
  98,
  205
]);
var TE = new Uint8Array([
  70,
  84,
  99,
  63,
  237,
  206,
  69,
  66
]);
var VE = new Uint8Array([
  38,
  28,
  79,
  156,
  20,
  230,
  116,
  161
]);
var EE = new Uint8Array([
  120,
  237,
  170,
  194,
  195,
  221,
  137,
  161
]);
var _E = new Uint8Array([
  98,
  205,
  72,
  133,
  10,
  210,
  221,
  12
]);
var OE = new Uint8Array([
  217,
  164,
  25,
  0,
  178,
  26,
  253,
  237
]);
var kE = new Uint8Array([
  196,
  236,
  61,
  1,
  49,
  171,
  234,
  30
]);
var FE = new Uint8Array([
  8,
  184,
  146,
  6,
  121,
  33,
  138,
  67
]);
var BE = new Uint8Array(
  [163, 133, 121, 104, 144, 226, 60, 199]
);
var HE = new Uint8Array([
  62,
  161,
  15,
  6,
  252,
  161,
  3,
  26
]);
var jE = new Uint8Array([
  227,
  220,
  186,
  180,
  52,
  62,
  35,
  58
]);
var XE = new Uint8Array([
  227,
  92,
  109,
  3,
  176,
  124,
  203,
  218
]);
var KE = new Uint8Array([
  111,
  207,
  42,
  15,
  18,
  60,
  201,
  174
]);
var ZE = new Uint8Array([
  163,
  96,
  34,
  121,
  236,
  221,
  210,
  17
]);
var rM = new Uint8Array([
  62,
  158,
  50,
  7,
  207,
  183,
  127,
  5
]);
var nM = new Uint8Array([
  186,
  120,
  54,
  25,
  147,
  107,
  80,
  86
]);
var cM = new Uint8Array([
  146,
  232,
  95,
  197,
  82,
  227,
  228,
  135
]);
var uM = new Uint8Array([
  197,
  117,
  98,
  203,
  40,
  255,
  127,
  70
]);
var gM = new Uint8Array([
  78,
  95,
  242,
  43,
  187,
  189,
  64,
  14
]);
var yM = new Uint8Array([
  131,
  57,
  245,
  93,
  236,
  183,
  137,
  19
]);
var PM = new Uint8Array([
  80,
  122,
  130,
  171,
  32,
  40,
  93,
  115
]);
var vM = new Uint8Array(
  [151, 50, 217, 219, 211, 103, 227, 104]
);
var IM = new Uint8Array([
  228,
  26,
  75,
  51,
  100,
  6,
  74,
  177
]);
var TM = new Uint8Array([
  130,
  65,
  225,
  34,
  252,
  152,
  114,
  233
]);
var VM = new Uint8Array([
  49,
  244,
  80,
  165,
  29,
  15,
  154,
  100
]);
var EM = new Uint8Array([161, 116, 108, 91, 239, 30, 92, 42]);
var _M = new Uint8Array([
  247,
  231,
  146,
  214,
  254,
  78,
  111,
  212
]);
var NM = new Uint8Array([
  191,
  18,
  66,
  248,
  63,
  76,
  124,
  213
]);
var FM = new Uint8Array([
  208,
  244,
  202,
  188,
  28,
  110,
  250,
  26
]);
var zM = new Uint8Array([
  105,
  33,
  36,
  138,
  165,
  181,
  51,
  57
]);
var jM = new Uint8Array([
  60,
  18,
  158,
  19,
  208,
  147,
  83,
  226
]);
var $M = new Uint8Array([
  211,
  211,
  1,
  82,
  99,
  120,
  59,
  93
]);
var qM = new Uint8Array([241, 204, 113, 241, 12, 125, 94, 34]);
var e_ = new Uint8Array([71, 34, 120, 2, 228, 105, 209, 34]);
var t_ = new Uint8Array([
  118,
  238,
  153,
  241,
  55,
  1,
  34,
  69
]);
var i_ = new Uint8Array([
  242,
  139,
  76,
  15,
  23,
  182,
  100,
  117
]);
var l_ = new Uint8Array([
  166,
  246,
  124,
  195,
  113,
  43,
  70,
  33
]);
var d_ = new Uint8Array([
  232,
  237,
  196,
  94,
  159,
  183,
  148,
  27
]);
var m_ = new Uint8Array([
  213,
  18,
  200,
  85,
  21,
  31,
  54,
  99
]);
var p_ = new Uint8Array([
  149,
  133,
  23,
  139,
  52,
  120,
  44,
  16
]);
var C_ = new Uint8Array([
  228,
  186,
  177,
  253,
  224,
  205,
  202,
  48
]);
var R_ = new Uint8Array([
  67,
  4,
  108,
  161,
  186,
  106,
  125,
  52
]);
var h_ = new Uint8Array([
  10,
  109,
  218,
  115,
  51,
  43,
  85,
  203
]);
var w_ = new Uint8Array([
  219,
  159,
  171,
  124,
  151,
  249,
  61,
  189
]);
var E_ = new Uint8Array([
  139,
  96,
  58,
  251,
  36,
  159,
  163,
  78
]);
var x_ = new Uint8Array([
  127,
  229,
  233,
  67,
  212,
  94,
  229,
  236
]);
var k_ = new Uint8Array([
  124,
  74,
  59,
  188,
  146,
  29,
  84,
  239
]);
var U_ = new Uint8Array([
  96,
  45,
  125,
  49,
  46,
  46,
  76,
  14
]);
var H_2 = new Uint8Array([
  43,
  173,
  10,
  203,
  201,
  74,
  19,
  96
]);
var j_2 = new Uint8Array([
  70,
  1,
  43,
  215,
  129,
  229,
  67,
  58
]);
var X_2 = new Uint8Array([
  99,
  69,
  237,
  192,
  80,
  78,
  239,
  190
]);
var J_2 = new Uint8Array([
  152,
  78,
  72,
  189,
  183,
  181,
  117,
  2
]);
var Z_2 = new Uint8Array([
  4,
  181,
  224,
  11,
  97,
  216,
  195,
  197
]);
var rx = new Uint8Array([
  76,
  48,
  128,
  113,
  197,
  190,
  130,
  139
]);
var nx = new Uint8Array([
  79,
  36,
  179,
  252,
  210,
  147,
  92,
  176
]);
var cx = new Uint8Array([
  76,
  150,
  185,
  138,
  22,
  135,
  252,
  35
]);
var ux = new Uint8Array([
  206,
  223,
  93,
  96,
  165,
  70,
  253,
  149
]);
var gx = new Uint8Array([
  233,
  160,
  123,
  77,
  235,
  51,
  214,
  45
]);
var Ax = new Uint8Array([
  4,
  67,
  180,
  126,
  189,
  249,
  96,
  101
]);
var Px = new Uint8Array([
  42,
  60,
  240,
  95,
  62,
  215,
  155,
  53
]);
var vx = new Uint8Array([
  133,
  46,
  125,
  252,
  48,
  236,
  164,
  72
]);
var Rx = new Uint8Array([
  128,
  119,
  227,
  142,
  139,
  73,
  4,
  160
]);
var Dx = new Uint8Array([22, 160, 154, 153, 145, 180, 218, 27]);
var Vx = new Uint8Array([
  175,
  57,
  245,
  43,
  136,
  45,
  108,
  237
]);
var Mx = new Uint8Array([
  163,
  174,
  57,
  243,
  161,
  180,
  28,
  48
]);
var Ox = new Uint8Array([
  177,
  199,
  174,
  172,
  140,
  35,
  220,
  72
]);
var kx = new Uint8Array([
  228,
  204,
  46,
  203,
  95,
  188,
  60,
  22
]);
var Ux = new Uint8Array([
  22,
  105,
  28,
  85,
  145,
  112,
  121,
  194
]);
var Hx = new Uint8Array([
  142,
  59,
  122,
  143,
  175,
  36,
  141,
  102
]);
var Yx = new Uint8Array([
  254,
  218,
  254,
  82,
  57,
  172,
  228,
  159
]);
var Kx = new Uint8Array([
  86,
  213,
  70,
  143,
  113,
  104,
  84,
  68
]);
var Zx = new Uint8Array([
  43,
  128,
  255,
  131,
  40,
  89,
  37,
  246
]);
var rO = new Uint8Array([
  177,
  226,
  22,
  90,
  197,
  213,
  132,
  129
]);
var nO = new Uint8Array([
  129,
  64,
  124,
  18,
  75,
  80,
  228,
  29
]);
var cO = new Uint8Array([
  172,
  197,
  157,
  177,
  42,
  121,
  8,
  191
]);
var uO = new Uint8Array([
  241,
  164,
  121,
  69,
  242,
  105,
  17,
  157
]);
var gO = new Uint8Array([
  158,
  153,
  82,
  33,
  130,
  30,
  76,
  237
]);
var AO = new Uint8Array([
  71,
  66,
  11,
  206,
  184,
  218,
  29,
  81
]);
var bO = new Uint8Array([
  130,
  224,
  92,
  72,
  176,
  45,
  59,
  145
]);
var SO = new Uint8Array([
  233,
  61,
  200,
  119,
  77,
  138,
  169,
  148
]);
var hO = new Uint8Array([
  171,
  88,
  84,
  226,
  159,
  48,
  18,
  19
]);
var wO = new Uint8Array([
  12,
  169,
  4,
  46,
  86,
  85,
  173,
  254
]);
var EO = new Uint8Array([
  85,
  235,
  157,
  248,
  243,
  106,
  230,
  97
]);
var xO = new Uint8Array([
  60,
  67,
  192,
  10,
  222,
  55,
  31,
  89
]);
var NO = new Uint8Array([
  19,
  246,
  24,
  156,
  132,
  10,
  35,
  237
]);
var FO = new Uint8Array([
  134,
  25,
  92,
  55,
  44,
  96,
  110,
  77
]);
function tc2() {
  return v(
    d([
      ["discriminator", l2(i(), 8)],
      ["keyIndex", b()],
      ["rentHints", D3(M(), { size: 3 })]
    ]),
    (e5) => ({
      ...e5,
      discriminator: FO
    })
  );
}
async function xge(e5, t) {
  const a = t?.programAddress ?? s, r = {
    game: { value: e5.game ?? null, isWritable: false },
    profileValidationSigner: {
      value: e5.profileValidationSigner ?? null,
      isWritable: false
    },
    profileValidationProfile: {
      value: e5.profileValidationProfile ?? null,
      isWritable: true
    },
    profileValidationCertificate: {
      value: e5.profileValidationCertificate ?? null,
      isWritable: false
    },
    profileValidationProgram: {
      value: e5.profileValidationProgram ?? null,
      isWritable: false
    },
    character: { value: e5.character ?? null, isWritable: true },
    claimStakeInstance: {
      value: e5.claimStakeInstance ?? null,
      isWritable: true
    },
    systemAndStarbasePlayerSystem: {
      value: e5.systemAndStarbasePlayerSystem ?? null,
      isWritable: false
    },
    systemAndStarbasePlayerStarbasePlayer: {
      value: e5.systemAndStarbasePlayerStarbasePlayer ?? null,
      isWritable: false
    },
    celestialBody: { value: e5.celestialBody ?? null, isWritable: true },
    currencyCache: { value: e5.currencyCache ?? null, isWritable: true },
    xpBudget: { value: e5.xpBudget ?? null, isWritable: true },
    xpBudgetConfig: { value: e5.xpBudgetConfig ?? null, isWritable: false },
    systemProgram: { value: e5.systemProgram ?? null, isWritable: false },
    rentCatalog: { value: e5.rentCatalog ?? null, isWritable: false },
    rentAuthority: { value: e5.rentAuthority ?? null, isWritable: true },
    rentGridHead: { value: e5.rentGridHead ?? null, isWritable: false },
    rentLevelHead: { value: e5.rentLevelHead ?? null, isWritable: false },
    rentDefHead: { value: e5.rentDefHead ?? null, isWritable: false }
  }, c = { ...e5 };
  r.profileValidationProgram.value || (r.profileValidationProgram.value = "C4PRoFNroxxzdgeCoM31LJjYRg7kT6ymogSTAT99iD1u"), r.character.value || (r.character.value = await O({
    programAddress: a,
    seeds: [
      i().encode(
        new Uint8Array([67, 104, 97, 114, 97, 99, 116, 101, 114])
      ),
      m2().encode(
        N(
          "profileValidationProfile",
          r.profileValidationProfile.value
        )
      ),
      m2().encode(
        N("game", r.game.value)
      )
    ]
  })), r.currencyCache.value || (r.currencyCache.value = await O({
    programAddress: a,
    seeds: [
      i().encode(
        new Uint8Array([
          67,
          117,
          114,
          114,
          101,
          110,
          99,
          121,
          67,
          111,
          110,
          102,
          105,
          103
        ])
      ),
      m2().encode(
        N("game", r.game.value)
      )
    ]
  })), r.systemProgram.value || (r.systemProgram.value = "11111111111111111111111111111111");
  const n = c.rentPages.map((L) => ({
    address: L,
    role: oe.READONLY
  })), g2 = h2(a);
  return Object.freeze({
    accounts: [
      g2("game", r.game),
      g2(
        "profileValidationSigner",
        r.profileValidationSigner
      ),
      g2(
        "profileValidationProfile",
        r.profileValidationProfile
      ),
      g2(
        "profileValidationCertificate",
        r.profileValidationCertificate
      ),
      g2(
        "profileValidationProgram",
        r.profileValidationProgram
      ),
      g2("character", r.character),
      g2("claimStakeInstance", r.claimStakeInstance),
      g2(
        "systemAndStarbasePlayerSystem",
        r.systemAndStarbasePlayerSystem
      ),
      g2(
        "systemAndStarbasePlayerStarbasePlayer",
        r.systemAndStarbasePlayerStarbasePlayer
      ),
      g2("celestialBody", r.celestialBody),
      g2("currencyCache", r.currencyCache),
      g2("xpBudget", r.xpBudget),
      g2("xpBudgetConfig", r.xpBudgetConfig),
      g2("systemProgram", r.systemProgram),
      g2("rentCatalog", r.rentCatalog),
      g2("rentAuthority", r.rentAuthority),
      g2("rentGridHead", r.rentGridHead),
      g2("rentLevelHead", r.rentLevelHead),
      g2("rentDefHead", r.rentDefHead),
      ...n
    ],
    data: tc2().encode(
      c
    ),
    programAddress: a
  });
}
var BO = new Uint8Array([
  235,
  104,
  190,
  254,
  233,
  230,
  107,
  241
]);
var GO = new Uint8Array([
  22,
  214,
  151,
  85,
  50,
  125,
  125,
  29
]);
var YO = new Uint8Array([
  42,
  160,
  190,
  211,
  145,
  110,
  98,
  14
]);
var KO = new Uint8Array([
  211,
  246,
  217,
  40,
  164,
  155,
  128,
  35
]);
var ZO = new Uint8Array([
  30,
  200,
  4,
  212,
  107,
  147,
  212,
  59
]);
var rN = new Uint8Array([99, 8, 227, 218, 113, 152, 51, 141]);
var nN = new Uint8Array(
  [215, 171, 15, 195, 34, 152, 237, 225]
);
var cN = new Uint8Array([
  138,
  2,
  241,
  48,
  125,
  71,
  25,
  109
]);
var uN = new Uint8Array([
  173,
  117,
  234,
  15,
  230,
  138,
  114,
  20
]);
var gN = new Uint8Array([
  117,
  130,
  21,
  19,
  151,
  42,
  185,
  33
]);
var AN = new Uint8Array([
  218,
  245,
  159,
  202,
  49,
  97,
  76,
  164
]);
var bN = new Uint8Array([
  226,
  10,
  120,
  27,
  184,
  93,
  160,
  69
]);
var vN = new Uint8Array([
  64,
  108,
  109,
  62,
  9,
  128,
  138,
  246
]);
var RN = new Uint8Array([
  186,
  215,
  80,
  30,
  174,
  226,
  211,
  33
]);
var hN = new Uint8Array([
  220,
  224,
  41,
  25,
  46,
  134,
  254,
  157
]);
var TN = new Uint8Array([
  212,
  181,
  79,
  44,
  200,
  242,
  13,
  105
]);
var WN = new Uint8Array([
  20,
  218,
  211,
  64,
  146,
  26,
  20,
  87
]);
var _N = new Uint8Array(
  [5, 166, 187, 117, 1, 178, 185, 90]
);
var NN = new Uint8Array([
  253,
  36,
  109,
  227,
  58,
  146,
  168,
  152
]);
var FN = new Uint8Array([
  192,
  104,
  197,
  40,
  30,
  39,
  155,
  48
]);
var BN = new Uint8Array([
  78,
  174,
  172,
  127,
  216,
  49,
  14,
  158
]);
var GN = new Uint8Array([
  181,
  77,
  45,
  163,
  103,
  27,
  211,
  81
]);
var YN = new Uint8Array([
  150,
  58,
  3,
  0,
  6,
  207,
  119,
  46
]);
var $N = new Uint8Array([
  21,
  97,
  186,
  223,
  147,
  189,
  249,
  248
]);
var JN = new Uint8Array([
  128,
  207,
  120,
  6,
  21,
  111,
  42,
  161
]);
var QN = new Uint8Array([
  166,
  255,
  19,
  94,
  50,
  36,
  180,
  31
]);
var a2 = new Uint8Array([
  33,
  58,
  217,
  102,
  243,
  231,
  183,
  126
]);
var o22 = new Uint8Array([
  28,
  220,
  61,
  38,
  62,
  66,
  212,
  67
]);
var l22 = new Uint8Array([
  127,
  70,
  167,
  243,
  200,
  244,
  47,
  15
]);
var d2 = new Uint8Array([
  142,
  28,
  28,
  85,
  213,
  102,
  130,
  134
]);
var m22 = new Uint8Array([
  125,
  138,
  71,
  95,
  118,
  8,
  239,
  228
]);
var p2 = new Uint8Array([
  114,
  77,
  252,
  27,
  52,
  161,
  2,
  156
]);
var C2 = new Uint8Array([
  55,
  127,
  211,
  101,
  20,
  130,
  101,
  140
]);
var S2 = new Uint8Array([
  8,
  232,
  172,
  52,
  120,
  54,
  150,
  30
]);
var I22 = new Uint8Array([
  127,
  29,
  53,
  132,
  168,
  120,
  99,
  14
]);
var D22 = new Uint8Array([
  201,
  109,
  41,
  219,
  57,
  52,
  180,
  23
]);
var V22 = new Uint8Array([
  125,
  162,
  202,
  39,
  218,
  55,
  210,
  206
]);
var M2 = new Uint8Array([
  19,
  119,
  138,
  150,
  220,
  98,
  92,
  146
]);
var x2 = new Uint8Array([
  58,
  33,
  246,
  170,
  186,
  138,
  61,
  226
]);
var N2 = new Uint8Array([
  103,
  95,
  42,
  85,
  79,
  144,
  71,
  32
]);
var F22 = new Uint8Array([
  80,
  163,
  186,
  230,
  194,
  20,
  131,
  75
]);
var B2 = new Uint8Array([
  227,
  136,
  205,
  90,
  249,
  223,
  52,
  49
]);
var H2 = new Uint8Array([
  244,
  47,
  131,
  72,
  78,
  246,
  94,
  38
]);
var j2 = new Uint8Array([
  20,
  84,
  206,
  185,
  159,
  246,
  224,
  195
]);
var $2 = new Uint8Array([
  85,
  214,
  190,
  44,
  171,
  5,
  217,
  206
]);
var q2 = new Uint8Array([
  165,
  77,
  93,
  124,
  208,
  40,
  5,
  52
]);
var e3 = new Uint8Array([
  231,
  34,
  98,
  13,
  202,
  16,
  81,
  170
]);
var t3 = new Uint8Array([
  36,
  32,
  46,
  14,
  143,
  60,
  254,
  144
]);
var i3 = new Uint8Array([
  64,
  69,
  26,
  237,
  168,
  98,
  10,
  111
]);
var s3 = new Uint8Array([
  105,
  232,
  50,
  195,
  177,
  11,
  144,
  204
]);
var f3 = new Uint8Array([236, 58, 20, 209, 45, 152, 92, 48]);
var y3 = new Uint8Array([
  72,
  69,
  113,
  81,
  255,
  185,
  205,
  242
]);
var P3 = new Uint8Array([
  104,
  169,
  177,
  11,
  124,
  0,
  252,
  213
]);
var v3 = new Uint8Array([
  81,
  255,
  211,
  204,
  72,
  13,
  143,
  153
]);
var I3 = new Uint8Array([107, 237, 169, 234, 251, 43, 134, 233]);
var T3 = new Uint8Array([
  170,
  251,
  243,
  224,
  218,
  122,
  55,
  20
]);
var W3 = new Uint8Array([
  159,
  61,
  132,
  131,
  3,
  234,
  209,
  220
]);
var _3 = new Uint8Array([
  194,
  72,
  231,
  0,
  143,
  16,
  170,
  30
]);
var N3 = new Uint8Array([
  253,
  168,
  44,
  81,
  96,
  249,
  222,
  84
]);
var F3 = new Uint8Array([68, 20, 180, 149, 47, 25, 162, 54]);
var z3 = new Uint8Array([
  79,
  118,
  143,
  237,
  68,
  36,
  242,
  15
]);
var j3 = new Uint8Array([
  50,
  154,
  61,
  166,
  131,
  65,
  92,
  20
]);
var $3 = new Uint8Array([
  88,
  74,
  198,
  120,
  116,
  60,
  255,
  89
]);
var q3 = new Uint8Array([
  227,
  165,
  202,
  183,
  244,
  160,
  138,
  141
]);
var e9 = new Uint8Array([
  184,
  234,
  165,
  38,
  29,
  209,
  228,
  223
]);
var t9 = new Uint8Array([
  66,
  153,
  145,
  229,
  198,
  130,
  218,
  208
]);
var i9 = new Uint8Array([
  42,
  218,
  132,
  31,
  157,
  212,
  162,
  50
]);
var s9 = new Uint8Array([
  226,
  75,
  190,
  15,
  61,
  173,
  2,
  48
]);
var f9 = new Uint8Array([
  63,
  230,
  234,
  106,
  239,
  179,
  198,
  233
]);
var y9 = new Uint8Array([
  80,
  192,
  57,
  162,
  153,
  10,
  141,
  192
]);
var P9 = new Uint8Array([
  78,
  146,
  104,
  166,
  111,
  146,
  95,
  28
]);
var v9 = new Uint8Array([
  70,
  7,
  75,
  47,
  159,
  169,
  86,
  107
]);
var R9 = new Uint8Array([
  101,
  242,
  87,
  57,
  65,
  171,
  193,
  89
]);
var D9 = new Uint8Array([
  152,
  218,
  134,
  164,
  180,
  255,
  111,
  24
]);
var V9 = new Uint8Array([
  103,
  117,
  88,
  70,
  83,
  22,
  241,
  194
]);
var M9 = new Uint8Array([
  51,
  236,
  56,
  22,
  107,
  114,
  191,
  15
]);
var O9 = new Uint8Array([
  159,
  129,
  136,
  131,
  173,
  185,
  127,
  155
]);
var L9 = new Uint8Array([
  175,
  104,
  6,
  192,
  87,
  229,
  177,
  29
]);
var B9 = new Uint8Array([
  49,
  42,
  134,
  204,
  2,
  184,
  138,
  130
]);
var G9 = new Uint8Array([
  136,
  218,
  34,
  52,
  195,
  238,
  20,
  237
]);
var $9 = new Uint8Array([
  232,
  188,
  195,
  49,
  100,
  72,
  231,
  243
]);
var J9 = new Uint8Array([
  87,
  60,
  50,
  154,
  241,
  106,
  77,
  23
]);
var Z9 = new Uint8Array([
  85,
  126,
  184,
  172,
  160,
  63,
  89,
  89
]);
var e6 = new Uint8Array([
  102,
  218,
  88,
  53,
  255,
  194,
  24,
  62
]);
var s = "C4SAgeKLgb3pTLWhVr6NRwWyYFuTR7ZeSXFrzoLwfMzF";
var Gye = 1367932928;
var jye = 1367932929;
var Yye = 1367932930;
var Xye = 1367932931;
var $ye = 1367932932;
var Kye = 1367932933;
var Jye = 1367932934;
var qye = 1367932935;
var Zye = 1367932936;
var Qye = 1367932937;
var eAe = 1367932938;
var rAe = 1367932939;
var aAe = 1367932940;
var tAe = 1367932941;
var nAe = 1367932942;
var oAe = 1367932943;
var iAe = 1367932944;
var cAe = 1367932945;
var lAe = 1367932946;
var sAe = 1367932947;
var uAe = 1367932948;
var dAe = 1367932949;
var fAe = 1367932950;
var gAe = 1367932951;
var mAe = 1367932952;
var yAe = 1367932953;
var AAe = 1367932954;
var pAe = 1367932955;
var PAe = 1367932956;
var bAe = 1367932957;
var CAe = 1367932958;
var vAe = 1367932959;
var SAe = 1367932960;
var RAe = 1367932961;
var IAe = 1367932962;
var hAe = 1367932963;
var DAe = 1367932964;
var TAe = 1367932965;
var wAe = 1367932966;
var VAe = 1367932967;
var WAe = 1367932968;
var EAe = 1367932969;
var MAe = 1367932970;
var _Ae = 1367932971;
var xAe = 1367932972;
var OAe = 1367932973;
var NAe = 1367932974;
var kAe = 1367932975;
var LAe = 1367932976;
var FAe = 1367932977;
var UAe = 1367932978;
var BAe = 1367932979;
var zAe = 1367932980;
var HAe = 1367932981;
var GAe = 1367932982;
var jAe = 1367932983;
var YAe = 1367932984;
var XAe = 1367932985;
var $Ae = 1367932986;
var KAe = 1367932987;
var JAe = 1367932988;
var qAe = 1367932989;
var ZAe = 1367932990;
var QAe = 1367932991;
var epe = 1367932992;
var rpe = 1367932993;
var ape = 1367932994;
var tpe = 1367932995;
var npe = 1367932996;
var ope = 1367932997;
var ipe = 1367932998;
var cpe = 1367932999;
var lpe = 1367933e3;
var spe = 1367933001;
var upe = 1367933002;
var dpe = 1367933003;
var fpe = 1367933004;
var gpe = 1367933005;
var mpe = 1367933006;
var ype = 1367933007;
var Ape = 1367933008;
var ppe = 1367933009;
var Ppe = 1367933010;
var bpe = 1367933011;
var Cpe = 1367933012;
var vpe = 1367933013;
var Spe = 1367933014;
var Rpe = 1367933015;
var Ipe = 1367933016;
var hpe = 1367933017;
var Dpe = 1367933018;
var Tpe = 1367933019;
var wpe = 1367933020;
var Vpe = 1367933021;
var Wpe = 1367933022;
var Epe = 1367933023;
var Mpe = 1367933024;
var _pe = 1367933025;
var xpe = 1367933026;
var Ope = 1367933027;
var Npe = 1367933028;
var kpe = 1367933029;
var Lpe = 1367933030;
var Fpe = 1367933031;
var Upe = 1367933032;
var Bpe = 1367933033;
var zpe = 1367933034;
var Hpe = 1367933035;
var Gpe = 1367933036;
var jpe = 1367933037;
var Ype = 1367933038;
var Xpe = 1367933039;
var $pe = 1367933040;
var Kpe = 1367933041;
var Jpe = 1367933042;
var qpe = 1367933043;
var Zpe = 1367933044;
var Qpe = 1367933045;
var ePe = 1367933046;
var rPe = 1367933047;
var aPe = 1367933048;
var tPe = 1367933049;
var nPe = 1367933050;
var oPe = 1367933051;
var iPe = 1367933052;
var cPe = 1367933053;
var lPe = 1367933054;
var sPe = 1367933055;
var uPe = 1367933056;
var dPe = 1367933057;
var fPe = 1367933058;
var gPe = 1367933059;
var mPe = 1367933060;
var yPe = 1367933061;
var APe = 1367933062;
var pPe = 1367933063;
var PPe = 1367933064;
var t6;
process.env.NODE_ENV !== "production" && (t6 = {
  [fPe]: "Achievement already claimed",
  [APe]: "Achievement definition invalid",
  [uPe]: "Achievement disabled",
  [yPe]: "Achievement metric unsupported",
  [sPe]: "Achievement not found",
  [gPe]: "Achievement prerequisite not met",
  [mPe]: "Achievement requirement not met",
  [pPe]: "Achievement revision mismatch",
  [dPe]: "Achievement tier invalid",
  [PPe]: "Achievement title unavailable",
  [yAe]: "Already exists",
  [_Ae]: "Bounding box failed",
  [sAe]: "Capacity exceeded",
  [_pe]: "Career XP budget required",
  [Ope]: "Career XP budget not reconciled",
  [Spe]: "Ceasefire cooldown active",
  [vpe]: "Ceasefire too short",
  [Jye]: "Celestial body type mismatch",
  [Wpe]: "Character research sync required",
  [iPe]: "Claim stake not operable",
  [ZAe]: "Outlaw commitment window still active",
  [dAe]: "Cooldown active",
  [Qye]: "Crafting hab not evicted",
  [gAe]: "Crafting job limit reached",
  [jAe]: "Crew already bound",
  [LAe]: "Crew asset mismatch",
  [KAe]: "Crew authority mismatch",
  [BAe]: "Crew bad status",
  [zAe]: "Crew busy",
  [FAe]: "Crew feature disabled",
  [UAe]: "Crew record not found",
  [$Ae]: "Crew roster owner mismatch",
  [YAe]: "Crew XP award too large",
  [cPe]: "Defender crew witness invalid",
  [AAe]: "Duplicate resource",
  [wAe]: "Epoch division error",
  [IAe]: "Escrow underflow",
  [eAe]: "Eviction not delinquent",
  [mpe]: "Faction is allied",
  [tpe]: "Faction bridge inconsistent",
  [Vpe]: "Faction capture rate limited",
  [ype]: "Faction ceasefire active",
  [Dpe]: "Faction directive rate limited",
  [qAe]: "Faction drain blocked: own-faction opposition requires an outlaw declaration",
  [rpe]: "Faction flag not permitted",
  [wpe]: "Faction fleet cap exceeded",
  [oPe]: "Faction market not draft",
  [upe]: "Faction market PDA mismatch",
  [dpe]: "Faction market treasury mismatch",
  [oAe]: "Faction mismatch",
  [gpe]: "Faction market not active",
  [Ape]: "Faction is not a combatant",
  [Rpe]: "Faction ownership mismatch",
  [fpe]: "Faction reserve floor",
  [JAe]: "Fleet crew page conflict",
  [Tpe]: "Fleet not owned by faction",
  [tAe]: "Game mismatch",
  [GAe]: "Gear slot occupied",
  [bAe]: "Global ceasefire active",
  [mAe]: "Multiple hubs placed",
  [aAe]: "Id mismatch",
  [Zye]: "Claim stake status mismatch",
  [SAe]: "Instance deactivated",
  [hAe]: "Insufficient amount",
  [Ppe]: "Invalid faction",
  [epe]: "Invalid faction flags",
  [ape]: "Invalid faction status transition",
  [hpe]: "Invalid fleet directive",
  [Yye]: "Invalid fleet size",
  [$ye]: "Invalid input",
  [MAe]: "Invalid path",
  [Cpe]: "Invalid relation argument",
  [VAe]: "Invalid timestamp",
  [xAe]: "Invariant violation",
  [bpe]: "Max allies exceeded",
  [jye]: "Must be only instruction",
  [pAe]: "Not At Central Space Station",
  [Xye]: "Not found",
  [PAe]: "Not within range",
  [RAe]: "Numeric overflow",
  [HAe]: "Perk offer gate",
  [nAe]: "Profile mismatch",
  [Gye]: "Program mismatch",
  [EAe]: "Region invalid",
  [WAe]: "Region not found",
  [qpe]: "Rent baseline inconsistent",
  [Jpe]: "Rent budget stale",
  [aPe]: "Rent cancel refused",
  [Gpe]: "Rent catalog state mismatch",
  [NAe]: "Fleet is rented",
  [ePe]: "Rent evaluation conflict",
  [Kpe]: "Rent evaluation incomplete",
  [rPe]: "Rent evaluation stale",
  [Hpe]: "Rent field retired: use SetPlanetRentGrid",
  [Ype]: "Rent hint invalid",
  [Bpe]: "Rent history invalid",
  [jpe]: "Rent history missing",
  [Qpe]: "Rent nothing to settle",
  [$pe]: "Rent numeric domain",
  [Xpe]: "Rent selector invalid",
  [tPe]: "Rent settlement required",
  [Zpe]: "Rent stake evictable",
  [nPe]: "Rent stake not invalidated",
  [zpe]: "Rent write version mismatch",
  [uAe]: "Requirements not met",
  [QAe]: "Reserved faction id",
  [kAe]: "Crew roster page mismatch",
  [ppe]: "Self relation",
  [OAe]: "Sequence ids do not match",
  [XAe]: "Set perk definitions unsupported",
  [spe]: "Standing account required",
  [cpe]: "Standing epoch cap exceeded",
  [ope]: "Standing faction mismatch",
  [ipe]: "Standing PDA mismatch",
  [npe]: "Standing profile mismatch",
  [lpe]: "Standing too low",
  [Ipe]: "Starbase contested",
  [cAe]: "Starbase destroyed",
  [lAe]: "Starbase not destroyed",
  [rAe]: "State mismatch",
  [qye]: "Status mismatch",
  [Upe]: "Structure XP accrual ledger required",
  [iAe]: "System mismatch",
  [Kye]: "Type mismatch",
  [CAe]: "Unauthorized",
  [vAe]: "Under construction",
  [lPe]: "Unsupported claim stake plot row",
  [fAe]: "Usage limit exceeded",
  [DAe]: "Withdrawal limit exceeded",
  [TAe]: "Withdraw disabled",
  [xpe]: "XP budget config required",
  [Npe]: "XP budget not active for this game",
  [kpe]: "XP migration digest mismatch",
  [Fpe]: "XP migration incomplete",
  [Epe]: "XP migration in progress",
  [Lpe]: "XP migration manifest mismatch",
  [Mpe]: "XP migration phase mismatch"
});
var bPe = 1367932928;
var CPe = 1367932929;
var vPe = 1367932930;
var SPe = 1367932931;
var RPe = 1367932932;
var IPe = 1367932933;
var hPe = 1367932934;
var DPe = 1367932935;
var TPe = 1367932936;
var wPe = 1367932937;
var VPe = 1367932938;
var WPe = 1367932939;
var EPe = 1367932940;
var MPe = 1367932941;
var _Pe = 1367932942;
var xPe = 1367932943;
var OPe = 1367932944;
var NPe = 1367932945;
var kPe = 1367932946;
var LPe = 1367932947;
var FPe = 1367932948;
var UPe = 1367932949;
var BPe = 1367932950;
var zPe = 1367932951;
var HPe = 1367932952;
process.env.NODE_ENV !== "production" && (TPe + "", wPe + "", FPe + "", LPe + "", NPe + "", VPe + "", HPe + "", OPe + "", BPe + "", IPe + "", CPe + "", bPe + "", SPe + "", hPe + "", UPe + "", DPe + "", vPe + "", WPe + "", xPe + "", _Pe + "", MPe + "", EPe + "", RPe + "", kPe + "", zPe + "");
var GPe = {
  MANAGE_GAME: 1n << 0n,
  MANAGE_SYSTEM: 1n << 1n,
  MANAGE_STAR: 1n << 2n,
  MANAGE_PLANET: 1n << 3n,
  MANAGE_SHIP: 1n << 4n,
  MANAGE_CHARACTER: 1n << 5n,
  MANAGE_STAR_BASE: 1n << 6n,
  MANAGE_MINE_ITEM: 1n << 7n,
  MANAGE_RESOURCE: 1n << 8n,
  REMOVE_SHIP_ESCROW: 1n << 9n,
  MOVE_FLEET: 1n << 10n,
  UNDOCK: 1n << 11n,
  DOCK: 1n << 12n,
  RENT_FLEET: 1n << 13n,
  DO_CRAFTING: 1n << 14n,
  MANAGE_CARGO_POD: 1n << 15n,
  ADD_REMOVE_CARGO: 1n << 16n,
  DO_STAR_BASE_UPGRADES: 1n << 17n,
  MANAGE_FLEET: 1n << 18n,
  MANAGE_FLEET_CARGO: 1n << 19n,
  DO_MINING: 1n << 20n,
  RESPAWN: 1n << 21n,
  MANAGE_SURVEY_DATA_UNIT: 1n << 22n,
  SCAN_SURVEY_DATA_UNIT: 1n << 23n,
  DO_STAR_BASE_UPKEEP: 1n << 24n,
  MANAGE_PROGRESSION: 1n << 25n,
  MANAGE_CREW_CONFIG: 1n << 26n,
  MANAGE_CREW: 1n << 27n,
  WITHDRAW_CREW: 1n << 28n,
  MANAGE_REGION: 1n << 29n,
  MANAGE_CARGO: 1n << 30n,
  MANAGE_CLAIM_STAKE_CONFIG: 1n << 31n,
  MANAGE_COMBAT: 1n << 32n,
  MANAGE_CLAIM_STAKE: 1n << 33n,
  MANAGE_CRAFTING: 1n << 34n,
  ENGAGE_IN_COMBAT: 1n << 35n,
  REPAIR: 1n << 36n,
  MANAGE_SCANNING: 1n << 37n,
  SCAN: 1n << 38n,
  MANAGE_LOCAL_MARKET_ORDERS: 1n << 39n,
  DO_RESEARCH: 1n << 40n,
  DAILY_CHECK_IN: 1n << 41n,
  MANAGE_CURRENCY: 1n << 42n,
  // SAGE-B3: bits 43–46 were absent from the SDK while the program already
  // defined them (Rust `permissions.rs` is the source of truth).
  MANAGE_NPC_ENCOUNTERS: 1n << 43n,
  MANAGE_MISSIONS: 1n << 44n,
  MANAGE_FACTIONS: 1n << 45n,
  MANAGE_DIPLOMACY: 1n << 46n,
  DO_GOVERNANCE: 1n << 47n,
  // SAGE-B3: the PDA Crew / SDU-lottery admin tier added in this PR.
  MANAGE_MISSION_TREASURIES: 1n << 48n,
  DECODE_SDU: 1n << 49n,
  ACTIVATE_SDU_MISSION: 1n << 50n,
  CLAIM_ACHIEVEMENTS: 1n << 51n
};

// chain.mjs
var RPC_URL = "https://testnet-rpc.z.ink";
var GAME = address("EKEj47SzaCjPM3m4T4vRXrrsVtkEmiNgPMMFye3AkXj4");
var PTR_REFERENCE_RELEASE = Buffer.from("0ee605b6b22a4c27623b2a984649cfeb83384fce78f0b1fe0a19ff1ad25fbcce", "hex");
var CLOCK = address("SysvarC1ock11111111111111111111111111111111");
var COMPUTE_BUDGET = address("ComputeBudget111111111111111111111111111111");
var ACCOUNT_CONFIG = { encoding: "base64", commitment: "confirmed" };
var MAX_FEE = 5000n;
var WORK_PER_XP = 6000000000n;
var encodeAddress = getAddressEncoder();
var encode58 = getBase58Decoder();
var stakeDiscriminator = encode58.decode(O1);
var BASE_FEE = 5000n;
function rpcClient() {
  const transport = createDefaultRpcTransport({ url: RPC_URL });
  return createSolanaRpcFromTransport((request) => transport({ ...request, signal: AbortSignal.timeout(22e3) }));
}
function bytes(account) {
  if (!account) throw new Error("A required on-chain account is missing.");
  return Buffer.from(account.data[0], "base64");
}
function readOwned(account, program, decoder, label) {
  if (!account || account.owner !== program) throw new Error(`${label} was not found on C4 PTR.`);
  return decoder().decode(bytes(account));
}
var pda = async (...seeds) => (await getProgramDerivedAddress({ programAddress: s, seeds }))[0];
var addressBytes = (value) => encodeAddress.encode(value);
function expectedXp({ work, through, nanoSixthsPerSecond }, now) {
  if (through <= 0n || now < through) return null;
  const accrued = work + (now - through) * nanoSixthsPerSecond;
  return (accrued + WORK_PER_XP - 1n) / WORK_PER_XP;
}
function settlementStatus({ estimate, credit, minXp, activeAfter }) {
  if (!activeAfter) return "Structure changes state";
  if (credit === 0n) return "No XP credited";
  if (estimate === null) return "Accrual unavailable";
  if (credit < estimate) return "Partial or rounded";
  if (credit < minXp) return "Below minimum";
  return "Ready";
}
async function signerFromFile(filename, readFile2) {
  if (!filename) return null;
  const data = JSON.parse(await readFile2(filename, "utf8"));
  if (!Array.isArray(data) || data.length !== 64 || data.some((byte) => !Number.isInteger(byte) || byte < 0 || byte > 255)) {
    throw new Error("The delegate file must be a 64-byte Solana keypair JSON array.");
  }
  try {
    return await createKeyPairSignerFromBytes(Uint8Array.from(data));
  } finally {
    data.fill(0);
  }
}
function chooseKeys(profile, now, signer2, role2 = "delegate") {
  const entries = profile.profileKeys.map((key, index) => ({
    ...key,
    index,
    flags: Buffer.from(key.permissions).readBigUInt64LE()
  }));
  const valid = (key) => key.expireTime < 0n || key.expireTime > now;
  const isOwner = (key) => key.scope === I && (key.flags & 1n) !== 0n;
  const isDelegate = (key) => key.scope === s && (key.flags & GPe.MANAGE_CLAIM_STAKE) !== 0n;
  const eligible = entries.filter((key) => valid(key) && (isOwner(key) || isDelegate(key)));
  let signingKey = null;
  if (signer2) {
    const matches = (key) => key.key === signer2.address;
    if (role2 === "owner") {
      signingKey = eligible.find((key) => matches(key) && isOwner(key)) ?? null;
    } else if (role2 === "delegate" && !entries.some((key) => matches(key) && isOwner(key))) {
      signingKey = eligible.find((key) => matches(key) && isDelegate(key)) ?? null;
    }
  }
  return { eligible, signingKey };
}
var cleanName = (name) => name.replace(/\0/g, "").trim();
function returnedXp(data) {
  const buffer = data?.data?.[1] === "base64" ? Buffer.from(data.data[0], "base64") : null;
  if (data?.programId !== s || buffer?.length !== 8) {
    throw new Error("The program did not return a Building XP amount.");
  }
  return buffer.readBigUInt64LE();
}
function settlementMessage(instruction, signer2, lifetime) {
  const amount = Buffer.alloc(5);
  amount[0] = 2;
  amount.writeUInt32LE(4e5, 1);
  return appendTransactionMessageInstructions([
    { programAddress: COMPUTE_BUDGET, data: amount },
    instruction
  ], setTransactionMessageLifetimeUsingBlockhash(
    lifetime,
    setTransactionMessageFeePayerSigner(signer2, createTransactionMessage({ version: 0 }))
  ));
}
function decodeStructure(data) {
  return readOwned(data, s, N1, "Claim Stake");
}
function simulationMessage(value) {
  const programError = value.logs?.find((line) => line.includes("StarFrameError:"));
  return programError?.split("StarFrameError: ")[1] ?? "SAGE rejected the settlement simulation.";
}
function createChain(signer2, role2 = "delegate") {
  const rpc = rpcClient();
  const staticAccounts = Promise.all([
    pda("CurrencyConfig", addressBytes(GAME)),
    pda("XpBudgetConfig", addressBytes(GAME)),
    pda("RentPtrCatalog", addressBytes(GAME)),
    Promise.all(Array.from({ length: 6 }, (_2, kind) => pda("selected-reference", PTR_REFERENCE_RELEASE, new Uint8Array([kind]))))
  ]);
  async function getContext(input, minContextSlot) {
    const profileAddress = address(input);
    const [currencyCache, xpBudgetConfig, rentCatalog, references] = await staticAccounts;
    const character = await pda("Character", addressBytes(profileAddress), addressBytes(GAME));
    const budget = await pda("CareerXpBudget", addressBytes(GAME), addressBytes(character));
    const { context, value } = await rpc.getMultipleAccounts(
      [profileAddress, character, budget, CLOCK, rentCatalog],
      { ...ACCOUNT_CONFIG, minContextSlot }
    ).send();
    const profile = readOwned(value[0], I, Lt, "Player profile");
    const player = readOwned(value[1], s, w1, "Profile character");
    if (player.playerProfile !== profileAddress || player.gameId !== GAME) throw new Error("This profile does not belong to the active C4 PTR game.");
    const allowances = value[2] ? readOwned(value[2], s, s1, "XP budget") : null;
    const now = bytes(value[3]).readBigInt64LE(32);
    const { eligible, signingKey } = chooseKeys(profile, now, signer2, role2);
    return {
      profileAddress,
      character,
      budget,
      currencyCache,
      xpBudgetConfig,
      rentCatalog,
      rentCatalogExists: Boolean(value[4]),
      references,
      now,
      allowances,
      eligible,
      signingKey,
      xp: player.xpInfo.building.earned,
      level: player.xpInfo.building.level,
      slot: context.slot
    };
  }
  async function previewSigner(context) {
    const keys = [...new Map(context.eligible.map((key) => [key.key, key])).values()];
    if (!keys.length) return null;
    const { value } = await rpc.getMultipleAccounts(keys.map((key) => key.key).slice(0, 100), {
      ...ACCOUNT_CONFIG,
      dataSlice: { offset: 0n, length: 0n },
      minContextSlot: context.slot
    }).send();
    return keys.find((_2, index) => value[index]?.lamports >= BASE_FEE) ?? null;
  }
  async function listStructures(context) {
    const result = await rpc.getProgramAccounts(s, {
      ...ACCOUNT_CONFIG,
      minContextSlot: context.slot,
      filters: [
        { memcmp: { offset: 0n, bytes: stakeDiscriminator, encoding: "base58" } },
        { memcmp: { offset: 9n, bytes: context.profileAddress, encoding: "base58" } },
        { memcmp: { offset: 41n, bytes: GAME, encoding: "base58" } }
      ]
    }).send();
    return result.map(({ pubkey, account }) => ({ id: pubkey, stake: decodeStructure(account) }));
  }
  async function locations(structures, slot) {
    const bodyAddresses = [...new Set(structures.map(({ stake }) => stake.celestialBodyId))];
    async function readLocations(addresses, decoder, label) {
      const result = /* @__PURE__ */ new Map();
      for (let start = 0; start < addresses.length; start += 100) {
        const batch = addresses.slice(start, start + 100);
        const { value } = await rpc.getMultipleAccounts(batch, { ...ACCOUNT_CONFIG, minContextSlot: slot }).send();
        for (const [index, account] of value.entries()) {
          if (account) result.set(batch[index], readOwned(account, s, decoder, label));
        }
      }
      return result;
    }
    const bodies = await readLocations(bodyAddresses, h1, "Celestial body");
    const systems = await readLocations([...new Set([...bodies.values()].map((body) => body.system))], $v, "Star system");
    return (id) => {
      const body = bodies.get(id);
      if (!body) return { location: "Unknown planet", systemName: "" };
      return { location: cleanName(body.name), systemName: cleanName(systems.get(body.system)?.name ?? ""), system: body.system };
    };
  }
  async function preview(context, { id, stake, system }, key, minimum) {
    if (context.rentCatalogExists) throw new Error("This deployment uses a rent catalog. Its settlement path requires an app update.");
    if (!system) throw new Error("The Claim Stake\u2019s star system could not be resolved.");
    const [starbasePlayer, rentAuthority] = await Promise.all([
      pda("StarbasePlayer", addressBytes(system), addressBytes(context.character)),
      pda("RentSettleAuth", addressBytes(id))
    ]);
    const { value: rent } = await rpc.getAccountInfo(rentAuthority, {
      ...ACCOUNT_CONFIG,
      minContextSlot: context.slot,
      dataSlice: { offset: 0n, length: 0n }
    }).send();
    if (rent) throw new Error("This Claim Stake uses a rent settlement account that requires an app update.");
    const accountSigner = signer2?.address === key.key ? signer2 : createNoopSigner(key.key);
    const instruction = await xge({
      game: GAME,
      profileValidationSigner: accountSigner,
      profileValidationProfile: context.profileAddress,
      character: context.character,
      claimStakeInstance: id,
      systemAndStarbasePlayerSystem: system,
      systemAndStarbasePlayerStarbasePlayer: starbasePlayer,
      celestialBody: stake.celestialBodyId,
      currencyCache: context.currencyCache,
      xpBudget: context.budget,
      xpBudgetConfig: context.xpBudgetConfig,
      rentCatalog: context.rentCatalog,
      rentAuthority,
      keyIndex: key.index,
      rentHints: [0, 0, 0],
      rentPages: context.references
    });
    const latest2 = await rpc.getLatestBlockhash({ commitment: "confirmed", minContextSlot: context.slot }).send();
    const message = settlementMessage(instruction, accountSigner, latest2.value);
    const unsigned = getBase64EncodedWireTransaction(compileTransaction(message));
    const { context: simulationContext, value } = await rpc.simulateTransaction(unsigned, {
      ...ACCOUNT_CONFIG,
      sigVerify: false,
      minContextSlot: latest2.context.slot,
      accounts: { encoding: "base64", addresses: [id, context.character] }
    }).send();
    if (value.err) throw new Error(simulationMessage(value));
    const credit = returnedXp(value.returnData);
    const after = decodeStructure(value.accounts?.[0]);
    const simulatedXp = readOwned(value.accounts?.[1], s, w1, "Simulated character").xpInfo.building.earned;
    const estimate = expectedXp(stake.operationalXp, after.operationalXp.through);
    const status = settlementStatus({ estimate, credit, minXp: minimum, activeAfter: after.state.__kind === "Active" });
    return {
      estimate,
      credit,
      status,
      fee: value.fee ?? null,
      rent: stake.rentBalance - after.rentBalance,
      instruction,
      lifetime: latest2.value,
      simulationSlot: simulationContext.slot,
      simulatedXp
    };
  }
  async function check(input, minXp) {
    const context = await getContext(input);
    const [structures, key] = await Promise.all([listStructures(context), previewSigner(context)]);
    const locate = await locations(structures, context.slot);
    const rows = structures.map(({ id, stake }) => ({
      id,
      stake,
      ...locate(stake.celestialBodyId),
      state: stake.state.__kind,
      dailyXp: stake.state.__kind === "Active" ? stake.operationalXp.nanoSixthsPerSecond * 86400n / WORK_PER_XP : 0n,
      estimate: stake.state.__kind === "Active" ? expectedXp(stake.operationalXp, context.now) : null,
      credit: null,
      rent: null,
      status: stake.state.__kind === "Active" ? "Awaiting preview" : stake.state.__kind
    })).sort((a, b2) => a.location.localeCompare(b2.location) || a.id.localeCompare(b2.id));
    let next = 0;
    await Promise.all(Array.from({ length: Math.min(rows.length, 3) }, async () => {
      while (next < rows.length) {
        const row = rows[next++];
        if (row.state !== "Active") continue;
        if (!key) {
          row.status = "Preview wallet unavailable";
          continue;
        }
        if (!context.allowances) {
          row.status = "XP budget unavailable";
          continue;
        }
        try {
          const result = await preview(context, row, key, BigInt(minXp));
          Object.assign(row, { estimate: result.estimate, credit: result.credit, rent: result.rent, status: result.status });
        } catch (error) {
          row.status = "Preview unavailable";
          row.detail = error.message;
        }
      }
    }));
    const dto = {
      profile: context.profileAddress,
      xp: context.xp,
      level: context.level,
      sharedXP: context.allowances?.sharedMilli ?? null,
      checkedAt: Number(context.now) * 1e3,
      signerReady: Boolean(context.signingKey),
      rows: rows.map(({ stake, system, ...row }) => row)
    };
    return { dto, context, rows };
  }
  async function prepareSettlement(input, row, minimum) {
    const context = await getContext(input);
    if (!context.signingKey || !context.allowances) throw new Error("Settlement requires an authorized wallet and an XP budget on the selected profile.");
    const { value: raw } = await rpc.getAccountInfo(row.id, { ...ACCOUNT_CONFIG, minContextSlot: context.slot }).send();
    const stake = decodeStructure(raw);
    if (stake.owner !== input || stake.gameId !== GAME || stake.state.__kind !== "Active" || stake.celestialBodyId !== row.stake.celestialBodyId) return null;
    const result = await preview(context, { ...row, stake }, context.signingKey, BigInt(minimum));
    if (result.status !== "Ready" || result.fee === null || result.fee > MAX_FEE || result.rent < 0n || result.simulatedXp - context.xp !== result.credit) return null;
    const tx = await signTransactionMessageWithSigners(settlementMessage(result.instruction, signer2, result.lifetime));
    return {
      signature: getSignatureFromTransaction(tx),
      wire: getBase64EncodedWireTransaction(tx),
      expiry: result.lifetime.lastValidBlockHeight,
      slot: result.simulationSlot,
      credit: result.credit
    };
  }
  function submit(prepared) {
    return rpc.sendTransaction(prepared.wire, {
      encoding: "base64",
      preflightCommitment: "confirmed",
      skipPreflight: false,
      maxRetries: 0n,
      minContextSlot: prepared.slot
    }).send();
  }
  async function receipt({ signature, expiry }) {
    const { value: [status] } = await rpc.getSignatureStatuses([signature], { searchTransactionHistory: true }).send();
    if (status?.confirmationStatus === "confirmed" || status?.confirmationStatus === "finalized") {
      if (status.err) return { kind: "failed" };
      const tx = await rpc.getTransaction(signature, { commitment: "confirmed", maxSupportedTransactionVersion: 0, encoding: "json" }).send();
      if (!tx?.meta) return null;
      let credit = null;
      try {
        credit = returnedXp(tx.meta.returnData);
      } catch {
      }
      return { kind: "confirmed", credit };
    }
    const height = await rpc.getBlockHeight({ commitment: "finalized" }).send();
    return !status && height > BigInt(expiry) ? { kind: "expired" } : null;
  }
  return { check, prepareSettlement, submit, receipt };
}

// wallet.mjs
init_define_BUNDLED_UI();
import { createInterface } from "node:readline/promises";
import { Writable } from "node:stream";

// node_modules/@scure/bip39/esm/index.js
init_define_BUNDLED_UI();

// node_modules/@noble/hashes/esm/pbkdf2.js
init_define_BUNDLED_UI();

// node_modules/@noble/hashes/esm/hmac.js
init_define_BUNDLED_UI();

// node_modules/@noble/hashes/esm/utils.js
init_define_BUNDLED_UI();
function isBytes(a) {
  return a instanceof Uint8Array || ArrayBuffer.isView(a) && a.constructor.name === "Uint8Array";
}
function anumber(n) {
  if (!Number.isSafeInteger(n) || n < 0)
    throw new Error("positive integer expected, got " + n);
}
function abytes(b2, ...lengths) {
  if (!isBytes(b2))
    throw new Error("Uint8Array expected");
  if (lengths.length > 0 && !lengths.includes(b2.length))
    throw new Error("Uint8Array expected of length " + lengths + ", got length=" + b2.length);
}
function ahash(h3) {
  if (typeof h3 !== "function" || typeof h3.create !== "function")
    throw new Error("Hash should be wrapped by utils.createHasher");
  anumber(h3.outputLen);
  anumber(h3.blockLen);
}
function aexists(instance, checkFinished = true) {
  if (instance.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (checkFinished && instance.finished)
    throw new Error("Hash#digest() has already been called");
}
function aoutput(out, instance) {
  abytes(out);
  const min = instance.outputLen;
  if (out.length < min) {
    throw new Error("digestInto() expects output buffer of length at least " + min);
  }
}
function clean(...arrays) {
  for (let i2 = 0; i2 < arrays.length; i2++) {
    arrays[i2].fill(0);
  }
}
function createView(arr) {
  return new DataView(arr.buffer, arr.byteOffset, arr.byteLength);
}
function rotr(word, shift) {
  return word << 32 - shift | word >>> shift;
}
function utf8ToBytes(str) {
  if (typeof str !== "string")
    throw new Error("string expected");
  return new Uint8Array(new TextEncoder().encode(str));
}
function toBytes(data) {
  if (typeof data === "string")
    data = utf8ToBytes(data);
  abytes(data);
  return data;
}
function kdfInputToBytes(data) {
  if (typeof data === "string")
    data = utf8ToBytes(data);
  abytes(data);
  return data;
}
function checkOpts(defaults2, opts) {
  if (opts !== void 0 && {}.toString.call(opts) !== "[object Object]")
    throw new Error("options should be object or undefined");
  const merged = Object.assign(defaults2, opts);
  return merged;
}
var Hash = class {
};
function createHasher(hashCons) {
  const hashC = (msg) => hashCons().update(toBytes(msg)).digest();
  const tmp = hashCons();
  hashC.outputLen = tmp.outputLen;
  hashC.blockLen = tmp.blockLen;
  hashC.create = () => hashCons();
  return hashC;
}

// node_modules/@noble/hashes/esm/hmac.js
var HMAC = class extends Hash {
  constructor(hash, _key) {
    super();
    this.finished = false;
    this.destroyed = false;
    ahash(hash);
    const key = toBytes(_key);
    this.iHash = hash.create();
    if (typeof this.iHash.update !== "function")
      throw new Error("Expected instance of class which extends utils.Hash");
    this.blockLen = this.iHash.blockLen;
    this.outputLen = this.iHash.outputLen;
    const blockLen = this.blockLen;
    const pad = new Uint8Array(blockLen);
    pad.set(key.length > blockLen ? hash.create().update(key).digest() : key);
    for (let i2 = 0; i2 < pad.length; i2++)
      pad[i2] ^= 54;
    this.iHash.update(pad);
    this.oHash = hash.create();
    for (let i2 = 0; i2 < pad.length; i2++)
      pad[i2] ^= 54 ^ 92;
    this.oHash.update(pad);
    clean(pad);
  }
  update(buf) {
    aexists(this);
    this.iHash.update(buf);
    return this;
  }
  digestInto(out) {
    aexists(this);
    abytes(out, this.outputLen);
    this.finished = true;
    this.iHash.digestInto(out);
    this.oHash.update(out);
    this.oHash.digestInto(out);
    this.destroy();
  }
  digest() {
    const out = new Uint8Array(this.oHash.outputLen);
    this.digestInto(out);
    return out;
  }
  _cloneInto(to2) {
    to2 || (to2 = Object.create(Object.getPrototypeOf(this), {}));
    const { oHash, iHash, finished, destroyed, blockLen, outputLen } = this;
    to2 = to2;
    to2.finished = finished;
    to2.destroyed = destroyed;
    to2.blockLen = blockLen;
    to2.outputLen = outputLen;
    to2.oHash = oHash._cloneInto(to2.oHash);
    to2.iHash = iHash._cloneInto(to2.iHash);
    return to2;
  }
  clone() {
    return this._cloneInto();
  }
  destroy() {
    this.destroyed = true;
    this.oHash.destroy();
    this.iHash.destroy();
  }
};
var hmac = (hash, key, message) => new HMAC(hash, key).update(message).digest();
hmac.create = (hash, key) => new HMAC(hash, key);

// node_modules/@noble/hashes/esm/pbkdf2.js
function pbkdf2Init(hash, _password, _salt, _opts) {
  ahash(hash);
  const opts = checkOpts({ dkLen: 32, asyncTick: 10 }, _opts);
  const { c, dkLen, asyncTick } = opts;
  anumber(c);
  anumber(dkLen);
  anumber(asyncTick);
  if (c < 1)
    throw new Error("iterations (c) should be >= 1");
  const password = kdfInputToBytes(_password);
  const salt = kdfInputToBytes(_salt);
  const DK = new Uint8Array(dkLen);
  const PRF = hmac.create(hash, password);
  const PRFSalt = PRF._cloneInto().update(salt);
  return { c, dkLen, asyncTick, DK, PRF, PRFSalt };
}
function pbkdf2Output(PRF, PRFSalt, DK, prfW, u2) {
  PRF.destroy();
  PRFSalt.destroy();
  if (prfW)
    prfW.destroy();
  clean(u2);
  return DK;
}
function pbkdf2(hash, password, salt, opts) {
  const { c, dkLen, DK, PRF, PRFSalt } = pbkdf2Init(hash, password, salt, opts);
  let prfW;
  const arr = new Uint8Array(4);
  const view = createView(arr);
  const u2 = new Uint8Array(PRF.outputLen);
  for (let ti2 = 1, pos = 0; pos < dkLen; ti2++, pos += PRF.outputLen) {
    const Ti = DK.subarray(pos, pos + PRF.outputLen);
    view.setInt32(0, ti2, false);
    (prfW = PRFSalt._cloneInto(prfW)).update(arr).digestInto(u2);
    Ti.set(u2.subarray(0, Ti.length));
    for (let ui = 1; ui < c; ui++) {
      PRF._cloneInto(prfW).update(u2).digestInto(u2);
      for (let i2 = 0; i2 < Ti.length; i2++)
        Ti[i2] ^= u2[i2];
    }
  }
  return pbkdf2Output(PRF, PRFSalt, DK, prfW, u2);
}

// node_modules/@noble/hashes/esm/sha2.js
init_define_BUNDLED_UI();

// node_modules/@noble/hashes/esm/_md.js
init_define_BUNDLED_UI();
function setBigUint64(view, byteOffset, value, isLE) {
  if (typeof view.setBigUint64 === "function")
    return view.setBigUint64(byteOffset, value, isLE);
  const _32n4 = BigInt(32);
  const _u32_max = BigInt(4294967295);
  const wh2 = Number(value >> _32n4 & _u32_max);
  const wl2 = Number(value & _u32_max);
  const h3 = isLE ? 4 : 0;
  const l3 = isLE ? 0 : 4;
  view.setUint32(byteOffset + h3, wh2, isLE);
  view.setUint32(byteOffset + l3, wl2, isLE);
}
function Chi(a, b2, c) {
  return a & b2 ^ ~a & c;
}
function Maj(a, b2, c) {
  return a & b2 ^ a & c ^ b2 & c;
}
var HashMD = class extends Hash {
  constructor(blockLen, outputLen, padOffset, isLE) {
    super();
    this.finished = false;
    this.length = 0;
    this.pos = 0;
    this.destroyed = false;
    this.blockLen = blockLen;
    this.outputLen = outputLen;
    this.padOffset = padOffset;
    this.isLE = isLE;
    this.buffer = new Uint8Array(blockLen);
    this.view = createView(this.buffer);
  }
  update(data) {
    aexists(this);
    data = toBytes(data);
    abytes(data);
    const { view, buffer, blockLen } = this;
    const len = data.length;
    for (let pos = 0; pos < len; ) {
      const take = Math.min(blockLen - this.pos, len - pos);
      if (take === blockLen) {
        const dataView = createView(data);
        for (; blockLen <= len - pos; pos += blockLen)
          this.process(dataView, pos);
        continue;
      }
      buffer.set(data.subarray(pos, pos + take), this.pos);
      this.pos += take;
      pos += take;
      if (this.pos === blockLen) {
        this.process(view, 0);
        this.pos = 0;
      }
    }
    this.length += data.length;
    this.roundClean();
    return this;
  }
  digestInto(out) {
    aexists(this);
    aoutput(out, this);
    this.finished = true;
    const { buffer, view, blockLen, isLE } = this;
    let { pos } = this;
    buffer[pos++] = 128;
    clean(this.buffer.subarray(pos));
    if (this.padOffset > blockLen - pos) {
      this.process(view, 0);
      pos = 0;
    }
    for (let i2 = pos; i2 < blockLen; i2++)
      buffer[i2] = 0;
    setBigUint64(view, blockLen - 8, BigInt(this.length * 8), isLE);
    this.process(view, 0);
    const oview = createView(out);
    const len = this.outputLen;
    if (len % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const outLen = len / 4;
    const state = this.get();
    if (outLen > state.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let i2 = 0; i2 < outLen; i2++)
      oview.setUint32(4 * i2, state[i2], isLE);
  }
  digest() {
    const { buffer, outputLen } = this;
    this.digestInto(buffer);
    const res = buffer.slice(0, outputLen);
    this.destroy();
    return res;
  }
  _cloneInto(to2) {
    to2 || (to2 = new this.constructor());
    to2.set(...this.get());
    const { blockLen, buffer, length, finished, destroyed, pos } = this;
    to2.destroyed = destroyed;
    to2.finished = finished;
    to2.length = length;
    to2.pos = pos;
    if (length % blockLen)
      to2.buffer.set(buffer);
    return to2;
  }
  clone() {
    return this._cloneInto();
  }
};
var SHA256_IV = /* @__PURE__ */ Uint32Array.from([
  1779033703,
  3144134277,
  1013904242,
  2773480762,
  1359893119,
  2600822924,
  528734635,
  1541459225
]);
var SHA512_IV = /* @__PURE__ */ Uint32Array.from([
  1779033703,
  4089235720,
  3144134277,
  2227873595,
  1013904242,
  4271175723,
  2773480762,
  1595750129,
  1359893119,
  2917565137,
  2600822924,
  725511199,
  528734635,
  4215389547,
  1541459225,
  327033209
]);

// node_modules/@noble/hashes/esm/_u64.js
init_define_BUNDLED_UI();
var U32_MASK64 = /* @__PURE__ */ BigInt(2 ** 32 - 1);
var _32n = /* @__PURE__ */ BigInt(32);
function fromBig(n, le = false) {
  if (le)
    return { h: Number(n & U32_MASK64), l: Number(n >> _32n & U32_MASK64) };
  return { h: Number(n >> _32n & U32_MASK64) | 0, l: Number(n & U32_MASK64) | 0 };
}
function split(lst, le = false) {
  const len = lst.length;
  let Ah = new Uint32Array(len);
  let Al2 = new Uint32Array(len);
  for (let i2 = 0; i2 < len; i2++) {
    const { h: h3, l: l3 } = fromBig(lst[i2], le);
    [Ah[i2], Al2[i2]] = [h3, l3];
  }
  return [Ah, Al2];
}
var shrSH = (h3, _l, s2) => h3 >>> s2;
var shrSL = (h3, l3, s2) => h3 << 32 - s2 | l3 >>> s2;
var rotrSH = (h3, l3, s2) => h3 >>> s2 | l3 << 32 - s2;
var rotrSL = (h3, l3, s2) => h3 << 32 - s2 | l3 >>> s2;
var rotrBH = (h3, l3, s2) => h3 << 64 - s2 | l3 >>> s2 - 32;
var rotrBL = (h3, l3, s2) => h3 >>> s2 - 32 | l3 << 64 - s2;
function add(Ah, Al2, Bh, Bl2) {
  const l3 = (Al2 >>> 0) + (Bl2 >>> 0);
  return { h: Ah + Bh + (l3 / 2 ** 32 | 0) | 0, l: l3 | 0 };
}
var add3L = (Al2, Bl2, Cl2) => (Al2 >>> 0) + (Bl2 >>> 0) + (Cl2 >>> 0);
var add3H = (low, Ah, Bh, Ch2) => Ah + Bh + Ch2 + (low / 2 ** 32 | 0) | 0;
var add4L = (Al2, Bl2, Cl2, Dl2) => (Al2 >>> 0) + (Bl2 >>> 0) + (Cl2 >>> 0) + (Dl2 >>> 0);
var add4H = (low, Ah, Bh, Ch2, Dh2) => Ah + Bh + Ch2 + Dh2 + (low / 2 ** 32 | 0) | 0;
var add5L = (Al2, Bl2, Cl2, Dl2, El2) => (Al2 >>> 0) + (Bl2 >>> 0) + (Cl2 >>> 0) + (Dl2 >>> 0) + (El2 >>> 0);
var add5H = (low, Ah, Bh, Ch2, Dh2, Eh) => Ah + Bh + Ch2 + Dh2 + Eh + (low / 2 ** 32 | 0) | 0;

// node_modules/@noble/hashes/esm/sha2.js
var SHA256_K = /* @__PURE__ */ Uint32Array.from([
  1116352408,
  1899447441,
  3049323471,
  3921009573,
  961987163,
  1508970993,
  2453635748,
  2870763221,
  3624381080,
  310598401,
  607225278,
  1426881987,
  1925078388,
  2162078206,
  2614888103,
  3248222580,
  3835390401,
  4022224774,
  264347078,
  604807628,
  770255983,
  1249150122,
  1555081692,
  1996064986,
  2554220882,
  2821834349,
  2952996808,
  3210313671,
  3336571891,
  3584528711,
  113926993,
  338241895,
  666307205,
  773529912,
  1294757372,
  1396182291,
  1695183700,
  1986661051,
  2177026350,
  2456956037,
  2730485921,
  2820302411,
  3259730800,
  3345764771,
  3516065817,
  3600352804,
  4094571909,
  275423344,
  430227734,
  506948616,
  659060556,
  883997877,
  958139571,
  1322822218,
  1537002063,
  1747873779,
  1955562222,
  2024104815,
  2227730452,
  2361852424,
  2428436474,
  2756734187,
  3204031479,
  3329325298
]);
var SHA256_W = /* @__PURE__ */ new Uint32Array(64);
var SHA256 = class extends HashMD {
  constructor(outputLen = 32) {
    super(64, outputLen, 8, false);
    this.A = SHA256_IV[0] | 0;
    this.B = SHA256_IV[1] | 0;
    this.C = SHA256_IV[2] | 0;
    this.D = SHA256_IV[3] | 0;
    this.E = SHA256_IV[4] | 0;
    this.F = SHA256_IV[5] | 0;
    this.G = SHA256_IV[6] | 0;
    this.H = SHA256_IV[7] | 0;
  }
  get() {
    const { A: A2, B: B3, C: C3, D: D10, E, F: F9, G: G2, H } = this;
    return [A2, B3, C3, D10, E, F9, G2, H];
  }
  // prettier-ignore
  set(A2, B3, C3, D10, E, F9, G2, H) {
    this.A = A2 | 0;
    this.B = B3 | 0;
    this.C = C3 | 0;
    this.D = D10 | 0;
    this.E = E | 0;
    this.F = F9 | 0;
    this.G = G2 | 0;
    this.H = H | 0;
  }
  process(view, offset) {
    for (let i2 = 0; i2 < 16; i2++, offset += 4)
      SHA256_W[i2] = view.getUint32(offset, false);
    for (let i2 = 16; i2 < 64; i2++) {
      const W15 = SHA256_W[i2 - 15];
      const W2 = SHA256_W[i2 - 2];
      const s0 = rotr(W15, 7) ^ rotr(W15, 18) ^ W15 >>> 3;
      const s12 = rotr(W2, 17) ^ rotr(W2, 19) ^ W2 >>> 10;
      SHA256_W[i2] = s12 + SHA256_W[i2 - 7] + s0 + SHA256_W[i2 - 16] | 0;
    }
    let { A: A2, B: B3, C: C3, D: D10, E, F: F9, G: G2, H } = this;
    for (let i2 = 0; i2 < 64; i2++) {
      const sigma1 = rotr(E, 6) ^ rotr(E, 11) ^ rotr(E, 25);
      const T1 = H + sigma1 + Chi(E, F9, G2) + SHA256_K[i2] + SHA256_W[i2] | 0;
      const sigma0 = rotr(A2, 2) ^ rotr(A2, 13) ^ rotr(A2, 22);
      const T22 = sigma0 + Maj(A2, B3, C3) | 0;
      H = G2;
      G2 = F9;
      F9 = E;
      E = D10 + T1 | 0;
      D10 = C3;
      C3 = B3;
      B3 = A2;
      A2 = T1 + T22 | 0;
    }
    A2 = A2 + this.A | 0;
    B3 = B3 + this.B | 0;
    C3 = C3 + this.C | 0;
    D10 = D10 + this.D | 0;
    E = E + this.E | 0;
    F9 = F9 + this.F | 0;
    G2 = G2 + this.G | 0;
    H = H + this.H | 0;
    this.set(A2, B3, C3, D10, E, F9, G2, H);
  }
  roundClean() {
    clean(SHA256_W);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0);
    clean(this.buffer);
  }
};
var K512 = /* @__PURE__ */ (() => split([
  "0x428a2f98d728ae22",
  "0x7137449123ef65cd",
  "0xb5c0fbcfec4d3b2f",
  "0xe9b5dba58189dbbc",
  "0x3956c25bf348b538",
  "0x59f111f1b605d019",
  "0x923f82a4af194f9b",
  "0xab1c5ed5da6d8118",
  "0xd807aa98a3030242",
  "0x12835b0145706fbe",
  "0x243185be4ee4b28c",
  "0x550c7dc3d5ffb4e2",
  "0x72be5d74f27b896f",
  "0x80deb1fe3b1696b1",
  "0x9bdc06a725c71235",
  "0xc19bf174cf692694",
  "0xe49b69c19ef14ad2",
  "0xefbe4786384f25e3",
  "0x0fc19dc68b8cd5b5",
  "0x240ca1cc77ac9c65",
  "0x2de92c6f592b0275",
  "0x4a7484aa6ea6e483",
  "0x5cb0a9dcbd41fbd4",
  "0x76f988da831153b5",
  "0x983e5152ee66dfab",
  "0xa831c66d2db43210",
  "0xb00327c898fb213f",
  "0xbf597fc7beef0ee4",
  "0xc6e00bf33da88fc2",
  "0xd5a79147930aa725",
  "0x06ca6351e003826f",
  "0x142929670a0e6e70",
  "0x27b70a8546d22ffc",
  "0x2e1b21385c26c926",
  "0x4d2c6dfc5ac42aed",
  "0x53380d139d95b3df",
  "0x650a73548baf63de",
  "0x766a0abb3c77b2a8",
  "0x81c2c92e47edaee6",
  "0x92722c851482353b",
  "0xa2bfe8a14cf10364",
  "0xa81a664bbc423001",
  "0xc24b8b70d0f89791",
  "0xc76c51a30654be30",
  "0xd192e819d6ef5218",
  "0xd69906245565a910",
  "0xf40e35855771202a",
  "0x106aa07032bbd1b8",
  "0x19a4c116b8d2d0c8",
  "0x1e376c085141ab53",
  "0x2748774cdf8eeb99",
  "0x34b0bcb5e19b48a8",
  "0x391c0cb3c5c95a63",
  "0x4ed8aa4ae3418acb",
  "0x5b9cca4f7763e373",
  "0x682e6ff3d6b2b8a3",
  "0x748f82ee5defb2fc",
  "0x78a5636f43172f60",
  "0x84c87814a1f0ab72",
  "0x8cc702081a6439ec",
  "0x90befffa23631e28",
  "0xa4506cebde82bde9",
  "0xbef9a3f7b2c67915",
  "0xc67178f2e372532b",
  "0xca273eceea26619c",
  "0xd186b8c721c0c207",
  "0xeada7dd6cde0eb1e",
  "0xf57d4f7fee6ed178",
  "0x06f067aa72176fba",
  "0x0a637dc5a2c898a6",
  "0x113f9804bef90dae",
  "0x1b710b35131c471b",
  "0x28db77f523047d84",
  "0x32caab7b40c72493",
  "0x3c9ebe0a15c9bebc",
  "0x431d67c49c100d4c",
  "0x4cc5d4becb3e42b6",
  "0x597f299cfc657e2a",
  "0x5fcb6fab3ad6faec",
  "0x6c44198c4a475817"
].map((n) => BigInt(n))))();
var SHA512_Kh = /* @__PURE__ */ (() => K512[0])();
var SHA512_Kl = /* @__PURE__ */ (() => K512[1])();
var SHA512_W_H = /* @__PURE__ */ new Uint32Array(80);
var SHA512_W_L = /* @__PURE__ */ new Uint32Array(80);
var SHA512 = class extends HashMD {
  constructor(outputLen = 64) {
    super(128, outputLen, 16, false);
    this.Ah = SHA512_IV[0] | 0;
    this.Al = SHA512_IV[1] | 0;
    this.Bh = SHA512_IV[2] | 0;
    this.Bl = SHA512_IV[3] | 0;
    this.Ch = SHA512_IV[4] | 0;
    this.Cl = SHA512_IV[5] | 0;
    this.Dh = SHA512_IV[6] | 0;
    this.Dl = SHA512_IV[7] | 0;
    this.Eh = SHA512_IV[8] | 0;
    this.El = SHA512_IV[9] | 0;
    this.Fh = SHA512_IV[10] | 0;
    this.Fl = SHA512_IV[11] | 0;
    this.Gh = SHA512_IV[12] | 0;
    this.Gl = SHA512_IV[13] | 0;
    this.Hh = SHA512_IV[14] | 0;
    this.Hl = SHA512_IV[15] | 0;
  }
  // prettier-ignore
  get() {
    const { Ah, Al: Al2, Bh, Bl: Bl2, Ch: Ch2, Cl: Cl2, Dh: Dh2, Dl: Dl2, Eh, El: El2, Fh, Fl: Fl2, Gh, Gl, Hh: Hh2, Hl: Hl2 } = this;
    return [Ah, Al2, Bh, Bl2, Ch2, Cl2, Dh2, Dl2, Eh, El2, Fh, Fl2, Gh, Gl, Hh2, Hl2];
  }
  // prettier-ignore
  set(Ah, Al2, Bh, Bl2, Ch2, Cl2, Dh2, Dl2, Eh, El2, Fh, Fl2, Gh, Gl, Hh2, Hl2) {
    this.Ah = Ah | 0;
    this.Al = Al2 | 0;
    this.Bh = Bh | 0;
    this.Bl = Bl2 | 0;
    this.Ch = Ch2 | 0;
    this.Cl = Cl2 | 0;
    this.Dh = Dh2 | 0;
    this.Dl = Dl2 | 0;
    this.Eh = Eh | 0;
    this.El = El2 | 0;
    this.Fh = Fh | 0;
    this.Fl = Fl2 | 0;
    this.Gh = Gh | 0;
    this.Gl = Gl | 0;
    this.Hh = Hh2 | 0;
    this.Hl = Hl2 | 0;
  }
  process(view, offset) {
    for (let i2 = 0; i2 < 16; i2++, offset += 4) {
      SHA512_W_H[i2] = view.getUint32(offset);
      SHA512_W_L[i2] = view.getUint32(offset += 4);
    }
    for (let i2 = 16; i2 < 80; i2++) {
      const W15h = SHA512_W_H[i2 - 15] | 0;
      const W15l = SHA512_W_L[i2 - 15] | 0;
      const s0h = rotrSH(W15h, W15l, 1) ^ rotrSH(W15h, W15l, 8) ^ shrSH(W15h, W15l, 7);
      const s0l = rotrSL(W15h, W15l, 1) ^ rotrSL(W15h, W15l, 8) ^ shrSL(W15h, W15l, 7);
      const W2h = SHA512_W_H[i2 - 2] | 0;
      const W2l = SHA512_W_L[i2 - 2] | 0;
      const s1h = rotrSH(W2h, W2l, 19) ^ rotrBH(W2h, W2l, 61) ^ shrSH(W2h, W2l, 6);
      const s1l = rotrSL(W2h, W2l, 19) ^ rotrBL(W2h, W2l, 61) ^ shrSL(W2h, W2l, 6);
      const SUMl = add4L(s0l, s1l, SHA512_W_L[i2 - 7], SHA512_W_L[i2 - 16]);
      const SUMh = add4H(SUMl, s0h, s1h, SHA512_W_H[i2 - 7], SHA512_W_H[i2 - 16]);
      SHA512_W_H[i2] = SUMh | 0;
      SHA512_W_L[i2] = SUMl | 0;
    }
    let { Ah, Al: Al2, Bh, Bl: Bl2, Ch: Ch2, Cl: Cl2, Dh: Dh2, Dl: Dl2, Eh, El: El2, Fh, Fl: Fl2, Gh, Gl, Hh: Hh2, Hl: Hl2 } = this;
    for (let i2 = 0; i2 < 80; i2++) {
      const sigma1h = rotrSH(Eh, El2, 14) ^ rotrSH(Eh, El2, 18) ^ rotrBH(Eh, El2, 41);
      const sigma1l = rotrSL(Eh, El2, 14) ^ rotrSL(Eh, El2, 18) ^ rotrBL(Eh, El2, 41);
      const CHIh = Eh & Fh ^ ~Eh & Gh;
      const CHIl = El2 & Fl2 ^ ~El2 & Gl;
      const T1ll = add5L(Hl2, sigma1l, CHIl, SHA512_Kl[i2], SHA512_W_L[i2]);
      const T1h = add5H(T1ll, Hh2, sigma1h, CHIh, SHA512_Kh[i2], SHA512_W_H[i2]);
      const T1l = T1ll | 0;
      const sigma0h = rotrSH(Ah, Al2, 28) ^ rotrBH(Ah, Al2, 34) ^ rotrBH(Ah, Al2, 39);
      const sigma0l = rotrSL(Ah, Al2, 28) ^ rotrBL(Ah, Al2, 34) ^ rotrBL(Ah, Al2, 39);
      const MAJh = Ah & Bh ^ Ah & Ch2 ^ Bh & Ch2;
      const MAJl = Al2 & Bl2 ^ Al2 & Cl2 ^ Bl2 & Cl2;
      Hh2 = Gh | 0;
      Hl2 = Gl | 0;
      Gh = Fh | 0;
      Gl = Fl2 | 0;
      Fh = Eh | 0;
      Fl2 = El2 | 0;
      ({ h: Eh, l: El2 } = add(Dh2 | 0, Dl2 | 0, T1h | 0, T1l | 0));
      Dh2 = Ch2 | 0;
      Dl2 = Cl2 | 0;
      Ch2 = Bh | 0;
      Cl2 = Bl2 | 0;
      Bh = Ah | 0;
      Bl2 = Al2 | 0;
      const All = add3L(T1l, sigma0l, MAJl);
      Ah = add3H(All, T1h, sigma0h, MAJh);
      Al2 = All | 0;
    }
    ({ h: Ah, l: Al2 } = add(this.Ah | 0, this.Al | 0, Ah | 0, Al2 | 0));
    ({ h: Bh, l: Bl2 } = add(this.Bh | 0, this.Bl | 0, Bh | 0, Bl2 | 0));
    ({ h: Ch2, l: Cl2 } = add(this.Ch | 0, this.Cl | 0, Ch2 | 0, Cl2 | 0));
    ({ h: Dh2, l: Dl2 } = add(this.Dh | 0, this.Dl | 0, Dh2 | 0, Dl2 | 0));
    ({ h: Eh, l: El2 } = add(this.Eh | 0, this.El | 0, Eh | 0, El2 | 0));
    ({ h: Fh, l: Fl2 } = add(this.Fh | 0, this.Fl | 0, Fh | 0, Fl2 | 0));
    ({ h: Gh, l: Gl } = add(this.Gh | 0, this.Gl | 0, Gh | 0, Gl | 0));
    ({ h: Hh2, l: Hl2 } = add(this.Hh | 0, this.Hl | 0, Hh2 | 0, Hl2 | 0));
    this.set(Ah, Al2, Bh, Bl2, Ch2, Cl2, Dh2, Dl2, Eh, El2, Fh, Fl2, Gh, Gl, Hh2, Hl2);
  }
  roundClean() {
    clean(SHA512_W_H, SHA512_W_L);
  }
  destroy() {
    clean(this.buffer);
    this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
};
var sha256 = /* @__PURE__ */ createHasher(() => new SHA256());
var sha512 = /* @__PURE__ */ createHasher(() => new SHA512());

// node_modules/@scure/base/lib/esm/index.js
init_define_BUNDLED_UI();
function isBytes2(a) {
  return a instanceof Uint8Array || ArrayBuffer.isView(a) && a.constructor.name === "Uint8Array";
}
function isArrayOf(isString, arr) {
  if (!Array.isArray(arr))
    return false;
  if (arr.length === 0)
    return true;
  if (isString) {
    return arr.every((item) => typeof item === "string");
  } else {
    return arr.every((item) => Number.isSafeInteger(item));
  }
}
function afn(input) {
  if (typeof input !== "function")
    throw new Error("function expected");
  return true;
}
function astr(label, input) {
  if (typeof input !== "string")
    throw new Error(`${label}: string expected`);
  return true;
}
function anumber2(n) {
  if (!Number.isSafeInteger(n))
    throw new Error(`invalid integer: ${n}`);
}
function aArr(input) {
  if (!Array.isArray(input))
    throw new Error("array expected");
}
function astrArr(label, input) {
  if (!isArrayOf(true, input))
    throw new Error(`${label}: array of strings expected`);
}
function anumArr(label, input) {
  if (!isArrayOf(false, input))
    throw new Error(`${label}: array of numbers expected`);
}
// @__NO_SIDE_EFFECTS__
function chain(...args) {
  const id = (a) => a;
  const wrap = (a, b2) => (c) => a(b2(c));
  const encode = args.map((x3) => x3.encode).reduceRight(wrap, id);
  const decode = args.map((x3) => x3.decode).reduce(wrap, id);
  return { encode, decode };
}
// @__NO_SIDE_EFFECTS__
function alphabet(letters) {
  const lettersA = typeof letters === "string" ? letters.split("") : letters;
  const len = lettersA.length;
  astrArr("alphabet", lettersA);
  const indexes = new Map(lettersA.map((l3, i2) => [l3, i2]));
  return {
    encode: (digits) => {
      aArr(digits);
      return digits.map((i2) => {
        if (!Number.isSafeInteger(i2) || i2 < 0 || i2 >= len)
          throw new Error(`alphabet.encode: digit index outside alphabet "${i2}". Allowed: ${letters}`);
        return lettersA[i2];
      });
    },
    decode: (input) => {
      aArr(input);
      return input.map((letter) => {
        astr("alphabet.decode", letter);
        const i2 = indexes.get(letter);
        if (i2 === void 0)
          throw new Error(`Unknown letter: "${letter}". Allowed: ${letters}`);
        return i2;
      });
    }
  };
}
// @__NO_SIDE_EFFECTS__
function join(separator = "") {
  astr("join", separator);
  return {
    encode: (from) => {
      astrArr("join.decode", from);
      return from.join(separator);
    },
    decode: (to2) => {
      astr("join.decode", to2);
      return to2.split(separator);
    }
  };
}
// @__NO_SIDE_EFFECTS__
function padding(bits, chr = "=") {
  anumber2(bits);
  astr("padding", chr);
  return {
    encode(data) {
      astrArr("padding.encode", data);
      while (data.length * bits % 8)
        data.push(chr);
      return data;
    },
    decode(input) {
      astrArr("padding.decode", input);
      let end = input.length;
      if (end * bits % 8)
        throw new Error("padding: invalid, string should have whole number of bytes");
      for (; end > 0 && input[end - 1] === chr; end--) {
        const last = end - 1;
        const byte = last * bits;
        if (byte % 8 === 0)
          throw new Error("padding: invalid, string has too much padding");
      }
      return input.slice(0, end);
    }
  };
}
function convertRadix(data, from, to2) {
  if (from < 2)
    throw new Error(`convertRadix: invalid from=${from}, base cannot be less than 2`);
  if (to2 < 2)
    throw new Error(`convertRadix: invalid to=${to2}, base cannot be less than 2`);
  aArr(data);
  if (!data.length)
    return [];
  let pos = 0;
  const res = [];
  const digits = Array.from(data, (d3) => {
    anumber2(d3);
    if (d3 < 0 || d3 >= from)
      throw new Error(`invalid integer: ${d3}`);
    return d3;
  });
  const dlen = digits.length;
  while (true) {
    let carry = 0;
    let done = true;
    for (let i2 = pos; i2 < dlen; i2++) {
      const digit = digits[i2];
      const fromCarry = from * carry;
      const digitBase = fromCarry + digit;
      if (!Number.isSafeInteger(digitBase) || fromCarry / from !== carry || digitBase - digit !== fromCarry) {
        throw new Error("convertRadix: carry overflow");
      }
      const div = digitBase / to2;
      carry = digitBase % to2;
      const rounded = Math.floor(div);
      digits[i2] = rounded;
      if (!Number.isSafeInteger(rounded) || rounded * to2 + carry !== digitBase)
        throw new Error("convertRadix: carry overflow");
      if (!done)
        continue;
      else if (!rounded)
        pos = i2;
      else
        done = false;
    }
    res.push(carry);
    if (done)
      break;
  }
  for (let i2 = 0; i2 < data.length - 1 && data[i2] === 0; i2++)
    res.push(0);
  return res.reverse();
}
var gcd = (a, b2) => b2 === 0 ? a : gcd(b2, a % b2);
var radix2carry = /* @__NO_SIDE_EFFECTS__ */ (from, to2) => from + (to2 - gcd(from, to2));
var powers = /* @__PURE__ */ (() => {
  let res = [];
  for (let i2 = 0; i2 < 40; i2++)
    res.push(2 ** i2);
  return res;
})();
function convertRadix2(data, from, to2, padding2) {
  aArr(data);
  if (from <= 0 || from > 32)
    throw new Error(`convertRadix2: wrong from=${from}`);
  if (to2 <= 0 || to2 > 32)
    throw new Error(`convertRadix2: wrong to=${to2}`);
  if (/* @__PURE__ */ radix2carry(from, to2) > 32) {
    throw new Error(`convertRadix2: carry overflow from=${from} to=${to2} carryBits=${/* @__PURE__ */ radix2carry(from, to2)}`);
  }
  let carry = 0;
  let pos = 0;
  const max = powers[from];
  const mask = powers[to2] - 1;
  const res = [];
  for (const n of data) {
    anumber2(n);
    if (n >= max)
      throw new Error(`convertRadix2: invalid data word=${n} from=${from}`);
    carry = carry << from | n;
    if (pos + from > 32)
      throw new Error(`convertRadix2: carry overflow pos=${pos} from=${from}`);
    pos += from;
    for (; pos >= to2; pos -= to2)
      res.push((carry >> pos - to2 & mask) >>> 0);
    const pow3 = powers[pos];
    if (pow3 === void 0)
      throw new Error("invalid carry");
    carry &= pow3 - 1;
  }
  carry = carry << to2 - pos & mask;
  if (!padding2 && pos >= from)
    throw new Error("Excess padding");
  if (!padding2 && carry > 0)
    throw new Error(`Non-zero padding: ${carry}`);
  if (padding2 && pos > 0)
    res.push(carry >>> 0);
  return res;
}
// @__NO_SIDE_EFFECTS__
function radix(num) {
  anumber2(num);
  const _256 = 2 ** 8;
  return {
    encode: (bytes2) => {
      if (!isBytes2(bytes2))
        throw new Error("radix.encode input should be Uint8Array");
      return convertRadix(Array.from(bytes2), _256, num);
    },
    decode: (digits) => {
      anumArr("radix.decode", digits);
      return Uint8Array.from(convertRadix(digits, num, _256));
    }
  };
}
// @__NO_SIDE_EFFECTS__
function radix2(bits, revPadding = false) {
  anumber2(bits);
  if (bits <= 0 || bits > 32)
    throw new Error("radix2: bits should be in (0..32]");
  if (/* @__PURE__ */ radix2carry(8, bits) > 32 || /* @__PURE__ */ radix2carry(bits, 8) > 32)
    throw new Error("radix2: carry overflow");
  return {
    encode: (bytes2) => {
      if (!isBytes2(bytes2))
        throw new Error("radix2.encode input should be Uint8Array");
      return convertRadix2(Array.from(bytes2), 8, bits, !revPadding);
    },
    decode: (digits) => {
      anumArr("radix2.decode", digits);
      return Uint8Array.from(convertRadix2(digits, bits, 8, revPadding));
    }
  };
}
function checksum(len, fn2) {
  anumber2(len);
  afn(fn2);
  return {
    encode(data) {
      if (!isBytes2(data))
        throw new Error("checksum.encode: input should be Uint8Array");
      const sum = fn2(data).slice(0, len);
      const res = new Uint8Array(data.length + len);
      res.set(data);
      res.set(sum, data.length);
      return res;
    },
    decode(data) {
      if (!isBytes2(data))
        throw new Error("checksum.decode: input should be Uint8Array");
      const payload = data.slice(0, -len);
      const oldChecksum = data.slice(-len);
      const newChecksum = fn2(payload).slice(0, len);
      for (let i2 = 0; i2 < len; i2++)
        if (newChecksum[i2] !== oldChecksum[i2])
          throw new Error("Invalid checksum");
      return payload;
    }
  };
}
var utils = {
  alphabet,
  chain,
  checksum,
  convertRadix,
  convertRadix2,
  radix,
  radix2,
  join,
  padding
};

// node_modules/@scure/bip39/esm/index.js
function nfkd(str) {
  if (typeof str !== "string")
    throw new TypeError("invalid mnemonic type: " + typeof str);
  return str.normalize("NFKD");
}
function normalize(str) {
  const norm = nfkd(str);
  const words = norm.split(" ");
  if (![12, 15, 18, 21, 24].includes(words.length))
    throw new Error("Invalid mnemonic");
  return { nfkd: norm, words };
}
function aentropy(ent) {
  abytes(ent, 16, 20, 24, 28, 32);
}
var calcChecksum = (entropy) => {
  const bitsLeft = 8 - entropy.length / 4;
  return new Uint8Array([sha256(entropy)[0] >> bitsLeft << bitsLeft]);
};
function getCoder(wordlist2) {
  if (!Array.isArray(wordlist2) || wordlist2.length !== 2048 || typeof wordlist2[0] !== "string")
    throw new Error("Wordlist: expected array of 2048 strings");
  wordlist2.forEach((i2) => {
    if (typeof i2 !== "string")
      throw new Error("wordlist: non-string element: " + i2);
  });
  return utils.chain(utils.checksum(1, calcChecksum), utils.radix2(11, true), utils.alphabet(wordlist2));
}
function mnemonicToEntropy(mnemonic, wordlist2) {
  const { words } = normalize(mnemonic);
  const entropy = getCoder(wordlist2).decode(words);
  aentropy(entropy);
  return entropy;
}
function validateMnemonic(mnemonic, wordlist2) {
  try {
    mnemonicToEntropy(mnemonic, wordlist2);
  } catch (e5) {
    return false;
  }
  return true;
}
var psalt = (passphrase) => nfkd("mnemonic" + passphrase);
function mnemonicToSeedSync(mnemonic, passphrase = "") {
  return pbkdf2(sha512, normalize(mnemonic).nfkd, psalt(passphrase), { c: 2048, dkLen: 64 });
}

// node_modules/@scure/bip39/esm/wordlists/english.js
init_define_BUNDLED_UI();
var wordlist = `abandon
ability
able
about
above
absent
absorb
abstract
absurd
abuse
access
accident
account
accuse
achieve
acid
acoustic
acquire
across
act
action
actor
actress
actual
adapt
add
addict
address
adjust
admit
adult
advance
advice
aerobic
affair
afford
afraid
again
age
agent
agree
ahead
aim
air
airport
aisle
alarm
album
alcohol
alert
alien
all
alley
allow
almost
alone
alpha
already
also
alter
always
amateur
amazing
among
amount
amused
analyst
anchor
ancient
anger
angle
angry
animal
ankle
announce
annual
another
answer
antenna
antique
anxiety
any
apart
apology
appear
apple
approve
april
arch
arctic
area
arena
argue
arm
armed
armor
army
around
arrange
arrest
arrive
arrow
art
artefact
artist
artwork
ask
aspect
assault
asset
assist
assume
asthma
athlete
atom
attack
attend
attitude
attract
auction
audit
august
aunt
author
auto
autumn
average
avocado
avoid
awake
aware
away
awesome
awful
awkward
axis
baby
bachelor
bacon
badge
bag
balance
balcony
ball
bamboo
banana
banner
bar
barely
bargain
barrel
base
basic
basket
battle
beach
bean
beauty
because
become
beef
before
begin
behave
behind
believe
below
belt
bench
benefit
best
betray
better
between
beyond
bicycle
bid
bike
bind
biology
bird
birth
bitter
black
blade
blame
blanket
blast
bleak
bless
blind
blood
blossom
blouse
blue
blur
blush
board
boat
body
boil
bomb
bone
bonus
book
boost
border
boring
borrow
boss
bottom
bounce
box
boy
bracket
brain
brand
brass
brave
bread
breeze
brick
bridge
brief
bright
bring
brisk
broccoli
broken
bronze
broom
brother
brown
brush
bubble
buddy
budget
buffalo
build
bulb
bulk
bullet
bundle
bunker
burden
burger
burst
bus
business
busy
butter
buyer
buzz
cabbage
cabin
cable
cactus
cage
cake
call
calm
camera
camp
can
canal
cancel
candy
cannon
canoe
canvas
canyon
capable
capital
captain
car
carbon
card
cargo
carpet
carry
cart
case
cash
casino
castle
casual
cat
catalog
catch
category
cattle
caught
cause
caution
cave
ceiling
celery
cement
census
century
cereal
certain
chair
chalk
champion
change
chaos
chapter
charge
chase
chat
cheap
check
cheese
chef
cherry
chest
chicken
chief
child
chimney
choice
choose
chronic
chuckle
chunk
churn
cigar
cinnamon
circle
citizen
city
civil
claim
clap
clarify
claw
clay
clean
clerk
clever
click
client
cliff
climb
clinic
clip
clock
clog
close
cloth
cloud
clown
club
clump
cluster
clutch
coach
coast
coconut
code
coffee
coil
coin
collect
color
column
combine
come
comfort
comic
common
company
concert
conduct
confirm
congress
connect
consider
control
convince
cook
cool
copper
copy
coral
core
corn
correct
cost
cotton
couch
country
couple
course
cousin
cover
coyote
crack
cradle
craft
cram
crane
crash
crater
crawl
crazy
cream
credit
creek
crew
cricket
crime
crisp
critic
crop
cross
crouch
crowd
crucial
cruel
cruise
crumble
crunch
crush
cry
crystal
cube
culture
cup
cupboard
curious
current
curtain
curve
cushion
custom
cute
cycle
dad
damage
damp
dance
danger
daring
dash
daughter
dawn
day
deal
debate
debris
decade
december
decide
decline
decorate
decrease
deer
defense
define
defy
degree
delay
deliver
demand
demise
denial
dentist
deny
depart
depend
deposit
depth
deputy
derive
describe
desert
design
desk
despair
destroy
detail
detect
develop
device
devote
diagram
dial
diamond
diary
dice
diesel
diet
differ
digital
dignity
dilemma
dinner
dinosaur
direct
dirt
disagree
discover
disease
dish
dismiss
disorder
display
distance
divert
divide
divorce
dizzy
doctor
document
dog
doll
dolphin
domain
donate
donkey
donor
door
dose
double
dove
draft
dragon
drama
drastic
draw
dream
dress
drift
drill
drink
drip
drive
drop
drum
dry
duck
dumb
dune
during
dust
dutch
duty
dwarf
dynamic
eager
eagle
early
earn
earth
easily
east
easy
echo
ecology
economy
edge
edit
educate
effort
egg
eight
either
elbow
elder
electric
elegant
element
elephant
elevator
elite
else
embark
embody
embrace
emerge
emotion
employ
empower
empty
enable
enact
end
endless
endorse
enemy
energy
enforce
engage
engine
enhance
enjoy
enlist
enough
enrich
enroll
ensure
enter
entire
entry
envelope
episode
equal
equip
era
erase
erode
erosion
error
erupt
escape
essay
essence
estate
eternal
ethics
evidence
evil
evoke
evolve
exact
example
excess
exchange
excite
exclude
excuse
execute
exercise
exhaust
exhibit
exile
exist
exit
exotic
expand
expect
expire
explain
expose
express
extend
extra
eye
eyebrow
fabric
face
faculty
fade
faint
faith
fall
false
fame
family
famous
fan
fancy
fantasy
farm
fashion
fat
fatal
father
fatigue
fault
favorite
feature
february
federal
fee
feed
feel
female
fence
festival
fetch
fever
few
fiber
fiction
field
figure
file
film
filter
final
find
fine
finger
finish
fire
firm
first
fiscal
fish
fit
fitness
fix
flag
flame
flash
flat
flavor
flee
flight
flip
float
flock
floor
flower
fluid
flush
fly
foam
focus
fog
foil
fold
follow
food
foot
force
forest
forget
fork
fortune
forum
forward
fossil
foster
found
fox
fragile
frame
frequent
fresh
friend
fringe
frog
front
frost
frown
frozen
fruit
fuel
fun
funny
furnace
fury
future
gadget
gain
galaxy
gallery
game
gap
garage
garbage
garden
garlic
garment
gas
gasp
gate
gather
gauge
gaze
general
genius
genre
gentle
genuine
gesture
ghost
giant
gift
giggle
ginger
giraffe
girl
give
glad
glance
glare
glass
glide
glimpse
globe
gloom
glory
glove
glow
glue
goat
goddess
gold
good
goose
gorilla
gospel
gossip
govern
gown
grab
grace
grain
grant
grape
grass
gravity
great
green
grid
grief
grit
grocery
group
grow
grunt
guard
guess
guide
guilt
guitar
gun
gym
habit
hair
half
hammer
hamster
hand
happy
harbor
hard
harsh
harvest
hat
have
hawk
hazard
head
health
heart
heavy
hedgehog
height
hello
helmet
help
hen
hero
hidden
high
hill
hint
hip
hire
history
hobby
hockey
hold
hole
holiday
hollow
home
honey
hood
hope
horn
horror
horse
hospital
host
hotel
hour
hover
hub
huge
human
humble
humor
hundred
hungry
hunt
hurdle
hurry
hurt
husband
hybrid
ice
icon
idea
identify
idle
ignore
ill
illegal
illness
image
imitate
immense
immune
impact
impose
improve
impulse
inch
include
income
increase
index
indicate
indoor
industry
infant
inflict
inform
inhale
inherit
initial
inject
injury
inmate
inner
innocent
input
inquiry
insane
insect
inside
inspire
install
intact
interest
into
invest
invite
involve
iron
island
isolate
issue
item
ivory
jacket
jaguar
jar
jazz
jealous
jeans
jelly
jewel
job
join
joke
journey
joy
judge
juice
jump
jungle
junior
junk
just
kangaroo
keen
keep
ketchup
key
kick
kid
kidney
kind
kingdom
kiss
kit
kitchen
kite
kitten
kiwi
knee
knife
knock
know
lab
label
labor
ladder
lady
lake
lamp
language
laptop
large
later
latin
laugh
laundry
lava
law
lawn
lawsuit
layer
lazy
leader
leaf
learn
leave
lecture
left
leg
legal
legend
leisure
lemon
lend
length
lens
leopard
lesson
letter
level
liar
liberty
library
license
life
lift
light
like
limb
limit
link
lion
liquid
list
little
live
lizard
load
loan
lobster
local
lock
logic
lonely
long
loop
lottery
loud
lounge
love
loyal
lucky
luggage
lumber
lunar
lunch
luxury
lyrics
machine
mad
magic
magnet
maid
mail
main
major
make
mammal
man
manage
mandate
mango
mansion
manual
maple
marble
march
margin
marine
market
marriage
mask
mass
master
match
material
math
matrix
matter
maximum
maze
meadow
mean
measure
meat
mechanic
medal
media
melody
melt
member
memory
mention
menu
mercy
merge
merit
merry
mesh
message
metal
method
middle
midnight
milk
million
mimic
mind
minimum
minor
minute
miracle
mirror
misery
miss
mistake
mix
mixed
mixture
mobile
model
modify
mom
moment
monitor
monkey
monster
month
moon
moral
more
morning
mosquito
mother
motion
motor
mountain
mouse
move
movie
much
muffin
mule
multiply
muscle
museum
mushroom
music
must
mutual
myself
mystery
myth
naive
name
napkin
narrow
nasty
nation
nature
near
neck
need
negative
neglect
neither
nephew
nerve
nest
net
network
neutral
never
news
next
nice
night
noble
noise
nominee
noodle
normal
north
nose
notable
note
nothing
notice
novel
now
nuclear
number
nurse
nut
oak
obey
object
oblige
obscure
observe
obtain
obvious
occur
ocean
october
odor
off
offer
office
often
oil
okay
old
olive
olympic
omit
once
one
onion
online
only
open
opera
opinion
oppose
option
orange
orbit
orchard
order
ordinary
organ
orient
original
orphan
ostrich
other
outdoor
outer
output
outside
oval
oven
over
own
owner
oxygen
oyster
ozone
pact
paddle
page
pair
palace
palm
panda
panel
panic
panther
paper
parade
parent
park
parrot
party
pass
patch
path
patient
patrol
pattern
pause
pave
payment
peace
peanut
pear
peasant
pelican
pen
penalty
pencil
people
pepper
perfect
permit
person
pet
phone
photo
phrase
physical
piano
picnic
picture
piece
pig
pigeon
pill
pilot
pink
pioneer
pipe
pistol
pitch
pizza
place
planet
plastic
plate
play
please
pledge
pluck
plug
plunge
poem
poet
point
polar
pole
police
pond
pony
pool
popular
portion
position
possible
post
potato
pottery
poverty
powder
power
practice
praise
predict
prefer
prepare
present
pretty
prevent
price
pride
primary
print
priority
prison
private
prize
problem
process
produce
profit
program
project
promote
proof
property
prosper
protect
proud
provide
public
pudding
pull
pulp
pulse
pumpkin
punch
pupil
puppy
purchase
purity
purpose
purse
push
put
puzzle
pyramid
quality
quantum
quarter
question
quick
quit
quiz
quote
rabbit
raccoon
race
rack
radar
radio
rail
rain
raise
rally
ramp
ranch
random
range
rapid
rare
rate
rather
raven
raw
razor
ready
real
reason
rebel
rebuild
recall
receive
recipe
record
recycle
reduce
reflect
reform
refuse
region
regret
regular
reject
relax
release
relief
rely
remain
remember
remind
remove
render
renew
rent
reopen
repair
repeat
replace
report
require
rescue
resemble
resist
resource
response
result
retire
retreat
return
reunion
reveal
review
reward
rhythm
rib
ribbon
rice
rich
ride
ridge
rifle
right
rigid
ring
riot
ripple
risk
ritual
rival
river
road
roast
robot
robust
rocket
romance
roof
rookie
room
rose
rotate
rough
round
route
royal
rubber
rude
rug
rule
run
runway
rural
sad
saddle
sadness
safe
sail
salad
salmon
salon
salt
salute
same
sample
sand
satisfy
satoshi
sauce
sausage
save
say
scale
scan
scare
scatter
scene
scheme
school
science
scissors
scorpion
scout
scrap
screen
script
scrub
sea
search
season
seat
second
secret
section
security
seed
seek
segment
select
sell
seminar
senior
sense
sentence
series
service
session
settle
setup
seven
shadow
shaft
shallow
share
shed
shell
sheriff
shield
shift
shine
ship
shiver
shock
shoe
shoot
shop
short
shoulder
shove
shrimp
shrug
shuffle
shy
sibling
sick
side
siege
sight
sign
silent
silk
silly
silver
similar
simple
since
sing
siren
sister
situate
six
size
skate
sketch
ski
skill
skin
skirt
skull
slab
slam
sleep
slender
slice
slide
slight
slim
slogan
slot
slow
slush
small
smart
smile
smoke
smooth
snack
snake
snap
sniff
snow
soap
soccer
social
sock
soda
soft
solar
soldier
solid
solution
solve
someone
song
soon
sorry
sort
soul
sound
soup
source
south
space
spare
spatial
spawn
speak
special
speed
spell
spend
sphere
spice
spider
spike
spin
spirit
split
spoil
sponsor
spoon
sport
spot
spray
spread
spring
spy
square
squeeze
squirrel
stable
stadium
staff
stage
stairs
stamp
stand
start
state
stay
steak
steel
stem
step
stereo
stick
still
sting
stock
stomach
stone
stool
story
stove
strategy
street
strike
strong
struggle
student
stuff
stumble
style
subject
submit
subway
success
such
sudden
suffer
sugar
suggest
suit
summer
sun
sunny
sunset
super
supply
supreme
sure
surface
surge
surprise
surround
survey
suspect
sustain
swallow
swamp
swap
swarm
swear
sweet
swift
swim
swing
switch
sword
symbol
symptom
syrup
system
table
tackle
tag
tail
talent
talk
tank
tape
target
task
taste
tattoo
taxi
teach
team
tell
ten
tenant
tennis
tent
term
test
text
thank
that
theme
then
theory
there
they
thing
this
thought
three
thrive
throw
thumb
thunder
ticket
tide
tiger
tilt
timber
time
tiny
tip
tired
tissue
title
toast
tobacco
today
toddler
toe
together
toilet
token
tomato
tomorrow
tone
tongue
tonight
tool
tooth
top
topic
topple
torch
tornado
tortoise
toss
total
tourist
toward
tower
town
toy
track
trade
traffic
tragic
train
transfer
trap
trash
travel
tray
treat
tree
trend
trial
tribe
trick
trigger
trim
trip
trophy
trouble
truck
true
truly
trumpet
trust
truth
try
tube
tuition
tumble
tuna
tunnel
turkey
turn
turtle
twelve
twenty
twice
twin
twist
two
type
typical
ugly
umbrella
unable
unaware
uncle
uncover
under
undo
unfair
unfold
unhappy
uniform
unique
unit
universe
unknown
unlock
until
unusual
unveil
update
upgrade
uphold
upon
upper
upset
urban
urge
usage
use
used
useful
useless
usual
utility
vacant
vacuum
vague
valid
valley
valve
van
vanish
vapor
various
vast
vault
vehicle
velvet
vendor
venture
venue
verb
verify
version
very
vessel
veteran
viable
vibrant
vicious
victory
video
view
village
vintage
violin
virtual
virus
visa
visit
visual
vital
vivid
vocal
voice
void
volcano
volume
vote
voyage
wage
wagon
wait
walk
wall
walnut
want
warfare
warm
warrior
wash
wasp
waste
water
wave
way
wealth
weapon
wear
weasel
weather
web
wedding
weekend
weird
welcome
west
wet
whale
what
wheat
wheel
when
where
whip
whisper
wide
width
wife
wild
will
win
window
wine
wing
wink
winner
winter
wire
wisdom
wise
wish
witness
wolf
woman
wonder
wood
wool
word
work
world
worry
worth
wrap
wreck
wrestle
wrist
write
wrong
yard
year
yellow
you
young
youth
zebra
zero
zone
zoo`.split("\n");

// node_modules/micro-key-producer/slip10.js
init_define_BUNDLED_UI();

// node_modules/@noble/curves/ed25519.js
init_define_BUNDLED_UI();

// node_modules/@noble/curves/node_modules/@noble/hashes/sha2.js
init_define_BUNDLED_UI();

// node_modules/@noble/curves/node_modules/@noble/hashes/_md.js
init_define_BUNDLED_UI();

// node_modules/@noble/curves/node_modules/@noble/hashes/_u64.js
init_define_BUNDLED_UI();
var U32_MASK642 = /* @__PURE__ */ (() => BigInt(2 ** 32 - 1))();
var _32n2 = /* @__PURE__ */ BigInt(32);
function fromBig2(n, le = false) {
  if (le)
    return { h: Number(n & U32_MASK642), l: Number(n >> _32n2 & U32_MASK642) };
  return { h: Number(n >> _32n2 & U32_MASK642) | 0, l: Number(n & U32_MASK642) | 0 };
}
function split2(lst, le = false) {
  const len = lst.length;
  let Ah = new Uint32Array(len);
  let Al2 = new Uint32Array(len);
  for (let i2 = 0; i2 < len; i2++) {
    const { h: h3, l: l3 } = fromBig2(lst[i2], le);
    [Ah[i2], Al2[i2]] = [h3, l3];
  }
  return [Ah, Al2];
}
var fromNumH = (n) => n / 2 ** 32 | 0;
var fromNumL = (n) => n >>> 0;
function setU64FromNum(view, byteOffset, n, isLE) {
  const h3 = fromNumH(n);
  const l3 = fromNumL(n);
  view.setUint32(byteOffset, isLE ? l3 : h3, isLE);
  view.setUint32(byteOffset + 4, isLE ? h3 : l3, isLE);
}
var shrSH2 = (h3, _l, s2) => h3 >>> s2;
var shrSL2 = (h3, l3, s2) => h3 << 32 - s2 | l3 >>> s2;
var rotrSH2 = (h3, l3, s2) => h3 >>> s2 | l3 << 32 - s2;
var rotrSL2 = (h3, l3, s2) => h3 << 32 - s2 | l3 >>> s2;
var rotrBH2 = (h3, l3, s2) => h3 << 64 - s2 | l3 >>> s2 - 32;
var rotrBL2 = (h3, l3, s2) => h3 >>> s2 - 32 | l3 << 64 - s2;
function add2(Ah, Al2, Bh, Bl2) {
  const l3 = (Al2 >>> 0) + (Bl2 >>> 0);
  return { h: Ah + Bh + (l3 / 2 ** 32 | 0) | 0, l: l3 | 0 };
}
var add3L2 = (Al2, Bl2, Cl2) => (Al2 >>> 0) + (Bl2 >>> 0) + (Cl2 >>> 0);
var add3H2 = (low, Ah, Bh, Ch2) => Ah + Bh + Ch2 + (low / 2 ** 32 | 0) | 0;
var add4L2 = (Al2, Bl2, Cl2, Dl2) => (Al2 >>> 0) + (Bl2 >>> 0) + (Cl2 >>> 0) + (Dl2 >>> 0);
var add4H2 = (low, Ah, Bh, Ch2, Dh2) => Ah + Bh + Ch2 + Dh2 + (low / 2 ** 32 | 0) | 0;
var add5L2 = (Al2, Bl2, Cl2, Dl2, El2) => (Al2 >>> 0) + (Bl2 >>> 0) + (Cl2 >>> 0) + (Dl2 >>> 0) + (El2 >>> 0);
var add5H2 = (low, Ah, Bh, Ch2, Dh2, Eh) => Ah + Bh + Ch2 + Dh2 + Eh + (low / 2 ** 32 | 0) | 0;

// node_modules/@noble/curves/node_modules/@noble/hashes/utils.js
init_define_BUNDLED_UI();
function isBytes3(a) {
  return a instanceof Uint8Array || ArrayBuffer.isView(a) && a.constructor.name === "Uint8Array" && "BYTES_PER_ELEMENT" in a && a.BYTES_PER_ELEMENT === 1;
}
var atitle = (title) => title ? `"${title}" ` : "";
function anumber3(n, title = "") {
  if (typeof n !== "number")
    throw new TypeError(atitle(title) + "expected number, got " + typeof n);
  if (!Number.isSafeInteger(n) || n < 0)
    throw new RangeError(atitle(title) + "expected integer >= 0, got " + n);
  return n;
}
function abytes2(value, length, title = "") {
  if (isBytes3(value) && (length === void 0 || value.length === length))
    return value;
  if (length !== void 0)
    anumber3(length, "length");
  const bytes2 = isBytes3(value);
  const ofLen = length !== void 0 ? ` of length ${length}` : "";
  const got = bytes2 ? `length=${value.length}` : `type=${typeof value}`;
  const message = atitle(title) + "expected Uint8Array" + ofLen + ", got " + got;
  if (!bytes2)
    throw new TypeError(message);
  throw new RangeError(message);
}
var aobject = (value, label) => {
  if (value === null || typeof value !== "object" || Array.isArray(value))
    throw new TypeError((label === "object" ? "" : `"${label}" `) + "expected object, got type=" + typeof value);
};
var aopts = (value, label) => {
  aobject(value, label);
  const proto = Object.getPrototypeOf(value);
  if (proto !== Object.prototype && proto !== null)
    throw new TypeError(`"${label}" expected plain object`);
  if (Object.hasOwn(value, "__proto__"))
    throw new TypeError(`"${label}.__proto__" is not allowed`);
};
function aexists2(instance, checkFinished = true) {
  if (instance.destroyed)
    throw new Error("hash was destroyed");
  if (checkFinished && instance.finished)
    throw new Error("digest() was already called");
}
function aoutput2(out, instance) {
  abytes2(out, void 0, "output");
  const min = instance.outputLen;
  if (!(out.length >= min)) {
    throw new RangeError('"output" expected length >= ' + min);
  }
}
function clean2(...arrays) {
  for (let i2 = 0; i2 < arrays.length; i2++) {
    arrays[i2].fill(0);
  }
}
function createView2(arr) {
  return new DataView(arr.buffer, arr.byteOffset, arr.byteLength);
}
var hasHexBuiltin = /* @__PURE__ */ (() => (
  // @ts-ignore
  typeof Uint8Array.from([]).toHex === "function" && typeof Uint8Array.fromHex === "function"
))();
var hexes = /* @__PURE__ */ Array.from({ length: 256 }, (_2, i2) => i2.toString(16).padStart(2, "0"));
function bytesToHex(bytes2) {
  abytes2(bytes2);
  if (hasHexBuiltin)
    return bytes2.toHex();
  let hex = "";
  for (let i2 = 0; i2 < bytes2.length; i2++) {
    hex += hexes[bytes2[i2]];
  }
  return hex;
}
function asciiToBase16(ch) {
  return ch >= 48 && ch <= 57 ? ch - 48 : ch >= 65 && ch <= 70 ? ch - (65 - 10) : ch >= 97 && ch <= 102 ? ch - (97 - 10) : void 0;
}
function hexToBytes(hex) {
  if (typeof hex !== "string")
    throw new TypeError("hex string expected, got " + typeof hex);
  if (hasHexBuiltin) {
    try {
      return Uint8Array.fromHex(hex);
    } catch (error) {
      if (error instanceof SyntaxError)
        throw new RangeError(error.message);
      throw error;
    }
  }
  const hl2 = hex.length;
  const al2 = hl2 / 2;
  if (hl2 % 2)
    throw new RangeError("hex string expected, got unpadded hex of length " + hl2);
  const array = new Uint8Array(al2);
  for (let ai2 = 0, hi = 0; ai2 < al2; ai2++, hi += 2) {
    const n12 = asciiToBase16(hex.charCodeAt(hi));
    const n2 = asciiToBase16(hex.charCodeAt(hi + 1));
    if (n12 === void 0 || n2 === void 0) {
      const char = hex[hi] + hex[hi + 1];
      throw new RangeError('hex string expected, got non-hex character "' + char + '" at index ' + hi);
    }
    array[ai2] = n12 * 16 + n2;
  }
  return array;
}
function concatBytes(...arrays) {
  let sum = 0;
  for (let i2 = 0; i2 < arrays.length; i2++) {
    const a = arrays[i2];
    abytes2(a);
    sum += a.length;
  }
  const res = new Uint8Array(sum);
  for (let i2 = 0, pad = 0; i2 < arrays.length; i2++) {
    const a = arrays[i2];
    res.set(a, pad);
    pad += a.length;
  }
  return res;
}
function checkOpts2(defaults2, opts, title = "opts") {
  aopts(defaults2, "defaults");
  if (opts !== void 0)
    aopts(opts, title);
  const merged = Object.assign(/* @__PURE__ */ Object.create(null), defaults2, opts);
  return merged;
}
function createHasher2(hashCons, info = {}) {
  if (typeof hashCons !== "function")
    throw new TypeError('"hashCons" expected function, got type=' + typeof hashCons);
  info = checkOpts2({}, info, "info");
  const hashC = (msg, opts) => hashCons(opts).update(msg).digest();
  const tmp = hashCons(void 0);
  hashC.outputLen = tmp.outputLen;
  hashC.blockLen = tmp.blockLen;
  hashC.canXOF = tmp.canXOF;
  hashC.create = (opts) => hashCons(opts);
  Object.assign(hashC, info);
  return Object.freeze(hashC);
}
function randomBytes2(bytesLength = 32) {
  anumber3(bytesLength, "bytesLength");
  const cr3 = typeof globalThis === "object" ? globalThis.crypto : null;
  if (typeof cr3?.getRandomValues !== "function")
    throw new Error("crypto.getRandomValues must be defined");
  if (bytesLength > 65536)
    throw new RangeError(`"bytesLength" expected <= 65536, got ${bytesLength}`);
  return cr3.getRandomValues(new Uint8Array(bytesLength));
}
var oidNist = (suffix) => ({
  // Current NIST hashAlgs suffixes used here fit in one DER subidentifier octet.
  // Larger suffix values would need base-128 OID encoding and a different length byte.
  oid: Uint8Array.from([6, 9, 96, 134, 72, 1, 101, 3, 4, 2, suffix])
});

// node_modules/@noble/curves/node_modules/@noble/hashes/_md.js
var HashMD2 = class {
  blockLen;
  outputLen;
  canXOF = false;
  padOffset;
  isLE;
  // For partial updates less than block size
  buffer;
  view;
  finished = false;
  length = 0;
  pos = 0;
  destroyed = false;
  constructor(blockLen, outputLen, padOffset, isLE) {
    this.blockLen = blockLen;
    this.outputLen = outputLen;
    this.padOffset = padOffset;
    this.isLE = isLE;
    this.buffer = new Uint8Array(blockLen);
    this.view = createView2(this.buffer);
  }
  update(data) {
    aexists2(this);
    abytes2(data);
    const { view, buffer, blockLen } = this;
    const len = data.length;
    let processed = false;
    for (let pos = 0; pos < len; ) {
      const take = Math.min(blockLen - this.pos, len - pos);
      if (take === blockLen) {
        const dataView = createView2(data);
        for (; blockLen <= len - pos; pos += blockLen)
          this.process(dataView, pos);
        processed = true;
        continue;
      }
      buffer.set(pos === 0 && take === len ? data : data.subarray(pos, pos + take), this.pos);
      this.pos += take;
      pos += take;
      if (this.pos === blockLen) {
        this.process(view, 0);
        this.pos = 0;
        processed = true;
      }
    }
    this.length += data.length;
    if (processed)
      this.roundClean();
    return this;
  }
  digestInto(out) {
    aexists2(this);
    aoutput2(out, this);
    this.finished = true;
    const { buffer, view, blockLen, isLE } = this;
    let { pos } = this;
    buffer[pos++] = 128;
    buffer.fill(0, pos);
    if (this.padOffset > blockLen - pos) {
      this.process(view, 0);
      buffer.fill(0);
    }
    setU64FromNum(view, blockLen - 8, this.length * 8, isLE);
    this.process(view, 0);
    this.roundClean();
    const oview = out === buffer ? view : createView2(out);
    const len = this.outputLen;
    const outLen = len / 4;
    const state = this.get();
    if (len % 4 || outLen > state.length)
      throw new Error("invalid outputLen");
    for (let i2 = 0; i2 < outLen; i2++)
      oview.setUint32(4 * i2, state[i2], isLE);
  }
  digest() {
    const { buffer, outputLen } = this;
    this.digestInto(buffer);
    const res = buffer.slice(0, outputLen);
    this.destroy();
    return res;
  }
  _cloneIntoMeta(to2) {
    const { buffer, length, finished, destroyed, pos } = this;
    to2.destroyed = destroyed;
    to2.finished = finished;
    to2.length = length;
    to2.pos = pos;
    if (pos)
      to2.buffer.set(buffer);
    return to2;
  }
  clone() {
    return this._cloneInto();
  }
};
var SHA512_IV2 = /* @__PURE__ */ Uint32Array.from([
  1779033703,
  4089235720,
  3144134277,
  2227873595,
  1013904242,
  4271175723,
  2773480762,
  1595750129,
  1359893119,
  2917565137,
  2600822924,
  725511199,
  528734635,
  4215389547,
  1541459225,
  327033209
]);

// node_modules/@noble/curves/node_modules/@noble/hashes/sha2.js
var K5122 = /* @__PURE__ */ (() => split2([
  "0x428a2f98d728ae22",
  "0x7137449123ef65cd",
  "0xb5c0fbcfec4d3b2f",
  "0xe9b5dba58189dbbc",
  "0x3956c25bf348b538",
  "0x59f111f1b605d019",
  "0x923f82a4af194f9b",
  "0xab1c5ed5da6d8118",
  "0xd807aa98a3030242",
  "0x12835b0145706fbe",
  "0x243185be4ee4b28c",
  "0x550c7dc3d5ffb4e2",
  "0x72be5d74f27b896f",
  "0x80deb1fe3b1696b1",
  "0x9bdc06a725c71235",
  "0xc19bf174cf692694",
  "0xe49b69c19ef14ad2",
  "0xefbe4786384f25e3",
  "0x0fc19dc68b8cd5b5",
  "0x240ca1cc77ac9c65",
  "0x2de92c6f592b0275",
  "0x4a7484aa6ea6e483",
  "0x5cb0a9dcbd41fbd4",
  "0x76f988da831153b5",
  "0x983e5152ee66dfab",
  "0xa831c66d2db43210",
  "0xb00327c898fb213f",
  "0xbf597fc7beef0ee4",
  "0xc6e00bf33da88fc2",
  "0xd5a79147930aa725",
  "0x06ca6351e003826f",
  "0x142929670a0e6e70",
  "0x27b70a8546d22ffc",
  "0x2e1b21385c26c926",
  "0x4d2c6dfc5ac42aed",
  "0x53380d139d95b3df",
  "0x650a73548baf63de",
  "0x766a0abb3c77b2a8",
  "0x81c2c92e47edaee6",
  "0x92722c851482353b",
  "0xa2bfe8a14cf10364",
  "0xa81a664bbc423001",
  "0xc24b8b70d0f89791",
  "0xc76c51a30654be30",
  "0xd192e819d6ef5218",
  "0xd69906245565a910",
  "0xf40e35855771202a",
  "0x106aa07032bbd1b8",
  "0x19a4c116b8d2d0c8",
  "0x1e376c085141ab53",
  "0x2748774cdf8eeb99",
  "0x34b0bcb5e19b48a8",
  "0x391c0cb3c5c95a63",
  "0x4ed8aa4ae3418acb",
  "0x5b9cca4f7763e373",
  "0x682e6ff3d6b2b8a3",
  "0x748f82ee5defb2fc",
  "0x78a5636f43172f60",
  "0x84c87814a1f0ab72",
  "0x8cc702081a6439ec",
  "0x90befffa23631e28",
  "0xa4506cebde82bde9",
  "0xbef9a3f7b2c67915",
  "0xc67178f2e372532b",
  "0xca273eceea26619c",
  "0xd186b8c721c0c207",
  "0xeada7dd6cde0eb1e",
  "0xf57d4f7fee6ed178",
  "0x06f067aa72176fba",
  "0x0a637dc5a2c898a6",
  "0x113f9804bef90dae",
  "0x1b710b35131c471b",
  "0x28db77f523047d84",
  "0x32caab7b40c72493",
  "0x3c9ebe0a15c9bebc",
  "0x431d67c49c100d4c",
  "0x4cc5d4becb3e42b6",
  "0x597f299cfc657e2a",
  "0x5fcb6fab3ad6faec",
  "0x6c44198c4a475817"
].map((n) => BigInt(n))))();
var SHA512_Kh2 = /* @__PURE__ */ (() => K5122[0])();
var SHA512_Kl2 = /* @__PURE__ */ (() => K5122[1])();
var SHA512_W_H2 = /* @__PURE__ */ new Uint32Array(80);
var SHA512_W_L2 = /* @__PURE__ */ new Uint32Array(80);
var SHA2_64B = class extends HashMD2 {
  // We cannot use array here since array allows indexing by variable
  // which means optimizer/compiler cannot use registers.
  // h -- high 32 bits, l -- low 32 bits
  // Numeric initializers matter: starting the fields as `undefined` changes
  // V8's field representation and slows hashing down (measured on sha256).
  Ah = 0;
  Al = 0;
  Bh = 0;
  Bl = 0;
  Ch = 0;
  Cl = 0;
  Dh = 0;
  Dl = 0;
  Eh = 0;
  El = 0;
  Fh = 0;
  Fl = 0;
  Gh = 0;
  Gl = 0;
  Hh = 0;
  Hl = 0;
  constructor(outputLen, IV2) {
    super(128, outputLen, 16, false);
    this.Ah = IV2[0] | 0;
    this.Al = IV2[1] | 0;
    this.Bh = IV2[2] | 0;
    this.Bl = IV2[3] | 0;
    this.Ch = IV2[4] | 0;
    this.Cl = IV2[5] | 0;
    this.Dh = IV2[6] | 0;
    this.Dl = IV2[7] | 0;
    this.Eh = IV2[8] | 0;
    this.El = IV2[9] | 0;
    this.Fh = IV2[10] | 0;
    this.Fl = IV2[11] | 0;
    this.Gh = IV2[12] | 0;
    this.Gl = IV2[13] | 0;
    this.Hh = IV2[14] | 0;
    this.Hl = IV2[15] | 0;
  }
  // prettier-ignore
  get() {
    const { Ah, Al: Al2, Bh, Bl: Bl2, Ch: Ch2, Cl: Cl2, Dh: Dh2, Dl: Dl2, Eh, El: El2, Fh, Fl: Fl2, Gh, Gl, Hh: Hh2, Hl: Hl2 } = this;
    return [Ah, Al2, Bh, Bl2, Ch2, Cl2, Dh2, Dl2, Eh, El2, Fh, Fl2, Gh, Gl, Hh2, Hl2];
  }
  // prettier-ignore
  set(Ah, Al2, Bh, Bl2, Ch2, Cl2, Dh2, Dl2, Eh, El2, Fh, Fl2, Gh, Gl, Hh2, Hl2) {
    this.Ah = Ah | 0;
    this.Al = Al2 | 0;
    this.Bh = Bh | 0;
    this.Bl = Bl2 | 0;
    this.Ch = Ch2 | 0;
    this.Cl = Cl2 | 0;
    this.Dh = Dh2 | 0;
    this.Dl = Dl2 | 0;
    this.Eh = Eh | 0;
    this.El = El2 | 0;
    this.Fh = Fh | 0;
    this.Fl = Fl2 | 0;
    this.Gh = Gh | 0;
    this.Gl = Gl | 0;
    this.Hh = Hh2 | 0;
    this.Hl = Hl2 | 0;
  }
  _cloneInto(to2) {
    (to2 ||= new this.constructor()).set(...this.get());
    return this._cloneIntoMeta(to2);
  }
  process(view, offset) {
    for (let i2 = 0; i2 < 16; i2++, offset += 4) {
      SHA512_W_H2[i2] = view.getUint32(offset);
      SHA512_W_L2[i2] = view.getUint32(offset += 4);
    }
    for (let i2 = 16; i2 < 80; i2++) {
      const W15h = SHA512_W_H2[i2 - 15] | 0;
      const W15l = SHA512_W_L2[i2 - 15] | 0;
      const s0h = rotrSH2(W15h, W15l, 1) ^ rotrSH2(W15h, W15l, 8) ^ shrSH2(W15h, W15l, 7);
      const s0l = rotrSL2(W15h, W15l, 1) ^ rotrSL2(W15h, W15l, 8) ^ shrSL2(W15h, W15l, 7);
      const W2h = SHA512_W_H2[i2 - 2] | 0;
      const W2l = SHA512_W_L2[i2 - 2] | 0;
      const s1h = rotrSH2(W2h, W2l, 19) ^ rotrBH2(W2h, W2l, 61) ^ shrSH2(W2h, W2l, 6);
      const s1l = rotrSL2(W2h, W2l, 19) ^ rotrBL2(W2h, W2l, 61) ^ shrSL2(W2h, W2l, 6);
      const SUMl = add4L2(s0l, s1l, SHA512_W_L2[i2 - 7], SHA512_W_L2[i2 - 16]);
      const SUMh = add4H2(SUMl, s0h, s1h, SHA512_W_H2[i2 - 7], SHA512_W_H2[i2 - 16]);
      SHA512_W_H2[i2] = SUMh | 0;
      SHA512_W_L2[i2] = SUMl | 0;
    }
    let { Ah, Al: Al2, Bh, Bl: Bl2, Ch: Ch2, Cl: Cl2, Dh: Dh2, Dl: Dl2, Eh, El: El2, Fh, Fl: Fl2, Gh, Gl, Hh: Hh2, Hl: Hl2 } = this;
    for (let i2 = 0; i2 < 80; i2++) {
      const sigma1h = rotrSH2(Eh, El2, 14) ^ rotrSH2(Eh, El2, 18) ^ rotrBH2(Eh, El2, 41);
      const sigma1l = rotrSL2(Eh, El2, 14) ^ rotrSL2(Eh, El2, 18) ^ rotrBL2(Eh, El2, 41);
      const CHIh = Eh & Fh ^ ~Eh & Gh;
      const CHIl = El2 & Fl2 ^ ~El2 & Gl;
      const T1ll = add5L2(Hl2, sigma1l, CHIl, SHA512_Kl2[i2], SHA512_W_L2[i2]);
      const T1h = add5H2(T1ll, Hh2, sigma1h, CHIh, SHA512_Kh2[i2], SHA512_W_H2[i2]);
      const T1l = T1ll | 0;
      const sigma0h = rotrSH2(Ah, Al2, 28) ^ rotrBH2(Ah, Al2, 34) ^ rotrBH2(Ah, Al2, 39);
      const sigma0l = rotrSL2(Ah, Al2, 28) ^ rotrBL2(Ah, Al2, 34) ^ rotrBL2(Ah, Al2, 39);
      const MAJh = Ah & Bh ^ Ah & Ch2 ^ Bh & Ch2;
      const MAJl = Al2 & Bl2 ^ Al2 & Cl2 ^ Bl2 & Cl2;
      Hh2 = Gh | 0;
      Hl2 = Gl | 0;
      Gh = Fh | 0;
      Gl = Fl2 | 0;
      Fh = Eh | 0;
      Fl2 = El2 | 0;
      ({ h: Eh, l: El2 } = add2(Dh2 | 0, Dl2 | 0, T1h | 0, T1l | 0));
      Dh2 = Ch2 | 0;
      Dl2 = Cl2 | 0;
      Ch2 = Bh | 0;
      Cl2 = Bl2 | 0;
      Bh = Ah | 0;
      Bl2 = Al2 | 0;
      const All = add3L2(T1l, sigma0l, MAJl);
      Ah = add3H2(All, T1h, sigma0h, MAJh);
      Al2 = All | 0;
    }
    ({ h: Ah, l: Al2 } = add2(this.Ah | 0, this.Al | 0, Ah | 0, Al2 | 0));
    ({ h: Bh, l: Bl2 } = add2(this.Bh | 0, this.Bl | 0, Bh | 0, Bl2 | 0));
    ({ h: Ch2, l: Cl2 } = add2(this.Ch | 0, this.Cl | 0, Ch2 | 0, Cl2 | 0));
    ({ h: Dh2, l: Dl2 } = add2(this.Dh | 0, this.Dl | 0, Dh2 | 0, Dl2 | 0));
    ({ h: Eh, l: El2 } = add2(this.Eh | 0, this.El | 0, Eh | 0, El2 | 0));
    ({ h: Fh, l: Fl2 } = add2(this.Fh | 0, this.Fl | 0, Fh | 0, Fl2 | 0));
    ({ h: Gh, l: Gl } = add2(this.Gh | 0, this.Gl | 0, Gh | 0, Gl | 0));
    ({ h: Hh2, l: Hl2 } = add2(this.Hh | 0, this.Hl | 0, Hh2 | 0, Hl2 | 0));
    this.set(Ah, Al2, Bh, Bl2, Ch2, Cl2, Dh2, Dl2, Eh, El2, Fh, Fl2, Gh, Gl, Hh2, Hl2);
  }
  roundClean() {
    clean2(SHA512_W_H2, SHA512_W_L2);
  }
  destroy() {
    this.destroyed = true;
    clean2(this.buffer);
    this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
};
var _SHA512 = class extends SHA2_64B {
  constructor() {
    super(64, SHA512_IV2);
  }
};
var sha5122 = /* @__PURE__ */ createHasher2(
  () => new _SHA512(),
  /* @__PURE__ */ oidNist(3)
);

// node_modules/@noble/curves/abstract/curve.js
init_define_BUNDLED_UI();

// node_modules/@noble/curves/utils.js
init_define_BUNDLED_UI();
function aarray(item, title, inner = () => {
}) {
  if (!Array.isArray(item))
    throw new TypeError(`"${title}" expected array, got type=${typeof item}`);
  for (let i2 = 0; i2 < item.length; i2++)
    inner(item[i2], `${title}[${i2}]`);
  return item;
}
var abytes3 = (value, length, title) => abytes2(value, length, title);
var anumber4 = anumber3;
function aobject2(value, title = "object") {
  if (value === null || typeof value !== "object" || Array.isArray(value))
    throw new TypeError(title === "object" ? "expected valid options object" : `"${title}" expected object, got type=${typeof value}`);
  return value;
}
function afunction(value, title) {
  if (typeof value !== "function")
    throw new TypeError(`"${title}" is invalid: expected function, got ${typeof value}`);
  return value;
}
var bytesToHex2 = bytesToHex;
var concatBytes2 = (...arrays) => concatBytes(...arrays);
var hexToBytes2 = (hex) => hexToBytes(hex);
var isBytes4 = isBytes3;
var randomBytes3 = (bytesLength) => randomBytes2(bytesLength);
var _0n = /* @__PURE__ */ BigInt(0);
var _1n = /* @__PURE__ */ BigInt(1);
var atitle2 = (title) => title ? `"${title}" ` : "";
function abool(value, title = "") {
  if (typeof value !== "boolean")
    throw new TypeError(atitle2(title) + "expected boolean, got type=" + typeof value);
  return value;
}
function abignumber(n) {
  if (typeof n === "bigint") {
    if (!isPosBig(n))
      throw new RangeError("positive bigint expected, got " + n);
  } else
    anumber4(n);
  return n;
}
function asafenumber(value, title = "") {
  if (typeof value !== "number") {
    const prefix = title && `"${title}" `;
    throw new TypeError(prefix + "expected number, got type=" + typeof value);
  }
  if (!Number.isSafeInteger(value)) {
    const prefix = title && `"${title}" `;
    throw new RangeError(prefix + "expected safe integer, got " + value);
  }
}
function hexToNumber(hex) {
  if (typeof hex !== "string")
    throw new TypeError("hex string expected, got " + typeof hex);
  return hex === "" ? _0n : BigInt("0x" + hex);
}
function bytesToNumberBE(bytes2) {
  return hexToNumber(bytesToHex(bytes2));
}
function bytesToNumberLE(bytes2) {
  return hexToNumber(bytesToHex(copyBytes(abytes2(bytes2)).reverse()));
}
function numberToBytesBE(n, len) {
  anumber3(len);
  if (len === 0)
    throw new Error("zero output length is invalid");
  n = abignumber(n);
  const expectedLen = len * 2;
  const hex = n.toString(16);
  if (hex.length > expectedLen)
    throw new RangeError("number is too large");
  return hexToBytes(hex.padStart(expectedLen, "0"));
}
function numberToBytesLE(n, len) {
  return numberToBytesBE(n, len).reverse();
}
function copyBytes(bytes2) {
  return Uint8Array.from(abytes3(bytes2));
}
function isPosBig(n) {
  return typeof n === "bigint" && _0n <= n;
}
function inRange(n, min, max) {
  return isPosBig(n) && isPosBig(min) && isPosBig(max) && min <= n && n < max;
}
function aInRange(title, n, min, max) {
  if (!inRange(n, min, max))
    throw new RangeError("expected valid " + title + ": " + min + " <= n < " + max + ", got " + n);
}
function bitLen(n) {
  if (n < _0n)
    throw new Error("expected non-negative bigint, got " + n);
  return n === _0n ? 0 : n.toString(2).length;
}
var bitMask = (n) => {
  asafenumber(n, "n");
  return (_1n << BigInt(n)) - _1n;
};
function validateObject(object, fields = {}, optFields = {}, title = "object") {
  aobject2(object, title);
  aobject2(fields, "fields");
  aobject2(optFields, "optFields");
  function checkField(fieldName, expectedType, isOpt) {
    const label = title === "object" ? `param "${String(fieldName)}"` : `"${title}.${String(fieldName)}"`;
    const val = object[fieldName];
    if (!Object.hasOwn(object, fieldName) && (isOpt ? val !== void 0 : expectedType !== "function")) {
      throw new TypeError(`${label} is invalid: expected own property`);
    }
    if (isOpt && val === void 0)
      return;
    const current = typeof val;
    if (current !== expectedType || val === null)
      throw new TypeError(`${label} is invalid: expected ${expectedType}, got ${current}`);
  }
  const iter = (f2, isOpt) => Object.entries(f2).forEach(([k, v2]) => checkField(k, v2, isOpt));
  iter(fields, false);
  iter(optFields, true);
}

// node_modules/@noble/curves/abstract/modular.js
init_define_BUNDLED_UI();
var _0n2 = /* @__PURE__ */ BigInt(0);
var _1n2 = /* @__PURE__ */ BigInt(1);
var _2n = /* @__PURE__ */ BigInt(2);
var _3n = /* @__PURE__ */ BigInt(3);
var _4n = /* @__PURE__ */ BigInt(4);
var _5n = /* @__PURE__ */ BigInt(5);
var _7n = /* @__PURE__ */ BigInt(7);
var _8n = /* @__PURE__ */ BigInt(8);
var _9n = /* @__PURE__ */ BigInt(9);
var _15n = /* @__PURE__ */ BigInt(15);
var _16n = /* @__PURE__ */ BigInt(16);
var POW_WINDOWED_MIN = /* @__PURE__ */ BigInt("0x10000000000000000");
function mod2(a, b2) {
  if (b2 <= _0n2)
    throw new Error("mod: expected positive modulus, got " + b2);
  const result = a % b2;
  return result >= _0n2 ? result : b2 + result;
}
function pow(num, power, modulo) {
  if (modulo <= _1n2)
    throw new Error("pow: expected modulus > 1, got " + modulo);
  if (typeof power !== "bigint")
    throw new TypeError("invalid exponent: expected bigint, got " + typeof power);
  if (power < _0n2)
    throw new Error("invalid exponent, negatives unsupported");
  if (power === _0n2)
    return _1n2;
  if (power === _1n2)
    return num;
  let d3 = num % modulo;
  if (d3 < _0n2)
    d3 += modulo;
  if (power < POW_WINDOWED_MIN) {
    let p9 = _1n2;
    while (power > _0n2) {
      if (power & _1n2)
        p9 = p9 * d3 % modulo;
      d3 = d3 * d3 % modulo;
      power >>= _1n2;
    }
    return p9;
  }
  const digits = [];
  while (power > _0n2) {
    digits.push(Number(power & _15n));
    power >>= _4n;
  }
  const table = new Array(16);
  table[0] = _1n2;
  table[1] = d3;
  for (let i2 = 2; i2 < 16; i2++)
    table[i2] = table[i2 - 1] * d3 % modulo;
  let p3 = table[digits[digits.length - 1]];
  for (let w2 = digits.length - 2; w2 >= 0; w2--) {
    p3 = p3 * p3 % modulo;
    p3 = p3 * p3 % modulo;
    p3 = p3 * p3 % modulo;
    p3 = p3 * p3 % modulo;
    const digit = digits[w2];
    if (digit !== 0)
      p3 = p3 * table[digit] % modulo;
  }
  return p3;
}
function pow22(x3, power, modulo) {
  if (modulo <= _1n2)
    throw new Error("pow2: expected modulus > 1, got " + modulo);
  if (power < _0n2)
    throw new Error("pow2: expected non-negative exponent, got " + power);
  let res = x3;
  while (power-- > _0n2) {
    res *= res;
    res %= modulo;
  }
  return res;
}
function invert(number, modulo) {
  if (number === _0n2)
    throw new Error("invert: expected non-zero number");
  if (modulo <= _1n2)
    throw new Error("invert: expected modulus > 1, got " + modulo);
  let a = mod2(number, modulo);
  let b2 = modulo;
  let x3 = _0n2, u2 = _1n2;
  while (a !== _0n2) {
    const q9 = b2 / a;
    const r = b2 - a * q9;
    const m3 = x3 - u2 * q9;
    b2 = a, a = r, x3 = u2, u2 = m3;
  }
  const gcd2 = b2;
  if (gcd2 !== _1n2)
    throw new Error("invert: does not exist");
  return mod2(x3, modulo);
}
function assertIsSquare(Fp2, root2, n) {
  const F9 = Fp2;
  if (!F9.eql(F9.sqr(root2), n))
    throw new Error("Cannot find square root");
}
function aoddModulus(order, fnName) {
  if ((order & _1n2) === _0n2)
    throw new Error(fnName + ": expected odd modulus, got " + order);
}
function sqrt3mod4(Fp2, n) {
  const F9 = Fp2;
  const p1div4 = (F9.ORDER + _1n2) / _4n;
  const root2 = F9.pow(n, p1div4);
  assertIsSquare(F9, root2, n);
  return root2;
}
function sqrt5mod8(Fp2, n) {
  const F9 = Fp2;
  const p5div8 = (F9.ORDER - _5n) / _8n;
  const n2 = F9.mul(n, _2n);
  const v2 = F9.pow(n2, p5div8);
  const nv2 = F9.mul(n, v2);
  const i2 = F9.mul(F9.mul(nv2, _2n), v2);
  const root2 = F9.mul(nv2, F9.sub(i2, F9.ONE));
  assertIsSquare(F9, root2, n);
  return root2;
}
function sqrt9mod16(P8) {
  const Fp_ = Field(P8);
  const tn = tonelliShanks(P8);
  const c1 = tn(Fp_, Fp_.neg(Fp_.ONE));
  const c2 = tn(Fp_, c1);
  const c3 = tn(Fp_, Fp_.neg(c1));
  const c42 = (P8 + _7n) / _16n;
  return ((Fp2, n) => {
    const F9 = Fp2;
    let tv1 = F9.pow(n, c42);
    let tv2 = F9.mul(tv1, c1);
    const tv3 = F9.mul(tv1, c2);
    const tv4 = F9.mul(tv1, c3);
    const e12 = F9.eql(F9.sqr(tv2), n);
    const e22 = F9.eql(F9.sqr(tv3), n);
    tv1 = F9.cmov(tv1, tv2, e12);
    tv2 = F9.cmov(tv4, tv3, e22);
    const e32 = F9.eql(F9.sqr(tv2), n);
    const root2 = F9.cmov(tv1, tv2, e32);
    assertIsSquare(F9, root2, n);
    return root2;
  });
}
function tonelliShanks(P8) {
  if (P8 < _3n)
    throw new Error("sqrt is not defined for small field");
  aoddModulus(P8, "tonelliShanks");
  let Q = P8 - _1n2;
  let S3 = 0;
  while (Q % _2n === _0n2) {
    Q /= _2n;
    S3++;
  }
  let Z2 = _2n;
  const _Fp = Field(P8);
  while (FpLegendre(_Fp, Z2) === 1) {
    if (Z2++ > 1e3)
      throw new Error("Cannot find square root: probably non-prime P");
  }
  if (S3 === 1)
    return sqrt3mod4;
  let cc2 = _Fp.pow(Z2, Q);
  const Q1div2 = (Q + _1n2) / _2n;
  return function tonelliSlow(Fp2, n) {
    const F9 = Fp2;
    if (F9.is0(n))
      return n;
    if (FpLegendre(F9, n) !== 1)
      throw new Error("Cannot find square root");
    let M3 = S3;
    let c = F9.mul(F9.ONE, cc2);
    let t = F9.pow(n, Q);
    let R2 = F9.pow(n, Q1div2);
    while (!F9.eql(t, F9.ONE)) {
      if (F9.is0(t))
        throw new Error("Cannot find square root: probably non-prime P");
      let i2 = 1;
      let t_tmp = F9.sqr(t);
      while (!F9.eql(t_tmp, F9.ONE)) {
        i2++;
        t_tmp = F9.sqr(t_tmp);
        if (i2 === M3)
          throw new Error("Cannot find square root");
      }
      const exponent = _1n2 << BigInt(M3 - i2 - 1);
      const b2 = F9.pow(c, exponent);
      M3 = i2;
      c = F9.sqr(b2);
      t = F9.mul(t, c);
      R2 = F9.mul(R2, b2);
    }
    return R2;
  };
}
function FpSqrt(P8) {
  aoddModulus(P8, "Fp.sqrt");
  if (P8 % _4n === _3n)
    return sqrt3mod4;
  if (P8 % _8n === _5n)
    return sqrt5mod8;
  if (P8 % _16n === _9n)
    return sqrt9mod16(P8);
  return tonelliShanks(P8);
}
var isNegativeLE = (num, modulo) => (mod2(num, modulo) & _1n2) === _1n2;
var FIELD_FIELDS = [
  "create",
  "isValid",
  "is0",
  "neg",
  "inv",
  "sqrt",
  "sqr",
  "eql",
  "add",
  "sub",
  "mul",
  "pow",
  "div",
  "addN",
  "subN",
  "mulN",
  "sqrN"
];
function validateField(field) {
  aobject2(field, "field");
  if (typeof field.ORDER !== "bigint")
    throw new TypeError('param "ORDER" is invalid: expected bigint, got ' + typeof field.ORDER);
  asafenumber(field.BYTES, "BYTES");
  asafenumber(field.BITS, "BITS");
  for (const name of FIELD_FIELDS)
    afunction(field[name], "field." + name);
  if (field.BYTES < 1 || field.BITS < 1)
    throw new Error("invalid field: expected BYTES/BITS > 0");
  if (field.ORDER <= _1n2)
    throw new Error("invalid field: expected ORDER > 1, got " + field.ORDER);
  return field;
}
function FpInvertBatch(Fp2, nums, passZero = false) {
  validateField(Fp2);
  aarray(nums, "nums");
  abool(passZero, "passZero");
  const F9 = Fp2;
  const inverted = new Array(nums.length).fill(passZero ? F9.ZERO : void 0);
  const multipliedAcc = nums.reduce((acc, num, i2) => {
    if (F9.is0(num))
      return acc;
    inverted[i2] = acc;
    return F9.mul(acc, num);
  }, F9.ONE);
  const invertedAcc = F9.inv(multipliedAcc);
  nums.reduceRight((acc, num, i2) => {
    if (F9.is0(num))
      return acc;
    inverted[i2] = F9.mul(acc, inverted[i2]);
    return F9.mul(acc, num);
  }, invertedAcc);
  return inverted;
}
function FpLegendre(Fp2, n) {
  validateField(Fp2);
  const F9 = Fp2;
  aoddModulus(F9.ORDER, "FpLegendre");
  const p1mod2 = (F9.ORDER - _1n2) / _2n;
  const powered = F9.pow(n, p1mod2);
  const yes = F9.eql(powered, F9.ONE);
  const zero = F9.eql(powered, F9.ZERO);
  const no2 = F9.eql(powered, F9.neg(F9.ONE));
  if (!yes && !zero && !no2)
    throw new Error("invalid Legendre symbol result");
  return yes ? 1 : zero ? 0 : -1;
}
function nLength(n, nBitLength) {
  if (nBitLength !== void 0)
    anumber4(nBitLength);
  if (n <= _0n2)
    throw new Error("invalid n length: expected positive n, got " + n);
  if (nBitLength !== void 0 && nBitLength < 1)
    throw new Error("invalid n length: expected positive bit length, got " + nBitLength);
  const bits = bitLen(n);
  if (nBitLength !== void 0 && nBitLength < bits)
    throw new Error(`invalid n length: expected nBitLength (${nBitLength}) >= bitLen(n) (${bits})`);
  const _nBitLength = nBitLength !== void 0 ? nBitLength : bits;
  const nByteLength = Math.ceil(_nBitLength / 8);
  return { nBitLength: _nBitLength, nByteLength };
}
var FIELD_SQRT = /* @__PURE__ */ new WeakMap();
var _Field = class {
  ORDER;
  BITS;
  BYTES;
  isLE;
  ZERO = _0n2;
  ONE = _1n2;
  _lengths;
  _mod;
  constructor(ORDER, opts = {}) {
    if (ORDER <= _1n2)
      throw new Error("invalid field: expected ORDER > 1, got " + ORDER);
    let _nbitLength = void 0;
    this.isLE = false;
    if (opts != null && typeof opts === "object") {
      if (typeof opts.BITS === "number")
        _nbitLength = opts.BITS;
      if (typeof opts.sqrt === "function")
        Object.defineProperty(this, "sqrt", { value: opts.sqrt, enumerable: true });
      if (typeof opts.isLE === "boolean")
        this.isLE = opts.isLE;
      if (opts.allowedLengths)
        this._lengths = Object.freeze(opts.allowedLengths.slice());
      if (typeof opts.modFromBytes === "boolean")
        this._mod = opts.modFromBytes;
    }
    const { nBitLength, nByteLength } = nLength(ORDER, _nbitLength);
    if (nByteLength > 2048)
      throw new Error("invalid field: expected ORDER of <= 2048 bytes");
    this.ORDER = ORDER;
    this.BITS = nBitLength;
    this.BYTES = nByteLength;
    Object.freeze(this);
  }
  create(num) {
    return mod2(num, this.ORDER);
  }
  isValid(num) {
    if (typeof num !== "bigint")
      throw new TypeError("invalid field element: expected bigint, got " + typeof num);
    return _0n2 <= num && num < this.ORDER;
  }
  is0(num) {
    return num === _0n2;
  }
  // is valid and invertible
  isValidNot0(num) {
    return !this.is0(num) && this.isValid(num);
  }
  isOdd(num) {
    return (num & _1n2) === _1n2;
  }
  neg(num) {
    return mod2(-num, this.ORDER);
  }
  eql(lhs, rhs) {
    return lhs === rhs;
  }
  sqr(num) {
    return mod2(num * num, this.ORDER);
  }
  add(lhs, rhs) {
    return mod2(lhs + rhs, this.ORDER);
  }
  sub(lhs, rhs) {
    return mod2(lhs - rhs, this.ORDER);
  }
  mul(lhs, rhs) {
    return mod2(lhs * rhs, this.ORDER);
  }
  pow(num, power) {
    return pow(num, power, this.ORDER);
  }
  div(lhs, rhs) {
    return mod2(lhs * invert(rhs, this.ORDER), this.ORDER);
  }
  // Same as above, but doesn't normalize
  sqrN(num) {
    return num * num;
  }
  addN(lhs, rhs) {
    return lhs + rhs;
  }
  subN(lhs, rhs) {
    return lhs - rhs;
  }
  mulN(lhs, rhs) {
    return lhs * rhs;
  }
  inv(num) {
    return invert(num, this.ORDER);
  }
  sqrt(num) {
    let sqrt = FIELD_SQRT.get(this);
    if (!sqrt)
      FIELD_SQRT.set(this, sqrt = FpSqrt(this.ORDER));
    return sqrt(this, num);
  }
  toBytes(num) {
    return this.isLE ? numberToBytesLE(num, this.BYTES) : numberToBytesBE(num, this.BYTES);
  }
  fromBytes(bytes2, skipValidation = false) {
    abytes3(bytes2);
    const { _lengths: allowedLengths, BYTES, isLE, ORDER, _mod: modFromBytes } = this;
    if (allowedLengths) {
      if (bytes2.length < 1 || !allowedLengths.includes(bytes2.length) || bytes2.length > BYTES) {
        throw new Error("Field.fromBytes: expected " + allowedLengths + " bytes, got " + bytes2.length);
      }
      const padded = new Uint8Array(BYTES);
      padded.set(bytes2, isLE ? 0 : padded.length - bytes2.length);
      bytes2 = padded;
    }
    if (bytes2.length !== BYTES)
      throw new Error("Field.fromBytes: expected " + BYTES + " bytes, got " + bytes2.length);
    let scalar = isLE ? bytesToNumberLE(bytes2) : bytesToNumberBE(bytes2);
    if (modFromBytes)
      scalar = mod2(scalar, ORDER);
    if (!skipValidation) {
      if (!this.isValid(scalar))
        throw new Error("invalid field element: outside of range 0..ORDER");
    }
    return scalar;
  }
  // TODO: we don't need it here, move out to separate fn
  invertBatch(lst) {
    return FpInvertBatch(this, lst, true);
  }
  // We can't move this out because Fp6, Fp12 implement it
  // and it's unclear what to return in there.
  cmov(a, b2, condition) {
    abool(condition, "condition");
    return condition ? b2 : a;
  }
};
function Field(ORDER, opts = {}) {
  Object.freeze(_Field.prototype);
  return new _Field(ORDER, opts);
}

// node_modules/@noble/curves/abstract/curve.js
var _0n3 = /* @__PURE__ */ BigInt(0);
var _1n3 = /* @__PURE__ */ BigInt(1);
var _4n2 = /* @__PURE__ */ BigInt(4);
var BLIND_BYTES = 16;
var BLIND_BITS = 128;
var FW_WINDOW = 5;
var TABLE_BYTES_MAX = /* @__PURE__ */ (() => 2 ** 31)();
function validatePointCons(Point) {
  const pc2 = Point;
  if (typeof pc2 !== "function")
    throw new TypeError('"Point" expected constructor, got type=' + typeof Point);
  afunction(pc2.fromAffine, "Point.fromAffine");
  afunction(pc2.fromBytes, "Point.fromBytes");
  afunction(pc2.fromHex, "Point.fromHex");
  aobject2(pc2.BASE, "Point.BASE");
  aobject2(pc2.ZERO, "Point.ZERO");
  validateField(pc2.Fp);
  validateField(pc2.Fn);
}
function normalizeZ(c, points) {
  validatePointCons(c);
  validateMSMPoints(points, c);
  const invertedZs = FpInvertBatch(c.Fp, points.map((p3) => p3.Z));
  return points.map((p3, i2) => c.fromAffine(p3.toAffine(invertedZs[i2])));
}
function validateW(W2, bits, min = 1) {
  if (!Number.isSafeInteger(W2) || W2 < min || W2 > bits)
    throw new Error("invalid window size, expected [" + min + ".." + bits + "], got W=" + W2);
}
function validateTableBytes(numPoints, fpBytes) {
  const bytes2 = numPoints * (4 * fpBytes + 128);
  if (bytes2 > TABLE_BYTES_MAX)
    throw new Error("invalid window size: table would need ~" + Math.ceil(bytes2 / 2 ** 20) + " MiB, max " + TABLE_BYTES_MAX / 2 ** 20 + " MiB");
}
function probeRandomBytes(randomBytes4, length) {
  if (randomBytes4 === void 0)
    return void 0;
  afunction(randomBytes4, "randomBytes");
  try {
    const probe = randomBytes4(length);
    if (!isBytes4(probe) || probe.length !== length)
      return void 0;
  } catch {
    return void 0;
  }
  return randomBytes4;
}
function validateMSMPoints(points, c) {
  aarray(points, "points");
  points.forEach((p3, i2) => {
    if (!(p3 instanceof c))
      throw new Error("invalid point at index " + i2);
  });
}
function validateMSMScalars(scalars, field, maxScalar) {
  if (!Array.isArray(scalars))
    throw new Error("array of scalars expected");
  scalars.forEach((s2, i2) => {
    const ok2 = maxScalar === void 0 ? field.isValid(s2) : isPosBig(s2) && s2 < maxScalar;
    if (!ok2)
      throw new Error("invalid scalar at index " + i2);
  });
}
var pointWindowSizes = /* @__PURE__ */ new WeakMap();
function getWindowSize(P8) {
  return pointWindowSizes.get(P8) || 1;
}
function oddMultiples(p3, size) {
  const dbl = p3.double();
  const t = [p3];
  for (let j = 1; j < size; j++)
    t.push(t[j - 1].add(dbl));
  return t;
}
function wnafDigits(n, W2) {
  const size = 2 ** W2;
  const half = size / 2;
  const mask = BigInt(size - 1);
  const d3 = [];
  while (n > _0n3) {
    let w2 = 0;
    if (n & _1n3) {
      w2 = Number(n & mask);
      if (w2 >= half)
        w2 -= size;
      n -= BigInt(w2);
    }
    d3.push(w2);
    n >>= _1n3;
  }
  return d3;
}
function signedWindowDigits(n, W2, windows) {
  const size = 2 ** W2;
  const half = size / 2;
  const mask = BigInt(size - 1);
  const shiftBy = BigInt(W2);
  const d3 = [];
  for (let w2 = 0; w2 < windows; w2++) {
    let v2 = Number(n & mask);
    n >>= shiftBy;
    if (v2 > half) {
      v2 -= size;
      n += _1n3;
    }
    d3.push(v2);
  }
  if (n !== _0n3)
    throw new Error("invalid wnaf");
  return d3;
}
function wnafWalk(zero, tables, digits) {
  let max = 0;
  for (const d3 of digits)
    max = Math.max(max, d3.length);
  let acc = zero;
  for (let bit = max - 1; bit >= 0; bit--) {
    if (bit !== max - 1)
      acc = acc.double();
    for (let i2 = 0; i2 < digits.length; i2++) {
      const w2 = digits[i2][bit];
      if (w2) {
        const item = tables[i2][Math.abs(w2) - 1 >> 1];
        acc = acc.add(w2 < 0 ? item.negate() : item);
      }
    }
  }
  return acc;
}
var ScalarMultiplier = class {
  Point;
  BASE;
  ZERO;
  randomBytes;
  wnafPrecomputes = /* @__PURE__ */ new WeakMap();
  baseCanBeBlinded;
  bits;
  // Parametrized with a given Point class (not individual point)
  constructor(Point, randomBytes4) {
    validatePointCons(Point);
    this.randomBytes = probeRandomBytes(randomBytes4, BLIND_BYTES);
    this.Point = Point;
    this.BASE = Point.BASE;
    this.ZERO = Point.ZERO;
    this.bits = Point.Fn.BITS;
  }
  /**
   * Creates a signed fixed-window wNAF precomputation table: for every window w, the
   * multiples `[1..2^(W−1)]⋅2^(w⋅W)⋅P`, flattened. All doublings are baked into the table,
   * so cached multiplication is additions-only. `windows = ceil(bits/W) + 1`: the extra
   * window absorbs the final carry of signed-digit recoding.
   * For a 256-bit curve and W=6, the table is 44⋅32 = 1408 points.
   * @param point - Point instance
   * @param W - window size
   * @param bits - scalar bitlength the table must cover
   */
  buildWnafTable(point, W2, bits) {
    const windows = Math.ceil(bits / W2) + 1;
    const half = 2 ** (W2 - 1);
    const comp = [];
    let base = point;
    for (let w2 = 0; w2 < windows; w2++) {
      let acc = base;
      for (let i2 = 0; i2 < half; i2++) {
        comp.push(acc);
        acc = acc.add(base);
      }
      base = comp[comp.length - 1].double();
    }
    return { W: W2, bits, windows, comp };
  }
  /**
   * Implements ec multiplication using precomputed signed fixed-window wNAF tables.
   * Constant-time: fixed window count with one table addition per window — zero digits feed
   * the fake accumulator — and no doublings; the lookup scans the whole window slice.
   * Scalar bounds are validated by the public entry points ({@link ScalarMultiplier.mulCT},
   * {@link ScalarMultiplier.mulCTBlinded}, {@link ScalarMultiplier.mulUnsafe});
   * signedWindowDigits throws if `n` exceeds the table.
   * @returns real and fake (for const-time) points
   */
  wnafCachedCT(precomputes, n) {
    const { W: W2, windows, comp } = precomputes;
    const half = 2 ** (W2 - 1);
    const digits = signedWindowDigits(n, W2, windows);
    let p3 = this.ZERO;
    let f2 = this.BASE;
    for (let w2 = 0; w2 < windows; w2++) {
      const digit = digits[w2];
      const start = w2 * half;
      const idx = Math.abs(digit) - 1;
      let sel = comp[start];
      for (let i2 = 1; i2 < half; i2++)
        sel = i2 === idx ? comp[start + i2] : sel;
      const neg = sel.negate();
      if (digit === 0)
        f2 = f2.add(comp[start]);
      else
        p3 = p3.add(digit < 0 ? neg : sel);
    }
    return { p: p3, f: f2 };
  }
  // Cache key is point identity plus (W, bits); at most two entries exist per point (public-width
  // `Fn.BITS` and blinded `Fn.BITS + BLIND_BITS`). Callers must not reuse the same point with
  // incompatible `transform(...)` layouts and expect a separate cache entry.
  getWnafPrecomputes(W2, point, bits, transform) {
    let entries = this.wnafPrecomputes.get(point);
    let comp = entries?.find((entry) => entry.W === W2 && entry.bits === bits);
    if (!comp) {
      comp = this.buildWnafTable(point, W2, bits);
      if (typeof transform === "function")
        comp = { ...comp, comp: transform(comp.comp) };
      if (!entries) {
        entries = [];
        this.wnafPrecomputes.set(point, entries);
      }
      entries.push(comp);
    }
    return comp;
  }
  assertPoint(point) {
    if (!(point instanceof this.Point))
      throw new TypeError('"point" expected Point instance, got type=' + typeof point);
  }
  // Shared prologue of the constant-time entry points. Rejects scalar 0: in key/signature-style
  // callers a zero scalar means broken upstream plumbing, and concrete Points already reject it.
  // Uses inRange instead of Fn.isValidNot0: validateField() only certifies the arithmetic subset.
  validateMulInput(point, scalar) {
    this.assertPoint(point);
    if (!inRange(scalar, _1n3, this.Point.Fn.ORDER))
      throw new Error("invalid scalar");
  }
  // Constant-time dispatch shared by mulCT / mulCTBlinded. Un-precomputed points (W===1, e.g.
  // ECDH peer keys) skip building a throwaway cached table in favor of a small fixed-window
  // multiply. `n` must be < 2^bits.
  runCT(point, n, bits, transform) {
    const W2 = getWindowSize(point);
    if (W2 === 1)
      return this.fixedWindowCT(point, n, bits);
    return this.wnafCachedCT(this.getWnafPrecomputes(W2, point, bits, transform), n);
  }
  mulCT(point, scalar, transform) {
    this.validateMulInput(point, scalar);
    return this.runCT(point, scalar, this.bits, transform);
  }
  mulCTBlinded(point, scalar, transform) {
    this.validateMulInput(point, scalar);
    if (this.randomBytes === void 0)
      throw new Error("randomBytes is required for scalar blinding");
    const bits = this.Point.Fn.BITS + BLIND_BITS;
    const blind = this.randomBytes(BLIND_BYTES);
    if (!isBytes4(blind) || blind.length !== BLIND_BYTES)
      throw new Error("randomBytes returned invalid byte array");
    blind[0] = blind[0] & 63 | 128;
    const n = scalar + bytesToNumberBE(blind) * this.Point.Fn.ORDER;
    return this.runCT(point, n, bits, transform);
  }
  /**
   * Constant-time multiplication `n*point` for an un-precomputed point, via a small fixed window.
   * A cached wNAF table only pays off when reused; a flat 2^FW_WINDOW table (`size-1` adds) is
   * far cheaper to build for a single use. The point-operation sequence is independent of `n`:
   * build the table, then per window exactly FW_WINDOW doublings, a data-oblivious scan over
   * every table entry, and one addition (adds the identity when the window digit is 0 — never
   * skipped).
   *
   * `n` must be `< 2^bits`. Assumes complete addition (adding the identity costs the same as any
   * add), which holds for the Weierstrass/Edwards point types used here. The table is left in
   * projective form (no normalizeZ): normalizing this small a table costs more than the
   * mixed-add savings it would buy for a single multiply.
   * @returns real point `p`; `f` duplicates it only to match {@link wnafCachedCT}'s return shape
   * (this path needs no fake accumulator — its op-count is already scalar-independent).
   */
  fixedWindowCT(point, n, bits) {
    const W2 = FW_WINDOW;
    const size = 1 << W2;
    const mask = bitMask(W2);
    const table = new Array(size);
    table[0] = this.ZERO;
    for (let i2 = 1; i2 < size; i2++)
      table[i2] = table[i2 - 1].add(point);
    const windows = Math.ceil(bits / W2);
    let acc = this.ZERO;
    for (let window = windows - 1; window >= 0; window--) {
      if (window !== windows - 1)
        for (let d3 = 0; d3 < W2; d3++)
          acc = acc.double();
      const digit = Number(n >> BigInt(window * W2) & mask);
      let sel = table[0];
      for (let i2 = 1; i2 < size; i2++)
        sel = i2 === digit ? table[i2] : sel;
      acc = acc.add(sel);
    }
    return { p: acc, f: acc };
  }
  shouldBlind(point, cofactor) {
    if (this.randomBytes === void 0)
      return false;
    if (cofactor === _1n3)
      return true;
    if (point !== this.BASE)
      return false;
    if (this.baseCanBeBlinded === void 0)
      this.baseCanBeBlinded = this.mulUnsafe(this.BASE, this.Point.Fn.ORDER).is0();
    return this.baseCanBeBlinded;
  }
  mulSecret(point, scalar, cofactor, transform) {
    return this.shouldBlind(point, cofactor) ? this.mulCTBlinded(point, scalar, transform) : this.mulCT(point, scalar, transform);
  }
  mulUnsafe(point, scalar, transform) {
    this.assertPoint(point);
    if (!isPosBig(scalar))
      throw new Error("invalid scalar");
    const W2 = getWindowSize(point);
    if (W2 === 1 || scalar >= this.Point.Fn.ORDER)
      return mulAddUnsafe(this.Point, [point], [scalar], true);
    const precomputes = this.getWnafPrecomputes(W2, point, this.bits, transform);
    return this.wnafCachedCT(precomputes, scalar).p;
  }
  // Remembers the window size used for precomputed wNAF multiplication of the given point
  // and drops any previously built tables. Usually only the base point is precomputed.
  // W=1 resets the point to the un-precomputed (table-less) paths.
  // W is additionally capped so tables stay under ~2 GiB ({@link TABLE_BYTES_MAX}).
  setWindowSize(point, W2) {
    this.assertPoint(point);
    validateW(W2, this.bits);
    const windows = Math.ceil((this.bits + BLIND_BITS) / W2) + 1;
    validateTableBytes(windows * 2 ** (W2 - 1), this.Point.Fp.BYTES);
    pointWindowSizes.set(point, W2);
    this.wnafPrecomputes.delete(point);
  }
  // True when a window size is set: tables themselves are built lazily on first multiply.
  hasWindowSize(point) {
    return getWindowSize(point) !== 1;
  }
};
function mulAddUnsafe(c, points, scalars, allowOversized = false) {
  validatePointCons(c);
  validateMSMPoints(points, c);
  abool(allowOversized, "allowOversized");
  validateMSMScalars(scalars, c.Fn, allowOversized ? c.Fn.ORDER ** _4n2 : void 0);
  if (points.length !== scalars.length)
    throw new Error("arrays of points and scalars must have equal length");
  const tables = points.map((p3) => oddMultiples(p3, 4));
  const digits = scalars.map((n) => wnafDigits(n, 4));
  return wnafWalk(c.ZERO, tables, digits);
}
function createField(order, field, isLE) {
  if (field) {
    if (field.ORDER !== order)
      throw new Error("Field.ORDER must match order: Fp == p, Fn == n");
    validateField(field);
    return field;
  } else {
    return Field(order, { isLE });
  }
}
function createCurveFields(type, CURVE, curveOpts = {}, FpFnLE) {
  if (type !== "weierstrass" && type !== "edwards")
    throw new Error('expected curve type "weierstrass" or "edwards"');
  if (FpFnLE === void 0)
    FpFnLE = type === "edwards";
  if (!CURVE || typeof CURVE !== "object")
    throw new Error(`expected valid ${type} CURVE object`);
  validateObject(curveOpts);
  for (const p3 of ["p", "n", "h"]) {
    const val = CURVE[p3];
    if (!(isPosBig(val) && val !== _0n3))
      throw new Error(`CURVE.${p3} must be positive bigint`);
  }
  const Fp2 = createField(CURVE.p, curveOpts.Fp, FpFnLE);
  const Fn2 = createField(CURVE.n, curveOpts.Fn, FpFnLE);
  const _b = type === "weierstrass" ? "b" : "d";
  const params = ["Gx", "Gy", "a", _b];
  for (const p3 of params) {
    if (!Fp2.isValid(CURVE[p3]))
      throw new Error(`CURVE.${p3} must be valid field element of CURVE.Fp`);
  }
  CURVE = Object.freeze(Object.assign({}, CURVE));
  return { CURVE, Fp: Fp2, Fn: Fn2 };
}
function createKeygen(randomSecretKey, getPublicKey) {
  return function keygen(seed) {
    const secretKey = randomSecretKey(seed);
    return { secretKey, publicKey: getPublicKey(secretKey) };
  };
}

// node_modules/@noble/curves/abstract/edwards.js
init_define_BUNDLED_UI();
var _0n4 = /* @__PURE__ */ BigInt(0);
var _1n4 = /* @__PURE__ */ BigInt(1);
var _2n2 = /* @__PURE__ */ BigInt(2);
var _4n3 = /* @__PURE__ */ BigInt(4);
var _8n2 = /* @__PURE__ */ BigInt(8);
function isEdValidXY(Fp2, CURVE, x3, y2) {
  const x22 = Fp2.sqr(x3);
  const y22 = Fp2.sqr(y2);
  const left = Fp2.add(Fp2.mul(CURVE.a, x22), y22);
  const right = Fp2.add(Fp2.ONE, Fp2.mul(CURVE.d, Fp2.mul(x22, y22)));
  return Fp2.eql(left, right);
}
function edwards(params, extraOpts = {}) {
  validateObject(extraOpts, {}, {}, "extraOpts");
  const opts = extraOpts;
  const validated = createCurveFields("edwards", params, opts, opts.FpFnLE);
  const { Fp: Fp2, Fn: Fn2 } = validated;
  let CURVE = validated.CURVE;
  const { h: cofactor } = CURVE;
  if (FpLegendre(Fp2, CURVE.a) !== 1)
    throw new Error("edwards: CURVE.a must be a square in Fp for complete addition formulas");
  if (FpLegendre(Fp2, CURVE.d) !== -1)
    throw new Error("edwards: CURVE.d must be a non-square in Fp for complete addition formulas");
  validateObject(opts, {}, { uvRatio: "function", randomBytes: "function" });
  const randomBytes4 = opts.randomBytes === void 0 ? randomBytes3 : opts.randomBytes;
  const MASK = _2n2 << BigInt(Fp2.BYTES * 8) - _1n4;
  function isOdd(n) {
    if (!Fp2.isOdd)
      throw new Error("Field does not have .isOdd()");
    return Fp2.isOdd(n);
  }
  const uvRatio3 = opts.uvRatio === void 0 ? (u2, v2) => {
    try {
      return { isValid: true, value: Fp2.sqrt(Fp2.div(u2, v2)) };
    } catch (e5) {
      return { isValid: false, value: _0n4 };
    }
  } : opts.uvRatio;
  if (!isEdValidXY(Fp2, CURVE, CURVE.Gx, CURVE.Gy))
    throw new Error("bad curve params: generator point");
  const mulA = Fp2.eql(CURVE.a, Fp2.neg(Fp2.ONE)) ? (x3) => Fp2.neg(x3) : Fp2.eql(CURVE.a, Fp2.ONE) ? (x3) => x3 : (x3) => Fp2.mul(CURVE.a, x3);
  function acoord(title, n, banZero = false) {
    const min = banZero ? _1n4 : _0n4;
    aInRange("coordinate " + title, n, min, MASK);
    return n;
  }
  function aedpoint(other) {
    if (!(other instanceof Point))
      throw new Error("EdwardsPoint expected");
  }
  class Point {
    static BASE = new Point(CURVE.Gx, CURVE.Gy, Fp2.ONE, Fp2.mul(CURVE.Gx, CURVE.Gy));
    static ZERO = new Point(Fp2.ZERO, Fp2.ONE, Fp2.ONE, Fp2.ZERO);
    static Fp = Fp2;
    static Fn = Fn2;
    X;
    Y;
    Z;
    T;
    constructor(X, Y, Z2, T8) {
      this.X = acoord("x", X);
      this.Y = acoord("y", Y);
      this.Z = acoord("z", Z2, true);
      this.T = acoord("t", T8);
      Object.freeze(this);
    }
    static CURVE() {
      return CURVE;
    }
    /**
     * Create one extended Edwards point from affine coordinates.
     * Does NOT validate that the point is on-curve or torsion-free.
     * Use `.assertValidity()` on adversarial inputs.
     */
    static fromAffine(p3) {
      if (p3 instanceof Point)
        throw new Error("extended point not allowed");
      const { x: x3, y: y2 } = p3 || {};
      acoord("x", x3);
      acoord("y", y2);
      return new Point(x3, y2, Fp2.ONE, Fp2.mul(x3, y2));
    }
    // Uses algo from RFC8032 5.1.3.
    static fromBytes(bytes2, zip215 = false) {
      const len = Fp2.BYTES;
      const { a, d: d3 } = CURVE;
      bytes2 = copyBytes(abytes3(bytes2, len, "point"));
      abool(zip215, "zip215");
      const normed = copyBytes(bytes2);
      const lastByte = bytes2[len - 1];
      normed[len - 1] = lastByte & ~128;
      const y2 = bytesToNumberLE(normed);
      const max = zip215 ? MASK : Fp2.ORDER;
      aInRange("point.y", y2, _0n4, max);
      const y22 = Fp2.sqr(y2);
      const u2 = Fp2.sub(y22, Fp2.ONE);
      const v2 = Fp2.sub(Fp2.mulN(d3, y22), a);
      let { isValid, value: x3 } = uvRatio3(u2, v2);
      if (!isValid)
        throw new Error("bad point: invalid y coordinate");
      const isXOdd = isOdd(x3);
      const isLastByteOdd = (lastByte & 128) !== 0;
      if (!zip215 && Fp2.is0(x3) && isLastByteOdd)
        throw new Error("bad point: x=0 and x_0=1");
      if (isLastByteOdd !== isXOdd)
        x3 = Fp2.neg(x3);
      return Point.fromAffine({ x: x3, y: y2 });
    }
    static fromHex(hex, zip215 = false) {
      return Point.fromBytes(hexToBytes2(hex), zip215);
    }
    get x() {
      return this.toAffine().x;
    }
    get y() {
      return this.toAffine().y;
    }
    precompute(windowSize = 6, isLazy = true) {
      wnaf.setWindowSize(this, windowSize);
      if (!isLazy)
        this.multiply(_2n2);
      return this;
    }
    // Useful in fromAffine() - not for fromBytes(), which always created valid points.
    assertValidity() {
      const p3 = this;
      const { a, d: d3 } = CURVE;
      if (p3.is0())
        throw new Error("bad point: ZERO");
      const { X, Y, Z: Z2, T: T8 } = p3;
      const X2 = Fp2.sqr(X);
      const Y2 = Fp2.sqr(Y);
      const Z22 = Fp2.sqr(Z2);
      const Z42 = Fp2.sqr(Z22);
      const aX2 = Fp2.mul(X2, a);
      const left = Fp2.mul(Fp2.add(aX2, Y2), Z22);
      const right = Fp2.add(Z42, Fp2.mul(d3, Fp2.mul(X2, Y2)));
      if (!Fp2.eql(left, right))
        throw new Error("bad point: equation left != right (1)");
      const XY = Fp2.mul(X, Y);
      const ZT = Fp2.mul(Z2, T8);
      if (!Fp2.eql(XY, ZT))
        throw new Error("bad point: equation left != right (2)");
    }
    // Compare one point to another.
    equals(other) {
      aedpoint(other);
      const { X: X1, Y: Y12, Z: Z12 } = this;
      const { X: X2, Y: Y2, Z: Z2 } = other;
      const X1Z2 = Fp2.mul(X1, Z2);
      const X2Z1 = Fp2.mul(X2, Z12);
      const Y1Z2 = Fp2.mul(Y12, Z2);
      const Y2Z1 = Fp2.mul(Y2, Z12);
      return Fp2.eql(X1Z2, X2Z1) && Fp2.eql(Y1Z2, Y2Z1);
    }
    is0() {
      return this.equals(Point.ZERO);
    }
    negate() {
      return new Point(Fp2.neg(this.X), this.Y, this.Z, Fp2.neg(this.T));
    }
    // Fast algo for doubling Extended Point.
    // https://hyperelliptic.org/EFD/g1p/auto-twisted-extended.html#doubling-dbl-2008-hwcd
    // Cost: 4M + 4S + 1*a + 6add + 1*2.
    double() {
      const { X: X1, Y: Y12, Z: Z12 } = this;
      const A2 = Fp2.sqr(X1);
      const B3 = Fp2.sqr(Y12);
      const C3 = Fp2.mul(Fp2.sqr(Z12), _2n2);
      const D10 = mulA(A2);
      const x1y1 = Fp2.addN(X1, Y12);
      const E = Fp2.sub(Fp2.subN(Fp2.sqr(x1y1), A2), B3);
      const G2 = Fp2.addN(D10, B3);
      const F9 = Fp2.subN(G2, C3);
      const H = Fp2.subN(D10, B3);
      const X3 = Fp2.mul(E, F9);
      const Y3 = Fp2.mul(G2, H);
      const T32 = Fp2.mul(E, H);
      const Z3 = Fp2.mul(F9, G2);
      return new Point(X3, Y3, Z3, T32);
    }
    // Fast algo for adding 2 Extended Points.
    // https://hyperelliptic.org/EFD/g1p/auto-twisted-extended.html#addition-add-2008-hwcd
    // Cost: 9M + 1*a + 1*d + 7add.
    add(other) {
      aedpoint(other);
      const { d: d3 } = CURVE;
      const { X: X1, Y: Y12, Z: Z12, T: T1 } = this;
      const { X: X2, Y: Y2, Z: Z2, T: T22 } = other;
      const A2 = Fp2.mul(X1, X2);
      const B3 = Fp2.mul(Y12, Y2);
      const C3 = Fp2.mul(Fp2.mulN(T1, d3), T22);
      const D10 = Fp2.mul(Z12, Z2);
      const E = Fp2.sub(Fp2.subN(Fp2.mulN(Fp2.addN(X1, Y12), Fp2.addN(X2, Y2)), A2), B3);
      const F9 = Fp2.subN(D10, C3);
      const G2 = Fp2.addN(D10, C3);
      const H = Fp2.sub(B3, mulA(A2));
      const X3 = Fp2.mul(E, F9);
      const Y3 = Fp2.mul(G2, H);
      const T32 = Fp2.mul(E, H);
      const Z3 = Fp2.mul(F9, G2);
      return new Point(X3, Y3, Z3, T32);
    }
    subtract(other) {
      aedpoint(other);
      return this.add(other.negate());
    }
    // Constant-time multiplication.
    multiply(scalar) {
      if (!Fn2.isValidNot0(scalar))
        throw new RangeError("invalid scalar: expected 1 <= sc < curve.n");
      const { p: p3, f: f2 } = wnaf.mulSecret(this, scalar, cofactor, normalize2);
      return normalize2([p3, f2])[0];
    }
    // Non-constant-time multiplication. Uses double-and-add algorithm.
    // It's faster, but should only be used when you don't care about
    // an exposed private key e.g. sig verification.
    // Keeps the same subgroup-scalar contract: 0 is allowed for public-scalar callers, but
    // n and larger values are rejected instead of being reduced mod n to the identity point.
    multiplyUnsafe(scalar) {
      if (!Fn2.isValid(scalar))
        throw new RangeError("invalid scalar: expected 0 <= sc < curve.n");
      if (scalar === _0n4)
        return Point.ZERO;
      if (this.is0() || scalar === _1n4)
        return this;
      return wnaf.mulUnsafe(this, scalar, normalize2);
    }
    // Checks if point is of small order.
    // If you add something to small order point, you will have "dirty"
    // point with torsion component.
    // Clears cofactor and checks if the result is 0.
    isSmallOrder() {
      return this.clearCofactor().is0();
    }
    // Multiplies point by curve order and checks if the result is 0.
    // Returns `false` is the point is dirty.
    isTorsionFree() {
      return wnaf.mulUnsafe(this, CURVE.n).is0();
    }
    // Converts Extended point to default (x, y) coordinates.
    // Can accept precomputed Z^-1 - for example, from invertBatch.
    toAffine(invertedZ) {
      const p3 = this;
      let iz2 = invertedZ;
      if (iz2 != null && typeof iz2 !== "bigint")
        throw new TypeError('"invertedZ" expected bigint, got type=' + typeof iz2);
      const { X, Y, Z: Z2 } = p3;
      const is0 = p3.is0();
      if (iz2 == null)
        iz2 = is0 ? Fp2.create(_8n2) : Fp2.inv(Z2);
      const x3 = Fp2.mul(X, iz2);
      const y2 = Fp2.mul(Y, iz2);
      const zz2 = Fp2.mul(Z2, iz2);
      if (is0)
        return { x: Fp2.ZERO, y: Fp2.ONE };
      if (!Fp2.eql(zz2, Fp2.ONE))
        throw new Error("invZ was invalid");
      return { x: x3, y: y2 };
    }
    clearCofactor() {
      if (cofactor === _1n4)
        return this;
      if (cofactor === _2n2)
        return this.double();
      if (cofactor === _4n3)
        return this.double().double();
      if (cofactor === _8n2)
        return this.double().double().double();
      return this.multiplyUnsafe(cofactor);
    }
    toBytes() {
      const { x: x3, y: y2 } = this.toAffine();
      const bytes2 = Fp2.toBytes(y2);
      bytes2[bytes2.length - 1] |= isOdd(x3) ? 128 : 0;
      return bytes2;
    }
    toHex() {
      return bytesToHex2(this.toBytes());
    }
    toString() {
      return `<Point ${this.is0() ? "ZERO" : this.toHex()}>`;
    }
  }
  const normalize2 = (points) => normalizeZ(Point, points);
  const wnaf = new ScalarMultiplier(Point, randomBytes4);
  if (wnaf.bits >= 6)
    Point.BASE.precompute(6);
  Object.freeze(Point.prototype);
  Object.freeze(Point);
  return Point;
}
function eddsa(Point, cHash, eddsaOpts = {}) {
  validatePointCons(Point);
  if (typeof cHash !== "function")
    throw new Error('"hash" function param is required');
  const hash = cHash;
  const opts = eddsaOpts;
  validateObject(opts, {}, {
    adjustScalarBytes: "function",
    randomBytes: "function",
    domain: "function",
    prehash: "function",
    zip215: "boolean",
    mapToCurve: "function",
    toMontgomery: "function",
    toMontgomerySecret: "function"
  });
  const { prehash } = opts;
  const { BASE, Fp: Fp2, Fn: Fn2 } = Point;
  const outputLen = hash.outputLen;
  const expectedLen = 2 * Fp2.BYTES;
  if (outputLen !== void 0) {
    asafenumber(outputLen, "hash.outputLen");
    if (outputLen !== expectedLen)
      throw new Error(`hash.outputLen must be ${expectedLen}, got ${outputLen}`);
  }
  const randomBytes4 = opts.randomBytes === void 0 ? randomBytes3 : opts.randomBytes;
  const toMontgomery2 = opts.toMontgomery;
  const toMontgomerySecret2 = opts.toMontgomerySecret;
  const adjustScalarBytes2 = opts.adjustScalarBytes === void 0 ? (bytes2) => bytes2 : opts.adjustScalarBytes;
  const domain = opts.domain === void 0 ? (data, ctx, phflag) => {
    abool(phflag, "phflag");
    if (ctx.length || phflag)
      throw new Error("Contexts/pre-hash are not supported");
    return data;
  } : opts.domain;
  function modN_LE(hash2) {
    return Fn2.create(bytesToNumberLE(hash2));
  }
  function getPrivateScalar(key) {
    const len = lengths.secretKey;
    abytes3(key, lengths.secretKey, "secretKey");
    const hashed = abytes3(hash(key), 2 * len, "hashedSecretKey");
    const head = adjustScalarBytes2(hashed.slice(0, len));
    const prefix = hashed.slice(len, 2 * len);
    const scalar = modN_LE(head);
    return { head, prefix, scalar };
  }
  function getExtendedPublicKey(secretKey) {
    const { head, prefix, scalar } = getPrivateScalar(secretKey);
    const point = BASE.multiply(scalar);
    const pointBytes = point.toBytes();
    return { head, prefix, scalar, point, pointBytes };
  }
  function getPublicKey(secretKey) {
    return getExtendedPublicKey(secretKey).pointBytes;
  }
  function hashDomainToScalar(context = Uint8Array.of(), ...msgs) {
    const msg = concatBytes2(...msgs);
    return modN_LE(hash(domain(msg, abytes3(context, void 0, "context"), !!prehash)));
  }
  function sign(msg, secretKey, options2 = {}) {
    validateObject(options2, {}, {}, "options");
    msg = copyBytes(abytes3(msg, void 0, "message"));
    if (prehash)
      msg = prehash(msg);
    const { prefix, scalar, pointBytes } = getExtendedPublicKey(secretKey);
    const r = hashDomainToScalar(options2.context, prefix, msg);
    const R2 = BASE.multiply(r).toBytes();
    const k = hashDomainToScalar(options2.context, R2, pointBytes, msg);
    const s2 = Fn2.create(r + k * scalar);
    if (!Fn2.isValid(s2))
      throw new Error("sign failed: invalid s");
    const rs3 = concatBytes2(R2, Fn2.toBytes(s2));
    return abytes3(rs3, lengths.signature, "result");
  }
  const verifyOpts = {
    zip215: opts.zip215
  };
  function verify(sig, msg, publicKey, options2 = verifyOpts) {
    validateObject(options2);
    const { context } = options2;
    const zip215 = options2.zip215 === void 0 ? !!verifyOpts.zip215 : options2.zip215;
    const len = lengths.signature;
    sig = abytes3(sig, len, "signature");
    msg = abytes3(msg, void 0, "message");
    publicKey = abytes3(publicKey, lengths.publicKey, "publicKey");
    if (zip215 !== void 0)
      abool(zip215, "zip215");
    if (prehash)
      msg = prehash(msg);
    const mid = len / 2;
    const r = sig.subarray(0, mid);
    const s2 = bytesToNumberLE(sig.subarray(mid, len));
    let A2, R2, SB2;
    try {
      A2 = Point.fromBytes(publicKey, zip215);
      R2 = Point.fromBytes(r, zip215);
      SB2 = BASE.multiplyUnsafe(s2);
    } catch (error) {
      return false;
    }
    if (!zip215 && A2.isSmallOrder())
      return false;
    const k = hashDomainToScalar(context, r, publicKey, msg);
    const RkA = R2.add(A2.multiplyUnsafe(k));
    return RkA.subtract(SB2).clearCofactor().is0();
  }
  const _size = Fp2.BYTES;
  const lengths = {
    secretKey: _size,
    publicKey: _size,
    signature: 2 * _size,
    seed: _size
  };
  function randomSecretKey(seed) {
    seed = seed === void 0 ? randomBytes4(lengths.seed) : seed;
    return abytes3(seed, lengths.seed, "seed");
  }
  function isValidSecretKey(key) {
    return isBytes4(key) && key.length === lengths.secretKey;
  }
  function isValidPublicKey(key, zip215) {
    try {
      return !!Point.fromBytes(key, zip215 === void 0 ? verifyOpts.zip215 : zip215);
    } catch (error) {
      return false;
    }
  }
  const utils2 = {
    getExtendedPublicKey,
    randomSecretKey,
    isValidSecretKey,
    isValidPublicKey,
    /** Converts an Edwards public key to a companion Montgomery public key. */
    toMontgomery(publicKey) {
      if (toMontgomery2 === void 0)
        throw new Error("Montgomery conversion is not supported for this curve");
      return toMontgomery2(Point.fromBytes(publicKey));
    },
    toMontgomerySecret(secretKey) {
      if (toMontgomerySecret2 === void 0)
        throw new Error("Montgomery conversion is not supported for this curve");
      return toMontgomerySecret2(secretKey);
    }
  };
  Object.freeze(lengths);
  Object.freeze(utils2);
  return Object.freeze({
    keygen: createKeygen(randomSecretKey, getPublicKey),
    getPublicKey,
    sign,
    verify,
    utils: utils2,
    Point,
    lengths
  });
}

// node_modules/@noble/curves/ed25519.js
var _1n5 = /* @__PURE__ */ BigInt(1);
var _2n3 = /* @__PURE__ */ BigInt(2);
var _5n2 = /* @__PURE__ */ BigInt(5);
var _8n3 = /* @__PURE__ */ BigInt(8);
var ed25519_CURVE_p = /* @__PURE__ */ BigInt("0x7fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffed");
var ed25519_CURVE = /* @__PURE__ */ (() => ({
  p: ed25519_CURVE_p,
  n: BigInt("0x1000000000000000000000000000000014def9dea2f79cd65812631a5cf5d3ed"),
  h: _8n3,
  a: BigInt("0x7fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffec"),
  d: BigInt("0x52036cee2b6ffe738cc740797779e89800700a4d4141d8ab75eb4dca135978a3"),
  Gx: BigInt("0x216936d3cd6e53fec0a4e231fdd6dc5c692cc7609525a7b2c9562d608f25d51a"),
  Gy: BigInt("0x6666666666666666666666666666666666666666666666666666666666666658")
}))();
function ed25519_pow_2_252_3(x3) {
  const _10n = BigInt(10), _20n = BigInt(20), _40n = BigInt(40), _80n = BigInt(80);
  const P8 = ed25519_CURVE_p;
  const x22 = x3 * x3 % P8;
  const b2 = x22 * x3 % P8;
  const b42 = pow22(b2, _2n3, P8) * b2 % P8;
  const b52 = pow22(b42, _1n5, P8) * x3 % P8;
  const b10 = pow22(b52, _5n2, P8) * b52 % P8;
  const b20 = pow22(b10, _10n, P8) * b10 % P8;
  const b40 = pow22(b20, _20n, P8) * b20 % P8;
  const b80 = pow22(b40, _40n, P8) * b40 % P8;
  const b160 = pow22(b80, _80n, P8) * b80 % P8;
  const b240 = pow22(b160, _80n, P8) * b80 % P8;
  const b250 = pow22(b240, _10n, P8) * b10 % P8;
  const pow_p_5_8 = pow22(b250, _2n3, P8) * x3 % P8;
  return { pow_p_5_8, b2 };
}
function adjustScalarBytes(bytes2) {
  bytes2[0] &= 248;
  bytes2[31] &= 127;
  bytes2[31] |= 64;
  return bytes2;
}
var ED25519_SQRT_M1 = /* @__PURE__ */ BigInt("19681161376707505956807079304988542015446066515923890162744021073123829784752");
function uvRatio2(u2, v2) {
  const P8 = ed25519_CURVE_p;
  const v32 = mod2(v2 * v2 * v2, P8);
  const v72 = mod2(v32 * v32 * v2, P8);
  const pow3 = ed25519_pow_2_252_3(u2 * v72).pow_p_5_8;
  let x3 = mod2(u2 * v32 * pow3, P8);
  const vx2 = mod2(v2 * x3 * x3, P8);
  const root1 = x3;
  const root2 = mod2(x3 * ED25519_SQRT_M1, P8);
  const useRoot1 = vx2 === u2;
  const useRoot2 = vx2 === mod2(-u2, P8);
  const noRoot = vx2 === mod2(-u2 * ED25519_SQRT_M1, P8);
  if (useRoot1)
    x3 = root1;
  if (useRoot2 || noRoot)
    x3 = root2;
  if (isNegativeLE(x3, P8))
    x3 = mod2(-x3, P8);
  return { isValid: useRoot1 || useRoot2, value: x3 };
}
var ed25519_Point = /* @__PURE__ */ edwards(ed25519_CURVE, { uvRatio: uvRatio2 });
var Fp = /* @__PURE__ */ (() => ed25519_Point.Fp)();
function toMontgomery(point) {
  const { y: y2 } = point;
  return Fp.toBytes(Fp.div(_1n5 + y2, _1n5 - y2));
}
function toMontgomerySecret(secretKey) {
  const size = ed25519_Point.Fp.BYTES;
  abytes2(secretKey, size);
  return adjustScalarBytes(sha5122(secretKey.subarray(0, size))).subarray(0, size);
}
function ed(opts) {
  return eddsa(ed25519_Point, sha5122, Object.assign({ adjustScalarBytes, toMontgomery, toMontgomerySecret, zip215: true }, opts));
}
var ed25519 = /* @__PURE__ */ ed({});

// node_modules/micro-key-producer/node_modules/@noble/hashes/hmac.js
init_define_BUNDLED_UI();

// node_modules/micro-key-producer/node_modules/@noble/hashes/utils.js
init_define_BUNDLED_UI();
function isBytes5(a) {
  return a instanceof Uint8Array || ArrayBuffer.isView(a) && a.constructor.name === "Uint8Array" && "BYTES_PER_ELEMENT" in a && a.BYTES_PER_ELEMENT === 1;
}
var atitle3 = (title) => title ? `"${title}" ` : "";
function anumber5(n, title = "") {
  if (typeof n !== "number")
    throw new TypeError(atitle3(title) + "expected number, got " + typeof n);
  if (!Number.isSafeInteger(n) || n < 0)
    throw new RangeError(atitle3(title) + "expected integer >= 0, got " + n);
  return n;
}
function abytes4(value, length, title = "") {
  if (isBytes5(value) && (length === void 0 || value.length === length))
    return value;
  if (length !== void 0)
    anumber5(length, "length");
  const bytes2 = isBytes5(value);
  const ofLen = length !== void 0 ? ` of length ${length}` : "";
  const got = bytes2 ? `length=${value.length}` : `type=${typeof value}`;
  const message = atitle3(title) + "expected Uint8Array" + ofLen + ", got " + got;
  if (!bytes2)
    throw new TypeError(message);
  throw new RangeError(message);
}
function ahash2(h3) {
  if (typeof h3 !== "function" || typeof h3.create !== "function")
    throw new TypeError("expected hash wrapped by utils.createHasher");
  anumber5(h3.outputLen);
  anumber5(h3.blockLen);
  if (h3.outputLen < 1 || h3.blockLen < 1)
    throw new Error("hash blockLen / outputLen must be >= 1");
}
var aobject3 = (value, label) => {
  if (value === null || typeof value !== "object" || Array.isArray(value))
    throw new TypeError((label === "object" ? "" : `"${label}" `) + "expected object, got type=" + typeof value);
};
var aopts2 = (value, label) => {
  aobject3(value, label);
  const proto = Object.getPrototypeOf(value);
  if (proto !== Object.prototype && proto !== null)
    throw new TypeError(`"${label}" expected plain object`);
  if (Object.hasOwn(value, "__proto__"))
    throw new TypeError(`"${label}.__proto__" is not allowed`);
};
function aexists3(instance, checkFinished = true) {
  if (instance.destroyed)
    throw new Error("hash was destroyed");
  if (checkFinished && instance.finished)
    throw new Error("digest() was already called");
}
function aoutput3(out, instance) {
  abytes4(out, void 0, "output");
  const min = instance.outputLen;
  if (!(out.length >= min)) {
    throw new RangeError('"output" expected length >= ' + min);
  }
}
function clean3(...arrays) {
  for (let i2 = 0; i2 < arrays.length; i2++) {
    arrays[i2].fill(0);
  }
}
function createView3(arr) {
  return new DataView(arr.buffer, arr.byteOffset, arr.byteLength);
}
function rotr3(word, shift) {
  return word << 32 - shift | word >>> shift;
}
function rotl(word, shift) {
  return word << shift | word >>> 32 - shift >>> 0;
}
var hasHexBuiltin2 = /* @__PURE__ */ (() => (
  // @ts-ignore
  typeof Uint8Array.from([]).toHex === "function" && typeof Uint8Array.fromHex === "function"
))();
var hexes2 = /* @__PURE__ */ Array.from({ length: 256 }, (_2, i2) => i2.toString(16).padStart(2, "0"));
function bytesToHex3(bytes2) {
  abytes4(bytes2);
  if (hasHexBuiltin2)
    return bytes2.toHex();
  let hex = "";
  for (let i2 = 0; i2 < bytes2.length; i2++) {
    hex += hexes2[bytes2[i2]];
  }
  return hex;
}
function utf8ToBytes2(str) {
  if (typeof str !== "string")
    throw new TypeError("string expected");
  const encoded = new TextEncoder().encode(str);
  try {
    return new Uint8Array(encoded);
  } finally {
    clean3(encoded);
  }
}
function concatBytes3(...arrays) {
  let sum = 0;
  for (let i2 = 0; i2 < arrays.length; i2++) {
    const a = arrays[i2];
    abytes4(a);
    sum += a.length;
  }
  const res = new Uint8Array(sum);
  for (let i2 = 0, pad = 0; i2 < arrays.length; i2++) {
    const a = arrays[i2];
    res.set(a, pad);
    pad += a.length;
  }
  return res;
}
function checkOpts3(defaults2, opts, title = "opts") {
  aopts2(defaults2, "defaults");
  if (opts !== void 0)
    aopts2(opts, title);
  const merged = Object.assign(/* @__PURE__ */ Object.create(null), defaults2, opts);
  return merged;
}
function createHasher3(hashCons, info = {}) {
  if (typeof hashCons !== "function")
    throw new TypeError('"hashCons" expected function, got type=' + typeof hashCons);
  info = checkOpts3({}, info, "info");
  const hashC = (msg, opts) => hashCons(opts).update(msg).digest();
  const tmp = hashCons(void 0);
  hashC.outputLen = tmp.outputLen;
  hashC.blockLen = tmp.blockLen;
  hashC.canXOF = tmp.canXOF;
  hashC.create = (opts) => hashCons(opts);
  Object.assign(hashC, info);
  return Object.freeze(hashC);
}
var oidNist2 = (suffix) => ({
  // Current NIST hashAlgs suffixes used here fit in one DER subidentifier octet.
  // Larger suffix values would need base-128 OID encoding and a different length byte.
  oid: Uint8Array.from([6, 9, 96, 134, 72, 1, 101, 3, 4, 2, suffix])
});

// node_modules/micro-key-producer/node_modules/@noble/hashes/hmac.js
var _HMAC = class {
  oHash;
  iHash;
  blockLen;
  outputLen;
  canXOF = false;
  finished = false;
  destroyed = false;
  constructor(hash, key) {
    ahash2(hash);
    abytes4(key, void 0, "key");
    this.iHash = hash.create();
    if (typeof this.iHash.update !== "function")
      throw new Error("expected Hash instance");
    this.blockLen = this.iHash.blockLen;
    this.outputLen = this.iHash.outputLen;
    const blockLen = this.blockLen;
    const pad = new Uint8Array(blockLen);
    pad.set(key.length > blockLen ? hash.create().update(key).digest() : key);
    for (let i2 = 0; i2 < pad.length; i2++)
      pad[i2] ^= 54;
    this.iHash.update(pad);
    this.oHash = hash.create();
    for (let i2 = 0; i2 < pad.length; i2++)
      pad[i2] ^= 54 ^ 92;
    this.oHash.update(pad);
    clean3(pad);
  }
  update(buf) {
    aexists3(this);
    this.iHash.update(buf);
    return this;
  }
  digestInto(out) {
    aexists3(this);
    aoutput3(out, this);
    this.finished = true;
    const buf = out.subarray(0, this.outputLen);
    this.iHash.digestInto(buf);
    this.oHash.update(buf);
    this.oHash.digestInto(buf);
    this.destroy();
  }
  digest() {
    const out = new Uint8Array(this.oHash.outputLen);
    this.digestInto(out);
    return out;
  }
  _cloneInto(to2) {
    to2 ||= Object.create(Object.getPrototypeOf(this), {});
    const { oHash, iHash, finished, destroyed, blockLen, outputLen, canXOF } = this;
    to2 = to2;
    to2.finished = finished;
    to2.destroyed = destroyed;
    to2.blockLen = blockLen;
    to2.outputLen = outputLen;
    to2.canXOF = canXOF;
    to2.oHash = oHash._cloneInto(to2.oHash);
    to2.iHash = iHash._cloneInto(to2.iHash);
    return to2;
  }
  clone() {
    return this._cloneInto();
  }
  destroy() {
    this.destroyed = true;
    this.oHash.destroy();
    this.iHash.destroy();
  }
};
var hmac2 = /* @__PURE__ */ (() => {
  const hmac_ = ((hash, key, message) => new _HMAC(hash, key).update(message).digest());
  hmac_.create = (hash, key) => new _HMAC(hash, key);
  return hmac_;
})();

// node_modules/micro-key-producer/node_modules/@noble/hashes/legacy.js
init_define_BUNDLED_UI();

// node_modules/micro-key-producer/node_modules/@noble/hashes/_md.js
init_define_BUNDLED_UI();

// node_modules/micro-key-producer/node_modules/@noble/hashes/_u64.js
init_define_BUNDLED_UI();
var U32_MASK643 = /* @__PURE__ */ (() => BigInt(2 ** 32 - 1))();
var _32n3 = /* @__PURE__ */ BigInt(32);
function fromBig3(n, le = false) {
  if (le)
    return { h: Number(n & U32_MASK643), l: Number(n >> _32n3 & U32_MASK643) };
  return { h: Number(n >> _32n3 & U32_MASK643) | 0, l: Number(n & U32_MASK643) | 0 };
}
function split3(lst, le = false) {
  const len = lst.length;
  let Ah = new Uint32Array(len);
  let Al2 = new Uint32Array(len);
  for (let i2 = 0; i2 < len; i2++) {
    const { h: h3, l: l3 } = fromBig3(lst[i2], le);
    [Ah[i2], Al2[i2]] = [h3, l3];
  }
  return [Ah, Al2];
}
var fromNumH2 = (n) => n / 2 ** 32 | 0;
var fromNumL2 = (n) => n >>> 0;
function setU64FromNum2(view, byteOffset, n, isLE) {
  const h3 = fromNumH2(n);
  const l3 = fromNumL2(n);
  view.setUint32(byteOffset, isLE ? l3 : h3, isLE);
  view.setUint32(byteOffset + 4, isLE ? h3 : l3, isLE);
}
var shrSH3 = (h3, _l, s2) => h3 >>> s2;
var shrSL3 = (h3, l3, s2) => h3 << 32 - s2 | l3 >>> s2;
var rotrSH3 = (h3, l3, s2) => h3 >>> s2 | l3 << 32 - s2;
var rotrSL3 = (h3, l3, s2) => h3 << 32 - s2 | l3 >>> s2;
var rotrBH3 = (h3, l3, s2) => h3 << 64 - s2 | l3 >>> s2 - 32;
var rotrBL3 = (h3, l3, s2) => h3 >>> s2 - 32 | l3 << 64 - s2;
function add3(Ah, Al2, Bh, Bl2) {
  const l3 = (Al2 >>> 0) + (Bl2 >>> 0);
  return { h: Ah + Bh + (l3 / 2 ** 32 | 0) | 0, l: l3 | 0 };
}
var add3L3 = (Al2, Bl2, Cl2) => (Al2 >>> 0) + (Bl2 >>> 0) + (Cl2 >>> 0);
var add3H3 = (low, Ah, Bh, Ch2) => Ah + Bh + Ch2 + (low / 2 ** 32 | 0) | 0;
var add4L3 = (Al2, Bl2, Cl2, Dl2) => (Al2 >>> 0) + (Bl2 >>> 0) + (Cl2 >>> 0) + (Dl2 >>> 0);
var add4H3 = (low, Ah, Bh, Ch2, Dh2) => Ah + Bh + Ch2 + Dh2 + (low / 2 ** 32 | 0) | 0;
var add5L3 = (Al2, Bl2, Cl2, Dl2, El2) => (Al2 >>> 0) + (Bl2 >>> 0) + (Cl2 >>> 0) + (Dl2 >>> 0) + (El2 >>> 0);
var add5H3 = (low, Ah, Bh, Ch2, Dh2, Eh) => Ah + Bh + Ch2 + Dh2 + Eh + (low / 2 ** 32 | 0) | 0;

// node_modules/micro-key-producer/node_modules/@noble/hashes/_md.js
function Chi3(a, b2, c) {
  return a & b2 ^ ~a & c;
}
function Maj3(a, b2, c) {
  return a & b2 ^ a & c ^ b2 & c;
}
var HashMD3 = class {
  blockLen;
  outputLen;
  canXOF = false;
  padOffset;
  isLE;
  // For partial updates less than block size
  buffer;
  view;
  finished = false;
  length = 0;
  pos = 0;
  destroyed = false;
  constructor(blockLen, outputLen, padOffset, isLE) {
    this.blockLen = blockLen;
    this.outputLen = outputLen;
    this.padOffset = padOffset;
    this.isLE = isLE;
    this.buffer = new Uint8Array(blockLen);
    this.view = createView3(this.buffer);
  }
  update(data) {
    aexists3(this);
    abytes4(data);
    const { view, buffer, blockLen } = this;
    const len = data.length;
    let processed = false;
    for (let pos = 0; pos < len; ) {
      const take = Math.min(blockLen - this.pos, len - pos);
      if (take === blockLen) {
        const dataView = createView3(data);
        for (; blockLen <= len - pos; pos += blockLen)
          this.process(dataView, pos);
        processed = true;
        continue;
      }
      buffer.set(pos === 0 && take === len ? data : data.subarray(pos, pos + take), this.pos);
      this.pos += take;
      pos += take;
      if (this.pos === blockLen) {
        this.process(view, 0);
        this.pos = 0;
        processed = true;
      }
    }
    this.length += data.length;
    if (processed)
      this.roundClean();
    return this;
  }
  digestInto(out) {
    aexists3(this);
    aoutput3(out, this);
    this.finished = true;
    const { buffer, view, blockLen, isLE } = this;
    let { pos } = this;
    buffer[pos++] = 128;
    buffer.fill(0, pos);
    if (this.padOffset > blockLen - pos) {
      this.process(view, 0);
      buffer.fill(0);
    }
    setU64FromNum2(view, blockLen - 8, this.length * 8, isLE);
    this.process(view, 0);
    this.roundClean();
    const oview = out === buffer ? view : createView3(out);
    const len = this.outputLen;
    const outLen = len / 4;
    const state = this.get();
    if (len % 4 || outLen > state.length)
      throw new Error("invalid outputLen");
    for (let i2 = 0; i2 < outLen; i2++)
      oview.setUint32(4 * i2, state[i2], isLE);
  }
  digest() {
    const { buffer, outputLen } = this;
    this.digestInto(buffer);
    const res = buffer.slice(0, outputLen);
    this.destroy();
    return res;
  }
  _cloneIntoMeta(to2) {
    const { buffer, length, finished, destroyed, pos } = this;
    to2.destroyed = destroyed;
    to2.finished = finished;
    to2.length = length;
    to2.pos = pos;
    if (pos)
      to2.buffer.set(buffer);
    return to2;
  }
  clone() {
    return this._cloneInto();
  }
};
var SHA256_IV3 = /* @__PURE__ */ Uint32Array.from([
  1779033703,
  3144134277,
  1013904242,
  2773480762,
  1359893119,
  2600822924,
  528734635,
  1541459225
]);
var SHA512_IV3 = /* @__PURE__ */ Uint32Array.from([
  1779033703,
  4089235720,
  3144134277,
  2227873595,
  1013904242,
  4271175723,
  2773480762,
  1595750129,
  1359893119,
  2917565137,
  2600822924,
  725511199,
  528734635,
  4215389547,
  1541459225,
  327033209
]);

// node_modules/micro-key-producer/node_modules/@noble/hashes/legacy.js
var Rho160 = /* @__PURE__ */ Uint8Array.from([
  7,
  4,
  13,
  1,
  10,
  6,
  15,
  3,
  12,
  0,
  9,
  5,
  2,
  14,
  11,
  8
]);
var Id160 = /* @__PURE__ */ (() => Uint8Array.from(new Array(16).fill(0).map((_2, i2) => i2)))();
var Pi160 = /* @__PURE__ */ (() => Id160.map((i2) => (9 * i2 + 5) % 16))();
var idxLR = /* @__PURE__ */ (() => {
  const L = [Id160];
  const R2 = [Pi160];
  const res = [L, R2];
  for (let i2 = 0; i2 < 4; i2++)
    for (let j of res)
      j.push(j[i2].map((k) => Rho160[k]));
  return res;
})();
var idxL = /* @__PURE__ */ (() => idxLR[0])();
var idxR = /* @__PURE__ */ (() => idxLR[1])();
var shifts160 = /* @__PURE__ */ [
  [11, 14, 15, 12, 5, 8, 7, 9, 11, 13, 14, 15, 6, 7, 9, 8],
  [12, 13, 11, 15, 6, 9, 9, 7, 12, 15, 11, 13, 7, 8, 7, 7],
  [13, 15, 14, 11, 7, 7, 6, 8, 13, 14, 13, 12, 5, 5, 6, 9],
  [14, 11, 12, 14, 8, 6, 5, 5, 15, 12, 15, 14, 9, 9, 8, 6],
  [15, 12, 13, 13, 9, 5, 8, 6, 14, 11, 12, 11, 8, 6, 5, 5]
].map((i2) => Uint8Array.from(i2));
var shiftsL160 = /* @__PURE__ */ idxL.map((idx, i2) => idx.map((j) => shifts160[i2][j]));
var shiftsR160 = /* @__PURE__ */ idxR.map((idx, i2) => idx.map((j) => shifts160[i2][j]));
var Kl160 = /* @__PURE__ */ Uint32Array.from([
  0,
  1518500249,
  1859775393,
  2400959708,
  2840853838
]);
var Kr160 = /* @__PURE__ */ Uint32Array.from([
  1352829926,
  1548603684,
  1836072691,
  2053994217,
  0
]);
function ripemd_f(group, x3, y2, z2) {
  if (group === 0)
    return x3 ^ y2 ^ z2;
  if (group === 1)
    return x3 & y2 | ~x3 & z2;
  if (group === 2)
    return (x3 | ~y2) ^ z2;
  if (group === 3)
    return x3 & z2 | y2 & ~z2;
  return x3 ^ (y2 | ~z2);
}
var BUF_160 = /* @__PURE__ */ new Uint32Array(16);
var _RIPEMD160 = class extends HashMD3 {
  h0 = 1732584193 | 0;
  h1 = 4023233417 | 0;
  h2 = 2562383102 | 0;
  h3 = 271733878 | 0;
  h4 = 3285377520 | 0;
  constructor() {
    super(64, 20, 8, true);
  }
  get() {
    const { h0, h1: h12, h2: h22, h3, h4: h42 } = this;
    return [h0, h12, h22, h3, h42];
  }
  set(h0, h12, h22, h3, h42) {
    this.h0 = h0 | 0;
    this.h1 = h12 | 0;
    this.h2 = h22 | 0;
    this.h3 = h3 | 0;
    this.h4 = h42 | 0;
  }
  _cloneInto(to2) {
    (to2 ||= new this.constructor()).set(...this.get());
    return this._cloneIntoMeta(to2);
  }
  process(view, offset) {
    for (let i2 = 0; i2 < 16; i2++, offset += 4)
      BUF_160[i2] = view.getUint32(offset, true);
    let al2 = this.h0 | 0, ar2 = al2, bl2 = this.h1 | 0, br3 = bl2, cl2 = this.h2 | 0, cr3 = cl2, dl2 = this.h3 | 0, dr2 = dl2, el2 = this.h4 | 0, er3 = el2;
    for (let group = 0; group < 5; group++) {
      const rGroup = 4 - group;
      const hbl = Kl160[group], hbr = Kr160[group];
      const rl2 = idxL[group], rr3 = idxR[group];
      const sl2 = shiftsL160[group], sr2 = shiftsR160[group];
      for (let i2 = 0; i2 < 16; i2++) {
        const tl2 = rotl(al2 + ripemd_f(group, bl2, cl2, dl2) + BUF_160[rl2[i2]] + hbl, sl2[i2]) + el2 | 0;
        al2 = el2, el2 = dl2, dl2 = rotl(cl2, 10) | 0, cl2 = bl2, bl2 = tl2;
      }
      for (let i2 = 0; i2 < 16; i2++) {
        const tr2 = rotl(ar2 + ripemd_f(rGroup, br3, cr3, dr2) + BUF_160[rr3[i2]] + hbr, sr2[i2]) + er3 | 0;
        ar2 = er3, er3 = dr2, dr2 = rotl(cr3, 10) | 0, cr3 = br3, br3 = tr2;
      }
    }
    this.set(this.h1 + cl2 + dr2 | 0, this.h2 + dl2 + er3 | 0, this.h3 + el2 + ar2 | 0, this.h4 + al2 + br3 | 0, this.h0 + bl2 + cr3 | 0);
  }
  roundClean() {
    clean3(BUF_160);
  }
  destroy() {
    this.destroyed = true;
    clean3(this.buffer);
    this.set(0, 0, 0, 0, 0);
  }
};
var ripemd160 = /* @__PURE__ */ createHasher3(() => new _RIPEMD160());

// node_modules/micro-key-producer/node_modules/@noble/hashes/sha2.js
init_define_BUNDLED_UI();
var SHA256_K2 = /* @__PURE__ */ Uint32Array.from([
  1116352408,
  1899447441,
  3049323471,
  3921009573,
  961987163,
  1508970993,
  2453635748,
  2870763221,
  3624381080,
  310598401,
  607225278,
  1426881987,
  1925078388,
  2162078206,
  2614888103,
  3248222580,
  3835390401,
  4022224774,
  264347078,
  604807628,
  770255983,
  1249150122,
  1555081692,
  1996064986,
  2554220882,
  2821834349,
  2952996808,
  3210313671,
  3336571891,
  3584528711,
  113926993,
  338241895,
  666307205,
  773529912,
  1294757372,
  1396182291,
  1695183700,
  1986661051,
  2177026350,
  2456956037,
  2730485921,
  2820302411,
  3259730800,
  3345764771,
  3516065817,
  3600352804,
  4094571909,
  275423344,
  430227734,
  506948616,
  659060556,
  883997877,
  958139571,
  1322822218,
  1537002063,
  1747873779,
  1955562222,
  2024104815,
  2227730452,
  2361852424,
  2428436474,
  2756734187,
  3204031479,
  3329325298
]);
var SHA256_W2 = /* @__PURE__ */ new Uint32Array(64);
var SHA2_32B = class extends HashMD3 {
  // We cannot use array here since array allows indexing by variable
  // which means optimizer/compiler cannot use registers.
  // Numeric initializers matter: starting the fields as `undefined` changes
  // V8's field representation and makes sha256 3x slower (measured).
  A = 0;
  B = 0;
  C = 0;
  D = 0;
  E = 0;
  F = 0;
  G = 0;
  H = 0;
  constructor(outputLen, IV2) {
    super(64, outputLen, 8, false);
    this.A = IV2[0] | 0;
    this.B = IV2[1] | 0;
    this.C = IV2[2] | 0;
    this.D = IV2[3] | 0;
    this.E = IV2[4] | 0;
    this.F = IV2[5] | 0;
    this.G = IV2[6] | 0;
    this.H = IV2[7] | 0;
  }
  get() {
    const { A: A2, B: B3, C: C3, D: D10, E, F: F9, G: G2, H } = this;
    return [A2, B3, C3, D10, E, F9, G2, H];
  }
  // prettier-ignore
  set(A2, B3, C3, D10, E, F9, G2, H) {
    this.A = A2 | 0;
    this.B = B3 | 0;
    this.C = C3 | 0;
    this.D = D10 | 0;
    this.E = E | 0;
    this.F = F9 | 0;
    this.G = G2 | 0;
    this.H = H | 0;
  }
  _cloneInto(to2) {
    (to2 ||= new this.constructor()).set(...this.get());
    return this._cloneIntoMeta(to2);
  }
  process(view, offset) {
    for (let i2 = 0; i2 < 16; i2++, offset += 4)
      SHA256_W2[i2] = view.getUint32(offset, false);
    for (let i2 = 16; i2 < 64; i2++) {
      const W15 = SHA256_W2[i2 - 15];
      const W2 = SHA256_W2[i2 - 2];
      const s0 = rotr3(W15, 7) ^ rotr3(W15, 18) ^ W15 >>> 3;
      const s12 = rotr3(W2, 17) ^ rotr3(W2, 19) ^ W2 >>> 10;
      SHA256_W2[i2] = s12 + SHA256_W2[i2 - 7] + s0 + SHA256_W2[i2 - 16] | 0;
    }
    let { A: A2, B: B3, C: C3, D: D10, E, F: F9, G: G2, H } = this;
    for (let i2 = 0; i2 < 64; i2++) {
      const sigma1 = rotr3(E, 6) ^ rotr3(E, 11) ^ rotr3(E, 25);
      const T1 = H + sigma1 + Chi3(E, F9, G2) + SHA256_K2[i2] + SHA256_W2[i2] | 0;
      const sigma0 = rotr3(A2, 2) ^ rotr3(A2, 13) ^ rotr3(A2, 22);
      const T22 = sigma0 + Maj3(A2, B3, C3) | 0;
      H = G2;
      G2 = F9;
      F9 = E;
      E = D10 + T1 | 0;
      D10 = C3;
      C3 = B3;
      B3 = A2;
      A2 = T1 + T22 | 0;
    }
    A2 = A2 + this.A | 0;
    B3 = B3 + this.B | 0;
    C3 = C3 + this.C | 0;
    D10 = D10 + this.D | 0;
    E = E + this.E | 0;
    F9 = F9 + this.F | 0;
    G2 = G2 + this.G | 0;
    H = H + this.H | 0;
    this.set(A2, B3, C3, D10, E, F9, G2, H);
  }
  roundClean() {
    clean3(SHA256_W2);
  }
  destroy() {
    this.destroyed = true;
    this.set(0, 0, 0, 0, 0, 0, 0, 0);
    clean3(this.buffer);
  }
};
var _SHA256 = class extends SHA2_32B {
  constructor() {
    super(32, SHA256_IV3);
  }
};
var K5123 = /* @__PURE__ */ (() => split3([
  "0x428a2f98d728ae22",
  "0x7137449123ef65cd",
  "0xb5c0fbcfec4d3b2f",
  "0xe9b5dba58189dbbc",
  "0x3956c25bf348b538",
  "0x59f111f1b605d019",
  "0x923f82a4af194f9b",
  "0xab1c5ed5da6d8118",
  "0xd807aa98a3030242",
  "0x12835b0145706fbe",
  "0x243185be4ee4b28c",
  "0x550c7dc3d5ffb4e2",
  "0x72be5d74f27b896f",
  "0x80deb1fe3b1696b1",
  "0x9bdc06a725c71235",
  "0xc19bf174cf692694",
  "0xe49b69c19ef14ad2",
  "0xefbe4786384f25e3",
  "0x0fc19dc68b8cd5b5",
  "0x240ca1cc77ac9c65",
  "0x2de92c6f592b0275",
  "0x4a7484aa6ea6e483",
  "0x5cb0a9dcbd41fbd4",
  "0x76f988da831153b5",
  "0x983e5152ee66dfab",
  "0xa831c66d2db43210",
  "0xb00327c898fb213f",
  "0xbf597fc7beef0ee4",
  "0xc6e00bf33da88fc2",
  "0xd5a79147930aa725",
  "0x06ca6351e003826f",
  "0x142929670a0e6e70",
  "0x27b70a8546d22ffc",
  "0x2e1b21385c26c926",
  "0x4d2c6dfc5ac42aed",
  "0x53380d139d95b3df",
  "0x650a73548baf63de",
  "0x766a0abb3c77b2a8",
  "0x81c2c92e47edaee6",
  "0x92722c851482353b",
  "0xa2bfe8a14cf10364",
  "0xa81a664bbc423001",
  "0xc24b8b70d0f89791",
  "0xc76c51a30654be30",
  "0xd192e819d6ef5218",
  "0xd69906245565a910",
  "0xf40e35855771202a",
  "0x106aa07032bbd1b8",
  "0x19a4c116b8d2d0c8",
  "0x1e376c085141ab53",
  "0x2748774cdf8eeb99",
  "0x34b0bcb5e19b48a8",
  "0x391c0cb3c5c95a63",
  "0x4ed8aa4ae3418acb",
  "0x5b9cca4f7763e373",
  "0x682e6ff3d6b2b8a3",
  "0x748f82ee5defb2fc",
  "0x78a5636f43172f60",
  "0x84c87814a1f0ab72",
  "0x8cc702081a6439ec",
  "0x90befffa23631e28",
  "0xa4506cebde82bde9",
  "0xbef9a3f7b2c67915",
  "0xc67178f2e372532b",
  "0xca273eceea26619c",
  "0xd186b8c721c0c207",
  "0xeada7dd6cde0eb1e",
  "0xf57d4f7fee6ed178",
  "0x06f067aa72176fba",
  "0x0a637dc5a2c898a6",
  "0x113f9804bef90dae",
  "0x1b710b35131c471b",
  "0x28db77f523047d84",
  "0x32caab7b40c72493",
  "0x3c9ebe0a15c9bebc",
  "0x431d67c49c100d4c",
  "0x4cc5d4becb3e42b6",
  "0x597f299cfc657e2a",
  "0x5fcb6fab3ad6faec",
  "0x6c44198c4a475817"
].map((n) => BigInt(n))))();
var SHA512_Kh3 = /* @__PURE__ */ (() => K5123[0])();
var SHA512_Kl3 = /* @__PURE__ */ (() => K5123[1])();
var SHA512_W_H3 = /* @__PURE__ */ new Uint32Array(80);
var SHA512_W_L3 = /* @__PURE__ */ new Uint32Array(80);
var SHA2_64B2 = class extends HashMD3 {
  // We cannot use array here since array allows indexing by variable
  // which means optimizer/compiler cannot use registers.
  // h -- high 32 bits, l -- low 32 bits
  // Numeric initializers matter: starting the fields as `undefined` changes
  // V8's field representation and slows hashing down (measured on sha256).
  Ah = 0;
  Al = 0;
  Bh = 0;
  Bl = 0;
  Ch = 0;
  Cl = 0;
  Dh = 0;
  Dl = 0;
  Eh = 0;
  El = 0;
  Fh = 0;
  Fl = 0;
  Gh = 0;
  Gl = 0;
  Hh = 0;
  Hl = 0;
  constructor(outputLen, IV2) {
    super(128, outputLen, 16, false);
    this.Ah = IV2[0] | 0;
    this.Al = IV2[1] | 0;
    this.Bh = IV2[2] | 0;
    this.Bl = IV2[3] | 0;
    this.Ch = IV2[4] | 0;
    this.Cl = IV2[5] | 0;
    this.Dh = IV2[6] | 0;
    this.Dl = IV2[7] | 0;
    this.Eh = IV2[8] | 0;
    this.El = IV2[9] | 0;
    this.Fh = IV2[10] | 0;
    this.Fl = IV2[11] | 0;
    this.Gh = IV2[12] | 0;
    this.Gl = IV2[13] | 0;
    this.Hh = IV2[14] | 0;
    this.Hl = IV2[15] | 0;
  }
  // prettier-ignore
  get() {
    const { Ah, Al: Al2, Bh, Bl: Bl2, Ch: Ch2, Cl: Cl2, Dh: Dh2, Dl: Dl2, Eh, El: El2, Fh, Fl: Fl2, Gh, Gl, Hh: Hh2, Hl: Hl2 } = this;
    return [Ah, Al2, Bh, Bl2, Ch2, Cl2, Dh2, Dl2, Eh, El2, Fh, Fl2, Gh, Gl, Hh2, Hl2];
  }
  // prettier-ignore
  set(Ah, Al2, Bh, Bl2, Ch2, Cl2, Dh2, Dl2, Eh, El2, Fh, Fl2, Gh, Gl, Hh2, Hl2) {
    this.Ah = Ah | 0;
    this.Al = Al2 | 0;
    this.Bh = Bh | 0;
    this.Bl = Bl2 | 0;
    this.Ch = Ch2 | 0;
    this.Cl = Cl2 | 0;
    this.Dh = Dh2 | 0;
    this.Dl = Dl2 | 0;
    this.Eh = Eh | 0;
    this.El = El2 | 0;
    this.Fh = Fh | 0;
    this.Fl = Fl2 | 0;
    this.Gh = Gh | 0;
    this.Gl = Gl | 0;
    this.Hh = Hh2 | 0;
    this.Hl = Hl2 | 0;
  }
  _cloneInto(to2) {
    (to2 ||= new this.constructor()).set(...this.get());
    return this._cloneIntoMeta(to2);
  }
  process(view, offset) {
    for (let i2 = 0; i2 < 16; i2++, offset += 4) {
      SHA512_W_H3[i2] = view.getUint32(offset);
      SHA512_W_L3[i2] = view.getUint32(offset += 4);
    }
    for (let i2 = 16; i2 < 80; i2++) {
      const W15h = SHA512_W_H3[i2 - 15] | 0;
      const W15l = SHA512_W_L3[i2 - 15] | 0;
      const s0h = rotrSH3(W15h, W15l, 1) ^ rotrSH3(W15h, W15l, 8) ^ shrSH3(W15h, W15l, 7);
      const s0l = rotrSL3(W15h, W15l, 1) ^ rotrSL3(W15h, W15l, 8) ^ shrSL3(W15h, W15l, 7);
      const W2h = SHA512_W_H3[i2 - 2] | 0;
      const W2l = SHA512_W_L3[i2 - 2] | 0;
      const s1h = rotrSH3(W2h, W2l, 19) ^ rotrBH3(W2h, W2l, 61) ^ shrSH3(W2h, W2l, 6);
      const s1l = rotrSL3(W2h, W2l, 19) ^ rotrBL3(W2h, W2l, 61) ^ shrSL3(W2h, W2l, 6);
      const SUMl = add4L3(s0l, s1l, SHA512_W_L3[i2 - 7], SHA512_W_L3[i2 - 16]);
      const SUMh = add4H3(SUMl, s0h, s1h, SHA512_W_H3[i2 - 7], SHA512_W_H3[i2 - 16]);
      SHA512_W_H3[i2] = SUMh | 0;
      SHA512_W_L3[i2] = SUMl | 0;
    }
    let { Ah, Al: Al2, Bh, Bl: Bl2, Ch: Ch2, Cl: Cl2, Dh: Dh2, Dl: Dl2, Eh, El: El2, Fh, Fl: Fl2, Gh, Gl, Hh: Hh2, Hl: Hl2 } = this;
    for (let i2 = 0; i2 < 80; i2++) {
      const sigma1h = rotrSH3(Eh, El2, 14) ^ rotrSH3(Eh, El2, 18) ^ rotrBH3(Eh, El2, 41);
      const sigma1l = rotrSL3(Eh, El2, 14) ^ rotrSL3(Eh, El2, 18) ^ rotrBL3(Eh, El2, 41);
      const CHIh = Eh & Fh ^ ~Eh & Gh;
      const CHIl = El2 & Fl2 ^ ~El2 & Gl;
      const T1ll = add5L3(Hl2, sigma1l, CHIl, SHA512_Kl3[i2], SHA512_W_L3[i2]);
      const T1h = add5H3(T1ll, Hh2, sigma1h, CHIh, SHA512_Kh3[i2], SHA512_W_H3[i2]);
      const T1l = T1ll | 0;
      const sigma0h = rotrSH3(Ah, Al2, 28) ^ rotrBH3(Ah, Al2, 34) ^ rotrBH3(Ah, Al2, 39);
      const sigma0l = rotrSL3(Ah, Al2, 28) ^ rotrBL3(Ah, Al2, 34) ^ rotrBL3(Ah, Al2, 39);
      const MAJh = Ah & Bh ^ Ah & Ch2 ^ Bh & Ch2;
      const MAJl = Al2 & Bl2 ^ Al2 & Cl2 ^ Bl2 & Cl2;
      Hh2 = Gh | 0;
      Hl2 = Gl | 0;
      Gh = Fh | 0;
      Gl = Fl2 | 0;
      Fh = Eh | 0;
      Fl2 = El2 | 0;
      ({ h: Eh, l: El2 } = add3(Dh2 | 0, Dl2 | 0, T1h | 0, T1l | 0));
      Dh2 = Ch2 | 0;
      Dl2 = Cl2 | 0;
      Ch2 = Bh | 0;
      Cl2 = Bl2 | 0;
      Bh = Ah | 0;
      Bl2 = Al2 | 0;
      const All = add3L3(T1l, sigma0l, MAJl);
      Ah = add3H3(All, T1h, sigma0h, MAJh);
      Al2 = All | 0;
    }
    ({ h: Ah, l: Al2 } = add3(this.Ah | 0, this.Al | 0, Ah | 0, Al2 | 0));
    ({ h: Bh, l: Bl2 } = add3(this.Bh | 0, this.Bl | 0, Bh | 0, Bl2 | 0));
    ({ h: Ch2, l: Cl2 } = add3(this.Ch | 0, this.Cl | 0, Ch2 | 0, Cl2 | 0));
    ({ h: Dh2, l: Dl2 } = add3(this.Dh | 0, this.Dl | 0, Dh2 | 0, Dl2 | 0));
    ({ h: Eh, l: El2 } = add3(this.Eh | 0, this.El | 0, Eh | 0, El2 | 0));
    ({ h: Fh, l: Fl2 } = add3(this.Fh | 0, this.Fl | 0, Fh | 0, Fl2 | 0));
    ({ h: Gh, l: Gl } = add3(this.Gh | 0, this.Gl | 0, Gh | 0, Gl | 0));
    ({ h: Hh2, l: Hl2 } = add3(this.Hh | 0, this.Hl | 0, Hh2 | 0, Hl2 | 0));
    this.set(Ah, Al2, Bh, Bl2, Ch2, Cl2, Dh2, Dl2, Eh, El2, Fh, Fl2, Gh, Gl, Hh2, Hl2);
  }
  roundClean() {
    clean3(SHA512_W_H3, SHA512_W_L3);
  }
  destroy() {
    this.destroyed = true;
    clean3(this.buffer);
    this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
};
var _SHA5122 = class extends SHA2_64B2 {
  constructor() {
    super(64, SHA512_IV3);
  }
};
var sha2562 = /* @__PURE__ */ createHasher3(
  () => new _SHA256(),
  /* @__PURE__ */ oidNist2(1)
);
var sha5123 = /* @__PURE__ */ createHasher3(
  () => new _SHA5122(),
  /* @__PURE__ */ oidNist2(3)
);

// node_modules/micro-key-producer/utils.js
init_define_BUNDLED_UI();
function astring(value, title = "") {
  if (typeof value !== "string") {
    const prefix = title && `"${title}" `;
    throw new TypeError(prefix + "expected string, got type=" + typeof value);
  }
  return value;
}

// node_modules/micro-key-producer/slip10.js
var MASTER_SECRET = /* @__PURE__ */ (() => utf8ToBytes2("ed25519 seed"))();
var HARDENED_OFFSET = 2147483648;
var ZERO = /* @__PURE__ */ (() => Uint8Array.of(0))();
var toU32 = (n, title = "number") => {
  anumber5(n, title);
  if (!Number.isSafeInteger(n) || n < 0 || n > 2 ** 32 - 1) {
    throw new RangeError(`"${title}" expected integer in range 0..2**32-1, got ${n}`);
  }
  const buf = new Uint8Array(4);
  createView3(buf).setUint32(0, n, false);
  return buf;
};
var HDKey = class _HDKey {
  // RFC 8032 public keys are bare 32-byte ENC(A); `publicKey` adds the
  // SLIP-0010/BIP-0032 0x00 prefix below.
  get publicKeyRaw() {
    return ed25519.getPublicKey(this.privateKey);
  }
  // SLIP-0010 serializes ed25519 public keys as 0x00 || ENC(A), so expose a
  // detached prefixed form here instead of the bare RFC 8032 bytes.
  get publicKey() {
    return concatBytes3(ZERO, this.publicKeyRaw);
  }
  // BIP-0032 key identifiers are HASH160 values over the serialized public key;
  // `fingerprint` truncates this to the first four bytes below.
  get pubHash() {
    return ripemd160(sha2562(this.publicKey));
  }
  // BIP-0032 fingerprints are the unsigned first four bytes of the identifier;
  // `fingerprintHex` below preserves the canonical zero-padded hex text form.
  get fingerprint() {
    return createView3(this.pubHash).getUint32(0, false);
  }
  // Render the 4-byte fingerprint through ser32 first so the text form stays
  // lowercase and zero-padded to 8 hex characters.
  get fingerprintHex() {
    return bytesToHex3(toU32(this.fingerprint));
  }
  // Render the stored parent fingerprint through the same 4-byte serializer;
  // master nodes therefore stay at the canonical `00000000`.
  get parentFingerprintHex() {
    return bytesToHex3(toU32(this.parentFingerprint));
  }
  static fromMasterSeed(seed) {
    seed = abytes4(seed, void 0, "seed");
    if (8 * seed.length < 128 || 8 * seed.length > 512) {
      throw new Error(`HDKey: wrong seed length=${seed.length}. Should be between 128 and 512 bits; 256 bits is advised)`);
    }
    const I8 = hmac2(sha5123, MASTER_SECRET, seed);
    return new _HDKey({
      privateKey: I8.slice(0, 32),
      chainCode: I8.slice(32)
    });
  }
  depth = 0;
  index = 0;
  chainCode;
  parentFingerprint = 0;
  privateKey;
  constructor(opt) {
    if (!opt || typeof opt !== "object")
      throw new Error("HDKey.constructor must not be called directly");
    abytes4(opt.privateKey, 32, "privateKey");
    abytes4(opt.chainCode, 32, "chainCode");
    this.depth = opt.depth || 0;
    this.index = opt.index || 0;
    this.parentFingerprint = opt.parentFingerprint || 0;
    if (!this.depth) {
      if (this.parentFingerprint || this.index)
        throw new Error("HDKey: zero depth with non-zero index/parent fingerprint");
    }
    this.chainCode = opt.chainCode;
    this.privateKey = opt.privateKey;
  }
  derive(path, forceHardened = false) {
    path = astring(path, "path");
    forceHardened = abool(forceHardened, "forceHardened");
    if (!/^[mM]'?/.test(path))
      throw new Error('Path must start with "m" or "M"');
    if (/^[mM]'?$/.test(path))
      return this;
    const parts2 = path.replace(/^[mM]'?\//, "").split("/");
    let child = this;
    for (const c of parts2) {
      const m3 = /^(\d+)('?)$/.exec(c);
      if (!m3 || m3.length !== 3)
        throw new Error(`Invalid child index: ${c}`);
      let idx = +m3[1];
      if (!Number.isSafeInteger(idx) || idx >= HARDENED_OFFSET)
        throw new Error("Invalid index");
      if (forceHardened || m3[2] === "'")
        idx += HARDENED_OFFSET;
      child = child.deriveChild(idx);
    }
    return child;
  }
  deriveChild(index) {
    const indexBytes = toU32(index, "index");
    if (index < HARDENED_OFFSET)
      throw new Error(`Non-hardened child derivation not possible for Ed25519 (index=${index})`);
    const data = concatBytes3(ZERO, this.privateKey, indexBytes);
    const I8 = hmac2(sha5123, this.chainCode, data);
    return new _HDKey({
      chainCode: I8.slice(32),
      depth: this.depth + 1,
      parentFingerprint: this.fingerprint,
      index,
      privateKey: I8.slice(0, 32)
    });
  }
  sign(message) {
    message = abytes4(message, void 0, "message");
    return ed25519.sign(message, this.privateKey);
  }
  verify(message, signature) {
    message = abytes4(message, void 0, "message");
    signature = abytes4(signature, 64, "signature");
    return ed25519.verify(signature, message, this.publicKeyRaw);
  }
};

// wallet.mjs
var DEFAULT_PATH = "m/44'/501'/0'/0'";
async function signerFromPhrase(phrase, path = DEFAULT_PATH) {
  if (!/^m\/44'\/501'(?:\/(?:0|[1-9][0-9]{0,9})'){0,3}$/.test(path)) {
    throw new Error("Use a hardened Solana account path beginning with m/44'/501'.");
  }
  const words = phrase.trim().normalize("NFKD").split(/\s+/u).join(" ");
  if (words.length > 512 || !validateMnemonic(words, wordlist)) {
    throw new Error("Check the spelling and order of the English recovery words.");
  }
  const seed = mnemonicToSeedSync(words);
  const master = HDKey.fromMasterSeed(seed);
  let child;
  try {
    child = master.derive(path);
    return await createKeyPairSignerFromPrivateKeyBytes(child.privateKey);
  } finally {
    seed.fill(0);
    master.privateKey.fill(0);
    master.chainCode.fill(0);
    child?.privateKey.fill(0);
    child?.chainCode.fill(0);
  }
}
async function promptForWallet(path = DEFAULT_PATH) {
  if (!process.stdin.isTTY || !process.stdout.isTTY) throw new Error("Open the main wallet launcher in an interactive terminal.");
  const silent = new Writable({ write(_chunk, _encoding, done) {
    done();
  } });
  const term = createInterface({ input: process.stdin, output: silent, terminal: true, historySize: 0 });
  const abort = new AbortController();
  term.once("SIGINT", () => abort.abort());
  term.once("close", () => abort.abort());
  try {
    process.stdout.write(`C4 PTR main wallet \xB7 ${path}
Enter the recovery phrase on this computer (input hidden), then press Enter: `);
    return await signerFromPhrase(await term.question("", { signal: abort.signal }), path);
  } finally {
    term.close();
    silent.end();
    process.stdout.write("\n");
  }
}

// package.json
var package_default = {
  name: "building-xp-settle",
  version: "0.2.1",
  private: true,
  type: "module",
  engines: {
    node: ">=22.0.0"
  },
  scripts: {
    start: "node server.mjs",
    build: "node scripts/build.mjs",
    test: "node --test tests/*.test.mjs"
  },
  dependencies: {
    "@scure/bip39": "1.6.0",
    "@solana/kit": "6.1.0",
    "@staratlas/dev-player-profile": "0.45.7",
    "@staratlas/dev-sage": "0.56.0",
    "micro-key-producer": "0.10.2"
  },
  devDependencies: {
    esbuild: "0.25.12"
  }
};

// update.mjs
init_define_BUNDLED_UI();
import { createHash } from "node:crypto";
import { mkdtemp, rename, rm, writeFile } from "node:fs/promises";
import { join as join2 } from "node:path";
var REPO = "aephiaviktor/building-xp-settle";
var api = "https://api.github.com/repos/" + REPO;
var headers = { "User-Agent": "Building-XP-Settle", Accept: "application/vnd.github+json" };
var maxSize = 12 * 1024 * 1024;
function parts(version) {
  if (!/^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/.test(version)) throw new Error("Unexpected release version on GitHub.");
  return version.split(".").map(BigInt);
}
function newer(candidate, current) {
  const a = parts(candidate), b2 = parts(current);
  const first = a.findIndex((part, index) => part !== b2[index]);
  return first !== -1 && a[first] > b2[first];
}
async function latest(current, request = fetch) {
  const res = await request(api + "/releases/latest", { headers, redirect: "error", signal: AbortSignal.timeout(15e3) });
  if (res.status === 404) throw new Error("No public GitHub release is available yet.");
  if (!res.ok) throw new Error("GitHub update check failed (HTTP " + res.status + ").");
  const release = await res.json();
  if (release.draft || release.prerelease || typeof release.tag_name !== "string" || !release.tag_name.startsWith("v")) throw new Error("Expected a published stable release.");
  const version = release.tag_name.slice(1);
  if (!newer(version, current)) return { version, available: false };
  const asset = release.assets?.find((item) => item.name === "app.mjs");
  const url = "https://github.com/" + REPO + "/releases/download/" + release.tag_name + "/app.mjs";
  if (!asset || asset.browser_download_url !== url || !/^sha256:[0-9a-f]{64}$/.test(asset.digest) || !Number.isSafeInteger(asset.size) || asset.size <= 0 || asset.size > maxSize) {
    throw new Error("This release is missing a verifiable app.mjs update.");
  }
  return { version, available: true, url, digest: asset.digest, size: asset.size };
}
async function install(root2, current, expected, request = fetch) {
  const release = await latest(current, request);
  if (!release.available || release.version !== expected) throw new Error("The available release changed. Check again.");
  const response = await request(release.url, { headers: { "User-Agent": headers["User-Agent"] }, signal: AbortSignal.timeout(6e4) });
  if (!response.ok || !response.body) throw new Error("Could not download the update from GitHub.");
  const chunks = [];
  let size = 0;
  for await (const chunk of response.body) {
    size += chunk.length;
    if (size > release.size) throw new Error("The download exceeds the release size.");
    chunks.push(chunk);
  }
  const data = Buffer.concat(chunks);
  if (size !== release.size || "sha256:" + createHash("sha256").update(data).digest("hex") !== release.digest) throw new Error("The update did not match the GitHub release checksum.");
  const staging = await mkdtemp(join2(root2, ".xp-update-"));
  try {
    const staged = join2(staging, "app.mjs");
    await writeFile(staged, data, { flush: true });
    await rename(staged, join2(root2, "app.mjs"));
  } finally {
    await rm(staging, { recursive: true, force: true }).catch(() => {
    });
  }
}

// server.mjs
var VERSION = package_default.version;
var bundled = typeof define_BUNDLED_UI_default !== "undefined";
var update = {};
var restart = false;
var PORT = 47835;
var HOST = `127.0.0.1:${PORT}`;
var URL_ROOT = `http://${HOST}`;
var root = dirname(fileURLToPath(import.meta.url));
var { values: options } = parseArgs({ options: { open: { type: "boolean" }, managed: { type: "boolean" }, signer: { type: "string" }, data: { type: "string" }, "main-wallet": { type: "boolean" }, path: { type: "string" } } });
var dataDir = resolve(options.data ?? join3(process.env.LOCALAPPDATA ?? join3(homedir(), ".local", "share"), "Building XP Settle"));
var settingsFile = join3(dataDir, "settings.json");
var mainWallet = Boolean(options["main-wallet"]);
if (mainWallet && options.signer || options.path && !mainWallet) throw new Error("Select one wallet mode. A derivation path requires main wallet mode.");
var role = mainWallet ? "owner" : "delegate";
var signer = await signerFromFile(options.signer, readFile);
var chain2 = createChain(signer, role);
var nonce = randomUUID();
var defaults = { profile: "", minXp: 25, interval: 60, pending: null, history: [] };
var saved = defaults;
try {
  saved = { ...defaults, ...JSON.parse(await readFile(settingsFile, "utf8")) };
} catch (error) {
  if (error.code !== "ENOENT") throw error;
}
var mode = "paused";
var busy = false;
var requestedProfile = "";
var lastCheck = null;
var notice = saved.profile ? "Checking saved profile\u2026" : "";
var issue = "";
var nextCheck = 0;
var receiptCheck = 0;
var stringify2 = (value) => JSON.stringify(value, (_2, field) => typeof field === "bigint" ? field.toString() : field);
async function save(next) {
  await mkdir(dataDir, { recursive: true, mode: 448 });
  const tmp = `${settingsFile}.tmp`;
  await writeFile2(tmp, stringify2(next), { mode: 384, flush: true });
  await rename2(tmp, settingsFile);
  saved = next;
}
function activity(text, fields = {}) {
  return [{ at: Date.now(), text, ...fields }, ...saved.history].slice(0, 35);
}
function snapshot() {
  return {
    version: VERSION,
    update,
    nonce,
    mode,
    busy,
    notice,
    issue,
    requestedProfile,
    lastCheck,
    profile: saved.profile,
    minXp: saved.minXp,
    interval: saved.interval,
    history: saved.history,
    pending: saved.pending,
    role,
    signerAddress: signer?.address ?? null,
    nextCheck: mode === "paused" ? null : nextCheck
  };
}
async function runCheck(profile, withSettlement) {
  if (busy) return;
  busy = true;
  requestedProfile = profile;
  issue = "";
  notice = "Checking Claim Stakes\u2026";
  try {
    const result = await chain2.check(profile, saved.minXp);
    if (profile !== saved.profile) await save({ ...saved, profile });
    lastCheck = result.dto;
    notice = "";
    if (!withSettlement || mode !== "auto" || saved.pending) return;
    if (!result.context.signingKey) {
      mode = "paused";
      issue = "Automation paused. The signing wallet is no longer authorized for this profile.";
      return;
    }
    const ready = result.rows.filter((row) => row.status === "Ready").sort((a, b2) => a.credit === b2.credit ? a.id.localeCompare(b2.id) : a.credit > b2.credit ? -1 : 1);
    for (const row of ready) {
      if (mode !== "auto") return;
      notice = "Rechecking settlement\u2026";
      const prepared = await chain2.prepareSettlement(profile, row, saved.minXp);
      if (!prepared || mode !== "auto") continue;
      const pending = { profile, stake: row.id, location: row.location, signature: prepared.signature, expiry: prepared.expiry.toString() };
      await save({ ...saved, pending });
      if (mode === "auto") {
        await chain2.submit(prepared);
        notice = "Settlement submitted. Waiting for confirmation.";
      } else {
        await save({ ...saved, pending: null });
      }
      break;
    }
  } catch (error) {
    issue = saved.pending ? "The submission response was unavailable. Checking the transaction signature before any further settlement." : error.message;
  } finally {
    if (!saved.pending) notice = "";
    requestedProfile = "";
    busy = false;
    nextCheck = Date.now() + saved.interval * 1e3;
  }
}
async function checkReceipt() {
  if (busy || !saved.pending) return;
  busy = true;
  try {
    const pending = saved.pending;
    const result = await chain2.receipt(pending);
    if (!result) return;
    const text = result.kind === "confirmed" ? result.credit === null ? "Settlement confirmed" : `${result.credit} Building XP settled` : result.kind === "expired" ? "Settlement expired" : "Settlement failed";
    await save({ ...saved, pending: null, history: activity(text, { ...pending, kind: result.kind }) });
    notice = "";
    issue = result.kind === "confirmed" ? "" : text;
    nextCheck = 0;
  } catch {
    issue = "Confirmation is temporarily unavailable. Further settlement waits for the pending transaction.";
  } finally {
    busy = false;
  }
}
function integer(value, min, max, label) {
  if (!Number.isInteger(value) || value < min || value > max) throw new Error(`${label} must be between ${min} and ${max}.`);
  return value;
}
async function mutate(path, body) {
  if (path === "/api/mode" && body.mode === "paused") {
    mode = "paused";
    return;
  }
  if (busy) throw new Error("A check is already in progress.");
  if (restart) throw new Error("Restart the launcher to use the installed update.");
  if (path === "/api/update/check") {
    busy = true;
    try {
      const { version, available } = await latest(VERSION);
      update = { version, available };
    } finally {
      busy = false;
    }
    return;
  }
  if (path === "/api/update/install") {
    if (!bundled) throw new Error("Launch the packaged app to install an update.");
    if (mode !== "paused" || saved.pending) throw new Error("Pause settlement and wait for pending transactions before updating.");
    if (!update.available || update.version !== body.version) throw new Error("Check for an update first.");
    busy = true;
    try {
      await install(root, VERSION, body.version);
      update = { installed: body.version, managed: Boolean(options.managed) };
      restart = true;
    } finally {
      busy = false;
    }
    return;
  }
  if (path === "/api/check") {
    const profile = typeof body.profile === "string" ? body.profile.trim() : "";
    if (!isAddress(profile)) throw new Error("Enter a valid C4 Player Profile address.");
    if (saved.pending && profile !== saved.profile) throw new Error("Wait for the pending settlement before switching profiles.");
    if (profile !== saved.profile) mode = "paused";
    nextCheck = 0;
    void runCheck(profile, false);
    return;
  }
  if (path === "/api/settings") {
    const minXp = integer(body.minXp, 1, 1e8, "Minimum XP");
    const interval = integer(body.interval, 15, 86400, "Check interval");
    busy = true;
    try {
      await save({ ...saved, minXp, interval });
      nextCheck = 0;
      if (lastCheck) for (const row of lastCheck.rows) {
        if (row.status === "Ready" || row.status === "Below minimum") row.status = BigInt(row.credit) >= BigInt(minXp) ? "Ready" : "Below minimum";
      }
    } finally {
      busy = false;
    }
    return;
  }
  if (path === "/api/mode" && ["preview", "auto"].includes(body.mode)) {
    if (!saved.profile || lastCheck?.profile !== saved.profile) throw new Error("Check a C4 profile first.");
    if (body.mode === "auto" && !lastCheck.signerReady) throw new Error("Check the profile with its main wallet or an authorized PTR delegate.");
    mode = body.mode;
    nextCheck = 0;
    return;
  }
  throw new Error("Unknown action.");
}
var assets = /* @__PURE__ */ new Map([
  ["/", ["index.html", "text/html; charset=utf-8"]],
  ["/app.css", ["app.css", "text/css; charset=utf-8"]],
  ["/ui.js", ["ui.js", "text/javascript; charset=utf-8"]]
]);
function json(response, status, value) {
  response.writeHead(status, { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" });
  response.end(stringify2(value));
}
var initialized = false;
var server = createServer(async (request, response) => {
  response.setHeader("X-Content-Type-Options", "nosniff");
  response.setHeader("Referrer-Policy", "no-referrer");
  response.setHeader("Content-Security-Policy", "default-src 'none'; script-src 'self'; style-src 'self'; connect-src 'self'; base-uri 'none'; frame-ancestors 'none'; form-action 'none'");
  if (request.headers.host !== HOST && request.headers.host !== `localhost:${PORT}`) {
    json(response, 403, { error: "This app accepts local requests." });
    return;
  }
  if (!initialized) {
    json(response, 503, { error: "Complete wallet entry in the launcher." });
    return;
  }
  const path = request.url;
  try {
    if (request.method === "GET" && assets.has(path)) {
      const [file, type] = assets.get(path);
      const data = bundled ? define_BUNDLED_UI_default[file] : await readFile(join3(root, "ui", file));
      response.writeHead(200, { "Content-Type": type, "Cache-Control": "no-store" });
      response.end(data);
      return;
    }
    if (request.method === "GET" && path === "/api/state") {
      json(response, 200, snapshot());
      return;
    }
    if (request.method === "POST" && ["/api/check", "/api/settings", "/api/mode", "/api/update/check", "/api/update/install"].includes(path)) {
      if (request.headers.origin !== `http://${request.headers.host}` || request.headers["x-app-token"] !== nonce || request.headers["content-type"] !== "application/json") {
        json(response, 403, { error: "Open the app locally to change its settings." });
        return;
      }
      let data = "";
      for await (const chunk of request) {
        data += chunk;
        if (data.length > 8192) throw new Error("Request is too large.");
      }
      const body = JSON.parse(data);
      if (!body || typeof body !== "object" || Array.isArray(body)) throw new Error("Invalid request.");
      await mutate(path, body);
      if (restart && path === "/api/update/install" && options.managed) {
        response.once("finish", () => server.close(() => process.exit(42)));
      }
      json(response, 200, snapshot());
      return;
    }
    json(response, 404, { error: "Page not found." });
  } catch (error) {
    json(response, 400, { error: error.message });
  }
});
function openLocal() {
  const commands = { win32: ["rundll32", ["url.dll,FileProtocolHandler", URL_ROOT]], darwin: ["open", [URL_ROOT]], linux: ["xdg-open", [URL_ROOT]] };
  const command = commands[process.platform];
  if (command) execFile(...command, () => {
  });
}
server.on("error", (error) => {
  if (error.code === "EADDRINUSE") {
    console.error(`Port ${PORT} is already open. Open ${URL_ROOT} or close the existing instance before changing its launch options.`);
  } else {
    console.error(error.message);
  }
  process.exitCode = 1;
});
server.listen(PORT, "127.0.0.1", async () => {
  if (mainWallet) {
    try {
      signer = await promptForWallet(options.path);
      chain2 = createChain(signer, role);
      lastCheck = null;
      mode = "paused";
      console.log(`Main wallet: ${signer.address}`);
    } catch (error) {
      console.error(error.name === "AbortError" ? "Wallet entry cancelled." : error.message);
      server.close();
      process.exitCode = 1;
      return;
    }
  }
  initialized = true;
  console.log(`Building XP Settle ${VERSION} \xB7 ${URL_ROOT}`);
  if (options.open) openLocal();
  if (saved.profile && !saved.pending) void runCheck(saved.profile, false);
  setInterval(() => {
    const now = Date.now();
    if (saved.pending && !busy && now >= receiptCheck) {
      receiptCheck = now + 5e3;
      void checkReceipt();
    } else if (!busy && !saved.pending && mode !== "paused" && now >= nextCheck) {
      void runCheck(saved.profile, mode === "auto");
    }
  }, 1e3).unref();
});
/*! Bundled license information:

@noble/hashes/esm/utils.js:
  (*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) *)

@scure/base/lib/esm/index.js:
  (*! scure-base - MIT License (c) 2022 Paul Miller (paulmillr.com) *)

@scure/bip39/esm/index.js:
  (*! scure-bip39 - MIT License (c) 2022 Patricio Palladino, Paul Miller (paulmillr.com) *)

@noble/curves/utils.js:
@noble/curves/abstract/modular.js:
@noble/curves/abstract/curve.js:
@noble/curves/abstract/edwards.js:
@noble/curves/ed25519.js:
  (*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) *)

micro-key-producer/utils.js:
micro-key-producer/slip10.js:
  (*! micro-key-producer - MIT License (c) 2024 Paul Miller (paulmillr.com) *)
*/
