const PH=["images/anh1.jpg", "images/anh2.jpg", "images/anh3.jpg", "images/anh4.jpg", "images/anh5.jpg", "images/anh6.jpg", "images/anh7.jpg", "images/anh8.jpg", "images/anh9.jpg", "images/anh10.jpg"], MUSIC="music.mp3";
const $=s=>document.querySelector(s), sc=[...document.querySelectorAll('.sc')], N=sc.length;
$('#p1').src=PH[7];$('#p2').src=PH[1];$('#p3').src=PH[8];
document.querySelectorAll('.sc [style*="--i"]').forEach(e=>e.classList.add('r'));
$('#ttl').innerHTML='Chúc mừng sinh nhật'.split(' ').map((w,i)=>'<span style="--i:'+i+'">'+w+'</span>').join(' ');

/* bánh kem: 5 ngọn nến, thắp lần lượt */
const CX=[94,122,150,178,206],CC=['#8fd3ff','#ffe27a','#ff8fb5','#c9a6ff','#9be7c4'];
$('#cs').innerHTML=CX.map((x,i)=>'<rect x="'+(x-4.5)+'" y="88" width="9" height="40" rx="3" fill="'+CC[i]+'"/><rect x="'+(x-.7)+'" y="82" width="1.4" height="7" fill="#533"/><g transform="translate('+x+',0)"><g class="fl" style="--n:'+i+'"><circle cx="0" cy="64" r="15" fill="rgba(255,200,90,.16)"/><path d="M0 46c9 12 11 21 0 29-11-8-9-17 0-29z" fill="#ffb21e"/><path d="M0 58c4 6 5 10 0 14-5-4-4-8 0-14z" fill="#fff3b0"/></g></g>').join('');

/* chuyển cảnh */
const dots=$('#dots');dots.innerHTML=sc.map(()=>'<button></button>').join('');const db=[...dots.children];
let cur=-1,lock=false,started=false;
function go(i,e){i=Math.max(0,Math.min(N-1,i));if(i===cur||lock)return;lock=true;setTimeout(()=>lock=false,1500);
  const prev=sc[cur],s=sc[i];let x=innerWidth/2,y=innerHeight-44;if(e&&e.currentTarget&&e.currentTarget.getBoundingClientRect){const r=e.currentTarget.getBoundingClientRect();x=r.left+r.width/2;y=r.top+r.height/2}
  s.style.setProperty('--cx',x+'px');s.style.setProperty('--cy',y+'px');
  if(prev){prev.classList.remove('on');prev.classList.add('out');clearTimeout(prev._t);prev._t=setTimeout(()=>prev.classList.remove('out'),1900)}
  s.classList.remove('out');clearTimeout(s._t);if(i===3)reset();s.classList.add('on');
  cur=i;db.forEach((d,j)=>d.classList.toggle('on',j===i));$('#prev').disabled=i===0;$('#next').disabled=i===N-1}
db.forEach((d,j)=>d.onclick=e=>go(j,e));$('#prev').onclick=e=>go(cur-1,e);$('#next').onclick=e=>go(cur+1,e);
addEventListener('keydown',e=>{if(!started)return;if(e.key==='ArrowRight'||e.key==='ArrowDown')go(cur+1);if(e.key==='ArrowLeft'||e.key==='ArrowUp')go(cur-1)});
let wl=0;addEventListener('wheel',e=>{if(e.target.closest('.sv'))return;if(!started||Date.now()-wl<1400||Math.abs(e.deltaY)<30)return;wl=Date.now();go(cur+(e.deltaY>0?1:-1))},{passive:true});
let sx=null,sy;addEventListener('pointerdown',e=>{if(e.target.closest('.sv')){sx=null;return}sx=e.clientX;sy=e.clientY});
addEventListener('pointerup',e=>{if(!started||sx==null)return;const dx=e.clientX-sx,dy=e.clientY-sy;sx=null;if(Math.max(Math.abs(dx),Math.abs(dy))<70)return;go(cur+((Math.abs(dx)>Math.abs(dy)?-dx:-dy)>0?1:-1))});

/* ước điều ước: thắp nến */
let lit=false;
function reset(){lit=false;$('#s4').classList.remove('lit');$('#h4').textContent='Chạm vào bánh để ước';$('#msg').textContent='Nhắm mắt lại, thầm ước một điều thật đẹp rồi bấm nút bên dưới nhé.'}
function wish(){if(lit)return;lit=true;const s=$('#s4');$('#h4').textContent='Điều ước đang được thắp sáng…';s.classList.add('lit');
  setTimeout(()=>{$('#h4').textContent='Ước nguyện thành sự thật nhé ✨';$('#msg').textContent='Mọi điều ước của Ngọc Anh sẽ trở thành hiện thực. Chúc mừng sinh nhật! 💖';spark()},1900)}
$('#cake').onclick=wish;$('#cake').onkeydown=e=>{if(e.key==='Enter'||e.key===' ')wish()};$('#wishBtn').onclick=wish;
$('#again').onclick=e=>go(0,e);$('#boom').onclick=()=>{spark();setTimeout(spark,350)};

/* pháo sáng */
const cv=$('#fx'),ctx=cv.getContext('2d'),dpr=Math.min(devicePixelRatio||1,2);let W,H,bits=[];
function size(){W=innerWidth;H=innerHeight;cv.width=W*dpr;cv.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0)}size();addEventListener('resize',size);
function spark(){const C=['#ffd27a','#ff5d8f','#fff7f0','#ff8fb5','#c9a6ff'];for(let i=0;i<150;i++){const a=Math.random()*6.28,s=3+Math.random()*9;bits.push({x:W/2,y:H*.45,vx:Math.cos(a)*s,vy:Math.sin(a)*s-4,l:100+Math.random()*60,c:C[i%5],r:1.8+Math.random()*2.8})}}
(function loop(){ctx.clearRect(0,0,W,H);bits=bits.filter(p=>p.l-->0);bits.forEach(p=>{p.vy+=.08;p.vx*=.985;p.x+=p.vx;p.y+=p.vy;ctx.globalAlpha=Math.min(1,p.l/30);ctx.fillStyle=p.c;ctx.shadowColor=p.c;ctx.shadowBlur=10;ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,7);ctx.fill();ctx.shadowBlur=0});requestAnimationFrame(loop)})();

/* nhạc: thử thẻ audio, nếu không phát được thì tự chuyển sang Web Audio */
const FILE=/\.mp3$/.test(MUSIC),SRC=FILE?MUSIC:'data:audio/mpeg;base64,'+MUSIC;
let au=new Audio(SRC),mode='el',actx,node,wbuf;au.loop=true;au.preload='auto';
const on=v=>$('#music').classList.toggle('on',v);
async function waStart(){mode='wa';actx=actx||new(window.AudioContext||window.webkitAudioContext)();await actx.resume();
  if(!wbuf){let ab;if(FILE)ab=await (await fetch(MUSIC)).arrayBuffer();else{const b=atob(MUSIC),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);ab=u.buffer}wbuf=await actx.decodeAudioData(ab)}
  if(node)try{node.stop()}catch(e){}node=actx.createBufferSource();node.buffer=wbuf;node.loop=true;node.connect(actx.destination);node.start();on(true)}
function musicOn(){au.play().then(()=>{on(true);setTimeout(()=>{if(mode==='el'&&(au.paused||au.currentTime<.05)){au.pause();waStart().catch(()=>{})}},1600)}).catch(()=>waStart().catch(()=>{}))}
au.addEventListener('error',()=>{if(mode==='el'){mode='wa';waStart().catch(()=>{})}});
$('#music').onclick=()=>{if(mode==='el'){au.paused?musicOn():(au.pause(),on(false))}else if(actx){if(actx.state==='running'){actx.suspend();on(false)}else{actx.resume();on(true)}}};

/* mở đầu */
Promise.all([...document.querySelectorAll('img')].map(i=>i.decode?i.decode().catch(()=>{}):0)).then(()=>{const b=$('#openBtn');b.disabled=false;b.textContent='Mở quà 🎀'});
$('#openBtn').onclick=e=>{started=true;$('#gate').classList.add('off');musicOn();go(0,e)};
