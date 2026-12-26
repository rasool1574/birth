import { useState, useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';

const colors = ['#f3c66b', '#f6a5b8', '#fff4e6', '#b76e4b'];
const boom = (o = {}) =>
  confetti({ particleCount: 120, spread: 100, origin: { y: 0.65 }, colors, ...o });
const fireworks = () =>
  [0, 1, 2, 3, 4].forEach((i) =>
    setTimeout(() => boom({
      particleCount: 80, spread: 360, startVelocity: 28,
      origin: { x: 0.15 + Math.random() * 0.7, y: 0.2 + Math.random() * 0.3 },
    }), i * 400)
  );

const wishes = [
  ['Santhosham', 'Un sirippu maari, un life la chinna chinna vishayangal kooda periya santhoshatha kondu varattum.'],
  ['Health', 'Nalla saapdu, nalla thoongu, un health ah konjam extra care pannu. Unna nee paathuko, Madam.'],
  ['Success', 'Nee edukkura effort ellam oru naal kandippa nalla result kudukkum. Un mela unakku nambikkai irukkanum.'],
  ['Peace', 'Evlo busy ah irundhaalum, un manasukku konjam nimmadhi kidaikkattum. Unakku thevaiyana calm days neraya varattum.'],
  ['Dreams', 'Nee aasai padra vishayangal ellam konjam konjama nijama aaganum. Give up pannama try pannite iru.'],
  ['Friendship', 'Namma rendu perukkum evlo work irundhaalum, pesi sirikka time mattum eppovum irukkattum.'],
  ['Laughter', 'Unakku sirikka reason thevaiye illa. Aana indha varusham sirikka reasons mattum neraya kidaikkattum.'],
  ['Sweetness', 'Life la konjam chocolate, konjam adventure, neraya happy moments irukkattum. Treat mattum marandhudaadha!'],
  ['Memories', 'Indha birthday year mudiyumbodhu, thirumbi paatha unakku pidicha memories neraya irukkanum.'],
];
const brownies = [
  'Indha slice unakku. Un sirippu mattum ippadiye irukkanum.',
  'Un kooda irukkura simple moments kooda nalla memory aagidum.',
  'Sila conversations ku reason thevai illa; pesinaale day better aagidum.',
  'Unakku kashtama irundha sollu. Advice venumna sollu; illa summa kekkavum naan irukken.',
  'Un kindness ah maathikaadha. Adhu dhaan unna nee aakkudhu.',
  'Innum neraya laughs, random plans, and unforgettable memories namakku baaki irukku.',
  'Best friend kidaikkaradhu luck. Adha appreciate panna theriyanum. Lucky to have you, Madam.',
  'Kadaisi slice unakku dhaan... aana next time treat nee vaanganum!',
];
const bars = [
  'Madam, konjam break edunga. Ella responsibility um ippo konjam wait pannattum.',
  'Stress ah konjam side la vechidu. Indha small chocolate break unakkaga.',
  'Unakku happy ah irukka reason thevai illa. Sometimes just enjoy the moment.',
  'Chocolate share pannalaam... aana last piece pathi negotiation illa!',
];
const meows = [
  'Meow! Madam, indha cat ah vida stubborn ah irukka mudiyuma? 😼',
  'Purr... attitude full ah irukku, aana treat kudutha udane best friend!',
  'Meow! Enna paakra? Birthday girl ku special attention venum pola!',
  'Purr... teasing ellam oru pakkam. Un sirippu eppovum miss aaga koodadhu, Black Cat.',
];
// Edit these lines to finish the letter in your own words.
const letter = [
  'Hey Kavipriya! ❤️',
  '',
  'Happy Birthday, Madam!',
  'Indha naal unakku romba special ah irukkanum.',
  'Eppovum ippadiye sirichitte iru.',
  '',
  'Un best friend',
].join('\n');

const css = `
.bd{min-height:100vh;background:#2b1620;color:#fff4e6;font-family:Georgia,serif;padding:24px 16px;text-align:center}
.bd main{max-width:640px;margin:0 auto}
.bd h1{font-size:clamp(2rem,9vw,3.4rem);color:#f3c66b;margin:16px 0}
.bd h2{color:#f6a5b8;margin:40px 0 12px}
.bd button{font:inherit;cursor:pointer;border:0;border-radius:12px;padding:12px 16px;background:#f3c66b;color:#2b1620}
.bd button:focus-visible{outline:3px solid #fff}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:10px}
.bd .choc{background:#6b3a2a;color:#fff4e6}
.note{background:#fff4e6;color:#2b1620;border-radius:12px;padding:16px;margin-top:12px;line-height:1.6}
.letter{white-space:pre-wrap;text-align:left;min-height:12em}
.cake{font-size:6rem}
`;

function Picker({ items, label, className }) {
  const [open, setOpen] = useState(null);
  return (
    <>
      <div className="grid">
        {items.map((_, i) => (
          <button key={i} className={className} aria-pressed={open === i} onClick={() => setOpen(i)}>
            {label(i)}
          </button>
        ))}
      </div>
      {open !== null && (
        <p className="note">{Array.isArray(items[open]) ? items[open][1] : items[open]}</p>
      )}
    </>
  );
}

export default function App() {
  const [blown, setBlown] = useState(false);
  const [meow, setMeow] = useState(-1);
  const [reading, setReading] = useState(false);
  const [typed, setTyped] = useState(0);
  const [playing, setPlaying] = useState(false);
  const audio = useRef(null);

  useEffect(() => {
    if (!reading) return;
    const id = setInterval(() => setTyped((n) => Math.min(n + 1, letter.length)), 40);
    return () => clearInterval(id);
  }, [reading]);

  // Simple looping melody made with the Web Audio API (no music file needed)
  useEffect(() => {
    if (!playing) return;
    const ctx = audio.current;
    const notes = [523, 659, 784, 659, 698, 880, 784, 587];
    let i = 0;
    const id = setInterval(() => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.frequency.value = notes[i++ % notes.length];
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.4);
      osc.connect(gain).connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.4);
    }, 420);
    return () => clearInterval(id);
  }, [playing]);

  const toggleMusic = () => {
    if (!audio.current) audio.current = new (window.AudioContext || window.webkitAudioContext)();
    audio.current.resume();
    setPlaying((p) => !p);
  };

  const blow = () => {
    setBlown(true);
    boom();
    fireworks();
  };

  return (
    <div className="bd">
      <style>{css}</style>
      <main>
        <h1>Happy Birthday, Kavipriya!</h1>
        <button onClick={toggleMusic}>{playing ? 'Stop music' : 'Play music'}</button>

        <div className="cake" role="img" aria-label="Birthday cake">{blown ? '🍰' : '🎂'}</div>
        <button onClick={blow}>{blown ? 'Celebrate again' : 'Blow the candles'}</button>

        <h2>Wishes for you</h2>
        <Picker items={wishes} label={(i) => wishes[i][0]} />

        <h2>Brownie slices</h2>
        <Picker items={brownies} label={(i) => `Slice ${i + 1}`} className="choc" />

        <h2>Chocolate break</h2>
        <Picker items={bars} label={(i) => `🍫 ${i + 1}`} className="choc" />

        <h2>Black cat</h2>
        <button onClick={() => setMeow((m) => (m + 1) % meows.length)}>🐈‍⬛ Tap the cat</button>
        {meow >= 0 && <p className="note">{meows[meow]}</p>}

        <h2>A letter for you</h2>
        {reading ? (
          <p className="note letter">{letter.slice(0, typed)}</p>
        ) : (
          <button onClick={() => setReading(true)}>Open the letter</button>
        )}
      </main>
    </div>
  );
}
