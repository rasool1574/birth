import {useState,useEffect,useRef} from 'react';import confetti from 'canvas-confetti';import {music} from './fx';import {cakeSvg} from './cake';

const colors=['#f3c66b','#f6a5b8','#fff4e6','#b76e4b'];
const boom=(o={})=>confetti({particleCount:120,spread:100,origin:{y:.65},colors,...o});
const fireworks=()=>[0,1,2,3,4].forEach(i=>setTimeout(()=>boom({particleCount:80,spread:360,startVelocity:28,origin:{x:.15+Math.random()*.7,y:.2+Math.random()*.3}}),i*400));

const wishes=[['Santhosham','Chinna chinna vishayathulayum santhosham kedaikattum.'],['Health','Neram ku saapdu, nalla thoongu.'],['Success','Un effort veen pogadhu.'],['Nimmathi','Manasu lesa irukattum.'],['Kanavu','Aasapattadha vidaama try pannu.'],['Friendship','Sanda vandhaalum pesama irukka koodadhu.'],['Sirippu','Kaaranam illaamayum sirikanum.'],['Sweet','Chocolate kuraiyaadha varusham aagattum.'],['Memories','Indha varusham nyabagam vechukra maari irukattum.']];
const brownies=['Nee irundha bore adikkaadhu.','Un kitta edhuvum sollalaam.','Sila naal un message eh podhum.','Nee kekradhula nalla aalu.','Un nalla manasu maaradha.','Innum niraya treat baaki irukku.','Nalla friend kedaikradhu easy illa.','Kadaisi slice, share panna mudiyadhu.'];
const bars=['Madam mood off ah? KitKat on pannu.','Chocolate karaiyara maari kavalai um karaiyattum.','Indha break unakaga mattum.','Konjam sweet, konjam rest, niraya sirippu.'];
const meows=['Meow! Madam vayasu yeriduchu.','Purr... aana sirippu innum kutty paapa maari.','Meow... treat illaama poga maaten.','Purr... happy ah iru, adhu podhum.'];
const captions=['Indha nimisham apdiye nikkanum nu thonudhu da.','Idha paatha ippovum sirippu adakka mudiyala.','Un sirippu dhaan indha photo oda azhagu.','Saadharana naal dhaan, aana marakka mudiyaadha naal.','Nee irundha edamum special aagidum.','Indha moment ah thirumba vaazhanum pola irukku.','Pesi sirichadhu ellam manasula appadiye irukku.','Un kooda irundha neram pogaradhe theriyaadhu.','Chinna memory dhaan, aana enaku romba perusu.','Friendship na idhu dhaan da.','Indha sirippu eppovum un mugathula irukanum.','Photo pazhasaagum, indha nyabagam aagaadhu.','Nee vandhadhuku aprom naatkal ellam azhagu.','Edhuvum plan pannala, aana best ah amanjiduchu.','Indha naal ah nenachaale manasu santhoshama aagum.','En best friend oda innoru azhagaana pakkam.','Innum niraya memories namakaaga kaathutu irukku.','Eppovum ithu maari happy ah iru da.'];

const letter=`Hey Kavipriya! 👋

Happy Birthday! 🎂

Inniku mattum konjam serious ah pesuren, sirikaama padi.

Indha varusham dhaan friend aanom, aana romba naal pazhagina maari irukku.

Un kooda pesunaa saadha naal um nalla poidum.

Nee en best friend, adhula doubt eh illa. 🤝

Tension na sollu, kekka naan irukken. Santhosham na adhayum sollu, treat kekka naan irukken 😜

Nalla saapdu, nalla siri, indha naal ah enjoy pannu. Nee nenachadhu ellam nadakkum.

Eppovum ippadiye santhoshama iru. ✨

Un best friend,
Ikjas Rasool`;

const fixes=`.book::before,.book::after,.leaf::before,.leaf::after{display:none!important}.leaf{box-shadow:none!important}.pg{box-shadow:0 6px 14px #0003!important}.shot{background:#efe2cc!important}
.kk-t,.kk-b{transform-box:fill-box;transform-origin:center}.kk-t{animation:kkT 1.6s ease-in forwards}.kk-b{animation:kkB 1.6s ease-in forwards}@keyframes kkT{30%,60%{transform:translate(-4px,-14px) rotate(-6deg);opacity:1}100%{transform:translate(-20px,-70px) rotate(-18deg);opacity:0}}@keyframes kkB{30%,60%{transform:translate(4px,14px) rotate(6deg);opacity:1}100%{transform:translate(20px,80px) rotate(18deg);opacity:0}}`;

const save=async()=>{await Promise.all(['80px "Great Vibes"','800 80px "Playfair Display"','40px Poppins'].map(f=>document.fonts.load(f)));
const c=document.createElement('canvas');c.width=1080;c.height=1500;const x=c.getContext('2d'),g=x.createLinearGradient(0,0,0,1500);g.addColorStop(0,'#fff8ee');g.addColorStop(1,'#fbd3dc');x.fillStyle=g;x.fillRect(0,0,1080,1500);
for(let i=0;i<110;i++){x.fillStyle=['#d99b45','#e0415f','#8d4a2e','#f6a5b8'][i%4];const l=i%2?80+(i*37)%90:910+(i*53)%90;x.beginPath();x.arc(l,90+(i*131)%1320,4+i%6,0,7);x.fill()}
[[170,200,'#e0415f'],[255,280,'#d99b45'],[910,200,'#d99b45'],[825,280,'#e0415f']].forEach(([a,b,col])=>{x.strokeStyle='#8d4a2e';x.lineWidth=2;x.beginPath();x.moveTo(a,b+60);x.quadraticCurveTo(a+25,b+130,a,b+190);x.stroke();x.fillStyle=col;x.beginPath();x.ellipse(a,b,48,62,0,0,7);x.fill()});
x.strokeStyle='#c9973f';x.lineWidth=10;x.strokeRect(32,32,1016,1436);x.lineWidth=2;x.strokeRect(52,52,976,1396);x.textAlign='center';
const t=(v,y,f,col)=>{x.font=f;x.fillStyle=col;x.fillText(v,540,y,900)};
t('27 December',150,'500 40px Poppins','#8d4a2e');t('Happy',280,'150px "Great Vibes"','#a8233f');t('Birthday',420,'150px "Great Vibes"','#a8233f');t('Kavipriya',545,'800 100px "Playfair Display"','#4a2014');
const im=new Image();im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(cakeSvg(false));await im.decode();x.drawImage(im,260,570,560,595);
t('En best friend ku,',1230,'40px Poppins','#4a2014');t('indha varusham ellam nalladhe nadakkattum.',1290,'40px Poppins','#4a2014');t('Eppovum santhoshama iru Madam.',1346,'40px Poppins','#4a2014');t('Anbudan, Ikjas Rasool',1420,'58px "Great Vibes"','#a8233f');
const a=document.createElement('a');a.href=c.toDataURL('image/png');a.download='Happy-Birthday-Kavipriya.png';a.click()};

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
return <svg className="kk" viewBox="0 0 280 330">
<defs><linearGradient id="kkG"><stop offset="0" stopColor="#a9521f"/><stop offset=".3" stopColor="#8a390f"/><stop offset="1" stopColor="#5a2206"/></linearGradient>
<clipPath id="kkU"><path d="M0 0H280V160L245 168 220 155 195 168 170 155 145 168 120 155 95 168 70 155 45 168 20 155 0 165Z"/></clipPath>
<clipPath id="kkD"><path d="M0 330H280V160L245 168 220 155 195 168 170 155 145 168 120 155 95 168 70 155 45 168 20 155 0 165Z"/></clipPath></defs>
<rect x="34" y="12" width="212" height="306" rx="14" fill="#4a1a04"/>
{[0,1,2].map(i=>{const x=40+i*68,gone=kk.includes(i);
const piece=<><rect x={x} y="18" width="64" height="294" rx="9" fill="url(#kkG)" stroke="#3b1402" strokeWidth="1.5"/>
<path d={`M${x+4} 21H${x+60}L${x+51} 34H${x+13}Z`} fill="#c06a32"/><path d={`M${x+4} 309H${x+60}L${x+51} 296H${x+13}Z`} fill="#471803"/>
<rect x={x+13} y="34" width="38" height="262" rx="4" fill="url(#kkG)" stroke="#b45c26"/><rect x={x+17} y="42" width="4" height="246" rx="2" fill="#fff" opacity=".14"/>
<text transform={`translate(${x+40} 165) rotate(-90)`} textAnchor="middle" fontFamily="Great Vibes,cursive" fontSize="30" fill="#e0a070">Kavi</text></>;
return <g key={i} role="button" tabIndex={gone?-1:0} aria-label={'Break piece '+(i+1)} onClick={()=>{if(!gone)snap(i)}}>
{gone?<><g className="kk-t"><g clipPath="url(#kkU)">{piece}</g></g><g className="kk-b"><g clipPath="url(#kkD)">{piece}</g></g></>:piece}</g>})}</svg>}

function Blow({onOut,quiet}){const[st,setSt]=useState('ask');const[lv,setLv]=useState(0);const ref=useRef({});
const stop=()=>{const r=ref.current;clearInterval(r.t);r.s?.getTracks().forEach(x=>x.stop());r.a?.close();ref.current={}};useEffect(()=>stop,[]);
const done=()=>{stop();onOut()};
const mic=async()=>{quiet();setSt('wait');try{const a=new (window.AudioContext||window.webkitAudioContext)();ref.current={a};const s=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false}});ref.current.s=s;await a.resume();const n=a.createAnalyser();n.fftSize=1024;a.createMediaStreamSource(s).connect(n);const b=new Uint8Array(1024);let hit=0,count=0,base=0;setSt('on');ref.current.t=setInterval(()=>{n.getByteTimeDomainData(b);const v=Math.sqrt(b.reduce((p,x)=>p+(x-128)**2,0)/1024)/128;if(count<8){count++;base+=v/8;return}const th=Math.min(.12,Math.max(.03,base*2));setLv(Math.min(100,v/th*100));hit=v>th?hit+1:Math.max(0,hit-1);if(hit>=3)done()},50)}catch{stop();setSt('no')}};
return <>{st==='ask'&&<><p>Manasula oru wish nenachukko.</p><button className="btn" onClick={mic}>🎤 Wish panni oothu</button></>}{(st==='wait'||st==='on')&&<><p className="listen">{st==='on'?'Ippo mic pakkathula oothu! 🌬️':'Mic ku Allow kudu...'}</p><div style={{width:160,height:8,margin:'8px auto',borderRadius:8,background:'#0003'}}><div style={{width:lv+'%',height:8,borderRadius:8,background:'#f3c66b'}}/></div></>}{st==='no'&&<p>Mic velai seiyala. Browser la mic Allow pannu.</p>}<button className="link" onClick={done}>Mic illama wish pannu</button></>}

const Balloons=()=><div className="balloons" aria-hidden="true">{[0,1,2,3,4,5].map(i=><i key={i} style={{left:i*18+2+"%",animationDelay:-i*2.3+"s",background:colors[i%4]}}/>)}</div>;

function Album({done}){const[n,setN]=useState(0);const[dx,setDx]=useState(0);const[bad,setBad]=useState({});const x0=useRef(null);
const[mv,setMv]=useState(-1);const tm=useRef();const flip=d=>{const t=n+d;if(t<0||t>10)return;clearTimeout(tm.current);setMv(d>0?n:t);setN(t);tm.current=setTimeout(()=>setMv(-1),1200)};
const down=e=>{x0.current=e.clientX;e.currentTarget.setPointerCapture(e.pointerId)};
const move=e=>{if(x0.current!==null)setDx((e.clientX-x0.current)/e.currentTarget.offsetWidth)};
const up=e=>{if(x0.current===null)return;x0.current=null;const r=e.currentTarget.getBoundingClientRect();if(Math.abs(dx)<.02)flip(e.clientX>r.left+r.width/2?1:-1);else if(Math.abs(dx)>.1)flip(dx<0?1:-1);setDx(0)};
const side=i=>i===0?<div className="pg coverpage"><b>Kavipriya<br/>Memories</b><span>✨</span><small>27 · 12</small></div>:i===19?<div className="pg"><b>Eppovum ithu maari happy ah iru da</b><span>🥹✨</span></div>:<div className="pg"><div className="shot">{Math.abs(i-2*n)<5&&(bad[i]?<div>📷<br/>Photo {i}</div>:<img draggable="false" src={`/photos/${i}.jpg`} alt={'Memory '+i} onError={()=>setBad(o=>({...o,[i]:true}))}/>)}</div><p>{captions[(i-1)%captions.length]}</p><small>{i}</small></div>;
return <><div className="book" style={{transform:`translateX(${n===0?-25:n===10?25:0}%)`}} role="group" tabIndex={0} aria-label="Photo album" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={()=>{x0.current=null;setDx(0)}} onKeyDown={e=>{if(e.key==='ArrowRight')flip(1);if(e.key==='ArrowLeft')flip(-1)}}>
{Array.from({length:10},(_,j)=>{const next=j===n&&dx<0,prev=j===n-1&&dx>0,a=next?Math.max(-180,dx*360):prev?Math.min(0,-180+dx*360):j<n?-180:0;
const show=(j>=n-1&&j<=n)||(dx<0&&j===n+1)||(dx>0&&j===n-2)||(mv>=0&&Math.abs(j-mv)<=1);
return <div key={j} className={'leaf'+(dx?' drag':'')+(mv===j?' turning':'')} style={{visibility:show?'visible':'hidden',zIndex:next||prev||mv===j?40:j<n?j+1:20-j,transform:`rotateY(${a}deg)`}}>{side(2*j)}{side(2*j+1)}</div>})}</div>
<p>{n===0?'Book ah thirakka left ku thallu 👈':n<10?'👈 thallu · thirumba poga 👉':'Kadhai innum mudiyala...'}</p>{n===10&&<button className="btn" onClick={done}>Last ah onnu irukku</button>}</>}

const Page=({t,h,children,ask,yes,go,ready=true})=><div className={'page '+t}><div className="wrap">{h&&<h2>{h}</h2>}{children}{yes&&ready&&<div className="ask"><p>{ask}</p><button className="btn" onClick={go}>{yes}</button></div>}</div></div>;

export default function App(){const[pg,setPg]=useState(0);const[wipe,setWipe]=useState(false);const[play,setPlay]=useState(false);const[pin,setPin]=useState('');const[err,setErr]=useState('');const[w,setW]=useState(null);const[kk,setKk]=useState([]);const[bn,setBn]=useState(0);const[ate,setAte]=useState([]);const[sl,setSl]=useState([]);const[mw,setMw]=useState(-1);const[out,setOut]=useState(false);const[read,setRead]=useState(false);const[opening,setOpening]=useState(false);
useEffect(()=>()=>music(false),[]);
const to=n=>{if(wipe)return;setWipe(true);setTimeout(()=>setPg(n),650);setTimeout(()=>{setWipe(false);boom({particleCount:40})},1300)};
const go=()=>to(pg+1);
const press=k=>{if(pin.length>7)return;setErr('');if(k==='⌫')return setPin(pin.slice(0,-1));const p=pin+k;setPin(p);if(p.length<8)return;if(p==='27122003'){fireworks();setTimeout(()=>to(1),300)}else setTimeout(()=>{setPin('');setErr('Thappu PIN da! Innoru thadava try pannu.')},400)};
const eat=i=>{setSl([...sl,i]);boom({particleCount:20})};
const snap=i=>{setKk([...kk,i]);setBn(bn+1);setTimeout(()=>boom({particleCount:35,spread:70,startVelocity:20,colors:['#e8bd78','#6b2a0e','#a04c1e']}),350)};
const pages=[
<Page t="lock"><Balloons/><div className="bunting">{'HAPPYBIRTHDAY'.split('').map((c,i)=><b key={i}>{c}</b>)}</div><div className="seal-ring">🎂</div><h1 className="script">Kavipriya</h1><p className="tag">Unakaga mattum oru ulagam, ulla kaathutu iruku ✨</p><p className="hint">🔑 Hint: Nee indha ulagathuku vandha naal</p><p role="alert">{err||'Passcode podu da'}</p><div className={'dots'+(err?' shake':'')}>{[0,1,2,3,4,5,6,7].map(i=><i key={i} className={i<pin.length?'on':''}/>)}</div><div className="pad">{['1','2','3','4','5','6','7','8','9','','0','⌫'].map((k,i)=>k?<button key={i} aria-label={k==='⌫'?'Delete':k} onClick={()=>press(k)}>{k}</button>:<span key={i}/>)}</div></Page>,
<Page t="rose-dark" h="Vandhutiya da! Unakaga dhaan wait pannen 🥹" ask="Unakaga oru chinna gift." yes="Gift ah open pannu" go={()=>{fireworks();go()}}><div className="gift">🎁</div></Page>,
<Page t="rose-dark" ask="Inniku full ah unga naal." yes="Start pannalam" go={go}><p className="date">27 December</p><h1><span className="script">Happy Birthday</span>Kavipriya</h1><Cake/></Page>,
<Page t="velvet" h="Oru chocolate edu" ask="Pudicha cake illama birthday ah?" yes="Unakaga cake irukku" go={go} ready={ate.length>0}><div className={'tray v'+ate.length%5}>{wishes.map(([n],i)=><span className="cup" key={n}>{!ate.includes(i)&&<button className={'choc k'+i%5} aria-label={n+' chocolate'} onClick={()=>{setAte([...ate,i]);setW(i);boom({particleCount:18,spread:50,startVelocity:22,colors:['#4a2014','#8d4a2e','#f3c66b']})}}/>}</span>)}</div><p className="note">{w===null?'Ovvoru chocolate kullayum oru wish irukku.':wishes[w][1]}</p>{ate.length===9&&<button className="btn" onClick={()=>setAte([])}>Innum sweet venuma?</button>}</Page>,
<Page t="brown" h="Un chocolate cake" ask="Neraya odita, konjam ukkaru." yes="Konjam rest edukalam" go={go} ready={sl.length>0}><Pie sl={sl} eat={eat}/><p className="note">{sl.length?brownies[(sl.length-1)%8]:'Slice ah tap panni saapdu.'}</p>{sl.length===8&&<button className="btn" onClick={()=>setSl([])}>Innoru slice venuma?</button>}</Page>,
<Page t="kit" h="Break time" ask="Unna paaka oruthar wait panraanga." yes="Paakalam vaa" go={go} ready={kk.length>0}><ChocoBar kk={kk} snap={snap}/><p className="note">{bn?bars[(bn-1)%4]:'Ovvonna tap panni odachu saapdu.'}</p>{kk.length===3&&<button className="btn" onClick={()=>setKk([])}>Innum konjam saapdu</button>}</Page>,
<Page t="night" h="En Black Cat ku" ask="Ippo un wish ku neram." yes="Wish panna vaa" go={go} ready={mw>=0}><p className="bubble">{mw<0?'Enna tap pannu!':meows[mw%4]}</p><button className="kitty" aria-label="Tap the cat" onClick={()=>{setMw(mw+1);boom({particleCount:30,colors:['#ff7aa8','#f3c66b']})}}><svg viewBox="0 0 240 250"><path className="tl" d="M170 215c55 5 60-55 30-62" fill="none" stroke="#17131f" strokeWidth="20" strokeLinecap="round"/><ellipse cx="120" cy="198" rx="58" ry="46" fill="#17131f"/><path d="M40 90L45 14Q48 4 58 12L100 45ZM200 90L195 14Q192 4 182 12L140 45Z" fill="#17131f"/><path d="M53 62L55 27L84 50ZM187 62L185 27L156 50Z" fill="#ff9dbb"/><ellipse cx="120" cy="108" rx="94" ry="76" fill="#17131f"/>{mw<0?[78,162].map(x=><g key={x}><circle cx={x} cy="108" r="25" fill="#ffd45c"/><circle cx={x} cy="110" r="19" fill="#08060c"/><circle cx={x+8} cy="100" r="8" fill="#fff"/><circle cx={x-8} cy="119" r="4" fill="#fff"/></g>):[78,162].map(x=><path key={x} d={`M${x-20} 116q20-28 40 0`} fill="none" stroke="#ffd45c" strokeWidth="6" strokeLinecap="round"/>)}<ellipse cx="55" cy="140" rx="15" ry="8" fill="#ff7aa8" opacity=".7"/><ellipse cx="185" cy="140" rx="15" ry="8" fill="#ff7aa8" opacity=".7"/><path d="M114 132h12l-6 7z" fill="#ff9dbb"/><path d="M106 146q7 9 14-2q7 11 14 2" fill="none" stroke="#ff9dbb" strokeWidth="3" strokeLinecap="round"/><ellipse cx="94" cy="232" rx="23" ry="14" fill="#2b2636"/><ellipse cx="146" cy="232" rx="23" ry="14" fill="#2b2636"/><path d="M120 190l-24-12v24zm0 0l24-12v24z" fill="#ff4f7b"/><circle cx="120" cy="190" r="7" fill="#ffd45c"/></svg></button></Page>,
<Page t="rose" h={out?'Un wish nadakkattum ✨':'Kanna moodi wish pannu'} ask="Sila naatkal marakkave mudiyadhu." yes="Nyabagam paakalam" go={go} ready={out}><Cake out={out}/>{!out&&<Blow quiet={()=>{music(false);setPlay(false)}} onOut={()=>{setOut(true);fireworks()}}/>}</Page>,
<Page t="rose-dark" h="Marakkave mudiyadha nimishangal 📸"><Album done={()=>{fireworks();go()}}/></Page>,
<Page t="rose-dark" h="Unakaga oru letter" ask="Nee illana indha varusham saadharanama poirukum." yes="Idhayum paaru" go={()=>{fireworks();go()}} ready={read}>{read?<article className="paper"><header>Happy Birthday</header>{letter.split('\n\n').map((x,i)=><p key={i} style={{animationDelay:i*1.2+'s'}}>{x}</p>)}</article>:<><button className={'env'+(opening?' opening':'')} aria-label="Tap to open the letter" onClick={()=>{if(opening)return;setOpening(true);setTimeout(()=>setRead(true),1100)}}><span className="note-in">Unakaga ✨</span><span className="front"/><span className="flap"/><span className="seal">✦</span></button><p>Envelope ah tap panni open pannu</p></>}</Page>,
<Page t="rose-dark"><div className="card"><div className="crown">👑</div><p className="script big">Happy Birthday</p><h1>Kavipriya</h1><div className="medal">27 · 12</div><Cake/><p>Eppovum santhoshama iru Madam.</p><p className="sign">Anbudan,<br/><b>Ikjas Rasool</b></p></div><button className="btn" onClick={fireworks}>Santhoshama kondaadalam 🎉</butto
