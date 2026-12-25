import confetti from 'canvas-confetti';
let ac,muted=false,timer;
export const setMuted=m=>{muted=m};
export const tone=(f,d=.15,at=0)=>{if(muted)return;ac=ac||new AudioContext();ac.resume();const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+at;o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(.12,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d)};
export const boom=()=>{confetti({particleCount:140,spread:90,origin:{y:.7},colors:['#D69A55','#F7C9D4','#FFF3DF','#7B3F24']});[523,659,784].forEach((f,i)=>tone(f,.25,i*.08))};
const song=[[392,.75],[392,.25],[440,1],[392,1],[523,1],[494,2],[392,.75],[392,.25],[440,1],[392,1],[587,1],[523,2],[392,.75],[392,.25],[784,1],[659,1],[523,1],[494,1],[440,1],[698,.75],[698,.25],[659,1],[523,1],[587,1],[523,2]];
export const music=on=>{clearTimeout(timer);if(!on)return;let t=0;song.forEach(([f,b])=>{tone(f,b*.45,t);t+=b*.45});timer=setTimeout(()=>music(true),(t+1.5)*1000)};
export const pick=(a,prev)=>{let x;do x=a[Math.random()*a.length|0];while(x===prev&&a.length>1);return x};
