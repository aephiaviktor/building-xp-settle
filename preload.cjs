const {contextBridge,ipcRenderer}=require('electron');
const methods={};
for (const name of ['state','profile','saveKey','forgetKey','rules','mode','checkUpdate','installUpdate']) {
  methods[name]=(payload)=>ipcRenderer.invoke('xp:'+name,payload);
}
contextBridge.exposeInMainWorld('xp',methods);
