const each=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const tier=(x,y,w,h,f)=>{const c=x+w/2,r=w/2,s=w/10;return `<path d="M${x} ${y}V${y+h}A${r} 18 0 0 0 ${x+w} ${y+h}V${y}Z" fill="url(#${f})"/><ellipse cx="${c}" cy="${y}" rx="${r}" ry="18" fill="#4a2012"/>
<path d="M${x} ${y}A${r} 18 0 0 0 ${x+w} ${y}v12${each(10,i=>{const d=[16,34,20,40,18,30,22,38,16,26][i];return `v${d-12}a${s/4} ${s/4} 0 0 1 ${-s/2} 0v${12-d}q${-s/4} 8 ${-s/2} 0`})}Z" fill="#4a2012"/><ellipse cx="${c}" cy="${y}" rx="${r-10}" ry="12" fill="#6b3220"/>
${each(17,i=>{const a=Math.PI*(i+.5)/17;return `<circle cx="${c-r*Math.cos(a)}" cy="${y+h+18*Math.sin(a)-3}" r="6" fill="#fff6ea"/>`})}`};
export const cakeSvg=out=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 340" width="640" height="680"><defs><linearGradient id="p"><stop offset="0" stop-color="#e58aa4"/><stop offset=".4" stop-color="#ffd3df"/><stop offset="1" stop-color="#d9708e"/></linearGradient><linearGradient id="c"><stop offset="0" stop-color="#e8c99a"/><stop offset=".4" stop-color="#fff3df"/><stop offset="1" stop-color="#d9b27c"/></linearGradient></defs>
<ellipse cx="160" cy="306" rx="154" ry="28" fill="#b98a35"/><ellipse cx="160" cy="300" rx="154" ry="28" fill="#ffe7ae"/>
${tier(38,204,244,80,'p')}${tier(78,128,164,68,'c')}
${each(5,i=>{const x=108+i*26,y=i%2?122:134;return `<rect x="${x-4}" y="${y-54}" width="8" height="54" rx="4" fill="${i%2?'#d6336c':'#e8a33c'}"/><path d="M${x-4} ${y-40}l8-7m-8 22l8-7m-8 22l8-7" stroke="#fff" stroke-width="3"/>`+(out?'':`<path d="M${x} ${y-82}q14 19 0 27q-14-8 0-27" fill="#ff9d1e"/><circle cx="${x}" cy="${y-62}" r="4.5" fill="#fff6b0"/>`)})}
<text x="160" y="267" text-anchor="middle" font-family="'Great Vibes',cursive" font-size="36" fill="#6b1730">Kavipriya</text></svg>`;
