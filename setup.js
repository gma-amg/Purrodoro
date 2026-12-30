const $=id=>document.getElementById(id),pages=[...document.querySelectorAll('section')];
const nums=['focus','short','long','screen'],nextText=['Next: Focus rhythm','Next: Break style','Start focusing'];
let at=0,mode='pomodoro';
function show(){
  pages.forEach((p,i)=>p.hidden=i!==at);$('step').textContent=`STEP ${at+1} OF 3`;
  let h=document.querySelector('h1');if(!h){h=document.createElement('h1');$('cat').after(h)}h.textContent=pages[at].dataset.title;
  $('back').style.visibility=at?'visible':'hidden';$('next').textContent=nextText[at];
  document.querySelectorAll('[data-mode]').forEach(b=>b.classList.toggle('on',b.dataset.mode===mode));
  $('times').hidden=mode==='screen';$('times').style.display=mode==='screen'?'none':'';$('longbox').hidden=mode!=='custom'}
document.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>{mode=b.dataset.mode;
  if(mode==='pomodoro'){$('focus').value=25;$('short').value=5;$('long').value=15}show()});
const read=()=>({name:$('name').value.trim()||'Marmalade',mode,style:$('style').value,
  ...Object.fromEntries(nums.map(n=>[n,Math.max(1,Math.round(+$(n).value)||1)]))});
$('back').onclick=()=>{at--;show()};
$('next').onclick=()=>{if(at<2){at++;show()}else purr.send('save',[read(),true])};
$('skip').onclick=()=>purr.send('save',[{},false]);
purr.get().then(c=>{mode=c.mode;['name','style',...nums].forEach(n=>$(n).value=c[n]);show()});
setInterval(()=>{g=$('cat').getContext('2d');g.clearRect(0,0,60,48);states[['sit','sleep','yarn'][at]][2](Date.now()/1000%1000)},100);
