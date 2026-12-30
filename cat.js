
const O='#f28c28',D='#cf6114',C='#fff1d8',K='#7a2e0e',P='#f58f96',R='#d93636',M='#9e1f2b',B='#3d9df0';
let g;
const px=(x,y,c,w=1,h=1)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),w,h)};
// fill a shape with a 1px outline around it
function part(f,c,line=K){const pts=[];for(let y=0;y<48;y++)for(let x=0;x<60;x++)if(f(x,y))pts.push([x,y]);
 if(line)pts.forEach(([x,y])=>{px(x-1,y,line);px(x+1,y,line);px(x,y-1,line);px(x,y+1,line)});
 pts.forEach(([x,y])=>px(x,y,c))}
const el=(cx,cy,rx,ry)=>(x,y)=>((x-cx)/rx)**2+((y-cy)/ry)**2<=1;
const tri=(a,b,c)=>(x,y)=>{const s=(p,q)=>(x-q[0])*(p[1]-q[1])-(p[0]-q[0])*(y-q[1]);const d=[s(a,b),s(b,c),s(c,a)];return !(d.some(v=>v<0)&&d.some(v=>v>0))};
const any=(...f)=>(x,y)=>f.some(h=>h(x,y));
function curve(a,b,c,r){const p=[];for(let i=0;i<=24;i++){const t=i/24,u=1-t;p.push([0,1].map(k=>u*u*a[k]+2*u*t*b[k]+t*t*c[k]))}
 return (x,y)=>p.some(q=>(x-q[0])**2+(y-q[1])**2<=r*r)}
function tail(a,b,c){part(curve(a,b,c,2.4),O);part(curve(c,c,c,2),D,null)}

function head(x,y,{eyes='open',mouth='w',twitch=0,look=0}={}){
 part(any(el(x,y+1,14,9),tri([x-13,y],[x-11-twitch,y-12],[x-4,y-7]),tri([x+13,y],[x+11,y-12],[x+4,y-7])),O);
 px(x-10-twitch,y-8,P,2,3);px(x+9,y-8,P,2,3);
 [-3,0,3].forEach(d=>px(x+d,y-8,D,1,2));
 px(x-16,y+3,K,4);px(x-15,y+6,K,3);px(x+13,y+3,K,4);px(x+13,y+6,K,3);
 [-7,7].forEach(d=>{const ex=x+d+look;px(ex-1+Math.sign(d)*2,y+4,P,3,2);
  if(eyes=='closed'){px(ex-2,y+1,K,4)}
  else if(eyes=='happy'){px(ex-1,y,K,2);px(ex-2,y+1,K);px(ex+1,y+1,K)}
  else if(eyes=='sad'){part(el(ex,y+1,3.6,4.4),'#3d8ee6');px(ex-2,y-1,K,5,4);px(ex-2,y-1,'#fff',2,2);px(ex+1,y+2,'#fff');px(ex-2,y+4,'#9fd4ff',5,1)}
  else{px(ex-2,y,K,4,4);px(ex-1,y+1,'#55a8f5',2,2);px(ex-1,y+1,'#fff')}});
 px(x-1,y+3,M,2);
 if(mouth=='frown'){px(x-1,y+5,K,2);px(x-2,y+6,K);px(x+1,y+6,K)}
 else if(mouth!='w'){const h=mouth=='yawn'?4:3;px(x-1,y+5,M,2,h)}
}
const paw=(x,y)=>part(el(x,y,4,2.5),C);
const rc=(x1,y1,x2,y2)=>(a,b)=>a>=x1&&a<=x2&&b>=y1&&b<=y2;
function sitBody(x,wag){tail([x-6,43],[x-19,46],[x-15-wag,35]);
 part(any(el(x,34,8,7),el(x,39,9,5)),O);part(el(x,35,4,5),C,null);
 part(rc(x-5,40,x-2,44),C);part(rc(x+2,40,x+5,44),C)}
const text=(s,x,y,c)=>{g.fillStyle=c;g.font='bold 7px monospace';g.fillText(s,x,y)};
const heart=(x,y)=>{px(x,y,R,2,2);px(x+3,y,R,2,2);px(x,y+2,R,5);px(x+1,y+3,R,3);px(x+2,y+4,R)};
const flick=(t,n)=>t%n<.2?1:0;
const step=(t,s)=>Math.floor(t*s)%2;

function rolled(t){const w=step(t,2);
 tail([45,40],[58,36],[50+w*2,23]);part(el(33,37,16,8),O);part(el(32,34,11,4),C,null);[25,32,39].forEach(x=>px(x,42,D,3,3));
 head(19+w,24,{eyes:'happy'});part(el(36-w,29,7,7),R);for(let i=-4;i<5;i+=3){px(36-w+i,24,M,1,11);px(31-w,29+i,M,11)}
 paw(30-w,34);paw(42-w,33);heart(37,7-w);heart(46,13+w)}
const states={
 sleep:['Sleeping','Focus session running. Shh.',t=>{const b=Math.sin(t*2)*.6;
  part(el(35,36-b,15,9+b),O);[34,40].forEach(x=>px(x,29,D,3,3));
  head(23,34,{eyes:'closed',twitch:flick(t,4)*2});tail([48,37],[56,46],[37,43]);
  for(let i=0;i<3;i++){const k=(t*.4+i/3)%1;text('z',38+k*14,24-k*18,K)}}],
 sit:['Sitting','Content and keeping you company.',t=>{sitBody(29,step(t,1.2));head(29,21,{eyes:'happy'})}],
 groom:['Grooming','Short break: a quick wash.',t=>{const s=step(t,3);
  sitBody(29,0);head(28,22+s,{eyes:'closed'});part(el(21,33-s*2,3,4),C);px(25,29+s,P,2,3)}],
 held:['Picked up','You are dragging the cat somewhere new.',t=>{const s=step(t,2);
  tail([31,40],[34,47],[39+s*3,43]);part(el(30,32,7,11),O);part(el(30,35,4,7),C,null);
  part(rc(25,39-s,27,45-s),C);part(rc(33,38+s,35,44+s),C);head(30,17,{})}],
 look:['Looking around','Away 2 to 5 minutes: “Hello? Where did you go?”',t=>{const d=[-1,0,1,0][Math.floor(t)%4];
  sitBody(29,0);head(29+d,21,{look:d,twitch:flick(t,3)});text('?',47,12,K)}],
 meow:['Meowing','Away 5 to 10 minutes: “Human, we need to talk.”',t=>{const m=step(t,2);
  sitBody(29,m*2);head(29,21,{mouth:m?'open':'w'});}],
 cry:['Crying','Away 10+ minutes: dramatically offended and abandoned.',t=>{
  sitBody(29,0);head(29,22+step(t,5),{eyes:'sad',mouth:step(t,3)?'open':'frown'});
  [22,36].forEach(x=>{px(x-2,28,B,4,4);const k=(t*1.5)%1;px(x-1,32+k*12,B,2,3)})}],
 stretch:['Stretching','Focus time is up. Big yawn, big stretch.',t=>{const s=step(t,.8);
  tail([44,32],[54,20],[47+s*2,9]);part(el(41,35-s,9,9),O);part(el(32,39,12,5),O);paw(44,43);paw(36,43);
  part(curve([26,40],[18,43],[9,43],2.5),O);paw(9,43);head(21,30+s,{eyes:'closed',mouth:s?'yawn':'w'})}],
 yarn:['Yarn time','Break time. “I am literally covering your screen.”',t=>{if(t%8>=4)return rolled(t);const b=step(t,3);
  sitBody(23,b*2);head(23,21,{eyes:b?'happy':'open'});
  for(let x=38;x<60;x++)px(x,44+Math.sin(x*.7+t*4),R);
  part(el(39,36,9,9),R);for(let i=-6;i<7;i+=3){px(39+i,32+Math.abs(i)/3,M,1,8);px(35+i/3,36+i,M,9)}
  paw(31+b*3,31+b)}],
 walk:['Walking','Break ignored: patrolling your screen for attention.',t=>{const s=step(t,5);
  tail([42,33],[55,31],[50+s,19]);tail([50+s,19],[48,15],[45+s,19]);
  [[26,s],[31,1-s],[39,s],[44,1-s]].forEach(([x,u])=>part((a,b)=>a>=x-2&&a<=x+1&&b>=37&&b<=44-u*2,O));
  part(el(35,35,11,6),O);part(el(32,38,6,2),C,null);head(22,26+s,{})}],
 purr:['Purring','You petted the cat. All is forgiven.',t=>{
  sitBody(29,step(t,2)*2);head(29,21+step(t,8)*.6,{eyes:'happy'});
  for(let i=0;i<2;i++){const k=(t*.5+i/2)%1;heart(i?46:8,26-k*20)}}]
};
