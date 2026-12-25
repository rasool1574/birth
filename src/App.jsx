import {useState,useEffect,useRef} from 'react';import confetti from 'canvas-confetti';import {music} from './fx';import {cakeSvg} from './cake';
const colors=['#f3c66b','#f6a5b8','#fff4e6','#b76e4b'];
const boom=(o={})=>confetti({particleCount:120,spread:100,origin:{y:.65},colors,...o});
const fireworks=()=>[0,1,2,3,4].forEach(i=>setTimeout(()=>boom({particleCount:80,spread:360,startVelocity:28,origin:{x:.15+Math.random()*.7,y:.2+Math.random()*.3}}),i*400));
const wishes=[['Santhosham', 'Un naal full ah sirikka reason irukanum da.'], ['Health', 'Eppovum healthy ah, strong ah iru da.'], ['Success', 'Nee try panra ellam unaku kidaikanum.'], ['Nimmathi', 'Un manasu eppovum calm ah irukanum.'], ['Kanavu', 'Un kanavu ellam nijamaaganum da.'], ['Friendship', 'Eppovum nalla manusanga un kooda irukanum.'], ['Sirippu', 'Indha varusham full ah semma sirippu dhaan.'], ['Sweet', 'Un life chocolate cake maari sweet ah irukanum.'], ['Memories', 'Ovvoru maasamum oru azhagana memory kedaikanum.']];
const brownies=[
  'Nee saadha naal ah kooda sweet aakiduva da.',
  'Indha varusham unaku full santhosham.',
  'Nalla news unna thedi vandhute irukanum.',
  'Un veedu eppovum santhoshama irukanum.',
  'Un manasu maari un naatkal um sweet ah irukanum.',
  'Nee thodura ellam jeyikanum da.',
  'Kavalai ellam karanju poganum.',
  'Kadaisi slice um unakaga dhaan. Enjoy pannu da!'
];
const bars=['Konjam rest edu da, deserve panra.', 'Un kavalai ellam ippadiye odanjidanum.', 'Nee try panra ellathulayum jeyikanum.', 'Un sirippu eppovum appadiye irukanum.'];
const meows=['Meow! Happy birthday da!', 'Purr... indha naal unaku semma ah irukanum.', 'Un cake ah naan paathukiten. Konjam dhaan saapten.', 'Black cat wish: santhosham un pinnadiye varum.'];
const letter=`Hey Kavipriya! 👋

Happy Birthday da! 🎂🥳

Sari sari, inniku mattum konjam serious ah pesuren, sirikaama kelu 😄

Indha varusham dhaan nee friend aana, aana romba naal pazhagina maari irukku da.

Un kooda pesunaale oru jolly dhaan. Saadharana naal kooda semma ah poidum.

Nee en best friend da, idha solla enaku yosikkave thevai illa. 🤝

Edhavadhu tension na sollu, kekka naan irukken. Santhosham na adhayum sollu, treat kekka naan irukken 😜

Nalla saapdu, nalla sirinji enjoy pannu. Nee nenachadhu ellam nadakkum da.

Eppovum ithu maari happy ah iru da. ✨

Un best friend,
Ikjas Rasool`;
const save=async()=>{await Promise.all(['80px "Great Vibes"','800 80px "Playfair Display"','40px Poppins'].map(f=>document.fonts.load(f)));
const c=document.createElement('canvas');c.width=1080;c.height=1500;const x=c.getContext('2d'),g=x.createLinearGradient(0,0,0,1500);g.addColorStop(0,'#fff8ee');g.addColorStop(1,'#fbd3dc');x.fillStyle=g;x.fillRect(0,0,1080,1500);
for(let i=0;i<110;i++){x.fillStyle=['#d99b45','#e0415f','#8d4a2e','#f6a5b8'][i%4];const l=i%2?80+(i*37)%90:910+(i*53)%90;x.beginPath();x.arc(l,90+(i*131)%1320,4+i%6,0,7);x.fill()}
[[170,200,'#e0415f'],[255,280,'#d99b45'],[910,200,'#d99b45'],[825,280,'#e0415f']].forEach(([a,b,col])=>{x.strokeStyle='#8d4a2e';x.lineWidth=2;x.beginPath();x.moveTo(a,b+60);x.quadraticCurveTo(a+25,b+130,a,b+190);x.stroke();x.fillStyle=col;x.beginPath();x.ellipse(a,b,48,62,0,0,7);x.fill()});
x.strokeStyle='#c9973f';x.lineWidth=10;x.strokeRect(32,32,1016,1436);x.lineWidth=2;x.strokeRect(52,52,976,1396);x.textAlign='center';
const t=(v,y,f,col)=>{x.font=f;x.fillStyle=col;x.fillText(v,540,y,900)};
t('27 December',150,'500 40px Poppins','#8d4a2e');t('Happy',280,'150px "Great Vibes"','#a8233f');t('Birthday',420,'150px "Great Vibes"','#a8233f');t('Kavipriya',545,'800 100px "Playfair Display"','#4a2014');
const im=new Image();im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(cakeSvg(false));await im.decode();x.drawImage(im,260,570,560,595);
t('En best friend ku,',1230,'40px Poppins','#4a2014');t('indha varusham full santhosham kedaikattum.',1290,'40px Poppins','#4a2014');t('Eppovum ithu maari happy ah iru da.',1346,'40px Poppins','#4a2014');t('Anbudan un friend, Ikjas Rasool',1420,'58px "Great Vibes"','#a8233f');
const a=document.createElement('a');a.href=c.toDataURL('image/png');a.download='Happy-Birthday-Kavipriya.png';a.click()};
const Cake=({out})=><div className="svgcake" role="img" aria-label="Birthday cake" dangerouslySetInnerHTML={{__html:cakeSvg(out)}}/>;
function Blow({onOut,quiet}){const[st,setSt]=useState('ask');const ref=useRef({});
const stop=()=>{const r=ref.current;clearInterval(r.t);r.s?.getTracks().forEach(x=>x.stop());r.a?.close();ref.current={}};useEffect(()=>stop,[]);
const done=()=>{stop();onOut()};
const mic=async()=>{quiet();try{const a=new AudioContext();const s=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false}});await a.resume();const n=a.createAnalyser();n.fftSize=1024;a.createMediaStreamSource(s).connect(n);const b=new Uint8Array(1024);let hit=0;setSt('on');ref.current={a,s,t:setInterval(()=>{n.getByteTimeDomainData(b);const v=Math.sqrt(b.reduce((p,x)=>p+(x-128)**2,0)/1024)/128;hit=v>.15?hit+1:Math.max(0,hit-1);if(hit>6)done()},50)}}catch{setSt('no')}};
return <>{st==='ask'&&<><p>Indha nimisham unakaga dhaan. Manasaara oru wish pannu da.</p><button className="btn" onClick={mic}>🎤 Mic on panni oothu</button></>}{st==='on'&&<p className="listen">Ketkuren... ippo oothu! 🌬️</p>}{st==='no'&&<p>Mic work aagala da.</p>}<button className="link" onClick={done}>Mic illama anaikka</button></>}
const Balloons=()=><div className="balloons" aria-hidden="true">{[0,1,2,3,4,5].map(i=><i key={i} style={{left:i*18+2+"%",animationDelay:-i*2.3+"s",background:colors[i%4]}}/>)}</div>;
const captions=[
  'Indha nimisham apdiye nikkanum nu thonudhu da.',
  'Idha paatha ippovum sirippu adakka mudiyala.',
  'Un sirippu dhaan indha photo oda azhagu.',
  'Saadharana naal dhaan, aana marakka mudiyaadha naal.',
  'Nee irundha edamum special aagidum.',
  'Indha moment ah thirumba vaazhanum pola irukku.',
  'Pesi sirichadhu ellam manasula appadiye irukku.',
  'Un kooda irundha neram pogaradhe theriyaadhu.',
  'Chinna memory dhaan, aana enaku romba perusu.',
  'Friendship na idhu dhaan da.',
  'Indha sirippu eppovum un mugathula irukanum.',
  'Photo pazhasaagum, indha nyabagam aagaadhu.',
  'Nee vandhadhuku aprom naatkal ellam azhagu.',
  'Edhuvum plan pannala, aana best ah amanjiduchu.',
  'Indha naal ah nenachaale manasu santhoshama aagum.',
  'En best friend oda innoru azhagaana pakkam.',
  'Innum niraya memories namakaaga kaathutu irukku.',
  'Eppovum ithu maari happy ah iru da. ❤️'
];
function Album({done}){const[n,setN]=useState(0);const[dx,setDx]=useState(0);const[bad,setBad]=useState({});const x0=useRef(null);
const[mv,setMv]=useState(-1);const tm=useRef();const flip=d=>{const t=n+d;if(t<0||t>10)return;clearTimeout(tm.current);setMv(d>0?n:t);setN(t);tm.current=setTimeout(()=>setMv(-1),1200)};
const down=e=>{x0.current=e.clientX;e.currentTarget.setPointerCapture(e.pointerId)};
const move=e=>{if(x0.current!==null)setDx((e.clientX-x0.current)/e.currentTarget.offsetWidth)};
const up=e=>{if(x0.current===null)return;x0.current=null;const r=e.currentTarget.getBoundingClientRect();if(Math.abs(dx)<.02)flip(e.clientX>r.left+r.width/2?1:-1);else if(Math.abs(dx)>.1)flip(dx<0?1:-1);setDx(0)};
const side=i=>i===0?<div className="pg coverpage"><b>Kavipriya<br/>Memories</b><span>♥</span><small>27 · 12</small></div>:i===19?<div className="pg"><b>Eppovum ithu maari happy ah iru da</b><span>🥹❤️</span></div>:<div className="pg"><div className="shot">{Math.abs(i-2*n)<5&&(bad[i]?<div>📷<br/>Photo {i}</div>:<img draggable="false" src={`/photos/${i}.jpg`} alt={'Memory '+i} onError={()=>setBad(o=>({...o,[i]:true}))}/>)}</div><p>{captions[(i-1)%captions.length]}</p><small>{i}</small></div>;
return <><div className="book" style={{transform:`translateX(${n===0?-25:n===10?25:0}%)`}} role="group" tabIndex={0} aria-label="Photo album" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={()=>{x0.current=null;setDx(0)}} onKeyDown={e=>{if(e.key==='ArrowRight')flip(1);if(e.key==='ArrowLeft')flip(-1)}}>
{Array.from({length:10},(_,j)=>{const next=j===n&&dx<0,prev=j===n-1&&dx>0,a=next?Math.max(-180,dx*360):prev?Math.min(0,-180+dx*360):j<n?-180:0;return <div key={j} className={'leaf'+(dx?' drag':'')+(mv===j?' turning':'')} style={{zIndex:next||prev||mv===j?40:j<n?j+1:20-j,transform:`rotateY(${a}deg)`}}>{side(2*j)}{side(2*j+1)}</div>})}</div>
<p>{n===0?'Book ah thirakka left ku thallu 👈':n<10?'👈 thallu · thirumba poga 👉':'Kadhai innum mudiyala...'}</p>{n===10&&<button className="btn" onClick={done}>En letter padi 💌</button>}</>}
const Page=({t,h,children,ask,yes,go,ready=true})=><div className={'page '+t}><div className="wrap">{h&&<h2>{h}</h2>}{children}{yes&&ready&&<div className="ask"><p>{ask}</p><button className="btn" onClick={go}>{yes}</button></div>}</div></div>;
export default function App(){const[pg,setPg]=useState(0);const[wipe,setWipe]=useState(false);const[play,setPlay]=useState(false);const[pin,setPin]=useState('');const[err,setErr]=useState('');const[w,setW]=useState(null);const[br,setBr]=useState(-1);const[kk,setKk]=useState([]);const[ate,setAte]=useState([]);const[sl,setSl]=useState([]);const[mw,setMw]=useState(-1);const[out,setOut]=useState(false);const[read,setRead]=useState(false);const[opening,setOpening]=useState(false);
useEffect(()=>()=>music(false),[]);
const to=n=>{if(wipe)return;setWipe(true);setTimeout(()=>setPg(n),650);setTimeout(()=>{setWipe(false);boom({particleCount:40})},1300)};
const go=()=>to(pg+1);
const press=k=>{if(pin.length>7)return;setErr('');if(k==='⌫')return setPin(pin.slice(0,-1));const p=pin+k;setPin(p);if(p.length<8)return;if(p==='27122003'){fireworks();setTimeout(()=>to(1),300)}else setTimeout(()=>{setPin('');setErr('Thappu PIN da! Innoru thadava try pannu.')},400)};
const pages=[
<Page t="lock"><Balloons/><div className="bunting">{'HAPPYBIRTHDAY'.split('').map((c,i)=><b key={i}>{c}</b>)}</div><div className="seal-ring">🎂</div><h1 className="script">Kavipriya</h1><p className="tag">Unakaga mattum oru ulagam, ulla kaathutu iruku ✨</p><p className="hint">🔑 Hint: Lab password</p><p role="alert">{err||'Passcode podu da'}</p><div className={'dots'+(err?' shake':'')}>{[0,1,2,3,4,5,6,7].map(i=><i key={i} className={i<pin.length?'on':''}/>)}</div><div className="pad">{['1','2','3','4','5','6','7','8','9','','0','⌫'].map((k,i)=>k?<button key={i} aria-label={k==='⌫'?'Delete':k} onClick={()=>press(k)}>{k}</button>:<span key={i}/>)}</div></Page>,
<Page t="rose-dark" h="Vandhutiya da! Unakaga dhaan wait pannen 🥹" ask="Romba aasaya unakaga onnu pannirukken. Paakriya da?" yes="Gift ah open pannu" go={()=>{fireworks();go()}}><div className="gift">🎁</div></Page>,
<Page t="rose-dark" ask="Birthday ah inippoda aarambikkalama da?" yes="Aama, venum" go={go}><p className="date">27 December</p><h1><span className="script">Happy Birthday</span>Kavipriya</h1><Cake/></Page>,
<Page t="velvet" h="Oru chocolate saapdu" ask="Cake kondu varavaa?" yes="Cake kondu vaa" go={go} ready={ate.length>0}><div className={'tray v'+ate.length%5}>{wishes.map(([n],i)=><span className="cup" key={n}>{!ate.includes(i)&&<button className={'choc k'+i%5} aria-label={n+' chocolate'} onClick={()=>{setAte([...ate,i]);setW(i);boom({particleCount:18,spread:50,startVelocity:22,colors:['#4a2014','#8d4a2e','#f3c66b']})}}/>}</span>)}</div><p className="note">{w===null?'Ovvoru chocolate kulla um unakaga oru wish olinjiruku da.':wishes[w][1]}</p>{ate.length===9&&<button className="btn" onClick={()=>setAte([])}>Box ah refill pannu</button>}</Page>,
<Page t="brown" h="Un chocolate cake" ask="Konjam break edukalaamaa da?" yes="Break edukalam" go={go} ready={sl.length>0}><svg className="pie" viewBox="0 0 320 260"><ellipse cx="160" cy="180" rx="158" ry="70" fill="#b98a35"/><ellipse cx="160" cy="173" rx="158" ry="70" fill="#ffe7ae"/>{[5,6,4,7,3,0,2,1].map(i=>{const rad=d=>d*Math.PI/180,p=d=>[160+140*Math.cos(rad(d)),90+68*Math.sin(rad(d))],A=i*45,C=A+45,M=A+22.5,[a,b]=p(A),[c,d]=p(C),[e,f]=p(M),arc=`A140 68 0 0 1 ${c} ${d}`,gone=sl.includes(i),face=(x,y)=>['#3b170d','#a8623c','#fff0d8','#a8623c','#d3203f','#a8623c'].map((col,k)=>{const t=[0,8,26,34,48,54,70];return <path key={k} d={`M160 ${90+t[k]}L${x} ${y+t[k]}L${x} ${y+t[k+1]}L160 ${90+t[k+1]}Z`} fill={col} stroke={col} strokeWidth=".6"/>});return <g key={i} className={gone?'eaten':''} style={{'--x':Math.cos(rad(M))*60+'px','--y':Math.sin(rad(M))*30-40+'px'}} role="button" tabIndex={gone?-1:0} aria-label={'Eat slice '+(i+1)} onClick={()=>{if(gone)return;setSl([...sl,i]);boom({particleCount:20})}}>{Math.cos(rad(A))<-.01&&face(a,b)}{Math.cos(rad(C))>.01&&face(c,d)}{Math.sin(rad(M))>0&&<><path d={`M${a} ${b}${arc}L${c} ${d+70}A140 68 0 0 0 ${a} ${b+70}Z`} fill={i%2?'#5a2a1a':'#6b3220'}/><path d={`M${a} ${b}${arc}L${c} ${d+14}Q${e} ${f+44} ${a} ${b+14}Z`} fill="#2e140e"/><path d={`M${a} ${b+66}A140 68 0 0 1 ${c} ${d+66}`} fill="none" stroke="#fff0d8" strokeWidth="8" strokeDasharray="1 11" strokeLinecap="round"/></>}<path d={`M160 90L${a} ${b}${arc}Z`} fill="#3b170d" stroke="#c98a62" strokeWidth="1.5"/><circle cx={160+(e-160)*.76} cy={90+(f-90)*.76} r="13" fill="#f3d9b8"/><circle cx={160+(e-160)*.76} cy={90+(f-90)*.76-8} r="9" fill="#d3203f"/><rect x={160+(e-160)*.42-7} y={90+(f-90)*.42-9} width="14" height="12" rx="2" fill="#7b3f24" stroke="#c98a62"/></g>})}</svg><p className="note">{sl.length?brownies[(sl.length-1)%8]:'Slice ah tap panni saapdu da.'}</p>{sl.length===8&&<button className="btn" onClick={()=>setSl([])}>Innoru cake</button>}</Page>,
<Page t="kit" h="Un break time" ask="Oru kutty aal unna paakanum nu solludhu." yes="Yaaru adhu?" go={go} ready={kk.length>0}><svg className="kk" viewBox="0 0 280 330"><defs><linearGradient id="kf"><stop offset="0" stop-color="#b5591f"/><stop offset=".25" stop-color="#8f3d12"/><stop offset=".8" stop-color="#7a300c"/><stop offset="1" stop-color="#4a1a04"/></linearGradient><clipPath id="up"><path d="M0 0H280V160l-9 7-8-4-10 6-9-7-11 5-9-4-10 7-12-6-9 5-11-7-8 6-12-3-10 6-9-8-11 6-9-4-12 6-10-7-9 5-11-6-10 7-9-4-12 5-9-6-11 4-10 3-19-4Z"/></clipPath><clipPath id="down"><path d="M0 330H280V160l-9 7-8-4-10 6-9-7-11 5-9-4-10 7-12-6-9 5-11-7-8 6-12-3-10 6-9-8-11 6-9-4-12 6-10-7-9 5-11-6-10 7-9-4-12 5-9-6-11 4-10 3-19-4Z"/></clipPath></defs>
<style>{`.half-k{transform-box:fill-box;transform-origin:center}.broken .top{animation:kTop 1.9s ease-in-out forwards}.broken .bottom{animation:kBottom 1.9s ease-in-out forwards}.broken{pointer-events:none}.wafer{opacity:0}.broken .wafer{opacity:1;transition:opacity .1s .35s}@keyframes kTop{6%{transform:translateX(-3px)}12%{transform:translateX(3px)}18%{transform:translateX(0)}42%,70%{transform:translate(-5px,-16px) rotate(-7deg);opacity:1}100%{transform:translate(-30px,-80px) rotate(-22deg);opacity:0}}@keyframes kBottom{6%{transform:translateX(3px)}12%{transform:translateX(-3px)}18%{transform:translateX(0)}42%,70%{transform:translate(5px,16px) rotate(7deg);opacity:1}100%{transform:translate(30px,90px) rotate(22deg);opacity:0}}`}</style>
{kk.length<4&&<rect x="34" y="12" width="212" height="306" rx="10" fill="#5a2108"/>}{[0,1,2,3].map(i=>{const x=40+i*50,gone=kk.includes(i),finger=<><rect x={x} y="18" width="50" height="294" rx="5" fill="url(#kf)" stroke="#3b1402" strokeWidth="1.5"/><path d={`M${x+3} 21h44l-8 12h-28Z`} fill="#c9743a"/><path d={`M${x+3} 309h44l-8-12h-28Z`} fill="#471803"/><rect x={x+9} y="33" width="32" height="264" rx="2" fill="url(#kf)" stroke="#a9521f"/><rect x={x+12} y="38" width="4" height="254" rx="2" fill="#fff" opacity=".13"/>{[['#3b1402',-1],['#d98a52',1],['#7a300c',0]].map(([f,o])=><text key={f} transform={`translate(${x+33+o} ${165+o}) rotate(-90)`} textAnchor="middle" fontFamily="Poppins,sans-serif" fontWeight="800" fontStyle="italic" fontSize="23" letterSpacing="1" fill={f}>Kit Kat</text>)}</>;
return <g key={i} className={'bar'+(gone?' broken':'')} role="button" tabIndex={gone?-1:0} aria-label={'Break finger '+(i+1)} onClick={()=>{if(gone)return;setKk([...kk,i]);setTimeout(()=>boom({particleCount:35,spread:70,startVelocity:20,colors:['#e8bd78','#6b2a0e','#a04c1e']}),350)}}>{['up','down'].map((h,n)=><g key={h} className={'half-k '+(n?'bottom':'top')}><g clipPath={`url(#${h})`}>{finger}<g className="wafer"><rect x={x+3} y={n?160:150} width="44" height="20" fill="#f3d9a8"/><path d={`M${x+3} ${n?169:156}h44M${x+3} ${n?175:162}h44`} stroke="#a8713c" strokeWidth="2.5"/></g></g></g>)}</g>})}</svg><p className="note">{kk.length?bars[(kk.length-1)%4]:'Ovvonna tap panni odachu saapdu da.'}</p>{kk.length===4&&<button className="btn" onClick={()=>setKk([])}>Innoru bar</button>}</Page>,
<Page t="night" h="En Black Cat ku" ask="Cake cut pannalama?" yes="Cake time" go={go} ready={mw>=0}><p className="bubble">{mw<0?'Enna tap pannu!':meows[mw%4]}</p><button className="kitty" aria-label="Tap the cat" onClick={()=>{setMw(mw+1);boom({particleCount:30,colors:['#ff7aa8','#f3c66b']})}}><svg viewBox="0 0 240 250"><path className="tl" d="M170 215c55 5 60-55 30-62" fill="none" stroke="#17131f" strokeWidth="20" strokeLinecap="round"/><ellipse cx="120" cy="198" rx="58" ry="46" fill="#17131f"/><path d="M40 90L45 14Q48 4 58 12L100 45ZM200 90L195 14Q192 4 182 12L140 45Z" fill="#17131f"/><path d="M53 62L55 27L84 50ZM187 62L185 27L156 50Z" fill="#ff9dbb"/><ellipse cx="120" cy="108" rx="94" ry="76" fill="#17131f"/>{mw<0?[78,162].map(x=><g key={x}><circle cx={x} cy="108" r="25" fill="#ffd45c"/><circle cx={x} cy="110" r="19" fill="#08060c"/><circle cx={x+8} cy="100" r="8" fill="#fff"/><circle cx={x-8} cy="119" r="4" fill="#fff"/></g>):[78,162].map(x=><path key={x} d={`M${x-20} 116q20-28 40 0`} fill="none" stroke="#ffd45c" strokeWidth="6" strokeLinecap="round"/>)}<ellipse cx="55" cy="140" rx="15" ry="8" fill="#ff7aa8" opacity=".7"/><ellipse cx="185" cy="140" rx="15" ry="8" fill="#ff7aa8" opacity=".7"/><path d="M114 132h12l-6 7z" fill="#ff9dbb"/><path d="M106 146q7 9 14-2q7 11 14 2" fill="none" stroke="#ff9dbb" strokeWidth="3" strokeLinecap="round"/><ellipse cx="94" cy="232" rx="23" ry="14" fill="#2b2636"/><ellipse cx="146" cy="232" rx="23" ry="14" fill="#2b2636"/><path d="M120 190l-24-12v24zm0 0l24-12v24z" fill="#ff4f7b"/><circle cx="120" cy="190" r="7" fill="#ffd45c"/></svg></button></Page>,
<Page t="rose" h={out?'Nee ketta ellam unaku kidaikattum da ✨':'Kanna moodu da... manasula irukuradha kelu'} ask="Un memories ah oru thadava thirumbi paakalama?" yes="Paakalam" go={go} ready={out}><Cake out={out}/>{!out&&<Blow quiet={()=>{music(false);setPlay(false)}} onOut={()=>{setOut(true);fireworks()}}/>}</Page>,
<Page t="rose-dark" h="Marakkave mudiyadha nimishangal 📸"><Album done={()=>{fireworks();go()}}/></Page>,
<Page t="rose-dark" h="Unaku oru letter da" ask="Oru last surprise baaki iruku. Paakalama da?" yes="Kaatu" go={()=>{fireworks();go()}} ready={read}>{read?<article className="paper"><header>Happy Birthday</header>{letter.split('\n\n').map((x,i)=><p key={i} style={{animationDelay:i*1.2+'s'}}>{x}</p>)}</article>:<><button className={'env'+(opening?' opening':'')} aria-label="Tap to open the letter" onClick={()=>{if(opening)return;setOpening(true);setTimeout(()=>setRead(true),1100)}}><span className="note-in">Unakaga 💌</span><span className="front"/><span className="flap"/><span className="seal">♥</span></button><p>Envelope ah tap panni open pannu</p></>}</Page>,
<Page t="rose-dark"><div className="card"><div className="crown">👑</div><p className="script big">Happy Birthday</p><h1>Kavipriya</h1><div className="medal">27 · 12</div><Cake/><p>Eppovum ithu maari happy ah iru da.</p><p className="sign">Anbudan,<br/><b>Ikjas Rasool</b></p></div><button className="btn" onClick={fireworks}>Kondaadalam 🎉</button><button className="btn" onClick={save}>Card ah save pannu</button><button className="btn ghost" onClick={()=>{setW(null);setAte([]);setSl([]);setKk([]);setMw(-1);setOut(false);setRead(false);setOpening(false);to(1)}}>Thirumba paaru</button></Page>];
return <main>{pg>0&&<button className="music" aria-label="Play or pause music" onClick={()=>{music(!play);setPlay(!play)}}>{play?'❚❚':'♫'}</button>}<div key={pg}>{pages[pg]}</div>{wipe&&<div className="wipe"/>}</main>}
