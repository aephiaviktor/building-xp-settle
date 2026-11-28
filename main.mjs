import {app,BrowserWindow,dialog,ipcMain,safeStorage,shell,session,Menu} from 'electron';
import {dirname,join} from 'node:path';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {homedir} from 'node:os';
import {openSettlement} from './service.mjs';

const root=dirname(fileURLToPath(import.meta.url));
const page=pathToFileURL(join(root,'ui','index.html')).href;
let win;
app.setName('Building XP Settle');
async function openWindow() {
  const service=await openSettlement(join(process.env.LOCALAPPDATA ?? join(homedir(),'.local','share'),'Building XP Settle'),app.getVersion(),safeStorage);
  Menu.setApplicationMenu(null);
  win=new BrowserWindow({width:1150,height:780,minWidth:680,minHeight:500,backgroundColor:'#0b1820',
    webPreferences:{preload:join(root,'preload.cjs'),sandbox:true,contextIsolation:true,nodeIntegration:false,webviewTag:false,spellcheck:false}});
  session.defaultSession.setPermissionRequestHandler((_wc,_permission,reply)=>reply(false));
  win.webContents.on('will-navigate',event=>event.preventDefault());
  win.webContents.setWindowOpenHandler(({url})=>{
    if (/^https:\/\/explorer\.z\.ink\/(?:address|tx)\/[1-9A-HJ-NP-Za-km-z]+$/.test(url)) void shell.openExternal(url);
    return {action:'deny'};
  });
  const channels={state:null,profile:'/api/check',saveKey:'/api/wallet',forgetKey:'/api/wallet/remove',
    rules:'/api/settings',mode:'/api/mode',checkUpdate:'/api/update/check',installUpdate:'/api/update/install'};
  for (const [channel,path] of Object.entries(channels)) ipcMain.handle('xp:'+channel,async(event,payload={})=>{
    if (event.sender!==win.webContents || event.senderFrame!==win.webContents.mainFrame || event.senderFrame.url!==page) throw new Error('Unexpected window.');
    try {
      const state=path?await service.act(path,payload):service.state();
      if (channel==='installUpdate') setTimeout(()=>app.quit(),400);
      return {state};
    } catch (error) { return {error:error.message}; }
  });
  await win.loadFile(join(root,'ui','index.html'));
}

if (!app.requestSingleInstanceLock()) app.quit();
else {
  app.on('second-instance',()=>{ if (win?.isMinimized()) win.restore(); win?.focus(); });
  app.on('window-all-closed',()=>app.quit());
  app.whenReady().then(openWindow).catch(()=>{
    dialog.showErrorBox('Building XP Settle','The desktop app could not open. Check that your local settings folder is accessible.');
    app.quit();
  });
}
