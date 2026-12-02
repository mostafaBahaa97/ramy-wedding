'use client';
import { useEffect, useRef, useState } from 'react';

const TARGET = new Date('2026-10-16T20:00:00+03:00').getTime();
const MAPS = 'https://maps.app.goo.gl/a7Ye8usKv8A9XAr29';
const DAYS = ['سبت', 'حد', 'اتنين', 'تلات', 'أربع', 'خميس', 'جمعة'];

function Hearts({ n = 16 }) {
  return (
    <div className="hearts" aria-hidden>
      {Array.from({ length: n }, (_, i) => (
        <span key={i} style={{ left: `${(i * 37) % 100}%`, fontSize: `${14 + ((i * 7) % 22)}px`,
          animationDuration: `${7 + ((i * 3) % 7)}s`, animationDelay: `${-((i * 5) % 11)}s` }}>
          {i % 3 === 0 ? '❀' : '♥'}
        </span>
      ))}
    </div>
  );
}

function Calendar() {
  const offset = (new Date(2026, 9, 1).getDay() + 1) % 7; // الأسبوع يبدأ سبت
  const cells = [...Array(offset).fill(null), ...Array.from({ length: 31 }, (_, i) => i + 1)];
  return (
    <div className="card cal">
      <h3 className="cal-title">أكتوبر 2026</h3>
      <div className="grid">
        {DAYS.map(d => <b key={d} className="dn">{d}</b>)}
        {cells.map((d, i) => d === null ? <i key={i} /> :
          <span key={i} className={d === 16 ? 'd today' : 'd'}><em>{d}</em></span>)}
      </div>
    </div>
  );
}

function Countdown() {
  const [left, setLeft] = useState(null);
  useEffect(() => {
    const tick = () => setLeft(Math.max(0, TARGET - Date.now()));
    tick(); const t = setInterval(tick, 1000); return () => clearInterval(t);
  }, []);
  const s = left === null ? null : Math.floor(left / 1000);
  const parts = s === null ? [0, 0, 0, 0] : [Math.floor(s / 86400), Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60];
  return (
    <div className="count">
      {['يوم', 'ساعة', 'دقيقة', 'ثانية'].map((l, i) => (
        <div key={l} className="unit"><strong>{String(parts[i]).padStart(2, '0')}</strong><small>{l}</small></div>
      ))}
    </div>
  );
}

function GuestForm() {
  const [name, setName] = useState('');
  const [msg, setMsg] = useState('');
  const [state, setState] = useState('idle'); // idle | sending | done
  const [err, setErr] = useState('');
  const [who, setWho] = useState('');

  async function send() {
    if (!name.trim() || !msg.trim()) return setErr('اكتب اسمك وكلمتك الأول 💌');
    setErr(''); setState('sending');
    try {
      const r = await fetch('/api/messages', { method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, message: msg }) });
      if (!r.ok) throw 0;
      setWho(name.trim()); setState('done');
    } catch { setState('idle'); setErr('حصلت مشكلة في الإرسال، جرّب تاني بعد شوية'); }
  }

  if (state === 'done') return (
    <div className="card thanks">
      <div className="bigheart">♥</div>
      <h3>شكرًا يا {who}</h3>
      <p>شكرًا على كلامك وتهنئتك، ومستنيينك تنورنا في الفرح، لأن الفرح هيكمل بيكم 💕</p>
    </div>
  );
  return (
    <div className="card form">
      <h2 className="sec">سيبلنا كلمة حلوة</h2>
      <label>اسمك<input value={name} onChange={e => setName(e.target.value)} maxLength={60} placeholder="اكتب اسمك" /></label>
      <label>تهنئتك للعريس والعروسة<textarea value={msg} onChange={e => setMsg(e.target.value)} maxLength={1000} rows={5} placeholder="اكتب تهنئتك هنا…" /></label>
      {err && <p className="err">{err}</p>}
      <button className="btn" onClick={send} disabled={state === 'sending'}>{state === 'sending' ? 'جاري الإرسال…' : 'ارسال'}</button>
    </div>
  );
}

function HeartEmblem() {
  return (
    <div className="photo photo-heart" aria-label="رامى واميره">
      <div className="photo-inner-arch" aria-hidden />
      <svg className="heart-svg" viewBox="0 0 220 220" role="img" aria-hidden="true">
        <defs>
          <radialGradient id="heartGlow" cx="50%" cy="45%" r="50%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
            <stop offset="55%" stopColor="#f9c2ce" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#fbd5dc" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="heartGrad" x1="20%" y1="10%" x2="85%" y2="90%">
            <stop offset="0%" stopColor="#f3a6b6" />
            <stop offset="48%" stopColor="#df7289" />
            <stop offset="100%" stopColor="#b84863" />
          </linearGradient>
          <linearGradient id="goldRim" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f4da93" />
            <stop offset="50%" stopColor="#c79a4b" />
            <stop offset="100%" stopColor="#f1d58a" />
          </linearGradient>
          <filter id="softShadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="10" stdDeviation="10" floodColor="#c45c74" floodOpacity="0.35" />
          </filter>
        </defs>

        <circle cx="110" cy="108" r="88" fill="url(#heartGlow)" />
        <circle cx="110" cy="108" r="78" fill="none" stroke="url(#goldRim)" strokeWidth="1.2" strokeDasharray="3 5" opacity="0.7" />

        {/* Sparkles */}
        <g fill="#c79a4b" opacity="0.85">
          <path d="M46 58 L48.5 64 L54.5 66.5 L48.5 69 L46 75 L43.5 69 L37.5 66.5 L43.5 64 Z" />
          <path d="M174 52 L176 57 L181 59 L176 61 L174 66 L172 61 L167 59 L172 57 Z" />
          <path d="M168 156 L169.8 160.2 L174 162 L169.8 163.8 L168 168 L166.2 163.8 L162 162 L166.2 160.2 Z" />
          <circle cx="52" cy="152" r="2.4" />
          <circle cx="110" cy="24" r="2.2" />
        </g>

        {/* Big decorative heart */}
        <g filter="url(#softShadow)">
          <path
            d="M110 176 C110 176 42 134 42 84 C42 60 60 44 82 44 C96 44 105 51 110 60 C115 51 124 44 138 44 C160 44 178 60 178 84 C178 134 110 176 110 176 Z"
            fill="url(#heartGrad)"
            stroke="url(#goldRim)"
            strokeWidth="3"
          />
          {/* Subtle inner shine */}
          <path
            d="M62 72 C64 60 74 54 84 55"
            fill="none"
            stroke="#fff"
            strokeWidth="4"
            strokeLinecap="round"
            opacity="0.45"
          />
        </g>

        {/* Small intertwined inner accent */}
        <path
          d="M110 132 C110 132 88 117 88 100 C88 92 94 86 101 86 C105.5 86 108.5 88.5 110 91.5 C111.5 88.5 114.5 86 119 86 C126 86 132 92 132 100 C132 117 110 132 110 132 Z"
          fill="#fff8f3"
          opacity="0.24"
        />
      </svg>
      <span className="photo-caption">رامى ♥ اميره</span>
    </div>
  );
}

export default function Home() {
  const [phase, setPhase] = useState('loading');
  const audio = useRef(null);
  useEffect(() => { const t = setTimeout(() => setPhase('gate'), 2200); return () => clearTimeout(t); }, []);
  const open = () => { audio.current?.play().catch(() => {}); setPhase('open'); window.scrollTo(0, 0); };

  return (
    <>
      <audio ref={audio} src="/music.mpeg" preload="auto" />
      <Hearts />
      {phase === 'loading' && (
        <div className="screen"><div className="loadheart">♥</div><p className="loadtxt">رامى و اميره</p></div>
      )}
      {phase === 'gate' && (
        <div className="screen">
          <p className="gate-n">رامى ♥ اميره</p>
          <button className="btn big" onClick={open}>اضغط للفتح</button>
        </div>
      )}
      {phase === 'open' && (
        <main className="main">
          <section className="hero">
            <div className="bism">﷽</div>
            <h1 className="names"><span>رامى</span><i>♥ و ♥</i><span>اميره</span></h1>
            <HeartEmblem />
          </section>

          <section className="wrap">
            <Calendar />
            <p className="lead">باقي على فرحنا</p>
            <Countdown />
          </section>

          <section className="wrap">
            <div className="card details">
              <h2 className="sec">تفاصيل الفرح</h2>
              <p><b>📅 الميعاد:</b> يوم الجمعه 16 أكتوبر 2026</p>
              <p><b>🕗 الوقت:</b> الساعة 8:00 مساءً</p>
              <p><b>📍 المكان:</b> قاعة لامور بسكه الجزاير سرس الليان</p>
              <a className="btn" href={MAPS} target="_blank" rel="noopener noreferrer">افتح الموقع على الخريطة</a>
            </div>
          </section>

          <section className="wrap"><GuestForm /></section>

          <footer className="foot">
            <div className="logo"><img src="/favicon.ico" alt="" onError={e => (e.currentTarget.style.display = 'none')} /></div>
            <a href="https://mostafa-s-portfolio.vercel.app/" target="_blank" rel="noopener noreferrer">Developed by Mostafa Bahaa</a>
          </footer>
        </main>
      )}
    </>
  );
}
