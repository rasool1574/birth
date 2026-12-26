import {useState,useEffect,useRef} from 'react';import confetti from 'canvas-confetti';import {cakeSvg} from './cake';

const colors=['#f3c66b','#f6a5b8','#fff4e6','#b76e4b'];
const boom=(o={})=>confetti({spread:70,origin:{y:.65},colors,scalar:.8,ticks:120,...o,particleCount:Math.ceil((o.particleCount||100)*.25)});
const fireworks=()=>[0,1,2].forEach(i=>setTimeout(()=>boom({particleCount:80,spread:360,startVelocity:28,origin:{x:.15+Math.random()*.7,y:.2+Math.random()*.3}}),i*400));


const wishes=[
['Santhosham','Da, un sirippu eppovum kuraiya koodadhu 😊'],
['Health','Madam, time ku saapdu da. Nee nalla irukkanum 🤍'],
['Jeyikkanum','Nee podra kashtam veena pogaadhu da 💪'],
['Nimmadhi','Un manasu eppovum lesa irukkanum 🌸'],
['Kanavu','Un aasai ellam nijama aaganum da ✨'],
['Friendship','Sanda vandhaalum pesaama irukka koodadhu 🤝'],
['Sirippu','Kaaranam illaama kooda siri Madam 😄'],
['Sweet','Indha varusham full ah sweet ah irukkanum 🍫'],
['Nyabagam','Nalla nalla nyabagam niraya serkkalam da 📸']];
const brownies=['Nee irundhaa bore eh adikkaadhu da 😄','Un kitta edhu venaalum sollalaam 🤍','Sila naal un oru message podhum 📱','Nan enna sonnalum kekura Madam 😏','Un nalla manasa maathikkaadha da 🌸','Innum niraya treat baaki irukku 😜','Unna maari friend kedaikkaradhu kashtam 🥹','Kadaisi piece unakku dhaan da 🍰'];
const bars=['Mood off ah Madam? Chocolate saapdu 🍫','Un kavalai ellam karanju pogattum da 🤍','Konjam rest edu, neeyum mukkiyam 😌','Naalaavadhu piece enakku kudu da 😜'];
const meows=['Meow! Black Cat ku innum oru vayasu koodiduchu 😹','Kovama? Moonji paaru, nallava illa 😼','Black Cat, treat eppo? Nazhuvaadha 🍕','Scratch pannaadha da, birthday nu vidren 🐾','Black Cat ku attitude mattum full size 😎','Cake ah nee mattum saapta, sanda confirm 🎂','Seri seri, nee dhaan en favourite Black Cat 🖤'];
const captions=['Indha naal marakka mudiyaadhu 🥹','Ippo paathaalum sirippu varudhu 😄','Andha sirippu dhaan highlight ✨','Saadha naal, special aayiduchu 🤍','Nalla company, nalla naal 🤝','Innoru vaati polaama da? 🚶','Niraya pesinom, niraya sirichom 😂','Neram ponadhe theriyathu da un kuta iruntha ⏳','Chinna nyabagam, ana romba nalla irukum 🌸','Idhu dhaan namma friendship da 🫶','Ippadiye sirichitte iru Madam 😊','Photo pazhasaagum, paasam aagaadhu 📸','Indha varusham kedacha nalla friend 🤍','Plan pannala, aana best ah amanjiduchu 🎉','Marakka mudiyaadha oru naal 💫','En best friend oda innoru azhagaana pakkam🌷','Innum niraya baaki irukku da 🙌','Eppovum santhoshama iru ❤️'];
const letter=`Hey Madam 👋

Happy Birthday da! 🎂

Inniku mattum sirikkaama padi 😏

Indha varusham dhaan friend aanom, aana romba naal pazhagina maari irukku 🥹

Un kooda pesunaa saadha naal kooda nalla naal aayidum.

Kashtama irundhaa sollu da, naan kekkuren. Santhoshama irundhaalum sollu, treat kekkuren 😜

Nalla saapdu, nalla thoongu, nalla siri Madam. Nee nenaikkiradhu ellam nadakkum ✨

Un best friend,
Ikjas Rasool 🤝`;

function LockHint({err}){const[n,setN]=useState(0);useEffect(()=>{if(err)setN(v=>v+1)},[err]);
const h=['Nee indha ulagathukku vandha naal da 👶','Cake vettura naal + nee porandha varusham 🎂','DD MM YYYY nu podu Madam 😄'];
return <><p className="tag">Idhu unakku mattum da, Madam 🤍</p><p className="hint">🔑 {h[Math.min(n,2)]}</p></>}

function Gift({Page,done}){const[n,setN]=useState(0);
const msg=['Gift ah moonu thadava thattu da 👇','Aiyo Madam, innum konjam 😄','Innum oru thadava dhaan! 🥹','Madam, unakku oru special surprise 🎀'];
return <Page t="rose-dark" h="Vaanga Madam 🥹" ask="Ulla innum niraya irukku da ✨" yes="Ulla polaam 🎀" go={done} ready={n>=3}>
<button className={'gbtn s'+n} key={n} aria-label="Open the gift" onClick={()=>setN(v=>Math.min(v+1,3))}>{n<3?'🎁':'💝'}</button>
<p className="note">{msg[n]}</p></Page>}

function Blow({onOut,quiet}){const[st,setSt]=useState('ask');const[lv,setLv]=useState(0);const ref=useRef({});
const stop=()=>{const r=ref.current;clearInterval(r.t);r.s?.getTracks().forEach(t=>t.stop());r.a?.close();ref.current={}};
useEffect(()=>stop,[]);
const done=()=>{stop();onOut()};
const mic=async()=>{quiet();try{
// Phone fix: create and resume audio inside the tap, before waiting for permission
const a=new (window.AudioContext||window.webkitAudioContext)();a.resume();ref.current={a};
const s=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:true}});
ref.current.s=s;await a.resume();
const an=a.createAnalyser();an.fftSize=2048;a.createMediaStreamSource(s).connect(an);
const b=new Uint8Array(2048);let k=0,base=0,hit=0;setSt('wait');
ref.current.t=setInterval(()=>{if(a.state!=='running'){a.resume();return}an.getByteTimeDomainData(b);
const v=Math.sqrt(b.reduce((p,x)=>p+(x-128)**2,0)/b.length)/128;
k++;if(k<=12){base+=v/12;if(k===12)setSt('on');return}
// Gets a little more sensitive if nothing is detected for a few seconds
const need=Math.min(.09,Math.max(.025,base*2.2))*Math.max(.6,1-(k-12)/300);
setLv(Math.min(100,v/need*100));
hit=v>need?hit+1:Math.max(0,hit-1);if(hit>=3)done()},50);
}catch{stop();setSt('no')}};
return <>{st==='ask'&&<><p>Kanna moodi oru wish nenachuko da 🤍</p><button className="btn" onClick={mic}>🎤 Wish panni oodhu</button></>}
{st==='wait'&&<p>Oru second... 🤫</p>}
{st==='on'&&<><p>Phone keezha irukka mic kitta oodhu da! 🌬️</p><div className="meter"><i style={{width:lv+'%'}}/></div></>}
{st==='no'&&<p>Mic velai seiyala da 😅 Chrome illa Safari la open panni mic Allow pannu</p>}
<button className="link" onClick={done}>Inga thottu anaikkalam 🕯️</button></>}

const load=src=>new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=src});
async function save(){
await Promise.all(['80px "Great Vibes"','800 80px "Playfair Display"','40px Poppins'].map(f=>document.fonts.load(f)));
const c=document.createElement('canvas');c.width=1080;c.height=1620;const x=c.getContext('2d');
const g=x.createRadialGradient(540,600,50,540,810,1100);g.addColorStop(0,'#6d2147');g.addColorStop(1,'#1c0716');x.fillStyle=g;x.fillRect(0,0,1080,1620);
for(let i=0;i<170;i++){x.globalAlpha=.25+(i%5)*.15;x.fillStyle=['#ffd97a','#ff8fb1','#fff4e6'][i%3];x.beginPath();x.arc((i*397)%1080,(i*631)%1620,2+i%5,0,7);x.fill()}
x.globalAlpha=1;x.strokeStyle='#e8bd5f';[[30,8],[52,2]].forEach(([m,w])=>{x.lineWidth=w;x.strokeRect(m,m,1080-2*m,1620-2*m)});
x.textAlign='center';const t=(v,y,f,col)=>{x.font=f;x.fillStyle=col;x.fillText(v,540,y,920)};
t('✨ 27 December ✨',140,'40px Poppins','#ffd97a');
x.shadowColor='#ffb84d';x.shadowBlur=30;t('Happy Birthday',290,'140px "Great Vibes"','#ffe3a3');x.shadowBlur=0;
t('Kavipriya',420,'800 108px "Playfair Display"','#fff4e6');
const photo=await load('/photos/15.jpg');
const cake=await load('data:image/svg+xml;charset=utf-8,'+encodeURIComponent(cakeSvg(false)));
x.save();x.beginPath();x.arc(540,760,270,0,7);x.fillStyle='#fff4e6';x.fill();x.clip();
const im=photo||cake;if(im){const w=im.width||500,h=im.height||500,k=photo?Math.max(540/w,540/h):Math.min(440/w,440/h);x.drawImage(im,540-w*k/2,760-h*k/2,w*k,h*k)}
x.restore();x.lineWidth=14;x.beginPath();x.arc(540,760,278,0,7);x.stroke();
x.font='90px serif';[['🎈',150,620],['🎈',930,620],['🎂',170,1000],['🎁',910,1000]].forEach(([e,a,b])=>x.fillText(e,a,b));
['Madam, nee en life la kedacha','oru azhagaana friend da 🤍','Un sirippu eppovum maraiya koodadhu.','Nee nenaikkiradhu ellam nadakkanum ✨'].forEach((v,i)=>t(v,1140+i*66,'40px Poppins','#fff4e6'));
t('Anbudan, Ikjas Rasool',1500,'70px "Great Vibes"','#ffd97a');
const a=document.createElement('a');a.href=c.toDataURL('image/png');a.download='Happy-Birthday-Kavipriya.png';a.click()}


const coupons=['Oru chocolate treat 🍫','Un kadhai full ah kekkuren 👂','Oru ice cream 🍦','Oru sanda la nee win 🏆','Un favourite snack 🍟','Oru naal no vambu 😇'];
function Final({onBoom,onReplay}){const[gift,setGift]=useState('');const[spin,setSpin]=useState(false);
const roll=()=>{setSpin(true);let n=0;const id=setInterval(()=>{setGift(coupons[Math.floor(Math.random()*6)]);if(++n>15){clearInterval(id);setSpin(false);onBoom()}},100)};
return <div className="page lock"><Balloons/><div className="wrap fin"><div className="bunting">{'HAPPYBIRTHDAY'.split('').map((c,i)=><b key={i}>{c}</b>)}</div>
<div className="fcard"><div className="crown">👑</div><p className="script big">Happy Birthday</p><h1>Kavipriya</h1>
<div dangerouslySetInnerHTML={{__html:cakeSvg(false)}} className="svgcake"/>
<p>Madam, nee porandha naal enakkum special dhaan da 🥹</p><p>Eppovum ippadiye sirichitte iru 🤍</p><p className="sign">Anbudan,<br/><b>Ikjas Rasool</b></p></div>
<button className="btn" disabled={spin} onClick={roll}>🎡 {gift?'Vera venuma? 😋':'Un birthday coupon edu'}</button>
{gift&&<p className="coupon">{gift}<small>{spin?'...':'Screenshot edu da, naan tharen 😄'}</small></p>}
<button className="btn" onClick={save}>💌 Birthday card download pannu</button>
<button className="btn ghost" onClick={onReplay}>🔁 Innoru vaati paakalam</button></div></div>}

const css=`
.bln{position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:0}.bln span{position:absolute;top:100%;animation:rise linear infinite}
.bln i{display:block;position:relative;width:38px;height:48px;border-radius:50% 50% 50% 50%/45% 45% 55% 55%;background:radial-gradient(circle at 32% 28%,#fff9 0 8%,var(--c) 30%);opacity:.85;transform-origin:50% 0;animation:sway 3s ease-in-out infinite alternate}
.bln i::before{content:'';position:absolute;top:100%;left:50%;border:4px solid transparent;border-bottom-color:var(--c);margin:-4px 0 0 -4px}.bln i::after{content:'';position:absolute;top:100%;left:50%;width:1px;height:56px;background:#fff6}
@keyframes rise{to{transform:translateY(calc(-100dvh - 140px))}}@keyframes sway{from{transform:translateX(-9px) rotate(-7deg)}to{transform:translateX(9px) rotate(7deg)}}
.page.lock{position:relative}.lock .wrap{position:relative;z-index:1}.fcard{position:relative}
.fhalf,.fleaf{position:absolute;top:0;width:50%;height:100%}.fl{left:0}.fr,.fleaf{left:50%}.fleaf{transform-style:preserve-3d;pointer-events:none;z-index:5}
.fstrip{position:absolute;top:0;height:100%;transform-origin:left center;transform-style:preserve-3d}
.fface{position:absolute;top:0;left:0;width:calc(100% + 1px);height:100%;overflow:hidden;backface-visibility:hidden;-webkit-backface-visibility:hidden}
.fback{transform:rotateY(180deg)}.fface i{position:absolute;inset:0;background:#2a100a}.fslice{position:absolute;top:0;height:100%}
.fl .pg:not(.coverpage),.fback .pg:not(.coverpage){background:linear-gradient(270deg,#0004,#0000 16%),#fbf3e2;border-radius:10px 2px 2px 10px}
.pad button{-webkit-tap-highlight-color:transparent;user-select:none}.pad button:focus:not(:focus-visible){outline:0;box-shadow:none}
.gbtn{font-size:7rem;background:none;border:0;cursor:pointer;animation:pop .5s}.gbtn.s1{font-size:8rem}.gbtn.s2{font-size:9rem}@keyframes pop{50%{transform:rotate(12deg) scale(1.2)}}
.meter{width:min(260px,80%);height:12px;margin:0 auto;border:1px solid #e8bd5f;border-radius:9px;overflow:hidden}.meter i{display:block;height:100%;background:#ffd97a}
.fin{display:flex;flex-direction:column;align-items:center;gap:12px;width:min(440px,100%);margin:auto;text-align:center}
.fcard{box-sizing:border-box;width:100%;padding:24px 18px;border:3px double #e8bd5f;border-radius:24px;background:linear-gradient(#4a1a5e,#1d0828);color:#fff4e6;box-shadow:0 0 34px #b03a6888}
.fcard h1{color:#ffd97a;margin:0}.fcard .svgcake{max-width:220px;margin:auto}.fin .btn{width:100%}
.coupon{width:100%;box-sizing:border-box;padding:16px;border:2px dashed #e8bd5f;border-radius:14px;background:#fff4e6;color:#4a2014;font-weight:700}.coupon small{display:block;font-weight:400}`;

const fixes=`.book::before,.book::after,.leaf::before,.leaf::after{display:none!important}.leaf{box-shadow:none!important}.pg{box-shadow:0 6px 14px #0003!important}.shot{background:#efe2cc!important}
.kk-t,.kk-b{transform-box:fill-box;transform-origin:center}.kk-t{animation:kkT 1.6s ease-in forwards}.kk-b{animation:kkB 1.6s ease-in forwards}@keyframes kkT{30%,60%{transform:translate(-4px,-14px) rotate(-6deg);opacity:1}100%{transform:translate(-20px,-70px) rotate(-18deg);opacity:0}}@keyframes kkB{30%,60%{transform:translate(4px,14px) rotate(6deg);opacity:1}100%{transform:translate(20px,80px) rotate(18deg);opacity:0}}`;

const Cake=({out})=><div className="svgcake" role="img" aria-label="Birthday cake" dangerouslySetInnerHTML={{__html:cakeSvg(out)}}/>;

function Pie({sl,eat}){const rad=d=>d*Math.PI/180;
return <svg className="pie" viewBox="0 0 320 260">
<defs><linearGradient id="ckW" gradientUnits="userSpaceOnUse" x1="20" x2="300" y1="0" y2="0"><stop offset="0" stopColor="#4a2014"/><stop offset=".4" stopColor="#7a3b23"/><stop offset="1" stopColor="#3f1a0f"/></linearGradient></defs>
<ellipse cx="160" cy="180" rx="158" ry="70" fill="#b98a35"/><ellipse cx="160" cy="173" rx="158" ry="70" fill="#ffe7ae"/>
{[5,6,4,7,3,0,2,1].map(i=>{const p=(d,dy=0)=>`${160+140*Math.cos(rad(d))} ${90+68*Math.sin(rad(d))+dy}`;
const A=i*45,C=A+45,M=A+22.5,gone=sl.includes(i);
const drip=[...Array(13)].map((_,k)=>C-k*3.75).map(d=>'L'+p(d,12+14*Math.abs(Math.sin(rad(d*8))))).join('');
const face=d=>[['#3b170d',0,8],['#a8623c',8,26],['#fff0d8',26,34],['#a8623c',34,48],['#d3203f',48,54],['#a8623c',54,70]].map(([col,t,b])=><path key={t} d={`M160 ${90+t}L${p(d,t)}L${p(d,b)}L160 ${90+b}Z`} fill={col}/>);
const at=r=>[160+140*r*Math.cos(rad(M)),90+68*r*Math.sin(rad(M))];
const[cx,cy]=at(.74),[hx,hy]=at(.42);
return <g key={i} className={gone?'eaten':''} style={{'--x':Math.cos(rad(M))*60+'px','--y':Math.sin(rad(M))*30-40+'px'}} role="button" tabIndex={gone?-1:0} aria-label={'Eat slice '+(i+1)} onClick={()=>{if(!gone)eat(i)}}>
{sl.includes((i+7)%8)&&Math.cos(rad(A))<-.01&&face(A)}
{sl.includes((i+1)%8)&&Math.cos(rad(C))>.01&&face(C)}
{Math.sin(rad(M))>0&&<>
<path d={`M${p(A)}A140 68 0 0 1 ${p(C)}L${p(C,70)}A140 68 0 0 0 ${p(A,70)}Z`} fill="url(#ckW)"/>
<path d={`M${p(A)}A140 68 0 0 1 ${p(C)}${drip}Z`} fill="#2a100a"/>
{[5.6,16.9,28.1,39.4].map(o=><circle key={o} cx={160+140*Math.cos(rad(A+o))} cy={156+68*Math.sin(rad(A+o))} r="5.5" fill="#fff0d8"/>)}
</>}
<path d={`M160 90L${p(A)}A140 68 0 0 1 ${p(C)}Z`} fill="#3b170d" stroke="#8d4a2e"/>
<path d={`M${hx-8} ${hy+3}q8-12 16 0`} fill="none" stroke="#c98a62" strokeWidth="4" strokeLinecap="round"/>
<ellipse cx={cx} cy={cy+2} rx="14" ry="9" fill="#f3d9b8"/><ellipse cx={cx} cy={cy-1} rx="9" ry="6" fill="#fff0d8"/>
<circle cx={cx} cy={cy-8} r="8" fill="#d3203f"/><circle cx={cx-3} cy={cy-11} r="2.2" fill="#ff8a9e"/>
</g>})}</svg>}

function ChocoBar({kk,snap}){
return <svg className="kk" viewBox="0 0 348 330">
<defs><linearGradient id="kkG"><stop offset="0" stopColor="#a9521f"/><stop offset=".3" stopColor="#8a390f"/><stop offset="1" stopColor="#5a2206"/></linearGradient>
<clipPath id="kkU"><path d="M0 0H348V160L320 155 295 168 270 155 245 168 220 155 195 168 170 155 145 168 120 155 95 168 70 155 45 168 20 155 0 165Z"/></clipPath>
<clipPath id="kkD"><path d="M0 330H348V160L320 155 295 168 270 155 245 168 220 155 195 168 170 155 145 168 120 155 95 168 70 155 45 168 20 155 0 165Z"/></clipPath></defs>
<rect x="34" y="12" width="280" height="306" rx="14" fill="#4a1a04"/>
{[0,1,2,3].map(i=>{const x=40+i*68,gone=kk.includes(i);
const piece=<><rect x={x} y="18" width="64" height="294" rx="9" fill="url(#kkG)" stroke="#3b1402" strokeWidth="1.5"/>
<path d={`M${x+4} 21H${x+60}L${x+51} 34H${x+13}Z`} fill="#c06a32"/><path d={`M${x+4} 309H${x+60}L${x+51} 296H${x+13}Z`} fill="#471803"/>
<rect x={x+13} y="34" width="38" height="262" rx="4" fill="url(#kkG)" stroke="#b45c26"/><rect x={x+17} y="42" width="4" height="246" rx="2" fill="#fff" opacity=".14"/>
<text transform={`translate(${x+40} 165) rotate(-90)`} textAnchor="middle" fontFamily="Great Vibes,cursive" fontSize="30" fill="#e0a070">Kavi</text></>;
return <g key={i} role="button" tabIndex={gone?-1:0} aria-label={'Break piece '+(i+1)} onClick={()=>{if(!gone)snap(i)}}>
{gone?<><g className="kk-t"><g clipPath="url(#kkU)">{piece}</g></g><g className="kk-b"><g clipPath="url(#kkD)">{piece}</g></g></>:piece}</g>})}</svg>}

const Balloons=()=><div className="bln" aria-hidden="true">{['#ff6f9f','#f3c66b','#b48cff','#ff9a76','#7fd1ff','#ff8fd0'].map((c,i)=><span key={i} style={{left:(i<3?1+i*7:66+(i-3)*11)+'%',animationDuration:11+(i*7)%6+'s',animationDelay:-i*2.7+'s'}}><i style={{'--c':c}}/></span>)}</div>;

const N=10; // strips per page: they bend one after another to make the curve
function Album({done}){
const[n,setN]=useState(0);const[bad,setBad]=useState({});const[turn,setTurn]=useState(null);const x0=useRef(null);const raf=useRef(0);const busy=useRef(false);const live=useRef(null);
useEffect(()=>()=>cancelAnimationFrame(raf.current),[]);
useEffect(()=>{for(let i=Math.max(1,2*n-3);i<=Math.min(18,2*n+5);i++)new Image().src=`/photos/${i}.jpg`},[n]);
const set=t=>{live.current=t;setTurn(t)};
const run=(k,from,to)=>{busy.current=true;const ms=300+1100*Math.abs(to-from);let start;
const step=now=>{start??=now;const q=Math.min(1,(now-start)/ms),e=q<.5?4*q*q*q:1-(-2*q+2)**3/2;
if(q<1){set({k,p:from+(to-from)*e});raf.current=requestAnimationFrame(step)}else{set(null);setN(to?k+1:k);busy.current=false}};
raf.current=requestAnimationFrame(step)};
const flip=d=>{if(busy.current)return;if(d>0&&n<10)run(n,0,1);if(d<0&&n>0)run(n-1,1,0)};
const down=e=>{if(busy.current)return;x0.current=e.clientX;e.currentTarget.setPointerCapture(e.pointerId)};
const move=e=>{if(x0.current===null)return;const d=(e.clientX-x0.current)/(e.currentTarget.offsetWidth*.8);
if(d<0&&n<10)set({k:n,p:Math.min(1,-d)});else if(d>0&&n>0)set({k:n-1,p:Math.max(0,1-d)});else set(null)};
const up=e=>{if(x0.current===null)return;const moved=e.clientX-x0.current;x0.current=null;const t=live.current;
if(Math.abs(moved)<8){set(null);const r=e.currentTarget.getBoundingClientRect();flip(e.clientX>r.left+r.width/2?1:-1);return}
if(t){const fwd=t.k===n;run(t.k,t.p,fwd?(t.p>.25?1:0):(t.p<.75?0:1))}};
const side=i=>i===0?<div className="pg coverpage"><b>Madam<br/>Memories</b><span>♥</span><small>27 · 12</small></div>:i===19?<div className="pg coverpage"><b>Eppovum santhoshama iru da</b><span>🥹❤️</span></div>:<div className="pg"><div className="shot">{bad[i]?<div>📷<br/>Photo {i}</div>:<img draggable="false" src={`/photos/${i}.jpg`} alt={'Memory '+i} onError={()=>setBad(o=>({...o,[i]:true}))}/>}</div><p>{captions[(i-1)%captions.length]}</p><small>{i}</small></div>;
const p=turn?turn.p:0,k=turn?turn.k:n;
const left=k>0?side(2*k-1):null,right=turn?(k<9?side(2*k+2):null):(n<10?side(2*n):null);
const shiftOf=s=>s===0?-25:s===10?25:0,shift=turn?shiftOf(k)+(shiftOf(k+1)-shiftOf(k))*p:shiftOf(n);
const angle=i=>Math.max(-180,Math.min(0,-180*p+Math.sin(Math.PI*p)*45*(i/(N-1)-.3)));
const strip=i=>{if(i===N)return null;const a=angle(i),shade=Math.abs(Math.sin(a*Math.PI/180))*.35;
return <div className="fstrip" style={{width:i?'100%':100/N+'%',left:i?'100%':0,transform:`rotateY(${a-(i?angle(i-1):0)}deg)`}}>
<div className="fface"><div className="fslice" style={{width:N*100+'%',left:-i*100+'%'}}>{side(2*k)}</div><i style={{opacity:shade}}/></div>
<div className="fface fback"><div className="fslice" style={{width:N*100+'%',left:-(N-1-i)*100+'%'}}>{side(2*k+1)}</div><i style={{opacity:shade}}/></div>
{strip(i+1)}</div>};
return <><div className="book" style={{transform:`translateX(${shift}%)`,transition:'none'}} role="group" tabIndex={0} aria-label="Photo album" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={()=>{x0.current=null;const t=live.current;if(t)run(t.k,t.p,t.k===n?0:1)}} onKeyDown={e=>{if(e.key==='ArrowRight')flip(1);if(e.key==='ArrowLeft')flip(-1)}}>
<div className="fhalf fl">{left}</div><div className="fhalf fr">{right}</div>
{turn&&<div className="fleaf">{strip(0)}</div>}</div>
<p>{n===0?'Medhuvaa thiruppi paaru da 👈':n<10?'👈 aduthadhu · munnadi 👉':'Namma kadhai innum mudiyala 🤍'}</p>{n===10&&<button className="btn" onClick={done}>Unakkaaga ezhudhinadhu 💌</button>}</>}

const Page=({t,h,children,ask,yes,go,ready=true})=><div className={'page '+t}><div className="wrap">{h&&<h2>{h}</h2>}{children}{yes&&ready&&<div className="ask"><p>{ask}</p><button className="btn" onClick={go}>{yes}</button></div>}</div></div>;

export default function App(){const[pg,setPg]=useState(0);const[wipe,setWipe]=useState(false);const[pin,setPin]=useState('');const[err,setErr]=useState('');const[w,setW]=useState(null);const[kk,setKk]=useState([]);const[bn,setBn]=useState(0);const[ate,setAte]=useState([]);const[sl,setSl]=useState([]);const[mw,setMw]=useState(-1);const[out,setOut]=useState(false);const[read,setRead]=useState(false);const[opening,setOpening]=useState(false);
const to=n=>{if(wipe)return;setWipe(true);setTimeout(()=>setPg(n),650);setTimeout(()=>{setWipe(false);boom({particleCount:40})},1300)};
const go=()=>to(pg+1);
const press=k=>{if(pin.length>7)return;setErr('');if(k==='⌫')return setPin(pin.slice(0,-1));const p=pin+k;setPin(p);if(p.length<8)return;if(p==='27122003'){fireworks();setTimeout(()=>to(1),300)}else setTimeout(()=>{setPin('');setErr('Thappu da Madam 😜 innoru vaati try pannu')},400)};
const eat=i=>{setSl([...sl,i]);boom({particleCount:20})};
const snap=i=>{setKk([...kk,i]);setBn(bn+1);setTimeout(()=>boom({particleCount:35,spread:70,startVelocity:20,colors:['#e8bd78','#6b2a0e','#a04c1e']}),350)};
const pages=[
<Page t="lock"><Balloons/><div className="bunting">{'HAPPYBIRTHDAY'.split('').map((c,i)=><b key={i}>{c}</b>)}</div><div className="seal-ring">🎂</div><h1 className="script">Kavipriya</h1><LockHint err={err}/><p role="alert">{err||'Passcode podu Madam 🔐'}</p><div className={'dots'+(err?' shake':'')}>{[0,1,2,3,4,5,6,7].map(i=><i key={i} className={i<pin.length?'on':''}/>)}</div><div className="pad">{['1','2','3','4','5','6','7','8','9','','0','⌫'].map((k,i)=>k?<button key={i} aria-label={k==='⌫'?'Delete':k} onClick={()=>press(k)}>{k}</button>:<span key={i}/>)}</div></Page>,
<Gift Page={Page} done={()=>{fireworks();go()}}/>,
<Page t="rose-dark" ask="Inniku full ah un naal dhaan da 🥳" yes="Aarambikkalaam ✨" go={go}><p className="date">27 December</p><h1><span className="script">Happy Birthday</span>Kavipriya</h1><Cake/></Page>,
<Page t="velvet" h="Oru chocolate edu da 🍫" ask="Cake illaama birthday ah Madam? 😄" yes="Cake paakalaam 🎂" go={go} ready={ate.length>0}><div className={'tray v'+ate.length%5}>{wishes.map(([n],i)=><span className="cup" key={n}>{!ate.includes(i)&&<button className={'choc k'+i%5} aria-label={n+' chocolate'} onClick={()=>{setAte([...ate,i]);setW(i);boom({particleCount:18,spread:50,startVelocity:22,colors:['#4a2014','#8d4a2e','#f3c66b']})}}/>}</span>)}</div><p className="note">{w===null?'Ovvoru chocolate kullayum unakku oru wish irukku 🤍':wishes[w][1]}</p>{ate.length===9&&<button className="btn" onClick={()=>setAte([])}>Innum sweet venuma da? 😋</button>}</Page>,
<Page t="brown" h="Un chocolate cake 🍰" ask="Saapta podhum, konjam rest edu Madam 😌" yes="Break edukkalaam 🍫" go={go} ready={sl.length>0}><Pie sl={sl} eat={eat}/><p className="note">{sl.length?brownies[(sl.length-1)%8]:'Piece ah thottu saapdu da 😋'}</p>{sl.length===8&&<button className="btn" onClick={()=>setSl([])}>Innoru piece venuma? 🍰</button>}</Page>,
<Page t="kit" h="Chocolate break 🍫" ask="Unakkaaga oruthar wait pannraanga da 👀" yes="Yaarunu paakalaam 🐾" go={go} ready={kk.length>0}><ChocoBar kk={kk} snap={snap}/><p className="note">{bn?bars[(bn-1)%4]:'Ovvoru piece ah odachu saapdu Madam 😄'}</p>{kk.length===4&&<button className="btn" onClick={()=>setKk([])}>Innum konjam venuma? 🤤</button>}</Page>,
<Page t="night" h="En Black Cat ku 🐈‍⬛" ask="Vambu podhum, ippo wish time 🎂" yes="Wish pannalaam ✨" go={go} ready={mw>=0}><p className="bubble">{mw<0?'Thottu paaru da, thairiyam irundhaa 😼':meows[mw%meows.length]}</p><button className="kitty" aria-label="Tap the cat" onClick={()=>{setMw(mw+1);boom({particleCount:30,colors:['#ff7aa8','#f3c66b']})}}><svg viewBox="0 0 240 250"><path className="tl" d="M170 215c55 5 60-55 30-62" fill="none" stroke="#17131f" strokeWidth="20" strokeLinecap="round"/><ellipse cx="120" cy="198" rx="58" ry="46" fill="#17131f"/><path d="M40 90L45 14Q48 4 58 12L100 45ZM200 90L195 14Q192 4 182 12L140 45Z" fill="#17131f"/><path d="M53 62L55 27L84 50ZM187 62L185 27L156 50Z" fill="#ff9dbb"/><ellipse cx="120" cy="108" rx="94" ry="76" fill="#17131f"/>{mw<0?[78,162].map(x=><g key={x}><circle cx={x} cy="108" r="25" fill="#ffd45c"/><circle cx={x} cy="110" r="19" fill="#08060c"/><circle cx={x+8} cy="100" r="8" fill="#fff"/><circle cx={x-8} cy="119" r="4" fill="#fff"/></g>):[78,162].map(x=><path key={x} d={`M${x-20} 116q20-28 40 0`} fill="none" stroke="#ffd45c" strokeWidth="6" strokeLinecap="round"/>)}<ellipse cx="55" cy="140" rx="15" ry="8" fill="#ff7aa8" opacity=".7"/><ellipse cx="185" cy="140" rx="15" ry="8" fill="#ff7aa8" opacity=".7"/><path d="M114 132h12l-6 7z" fill="#ff9dbb"/><path d="M106 146q7 9 14-2q7 11 14 2" fill="none" stroke="#ff9dbb" strokeWidth="3" strokeLinecap="round"/><ellipse cx="94" cy="232" rx="23" ry="14" fill="#2b2636"/><ellipse cx="146" cy="232" rx="23" ry="14" fill="#2b2636"/><path d="M120 190l-24-12v24zm0 0l24-12v24z" fill="#ff4f7b"/><circle cx="120" cy="190" r="7" fill="#ffd45c"/></svg></button></Page>,
<Page t="rose" h={out?'Un wish nadakkum da ✨':'Candle oodhu Madam 🎂'} ask="Sila naal marakkave mudiyaadhu da 🥹" yes="Nyabagam paakalaam 📸" go={go} ready={out}><Cake out={out}/>{!out&&<Blow quiet={()=>{}} onOut={()=>{setOut(true);fireworks()}}/>}</Page>,
<Page t="rose-dark" h="Namma nyabagangal 📸"><Album done={()=>{fireworks();go()}}/></Page>,
<Page t="rose-dark" h="Unakku oru letter 💌" ask="Nee illanaa indha varusham saadhaarana varusham dhaan da 🤍" yes="Kadaisi surprise 🎁" go={()=>{fireworks();go()}} ready={read}>{read?<article className="paper"><header>Happy Birthday</header>{letter.split('\n\n').map((x,i)=><p key={i} style={{animationDelay:i*1.2+'s'}}>{x}</p>)}</article>:<><button className={'env'+(opening?' opening':'')} aria-label="Tap to open the letter" onClick={()=>{if(opening)return;setOpening(true);setTimeout(()=>setRead(true),1100)}}><span className="note-in">Unakaga 💌</span><span className="front"/><span className="flap"/><span className="seal">♥</span></button><p>Envelope ah thottu open pannu da 💌</p></>}</Page>,
<Final onBoom={fireworks} onReplay={()=>{setW(null);setAte([]);setSl([]);setKk([]);setBn(0);setMw(-1);setOut(false);setRead(false);setOpening(false);to(1)}}/>];
return <main><style>{fixes+css}</style>{pages[pg]}{wipe&&<div className="wipe"/>}</main>}
