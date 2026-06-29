import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Ic, useLucide } from '../../components/ds/Ic';
import { MarketingNav, MarketingFooter } from '../landing/LandingPage';
import { COMPANIES, CARGO, TRUCKS, DLC, type Company, type Cargo, type Truck, type DlcItem } from './wiki-data';

/* ──────────── helpers ──────────── */

interface GameTagProps { game: string }
function GameTag({ game }: GameTagProps) {
  const ets = game.includes('ETS2');
  const ats = game.includes('ATS');
  return (
    <span style={{ display: 'inline-flex', gap: 4 }}>
      {ets && <span style={{ fontSize: 10, fontWeight: 700, padding: '2px 7px', borderRadius: 99, background: 'rgba(42,111,219,0.18)', color: '#60a5fa', letterSpacing: '0.04em' }}>ETS2</span>}
      {ats && <span style={{ fontSize: 10, fontWeight: 700, padding: '2px 7px', borderRadius: 99, background: 'rgba(232,163,23,0.18)', color: '#fbbf24', letterSpacing: '0.04em' }}>ATS</span>}
    </span>
  );
}

interface SearchBoxProps { placeholder?: string; value: string; onChange: (v: string) => void }
function SearchBox({ placeholder = 'Поиск...', value, onChange }: SearchBoxProps) {
  return (
    <div style={{ position: 'relative', maxWidth: 440 }}>
      <span style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'rgba(255,255,255,0.3)', display: 'flex' }}>
        <Ic n="search" s={15} />
      </span>
      <input
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={e => onChange(e.target.value)}
        style={{ width: '100%', padding: '10px 14px 10px 40px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 10, color: '#fff', fontSize: 14, outline: 'none', fontFamily: 'var(--font-sans)' }}
      />
    </div>
  );
}

interface FilterBtnProps { label: string; active: boolean; onClick: () => void }
function FilterBtn({ label, active, onClick }: FilterBtnProps) {
  return (
    <button
      onClick={onClick}
      style={{ padding: '6px 14px', borderRadius: 99, border: active ? '1px solid var(--orange-500)' : '1px solid rgba(255,255,255,0.1)', background: active ? 'rgba(255,107,26,0.15)' : 'rgba(255,255,255,0.04)', color: active ? 'var(--orange-400)' : 'rgba(255,255,255,0.55)', fontSize: 13, fontWeight: 600, cursor: 'pointer' }}
    >
      {label}
    </button>
  );
}

const EMPTY = (
  <div style={{ textAlign: 'center', padding: '40px 0', color: 'rgba(255,255,255,0.3)', fontSize: 14 }}>
    Ничего не найдено
  </div>
);

/* ──────────── panels ──────────── */

function CompaniesPanel() {
  const [q, setQ] = useState('');
  const [gf, setGf] = useState('all');

  const list = COMPANIES.filter((c: Company) => {
    const matchQ = !q || c.name.toLowerCase().includes(q.toLowerCase()) || c.desc.toLowerCase().includes(q.toLowerCase());
    const matchG = gf === 'all' || c.game.includes(gf);
    return matchQ && matchG;
  });

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20, flexWrap: 'wrap' }}>
        <SearchBox placeholder="Поиск компании..." value={q} onChange={setQ} />
        <div style={{ display: 'flex', gap: 6 }}>
          {(['all', 'ETS2', 'ATS'] as const).map(g => (
            <FilterBtn key={g} label={g === 'all' ? 'Все' : g} active={gf === g} onClick={() => setGf(g)} />
          ))}
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(280px,1fr))', gap: 14 }}>
        {list.map(c => (
          <div key={c.name} style={{ borderRadius: 14, overflow: 'hidden', border: '1px solid rgba(255,255,255,0.07)', background: 'rgba(255,255,255,0.03)' }}>
            <div style={{ height: 8, background: c.color }} />
            <div style={{ padding: '16px 18px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div style={{ width: 44, height: 44, borderRadius: 10, background: c.color, display: 'grid', placeItems: 'center', flexShrink: 0, overflow: 'hidden', padding: c.logo ? 4 : 0 }}>
                    {c.logo
                      ? <img src={c.logo} alt={c.name} style={{ width: '100%', height: '100%', objectFit: 'contain', filter: 'brightness(0) invert(1)' }} loading="lazy" />
                      : <span style={{ color: c.text, fontWeight: 900, fontSize: 13 }}>{c.name.slice(0, 3).toUpperCase()}</span>
                    }
                  </div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 15, color: '#fff' }}>{c.name}</div>
                    <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.35)', marginTop: 1 }}>{c.country}</div>
                  </div>
                </div>
                <GameTag game={c.game} />
              </div>
              <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)', lineHeight: 1.5, margin: 0 }}>{c.desc}</p>
            </div>
          </div>
        ))}
      </div>
      {list.length === 0 && EMPTY}
    </div>
  );
}

const PAY_COLOR: Record<string, string> = {
  'низкая': '#94a3b8',
  'средняя': '#60a5fa',
  'высокая': '#4ade80',
  'очень высокая': '#fb923c',
};

function CargoPanel() {
  const [q, setQ] = useState('');
  const [gf, setGf] = useState('all');

  const list = CARGO.filter((c: Cargo) => {
    const matchQ = !q || c.name.toLowerCase().includes(q.toLowerCase()) || c.note.toLowerCase().includes(q.toLowerCase());
    const matchG = gf === 'all' || c.game.includes(gf);
    return matchQ && matchG;
  });

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20, flexWrap: 'wrap' }}>
        <SearchBox placeholder="Поиск груза..." value={q} onChange={setQ} />
        <div style={{ display: 'flex', gap: 6 }}>
          {(['all', 'ETS2', 'ATS'] as const).map(g => (
            <FilterBtn key={g} label={g === 'all' ? 'Все' : g} active={gf === g} onClick={() => setGf(g)} />
          ))}
        </div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {list.map(c => (
          <div key={c.name} style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '14px 18px', borderRadius: 12, background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}>
            <div style={{ width: 40, height: 40, borderRadius: 10, background: 'rgba(255,107,26,0.1)', display: 'grid', placeItems: 'center', flexShrink: 0 }}>
              <Ic n={c.icon} s={18} c="var(--orange-400)" />
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontWeight: 700, fontSize: 14.5, color: '#fff' }}>{c.name}</div>
              <div style={{ fontSize: 12.5, color: 'rgba(255,255,255,0.38)', marginTop: 3 }}>{c.note}</div>
            </div>
            <div style={{ textAlign: 'right', flexShrink: 0 }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'rgba(255,255,255,0.5)' }}>{c.weight}</div>
              <div style={{ fontSize: 11.5, fontWeight: 700, color: PAY_COLOR[c.pay] ?? '#fff', marginTop: 3 }}>{c.pay}</div>
            </div>
            <GameTag game={c.game} />
          </div>
        ))}
      </div>
      {list.length === 0 && EMPTY}
    </div>
  );
}

const EU_ORIGINS = new Set(['SE', 'DE', 'NL', 'IT', 'FR']);

function TrucksPanel() {
  const [q, setQ] = useState('');
  const [origin, setOrigin] = useState('all');

  const list = TRUCKS.filter((t: Truck) => {
    const matchQ = !q || `${t.brand} ${t.model}`.toLowerCase().includes(q.toLowerCase()) || t.desc.toLowerCase().includes(q.toLowerCase());
    const isEU = EU_ORIGINS.has(t.origin);
    const matchO = origin === 'all' || (origin === 'EU' && isEU) || (origin === 'US' && !isEU);
    return matchQ && matchO;
  });

  const filters: [string, string][] = [['all', 'Все'], ['EU', 'Европейские'], ['US', 'Американские']];

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20, flexWrap: 'wrap' }}>
        <SearchBox placeholder="Поиск грузовика..." value={q} onChange={setQ} />
        <div style={{ display: 'flex', gap: 6 }}>
          {filters.map(([val, label]) => (
            <FilterBtn key={val} label={label} active={origin === val} onClick={() => setOrigin(val)} />
          ))}
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(280px,1fr))', gap: 14 }}>
        {list.map(t => (
          <div key={`${t.brand}-${t.model}`} style={{ borderRadius: 14, overflow: 'hidden', border: '1px solid rgba(255,255,255,0.07)', background: 'rgba(255,255,255,0.03)' }}>
            <div style={{ height: 6, background: t.color }} />
            <div style={{ height: 160, background: '#0a0a12', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', position: 'relative' }}>
              {t.image ? (
                <img
                  src={t.image} alt={`${t.brand} ${t.model}`} loading="lazy"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center' }}
                />
              ) : (
                <svg viewBox="0 0 320 100" style={{ width: '100%', maxWidth: 280, display: 'block', margin: '30px 20px' }}>
                  <rect x={30} y={42} width={180} height={48} rx={5} fill={t.color} />
                  <rect x={206} y={48} width={80} height={42} rx={7} fill={t.color} />
                  <rect x={215} y={54} width={56} height={22} rx={4} fill="rgba(150,220,255,0.18)" />
                  {[60, 120, 180, 218, 248].map((cx, i) => [
                    <circle key={`o${i}`} cx={cx} cy={88} r={i === 4 ? 9 : 11} fill="#111" stroke="#555" strokeWidth={3} />,
                    <circle key={`i${i}`} cx={cx} cy={88} r={i === 4 ? 3 : 4} fill="#333" />,
                  ])}
                  <text x={120} y={76} textAnchor="middle" fill="rgba(255,255,255,0.4)" fontSize={10} fontFamily="monospace" fontWeight={700} letterSpacing="0.1em">{t.brand.toUpperCase()}</text>
                </svg>
              )}
              <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 48, background: 'linear-gradient(transparent, rgba(0,0,0,0.7))' }} />
            </div>
            <div style={{ padding: '14px 18px' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 8 }}>
                <div>
                  <div style={{ fontWeight: 800, fontSize: 16, color: '#fff' }}>{t.brand}</div>
                  <div style={{ fontWeight: 600, fontSize: 13.5, color: 'rgba(255,255,255,0.55)', marginTop: 1 }}>{t.model}</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 800, fontSize: 18, color: 'var(--orange-400)' }}>{t.hp}</div>
                  <div style={{ fontSize: 10.5, color: 'rgba(255,255,255,0.3)', letterSpacing: '0.05em' }}>л.с.</div>
                </div>
              </div>
              <p style={{ fontSize: 12.5, color: 'rgba(255,255,255,0.4)', margin: '10px 0 0', lineHeight: 1.5 }}>{t.desc}</p>
            </div>
          </div>
        ))}
      </div>
      {list.length === 0 && EMPTY}
    </div>
  );
}

function DlcPanel() {
  const [q, setQ] = useState('');
  const [gf, setGf] = useState('all');

  const list = DLC.filter((d: DlcItem) => {
    const matchQ = !q || d.name.toLowerCase().includes(q.toLowerCase()) || d.area.toLowerCase().includes(q.toLowerCase());
    const matchG = gf === 'all' || d.game === gf;
    return matchQ && matchG;
  });

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20, flexWrap: 'wrap' }}>
        <SearchBox placeholder="Поиск DLC..." value={q} onChange={setQ} />
        <div style={{ display: 'flex', gap: 6 }}>
          {(['all', 'ETS2', 'ATS'] as const).map(g => (
            <FilterBtn key={g} label={g === 'all' ? 'Все' : g} active={gf === g} onClick={() => setGf(g)} />
          ))}
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(260px,1fr))', gap: 12 }}>
        {list.map(d => (
          <div key={d.name} style={{ borderRadius: 12, overflow: 'hidden', border: '1px solid rgba(255,255,255,0.07)', background: 'rgba(255,255,255,0.03)', display: 'flex', flexDirection: 'column' }}>
            <div style={{ height: 5, background: d.color }} />
            <div style={{ padding: '14px 16px', flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
                <GameTag game={d.game} />
                <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.3)', fontFamily: 'var(--font-mono)' }}>{d.year}</span>
              </div>
              <div style={{ fontWeight: 700, fontSize: 14.5, color: '#fff', marginBottom: 6, lineHeight: 1.3 }}>{d.name}</div>
              <div style={{ fontSize: 12.5, color: 'rgba(255,255,255,0.45)', lineHeight: 1.5 }}>{d.area}</div>
              {d.roads !== '—' && (
                <div style={{ marginTop: 8, fontSize: 12, fontWeight: 700, color: 'var(--orange-400)', fontFamily: 'var(--font-mono)' }}>{d.roads}</div>
              )}
            </div>
          </div>
        ))}
      </div>
      {list.length === 0 && EMPTY}
    </div>
  );
}

/* ──────────── page ──────────── */

interface TabDef { id: string; label: string; icon: string; count: number }

const TABS: TabDef[] = [
  { id: 'companies', label: 'Компании',  icon: 'building-2', count: COMPANIES.length },
  { id: 'cargo',     label: 'Грузы',     icon: 'package',    count: CARGO.length },
  { id: 'trucks',    label: 'Грузовики', icon: 'truck',      count: TRUCKS.length },
  { id: 'dlc',       label: 'DLC',       icon: 'layers',     count: DLC.length },
];

const WRAP: React.CSSProperties = { maxWidth: 1200, margin: '0 auto', padding: '0 32px' };

export default function WikiPage() {
  useLucide([]);
  const [tab, setTab] = useState('companies');

  const panelMap: Record<string, React.ReactNode> = {
    companies: <CompaniesPanel />,
    cargo:     <CargoPanel />,
    trucks:    <TrucksPanel />,
    dlc:       <DlcPanel />,
  };

  return (
    <>
      <Helmet>
        <title>Вики — TruckDrive</title>
        <meta name="description" content="Справочник по компаниям, грузам, грузовикам и DLC для ETS2 и ATS. Всё что нужно для успешной ВТК." />
      </Helmet>
      <div style={{ minHeight: '100vh', background: '#080A0F', color: '#fff', fontFamily: 'var(--font-sans)' }}>
        <MarketingNav />

        {/* Hero */}
        <div style={{ background: '#080A0F', borderBottom: '1px solid rgba(255,255,255,0.06)', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', backgroundImage: 'radial-gradient(800px 400px at 50% -20%, rgba(255,107,26,0.1), transparent 60%)' }} />
          <div style={{ ...WRAP, padding: '56px 32px 48px', textAlign: 'center', position: 'relative', zIndex: 1 }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '4px 14px', borderRadius: 99, background: 'rgba(255,107,26,0.1)', border: '1px solid rgba(255,107,26,0.2)', marginBottom: 20 }}>
              <Ic n="book-open" s={14} c="var(--orange-400)" />
              <span style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--orange-400)', letterSpacing: '0.04em' }}>БАЗА ЗНАНИЙ</span>
            </div>
            <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 52, lineHeight: 1.05, letterSpacing: '-0.03em', color: '#fff', margin: '0 0 16px' }}>
              Вики TruckDrive
            </h1>
            <p style={{ fontSize: 17, color: 'rgba(255,255,255,0.45)', maxWidth: 500, margin: '0 auto 36px', lineHeight: 1.6 }}>
              Справочник по компаниям, грузам, грузовикам и DLC для ETS2 и ATS. Всё что нужно для успешной ВТК.
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 32, flexWrap: 'wrap' }}>
              {TABS.map(t => (
                <div key={t.id} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 14, color: 'rgba(255,255,255,0.45)' }}>
                  <Ic n={t.icon} s={15} c="var(--orange-400)" />
                  <span>{t.count} {t.label.toLowerCase()}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* tabs + content */}
        <div style={WRAP}>
          {/* tab bar */}
          <div style={{ display: 'flex', gap: 4, borderBottom: '1px solid rgba(255,255,255,0.07)', margin: '0 -32px', padding: '0 32px' }}>
            {TABS.map(t => {
              const active = tab === t.id;
              return (
                <button
                  key={t.id}
                  onClick={() => setTab(t.id)}
                  style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '14px 20px', border: 'none', cursor: 'pointer', background: 'transparent', color: active ? 'var(--orange-400)' : 'rgba(255,255,255,0.45)', fontWeight: active ? 700 : 500, fontSize: 14, borderBottom: active ? '2px solid var(--orange-500)' : '2px solid transparent', marginBottom: -1 }}
                >
                  <Ic n={t.icon} s={15} c="currentColor" />
                  {t.label}
                  <span style={{ marginLeft: 4, fontSize: 11, fontWeight: 700, padding: '2px 7px', borderRadius: 99, background: active ? 'rgba(255,107,26,0.2)' : 'rgba(255,255,255,0.07)', color: active ? 'var(--orange-400)' : 'rgba(255,255,255,0.3)' }}>
                    {t.count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* panel */}
          <div style={{ padding: '28px 0 60px' }}>
            {panelMap[tab]}
          </div>
        </div>

        <MarketingFooter />
      </div>
    </>
  );
}
