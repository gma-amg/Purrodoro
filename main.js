const {app,BrowserWindow,Tray,Menu,ipcMain,powerMonitor,screen,nativeImage}=require('electron');
const path=require('path'),fs=require('fs');
const W=240,H=250;
let win,tray,setup,home,full=false,last=Date.now(),file;
let cfg={name:'Marmalade',mode:'pomodoro',focus:25,short:5,long:15,screen:120,style:'playful'};
const s={mode:'idle',left:1500,done:0,active:0,idle:0,breakFor:0};
const web={preload:path.join(__dirname,'preload.js'),backgroundThrottling:false};

function restore(){if(full){win.setBounds(home);full=false}}
function startFocus(){restore();s.mode='focus';s.left=cfg.focus*60}
function startBreak(mins){
  restore();s.mode='break';s.left=s.breakFor=mins*60;
  win.setIgnoreMouseEvents(false);
  if(cfg.style!=='gentle'){home=win.getBounds();win.setBounds(screen.getDisplayMatching(home).workArea);full=true}}
const actions={
  toggle(){if(s.mode==='idle')startFocus();else s.mode=s.mode==='paused'?'focus':'paused'},
  reset(){restore();s.mode='idle';s.left=cfg.focus*60;s.done=0;s.active=0},
  snooze(){restore();s.mode='focus';s.left=300;s.active=Math.min(s.active,cfg.screen*60-300)},
  resume(){s.active=0;startFocus()},breakNow(){startBreak(cfg.short)},setup:openSetup
};
function tick(){
  const now=Date.now(),dt=Math.round((now-last)/1000);if(dt<1)return;last=now;
  s.idle=powerMonitor.getSystemIdleTime();
  if(dt>300||s.idle>=300)s.active=0;else if((s.mode==='focus'||s.mode==='idle')&&s.idle<120)s.active+=dt;
  if(s.mode==='focus'&&cfg.mode!=='screen'){s.left-=dt;
    if(s.left<=0){s.done++;startBreak(s.done%4?cfg.short:cfg.long)}}
  else if(s.mode==='break'){s.left-=dt;if(s.left<=0){s.active=0;startFocus()}}
  if(s.mode!=='break'&&s.active>=cfg.screen*60)startBreak(10);
  send()}
function send(){if(win&&!win.isDestroyed())win.webContents.send('state',{...s,cfg});
  if(tray)tray.setToolTip(`${cfg.name}: ${s.mode}`)}
function openSetup(){
  if(setup)return setup.focus();
  setup=new BrowserWindow({width:520,height:640,resizable:false,title:'Purrodoro setup',icon:path.join(__dirname,'build/icons/256x256.png'),autoHideMenuBar:true,webPreferences:web});
  setup.loadFile('setup.html');app.focus({steal:true});
  setup.on('closed',()=>setup=null)}
const menu=()=>Menu.buildFromTemplate([
  {label:s.mode==='focus'?'Pause':s.mode==='paused'?'Resume':'Start focus',enabled:s.mode!=='break',click:()=>{actions.toggle();send()}},
  {label:'Take a break now',click:()=>{actions.breakNow();send()}},
  {label:'Reset',click:()=>{actions.reset();send()}},
  {type:'separator'},{label:'Set up session…',click:openSetup},
  ...(process.platform==='darwin'||process.platform==='win32'?[{label:'Launch at login',type:'checkbox',checked:app.getLoginItemSettings().openAtLogin,click:m=>app.setLoginItemSettings({openAtLogin:m.checked})}]:[]),
  {type:'separator'},{label:'Quit Purrodoro',role:'quit'}]);

if(!app.requestSingleInstanceLock())app.quit();
else{
app.on('second-instance',()=>{if(setup)setup.focus();else if(win){win.show();win.focus()}});
app.whenReady().then(()=>{
  file=path.join(app.getPath('userData'),'settings.json');
  let first=false;try{cfg={...cfg,...JSON.parse(fs.readFileSync(file,'utf8'))}}catch{first=true}
  s.left=cfg.focus*60;
  const a=screen.getPrimaryDisplay().workArea;
  win=new BrowserWindow({width:W,height:H,x:a.x+a.width-W-10,y:a.y+a.height-H,frame:false,transparent:true,
    hasShadow:false,resizable:false,skipTaskbar:true,fullscreenable:false,
    ...(process.platform==='darwin'?{type:'panel'}:{}),webPreferences:web});
  win.setAlwaysOnTop(true,'screen-saver');
  win.setVisibleOnAllWorkspaces(true,{visibleOnFullScreen:true});
  win.loadFile('index.html');
  if(app.dock)app.dock.hide();
  if(first)openSetup();
  ipcMain.handle('cfg',()=>cfg);
  ipcMain.on('save',(e,[next,start])=>{cfg={...cfg,...next};fs.writeFileSync(file,JSON.stringify(cfg));
    if(start){s.done=0;s.active=0;startFocus()}send();setup?.close()});
  ipcMain.on('act',(e,n)=>{actions[n]?.();send()});
  ipcMain.on('menu',()=>menu().popup({window:win}));
  ipcMain.on('ignore',(e,v)=>win.setIgnoreMouseEvents(v&&s.mode!=='break',{forward:true}));
  ipcMain.on('move',(e,[dx,dy])=>{if(full)return;const b=win.getBounds();
    win.setBounds({x:b.x+dx,y:b.y+dy,width:W,height:H})});
  ipcMain.on('icon',(e,url)=>{if(tray)return;
    tray=new Tray(nativeImage.createFromDataURL(url).resize({height:18}));
    tray.on('click',()=>tray.popUpContextMenu(menu()));tray.on('right-click',()=>tray.popUpContextMenu(menu()))});
  app.on('window-all-closed',()=>{});
  setInterval(tick,500);
});
}
