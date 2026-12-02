'use client';
import { useEffect, useRef, useState } from 'react';

const TARGET = new Date('2026-12-04T19:00:00+02:00').getTime();
const MAPS = 'https://www.google.com/maps/search/?api=1&query=Royal+lamour+classic%2C+288+Tereat+El+Mahmoudia+Street%2C+Qesm+Moharam+Bek%2C+Alexandria';
const DAYS = ['سبت', 'حد', 'اتنين', 'تلات', 'أربع', 'خميس', 'جمعة'];

function Petals({ n = 16 }) {
  return (
    <div className="hearts" aria-hidden>
      {Array.from({ length: n }, (_, i) => (
        <span key={i} style={{ left: `${(i * 37) % 100}%`, fontSize: `${13 + ((i * 7) % 18)}px`,
          animationDuration: `${8 + ((i * 3) % 7)}s`, animationDelay: `${-((i * 5) % 11)}s` }}>
          {i % 3 === 0 ? '❀' : i % 3 === 1 ? '✦' : '♥'}
        </span>
      ))}
    </div>
  );
}

function FloralCorner({ className }) {
  return (
    <svg className={className} viewBox="0 0 180 180" aria-hidden="true">
      <g fill="none" strokeLinecap="round">
        {/* Golden stems & sprigs */}
        <path d="M18 158 C34 114, 72 64, 152 24" stroke="#B69352" strokeWidth="1.6" opacity="0.7" />
        <path d="M24 110 C42 96, 62 72, 92 22" stroke="#C6A463" strokeWidth="1.3" opacity="0.65" />
        <path d="M62 78 C92 68, 120 56, 158 58" stroke="#C6A463" strokeWidth="1.2" opacity="0.6" />
        {/* Sage eucalyptus leaves */}
        <ellipse cx="44" cy="112" rx="14" ry="7" transform="rotate(-48 44 112)" fill="#6C755C" opacity="0.88" />
        <ellipse cx="64" cy="94" rx="15" ry="7.5" transform="rotate(-35 64 94)" fill="#59624B" opacity="0.9" />
        <ellipse cx="92" cy="70" rx="14" ry="6.5" transform="rotate(-24 92 70)" fill="#7A8369" opacity="0.85" />
        <ellipse cx="118" cy="48" rx="12" ry="5.5" transform="rotate(-18 118 48)" fill="#6C755C" opacity="0.8" />
        <ellipse cx="32" cy="84" rx="11" ry="5.5" transform="rotate(-70 32 84)" fill="#7A8369" opacity="0.82" />
        <ellipse cx="112" cy="64" rx="10" ry="4.5" transform="rotate(14 112 64)" fill="#C6A463" opacity="0.72" />
        <ellipse cx="78" cy="42" rx="10" ry="4.5" transform="rotate(-55 78 42)" fill="#D8BD82" opacity="0.75" />
        {/* Ivory rose */}
        <g transform="translate(52 54)">
          <circle r="24" fill="#F5ECD8" stroke="#D8BD82" strokeWidth="1.2" />
          <circle cx="-6" cy="-4" r="14" fill="#FFFDF8" stroke="#E5D5B5" strokeWidth="1" />
          <circle cx="6" cy="4" r="14" fill="#FAF4E6" stroke="#E5D5B5" strokeWidth="1" />
          <circle cx="4" cy="-7" r="11" fill="#FFFDF8" stroke="#E5D5B5" strokeWidth="1" />
          <circle cx="-4" cy="6" r="11" fill="#FFFDF8" stroke="#E5D5B5" strokeWidth="1" />
          <circle r="7" fill="#F3E5C8" stroke="#C6A463" strokeWidth="1" />
          <circle r="3" fill="#C6A463" />
        </g>
        {/* Small ivory blossoms */}
        <g fill="#FFFDF8" stroke="#D8BD82" strokeWidth="1">
          <circle cx="96" cy="30" r="5" />
          <circle cx="134" cy="34" r="4" />
          <circle cx="24" cy="134" r="4.5" />
          <circle cx="136" cy="56" r="3.5" />
        </g>
      </g>
    </svg>
  );
}

function Calendar() {
  const offset = (new Date(2026, 11, 1).getDay() + 1) % 7; // الأسبوع يبدأ سبت — ديسمبر 2026
  const cells = [...Array(offset).fill(null), ...Array.from({ length: 31 }, (_, i) => i + 1)];
  return (
    <div className="card cal">
      <h3 className="cal-title">ديسمبر 2026</h3>
      <div className="grid">
        {DAYS.map(d => <b key={d} className="dn">{d}</b>)}
        {cells.map((d, i) => d === null ? <i key={i} /> :
          <span key={i} className={d === 4 ? 'd today' : 'd'}><em>{d}</em></span>)}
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
      <p>شكرًا على كلامك وتهنئتك، ومستنيينك تنورنا في الفرح، بحضوركم تكتمل فرحتنا ✨</p>
    </div>
  );
  return (
    <div className="card form">
      <h2 className="sec">سيبلنا كلمة حلوة</h2>
      <label>اسمك<input value={name} onChange={e => setName(e.target.value)} maxLength={60} placeholder="اكتب اسمك" /></label>
      <label>تهنئتك للعريس والعروسة<textarea value={msg} onChange={e => setMsg(e.target.value)} maxLength={1000} rows={5} placeholder="اكتب تهنئتك هنا…" /></label>
      {err && <p className="err">{err}</p>}
      <button className="btn" onClick={send} disabled={state === 'sending'}>{state === 'sending' ? 'جاري حفظ تهنئتك…' : 'ارسال'}</button>
    </div>
  );
}

function HeartEmblem() {
  return (
    <div className="photo photo-heart" aria-label="رامي وأميرة">
      <div className="photo-inner-arch" aria-hidden />
      <svg className="heart-svg" viewBox="0 0 220 220" role="img" aria-hidden="true">
        <defs>
          <radialGradient id="heartGlow" cx="50%" cy="45%" r="50%">
            <stop offset="0%" stopColor="#fffdf7" stopOpacity="0.95" />
            <stop offset="55%" stopColor="#ead9b7" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#f5ecda" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="heartGrad" x1="15%" y1="10%" x2="85%" y2="90%">
            <stop offset="0%" stopColor="#e6cf9f" />
            <stop offset="48%" stopColor="#c6a463" />
            <stop offset="100%" stopColor="#9d7b3f" />
          </linearGradient>
          <linearGradient id="goldRim" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fffdf7" />
            <stop offset="50%" stopColor="#b69352" />
            <stop offset="100%" stopColor="#ead5a4" />
          </linearGradient>
          <filter id="softShadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="10" stdDeviation="10" floodColor="#7a6236" floodOpacity="0.28" />
          </filter>
        </defs>

        <circle cx="110" cy="108" r="88" fill="url(#heartGlow)" />
        <circle cx="110" cy="108" r="78" fill="none" stroke="#b69352" strokeWidth="1.2" strokeDasharray="3 5" opacity="0.65" />

        {/* Sage leaf flourishes */}
        <g fill="#6C755C" opacity="0.72">
          <ellipse cx="42" cy="128" rx="9" ry="4" transform="rotate(-35 42 128)" />
          <ellipse cx="178" cy="128" rx="9" ry="4" transform="rotate(35 178 128)" />
          <ellipse cx="52" cy="146" rx="7" ry="3.2" transform="rotate(-15 52 146)" />
          <ellipse cx="168" cy="146" rx="7" ry="3.2" transform="rotate(15 168 146)" />
        </g>

        {/* Sparkles */}
        <g fill="#b69352" opacity="0.9">
          <path d="M46 58 L48.5 64 L54.5 66.5 L48.5 69 L46 75 L43.5 69 L37.5 66.5 L43.5 64 Z" />
          <path d="M174 52 L176 57 L181 59 L176 61 L174 66 L172 61 L167 59 L172 57 Z" />
          <path d="M168 156 L169.8 160.2 L174 162 L169.8 163.8 L168 168 L166.2 163.8 L162 162 L166.2 160.2 Z" />
          <circle cx="52" cy="152" r="2.2" />
          <circle cx="110" cy="24" r="2.2" />
        </g>

        {/* Big antique gold heart */}
        <g filter="url(#softShadow)">
          <path
            d="M110 176 C110 176 42 134 42 84 C42 60 60 44 82 44 C96 44 105 51 110 60 C115 51 124 44 138 44 C160 44 178 60 178 84 C178 134 110 176 110 176 Z"
            fill="url(#heartGrad)"
            stroke="url(#goldRim)"
            strokeWidth="3"
          />
          <path
            d="M62 72 C64 60 74 54 84 55"
            fill="none"
            stroke="#fffdf7"
            strokeWidth="4"
            strokeLinecap="round"
            opacity="0.5"
          />
        </g>

        {/* Subtle ivory inner heart */}
        <path
          d="M110 132 C110 132 88 117 88 100 C88 92 94 86 101 86 C105.5 86 108.5 88.5 110 91.5 C111.5 88.5 114.5 86 119 86 C126 86 132 92 132 100 C132 117 110 132 110 132 Z"
          fill="#fffdf7"
          opacity="0.28"
        />
      </svg>
      <span className="photo-caption">رامي &amp; أميرة</span>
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
      <Petals />
      {phase === 'loading' && (
        <div className="screen"><div className="loadheart">♥</div><p className="loadtxt">رامي &amp; أميرة</p></div>
      )}
      {phase === 'gate' && (
        <div className="screen">
          <p className="eyebrow">TOGETHER WITH THEIR FAMILIES</p>
          <p className="gate-n">رامي &amp; أميرة</p>
          <button className="btn big" onClick={open}>اضغط للفتح</button>
        </div>
      )}
      {phase === 'open' && (
        <main className="main">
          <div className="inv-frame" aria-hidden>
            <FloralCorner className="corner corner-tl" />
            <FloralCorner className="corner corner-br" />
          </div>

          <section className="hero">
            <p className="eyebrow">TOGETHER WITH THEIR FAMILIES</p>
            <div className="bism">﷽</div>
            <p className="invite-sub">نتشرف بدعوتكم لحضور حفل زفاف</p>
            <h1 className="names"><span>رامي</span><i>&amp;</i><span>أميرة</span></h1>
            <HeartEmblem />
          </section>

          <section className="wrap">
            <div className="date-banner">
              <p className="date-sub">وذلك بمشيئة الله تعالى — يوم الجمعة</p>
              <div className="date-num" dir="ltr">04 / 12 / 2026</div>
            </div>
            <Calendar />
            <p className="lead">باقي على فرحنا</p>
            <Countdown />
          </section>

          <section className="wrap">
            <div className="card details">
              <h2 className="sec">تفاصيل الفرح</h2>
              <p><b>📅 الميعاد:</b> يوم الجمعة 04 / 12 / 2026</p>
              <p><b>🕖 الوقت:</b> الساعة 7:00 مساءً</p>
              <p><b>📍 المكان:</b> قاعة ROYAL L&apos;AMOUR CLASSIC<br />طريق المحمودية، محرم بيه — الإسكندرية</p>
              <a className="btn" href={MAPS} target="_blank" rel="noopener noreferrer">افتح الموقع على الخريطة</a>
              <p className="closing">بحضوركم تكتمل فرحتنا</p>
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
