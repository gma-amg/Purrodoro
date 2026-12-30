const {contextBridge,ipcRenderer}=require('electron');
contextBridge.exposeInMainWorld('purr',{send:(c,v)=>ipcRenderer.send(c,v),get:()=>ipcRenderer.invoke('cfg'),on:f=>ipcRenderer.on('state',(e,s)=>f(s))});
