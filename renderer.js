const $=id=>document.getElementById(id),cat=$('cat'),pet=$('pet'),yarn=$('yarn');
const yc=yarn.getContext('2d');
let s={mode:'idle',left:1500,idle:0,breakFor:0,cfg:{name:'Marmalade',style:'playful',mode:'pomodoro'}};
let drag=null,petUntil=0,strands=0,away=0,hover=false,shown='';
let pos={x:0,y:0},goal=null,phase='walk',until=0;
const lines=['Your spine is not a folding chair.','Stretch and hydrate, human.','Rest your eyes with me.','I am literally covering your screen.'];
const missed=['','Hello? Where did you go?','Meow! Come back!','I thought you left me…'];
const clock=n=>`${Math.floor(n/60)}:${String(Math.max(0,n%60)).padStart(2,'0')}`;
const full=()=>s.mode==='break'&&s.cfg.style!=='gentle';

function pose(){
  if(drag?.moved)return'held';
  if(Date.now()<petUntil)return'purr';
  if(s.mode==='break'){if(s.breakFor-s.left<5)return'stretch';return full()?phase:'yarn'}
  if(away)return['','look','meow','cry'][away];
  if(s.mode==='focus')return'sleep';
  return Date.now()%20000<15000?'sit':'groom'}
function bubble(){
  if(s.mode==='break'){const b=[['End break','resume']];if(s.cfg.style!=='persistent')b.push(['Snooze 5 min','snooze']);
    return[lines[Math.floor((s.breakFor-s.left)/20)%lines.length],b]}
  if(away)return[missed[away],[["I'm back!",'back'],['Dismiss','back']]];
  if(Date.now()<petUntil)return['Purrrr…',[]];
  if(s.mode==='idle')return[`${s.cfg.name} is ready when you are!`,[['Start focus','toggle'],['Set up','setup']]];
  return['',[]]}
function ui(){
  const [msg,btns]=bubble(),key=msg+btns.join();
  if(key!==shown){shown=key;$('bubble').style.visibility=msg?'visible':'hidden';$('say').textContent=msg;
    $('btns').replaceChildren(...btns.map(([label,act])=>{const b=document.createElement('button');b.textContent=label;
      b.onclick=()=>{if(act==='back')away=0;else purr.send('act',act)};return b}))}
  const screenOnly=s.cfg.mode==='screen'&&s.mode==='focus';
  $('time').textContent=s.mode==='idle'?'Ready':screenOnly?'Watching screen time':`${{focus:'Focus',break:'Break',paused:'Paused'}[s.mode]} ${clock(s.left)}`;
  $('dot').style.background={focus:'#4f9d69',break:'#e0852f'}[s.mode]||'#999'}
function strand(){const w=yarn.width,h=yarn.height,r=Math.random;
  yc.strokeStyle=r()<.5?'#d93636':'#9e1f2b';yc.lineWidth=6;yc.beginPath();yc.moveTo(0,r()*h);
  yc.bezierCurveTo(r()*w,r()*h,r()*w,r()*h,w,r()*h);yc.stroke();strands++}
function roam(){
  const gone=s.breakFor-s.left,maxX=innerWidth-240,maxY=innerHeight-220,now=Date.now();
  if(gone<5){pos={x:maxX/2,y:0};until=0}
  else{if(now>until){phase=phase==='walk'?'yarn':'walk';until=now+(phase==='walk'?9000:8000);goal=null}
    if(phase==='walk'&&!hover&&!drag){goal??={x:Math.random()*maxX,y:Math.random()*maxY};
      const dx=goal.x-pos.x,dy=goal.y-pos.y,d=Math.hypot(dx,dy);
      if(d<8)goal=null;else{pos.x+=dx/d*6;pos.y+=dy/d*6}}}
  pet.style.left=pos.x+'px';pet.style.bottom=4+pos.y+'px'}
setInterval(()=>{
  if(s.mode==='focus'&&s.idle>=120)away=Math.max(away,s.idle>=600?3:s.idle>=300?2:1);
  if(s.mode!=='focus')away=0;
  const now=pose();
  g=cat.getContext('2d');g.clearRect(0,0,60,48);states[now][2](Date.now()/1000%1000);
  cat.style.transform=now==='walk'&&goal&&goal.x>pos.x?'scaleX(-1)':'';
  if(full()){if(yarn.width!==innerWidth||yarn.height!==innerHeight){yarn.width=innerWidth;yarn.height=innerHeight;strands=0}
    roam();if(strands<Math.min(150,(Math.max(0,s.breakFor-s.left-5)/24)**2))strand()}
  else{if(yarn.width){yarn.width=0;strands=0}pet.style.left='0px';pet.style.bottom='4px'}
  ui()},100);
purr.on(v=>s=v);
onmousemove=e=>{const over=!!e.target.closest?.('.hit');if(over!==hover){hover=over;purr.send('ignore',!over&&!drag)}};
cat.onpointerdown=e=>{if(e.button)return;cat.setPointerCapture(e.pointerId);drag={x:e.screenX,y:e.screenY,moved:false}};
cat.onpointermove=e=>{if(!drag)return;const dx=e.screenX-drag.x,dy=e.screenY-drag.y;
  if(!drag.moved&&Math.abs(dx)+Math.abs(dy)<4)return;
  drag={x:e.screenX,y:e.screenY,moved:true};
  if(full()){pos.x+=dx;pos.y-=dy;goal=null}else purr.send('move',[dx,dy])};
cat.onpointerup=()=>{if(drag&&!drag.moved)petUntil=Date.now()+2500;drag=null};
oncontextmenu=e=>{e.preventDefault();purr.send('menu')};
g=cat.getContext('2d');states.sit[2](1);purr.send('icon',cat.toDataURL());
