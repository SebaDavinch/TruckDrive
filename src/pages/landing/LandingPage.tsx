import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Button }  from '../../components/ds/Button';
import { Badge }   from '../../components/ds/Badge';
import { Card }    from '../../components/ds/Card';
import { Stat }    from '../../components/ds/Stat';
import { Avatar as _Avatar }  from '../../components/ds/Avatar';
import { Plate }   from '../../components/ds/Plate';
import { Tag }     from '../../components/ds/Tag';
import { Ic } from '../../components/ds/Ic';

/* ─── layout ───────────────────────────────────────────────── */
const WRAP: React.CSSProperties = { maxWidth: 1180, margin: '0 auto', padding: '0 32px' };

function Eyebrow({ children, onDark }: { children: React.ReactNode; onDark?: boolean }) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontWeight: 700, fontSize: 12, letterSpacing: '0.08em', textTransform: 'uppercase', color: onDark ? 'var(--orange-400)' : 'var(--accent)' }}>
      {children}
    </span>
  );
}

/* ─── theme toggle ─────────────────────────────────────────── */
function ThemeToggle() {
  const [dark, setDark] = useState(() => { try { return localStorage.getItem('td-theme') === 'dark'; } catch { return false; } });
  const [h, setH] = useState(false);
  useEffect(() => {
    const el = document.documentElement;
    if (dark) el.setAttribute('data-theme', 'dark'); else el.removeAttribute('data-theme');
    try { localStorage.setItem('td-theme', dark ? 'dark' : 'light'); } catch {}
  }, [dark]);
  return (
    <button
      onClick={() => setDark(v => !v)}
      onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)}
      aria-label="Тема"
      style={{ width: 38, height: 38, borderRadius: 'var(--radius-md)', border: '1px solid var(--border-on-dark)', background: h ? 'rgba(255,255,255,0.08)' : 'transparent', color: '#fff', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
    >
      <Ic n={dark ? 'sun' : 'moon'} s={18} />
    </button>
  );
}

/* ─── nav ──────────────────────────────────────────────────── */
export function MarketingNav() {
  const navigate = useNavigate();
  const links: [string, string][] = [
    ['Как это работает', '#how'],
    ['Лидерборд', '/leaderboard'],
    ['Вики', '/wiki'],
    ['Поддержка', '/support'],
  ];
  return (
    <header style={{ position: 'sticky', top: 0, zIndex: 50, height: 64, background: 'rgba(14,17,22,0.88)', backdropFilter: 'blur(10px)', borderBottom: '1px solid var(--border-on-dark)' }}>
      <div style={{ ...WRAP, height: '100%', display: 'flex', alignItems: 'center', gap: 28 }}>
        <Link to="/" style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 22, color: '#fff', letterSpacing: '-0.01em', textDecoration: 'none' }}>
          Truck<span style={{ color: 'var(--orange-500)' }}>Drive</span>
        </Link>
        <nav style={{ display: 'flex', gap: 26, marginLeft: 12 }}>
          {links.map(([label, href]) =>
            href.startsWith('/') ? (
              <Link key={label} to={href} style={{ color: 'var(--text-on-dark-muted)', fontSize: 14, fontWeight: 600, textDecoration: 'none' }}>{label}</Link>
            ) : (
              <a key={label} href={href} style={{ color: 'var(--text-on-dark-muted)', fontSize: 14, fontWeight: 600, textDecoration: 'none' }}>{label}</a>
            )
          )}
        </nav>
        <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 12 }}>
          <ThemeToggle />
          <button onClick={() => navigate('/login')} style={{ background: 'none', border: 'none', color: '#fff', fontSize: 14, fontWeight: 600, cursor: 'pointer', padding: '8px 12px' }}>Войти</button>
          <Button variant="primary" size="md" iconLeft={<Ic n="plus" s={16} />} onClick={() => navigate('/register')}>Создать ВТК</Button>
        </div>
      </div>
    </header>
  );
}

/* ─── hero ─────────────────────────────────────────────────── */
const HERO_SLIDES = [
  'https://www.scssoft.com/press/euro_truck_simulator_2/images/004.jpg',
  'https://www.scssoft.com/press/american_truck_simulator/images/003.jpg',
  'https://www.scssoft.com/press/euro_truck_simulator_2/images/016.jpg',
  'https://www.scssoft.com/press/american_truck_simulator/images/009.jpg',
];

function DlcChip({ name, game }: { name: string; game: 'ETS2' | 'ATS' }) {
  const color = game === 'ETS2' ? '#3B7BF8' : '#F87C3B';
  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 5, height: 22, padding: '0 8px', borderRadius: 6, background: 'rgba(14,18,24,0.88)', border: `1px solid ${color}44`, backdropFilter: 'blur(8px)' }}>
      <span style={{ width: 6, height: 6, borderRadius: '50%', background: color, flexShrink: 0 }} />
      <span style={{ fontSize: 11, fontWeight: 700, color: '#fff', lineHeight: 1 }}>{name}</span>
      <span style={{ fontSize: 10, fontWeight: 600, color: color, lineHeight: 1 }}>{game}</span>
    </div>
  );
}

function CompanyCardMock() {
  return (
    <div style={{ position: 'relative' }}>
      {/* DLC chips above card */}
      <div style={{ position: 'absolute', top: -14, right: 0, display: 'flex', gap: 6, zIndex: 1 }}>
        <DlcChip name="Европа" game="ETS2" />
        <DlcChip name="Америка" game="ATS" />
      </div>

      {/* card */}
      <div style={{ background: 'rgba(20,24,31,0.88)', backdropFilter: 'blur(20px)', borderRadius: 16, border: '1px solid rgba(255,255,255,0.10)', boxShadow: '0 20px 56px rgba(0,0,0,0.62)', overflow: 'hidden' }}>
        {/* header */}
        <div style={{ background: 'rgba(22,27,34,0.96)', padding: '18px 20px', display: 'flex', alignItems: 'center', gap: 14, borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
          <div style={{ width: 46, height: 46, borderRadius: 10, background: '#FF6B1A', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 16px rgba(255,107,26,0.42)', flexShrink: 0 }}>
            <Ic n="truck" s={24} c="#fff" />
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ color: '#fff', fontWeight: 700, fontSize: 16, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>EuroТранс Логистик</div>
            <div style={{ color: 'rgba(255,255,255,0.48)', fontSize: 12.5, marginTop: 2 }}>Основана 2023 · 42 водителя</div>
          </div>
          <Plate region="EU" size="md">ETX</Plate>
        </div>
        {/* stats */}
        <div style={{ padding: 20, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
          <Stat label="Доход / нед" value="€84.2" unit="тыс" delta="+12%" tone="dark" />
          <Stat label="Пробег"      value="128к"  unit="км"  delta="+4%"  tone="dark" />
          <Stat label="Рейтинг"     value="4.9"   unit="/5"               tone="dark" />
          <Stat label="В рейсе"     value="17"    unit="из 42"            tone="dark" />
        </div>
        {/* convoy row */}
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', padding: '13px 20px', display: 'flex', alignItems: 'center', gap: 10 }}>
          <Badge tone="success" dot>Конвой активен</Badge>
          <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.48)' }}>Берлин → Варшава</span>
          <span style={{ marginLeft: 'auto', fontFamily: 'var(--font-mono)', fontSize: 13, fontWeight: 700, color: '#fff' }}>8 машин</span>
        </div>
      </div>

      {/* floating badge */}
      <div style={{ position: 'absolute', bottom: -20, left: -24, background: 'rgba(14,18,24,0.96)', backdropFilter: 'blur(14px)', border: '1px solid rgba(255,255,255,0.10)', borderRadius: 12, padding: '10px 14px', boxShadow: '0 10px 28px rgba(0,0,0,0.55)', display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{ width: 34, height: 34, borderRadius: 8, flexShrink: 0, background: 'rgba(25,164,91,0.18)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Ic n="trending-up" s={18} c="#19A45B" />
        </div>
        <div>
          <div style={{ fontWeight: 700, fontSize: 14, color: '#fff' }}>+3 уровня</div>
          <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.46)', marginTop: 1 }}>за неделю</div>
        </div>
      </div>
    </div>
  );
}

function Hero() {
  const navigate = useNavigate();
  const [slide, setSlide] = useState(0);
  const [progKey, setProgKey] = useState(0);
  useEffect(() => {
    const id = setInterval(() => {
      setSlide(s => (s + 1) % HERO_SLIDES.length);
      setProgKey(k => k + 1);
    }, 5500);
    return () => clearInterval(id);
  }, []);

  const goTo = (idx: number) => {
    setSlide(idx);
    setProgKey(k => k + 1);
  };

  return (
    <section style={{ position: 'relative', background: '#0B0E13', overflow: 'hidden', minHeight: 640 }}>
      {/* ── carousel background ── */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
        {HERO_SLIDES.map((url, i) => (
          <div key={i} style={{ position: 'absolute', inset: 0, opacity: i === slide ? 1 : 0, transition: 'opacity 1.1s ease' }}>
            <img src={url} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center', animation: i === slide ? 'kb-hero 13s ease-out both' : 'none' }} />
          </div>
        ))}
        {/* unified dark overlay */}
        <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', background: 'linear-gradient(to right, rgba(11,14,19,0.95) 0%, rgba(11,14,19,0.70) 38%, rgba(11,14,19,0.42) 68%, rgba(11,14,19,0.30) 100%), linear-gradient(to bottom, rgba(11,14,19,0.45) 0%, transparent 28%, transparent 65%, rgba(11,14,19,0.97) 100%)' }} />
      </div>

      {/* ── orange glow ── */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 1, pointerEvents: 'none', background: 'radial-gradient(820px 440px at 16% 58%, rgba(255,107,26,0.22) 0%, transparent 62%)' }} />

      {/* ── progress bar ── */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, zIndex: 5, height: 3, background: 'rgba(255,255,255,0.06)' }}>
        <div key={progKey} style={{ height: '100%', width: '0%', background: '#FF6B1A', borderRadius: '0 2px 2px 0', animation: 'prog-fill 5.5s linear forwards' }} />
      </div>

      {/* ── hazard stripe ── */}
      <div style={{ position: 'relative', zIndex: 4, height: 6, background: 'repeating-linear-gradient(135deg,#0B0E13 0 16px,#FF6B1A 16px 32px)', marginTop: 3 }} />

      {/* ── content grid ── */}
      <div style={{ position: 'relative', zIndex: 2, maxWidth: 1180, margin: '0 auto', padding: '58px 32px 84px', display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: 52, alignItems: 'center' }}>
        {/* left */}
        <div>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontWeight: 700, fontSize: 12, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#FF8744', marginBottom: 18 }}>
            <Ic n="truck" s={15} c="currentColor" />
            ВТК для ETS2 · ATS
          </div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, color: '#fff', fontSize: 'clamp(36px,4.8vw,60px)', lineHeight: 1.02, letterSpacing: '-0.02em', margin: '0 0 20px', textWrap: 'balance' } as React.CSSProperties}>
            Собери свою<br/>
            <span style={{ color: '#FF6B1A' }}>транспортную</span><br/>
            империю
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.60)', fontSize: 17, lineHeight: 1.60, margin: '0 0 32px', maxWidth: 470 }}>
            Создай виртуальную транспортную компанию, нанимай водителей и катайся в конвоях по Европе и Америке. Парк, финансы и рейтинги — в одной панели.
          </p>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
            <Button variant="primary" size="lg" iconRight={<Ic n="arrow-right" s={16} />} onClick={() => navigate('/register')}>
              Создать компанию
            </Button>
            <Button
              variant="secondary" size="lg"
              iconLeft={<Ic n="play" s={16} />}
              style={{ background: 'rgba(255,255,255,0.07)', color: '#fff', borderColor: 'rgba(255,255,255,0.18)' }}
            >
              Смотреть тур
            </Button>
          </div>
        </div>

        {/* right — company card */}
        <CompanyCardMock />
      </div>

      {/* ── carousel dots ── */}
      <div style={{ position: 'relative', zIndex: 3, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, paddingBottom: 28, marginTop: -8 }}>
        {HERO_SLIDES.map((_, i) => (
          <div key={i} onClick={() => goTo(i)} style={{ width: i === slide ? 24 : 8, height: 8, borderRadius: 4, background: i === slide ? '#FF6B1A' : 'rgba(255,255,255,0.28)', cursor: 'pointer', transition: 'width 0.3s ease, background 0.3s ease' }} />
        ))}
        <button onClick={() => goTo((slide - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)} style={{ marginLeft: 16, width: 36, height: 36, borderRadius: '50%', background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.16)', color: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Ic n="chevron-left" s={16} c="currentColor" />
        </button>
        <button onClick={() => goTo((slide + 1) % HERO_SLIDES.length)} style={{ width: 36, height: 36, borderRadius: '50%', background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.16)', color: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Ic n="chevron-right" s={16} c="currentColor" />
        </button>
      </div>
    </section>
  );
}


/* ─── features ─────────────────────────────────────────────── */
function Features() {
  const feats: [string, string, string][] = [
    ['container',      'Управление парком',          'Покупай тягачи и прицепы, следи за состоянием, топливом и ТО каждой машины.'],
    ['users',          'Найм водителей',             'Публикуй вакансии, принимай заявки, назначай роли и зарплату внутри компании.'],
    ['radio',          'Конвои в реальном времени',  'Собирай колонны, ставь точки сбора и катайся вместе с живой картой и голосом.'],
    ['receipt',        'Финансы и контракты',        'Биржа грузов, баланс компании, расходы на топливо и штрафы — всё считается.'],
    ['trophy',         'Лиги и рейтинги',            'Поднимай компанию в таблицах по пробегу, доходу и репутации каждый сезон.'],
    ['message-square', 'Discord-интеграция',         'Роли, уведомления о рейсах и статус конвоя прямо на твоём сервере.'],
  ];
  return (
    <section id="features" style={{ background: 'var(--bg-page)', padding: '88px 0' }}>
      <div style={WRAP}>
        <Eyebrow>Возможности</Eyebrow>
        <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 40, letterSpacing: '-0.02em', color: 'var(--text-strong)', margin: '14px 0 0', maxWidth: 620 }}>
          Всё для управления виртуальной транспортной компанией
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 20, marginTop: 44 }}>
          {feats.map(([icon, t, d]) => (
            <Card key={t} interactive padding="lg">
              <div style={{ width: 46, height: 46, borderRadius: 'var(--radius-md)', background: 'var(--orange-100)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16 }}>
                <Ic n={icon} s={23} c="var(--orange-700)" />
              </div>
              <h3 style={{ fontSize: 18, fontWeight: 700, color: 'var(--text-strong)', margin: '0 0 8px' }}>{t}</h3>
              <p style={{ fontSize: 14.5, lineHeight: 1.55, color: 'var(--text-muted)', margin: 0 }}>{d}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── how it works ─────────────────────────────────────────── */
function HowItWorks() {
  const steps: [string, string, string][] = [
    ['01', 'Создай компанию', 'Назови ВТК, выбери логотип и базовый регион — Европа или Америка.'],
    ['02', 'Собери команду',  'Пригласи друзей или открой набор. Назначь менеджеров и водителей.'],
    ['03', 'Выходи в рейс',  'Бери контракты, катайся в конвоях и поднимай компанию в лигах.'],
  ];
  return (
    <section id="how" style={{ background: 'var(--surface-card)', padding: '88px 0', borderTop: '1px solid var(--border-subtle)' }}>
      <div style={WRAP}>
        <div style={{ textAlign: 'center', marginBottom: 52 }}>
          <Eyebrow>Как это работает</Eyebrow>
          <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 40, letterSpacing: '-0.02em', color: 'var(--text-strong)', margin: '14px 0 0' }}>
            Три шага до первого конвоя
          </h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 28 }}>
          {steps.map(([n, t, d]) => (
            <div key={n}>
              <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: 44, color: 'var(--orange-200)', letterSpacing: '-0.02em' }}>{n}</div>
              <div style={{ height: 3, width: 48, background: 'var(--orange-500)', borderRadius: 2, margin: '10px 0 18px' }} />
              <h3 style={{ fontSize: 20, fontWeight: 700, color: 'var(--text-strong)', margin: '0 0 8px' }}>{t}</h3>
              <p style={{ fontSize: 15, lineHeight: 1.55, color: 'var(--text-muted)', margin: 0 }}>{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── convoy showcase ──────────────────────────────────────── */
function ConvoyShowcase() {
  const drivers: [string, string, 'driving' | 'idle'][] = [
    ['Иван Петров', 'M 777 PT', 'driving'], ['Анна Лис', 'B 204 KX', 'driving'],
    ['Олег Гром', 'K 918 AT', 'idle'],      ['Ким Сон', 'P 330 LM', 'driving'],
  ];
  return (
    <section id="leagues" style={{ background: 'var(--ink-900)', padding: '88px 0' }}>
      <div style={{ ...WRAP, display: 'grid', gridTemplateColumns: '0.95fr 1.05fr', gap: 48, alignItems: 'center' }}>
        <div>
          <Eyebrow onDark>Конвои</Eyebrow>
          <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 38, letterSpacing: '-0.02em', color: '#fff', margin: '14px 0 16px' }}>
            Катайтесь вместе. Живая карта рейса.
          </h2>
          <p style={{ fontSize: 16.5, lineHeight: 1.6, color: 'var(--text-on-dark-muted)', margin: '0 0 24px', maxWidth: 440 }}>
            Соберите колонну, задайте маршрут и точки сбора. Видите каждого водителя на карте, его скорость и статус — прямо в синхроне с игрой.
          </p>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <Tag icon={<Ic n="map-pin" s={14} />}>Точки сбора</Tag>
            <Tag icon={<Ic n="mic" s={14} />}>Голосовая связь</Tag>
            <Tag icon={<Ic n="gauge" s={14} />}>Телеметрия</Tag>
          </div>
        </div>
        {/* map panel */}
        <div style={{ position: 'relative', borderRadius: 'var(--radius-xl)', overflow: 'hidden', border: '1px solid var(--ink-700)', boxShadow: 'var(--shadow-xl)', height: 380, background: 'linear-gradient(160deg,#11202b,#0c1117)' }}>
          <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(255,255,255,0.045) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.045) 1px,transparent 1px)', backgroundSize: '38px 38px' }} />
          <svg width="100%" height="100%" style={{ position: 'absolute', inset: 0 }} viewBox="0 0 560 380" preserveAspectRatio="none">
            <path d="M70 300 C 160 250, 180 150, 300 150 S 470 120, 500 70" fill="none" stroke="var(--orange-500)" strokeWidth="3" strokeDasharray="2 9" strokeLinecap="round" opacity="0.9" />
            <circle cx="70" cy="300" r="7" fill="var(--green-500)" />
            <circle cx="500" cy="70" r="7" fill="var(--orange-500)" />
          </svg>
          {([[300, 150], [220, 195], [400, 132]] as [number,number][]).map(([x, y], i) => (
            <div key={i} style={{ position: 'absolute', left: `${x / 560 * 100}%`, top: `${y / 380 * 100}%`, transform: 'translate(-50%,-50%)', width: 30, height: 30, borderRadius: '50%', background: 'var(--ink-900)', border: '2px solid var(--orange-500)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 0 6px rgba(255,107,26,0.16)' }}>
              <Ic n="truck" s={15} c="#fff" />
            </div>
          ))}
          <div style={{ position: 'absolute', left: 16, bottom: 16, width: 230, background: 'rgba(14,17,22,0.82)', backdropFilter: 'blur(8px)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-on-dark)', padding: 12 }}>
            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.07em', textTransform: 'uppercase', color: 'var(--text-on-dark-muted)', marginBottom: 10 }}>Конвой · 8 машин</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
              {drivers.map(([name, plate, st]) => (
                <div key={name} style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
                  <span style={{ width: 8, height: 8, borderRadius: '50%', background: st === 'driving' ? 'var(--green-500)' : 'var(--amber-500)' }} />
                  <span style={{ fontSize: 13, color: '#fff', fontWeight: 600, flex: 1 }}>{name}</span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-on-dark-muted)' }}>{plate}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── events ───────────────────────────────────────────────── */
const EVENT_TYPE: Record<string, { label: string; tone: string }> = {
  convoy:  { label: 'Конвой',       tone: 'accent'  },
  race:    { label: 'Соревнование', tone: 'info'    },
  season:  { label: 'Сезонное',     tone: 'warning' },
  charity: { label: 'Благотворит.', tone: 'success' },
};
const EVENTS = [
  { id: 'p1', title: 'Большой европейский конвой', type: 'convoy', date: '28 июня · 19:00 МСК', from: 'Berlin', to: 'Paris', participants: 342, featured: true },
  { id: 'p2', title: 'Летний кубок дальнобоя',     type: 'season', date: '05–12 июля',           from: 'München', to: 'Roma',  participants: 1820, featured: false },
  { id: 'p3', title: 'Конвой добра: грузы помощи', type: 'charity', date: '08 июля · 17:00',      from: 'Warszawa', to: 'Vilnius', participants: 640, featured: false },
];

function EventsSection() {
  const feat = EVENTS.find(e => e.featured)!;
  const rest = EVENTS.filter(e => !e.featured);
  return (
    <section style={{ background: 'var(--surface-card)', padding: '88px 0', borderTop: '1px solid var(--border-subtle)' }}>
      <div style={WRAP}>
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 16, marginBottom: 36 }}>
          <div>
            <Eyebrow><Ic n="calendar-days" s={14} /> Мероприятия платформы</Eyebrow>
            <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 40, letterSpacing: '-0.02em', color: 'var(--text-strong)', margin: '14px 0 0' }}>Общие события для всех ВТК</h2>
          </div>
          <Link to="/events" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: 'var(--accent)', fontWeight: 700, fontSize: 14, textDecoration: 'none' }}>
            Все события <Ic n="arrow-right" s={16} />
          </Link>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: 20 }}>
          {/* featured */}
          <div style={{ position: 'relative', borderRadius: 'var(--radius-xl)', overflow: 'hidden', background: 'var(--ink-900)', backgroundImage: 'radial-gradient(600px 260px at 85% -20%, rgba(255,107,26,0.28), transparent 60%)', padding: 28 }}>
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 6, background: 'repeating-linear-gradient(135deg,#0E1116 0 14px,var(--orange-500) 14px 28px)' }} />
            <div style={{ display: 'flex', alignItems: 'center', gap: 9, marginTop: 6, marginBottom: 12 }}>
              <Badge tone="danger" dot>ГЛАВНОЕ СОБЫТИЕ</Badge>
              <Badge tone={EVENT_TYPE[feat.type].tone as never} size="sm">{EVENT_TYPE[feat.type].label}</Badge>
            </div>
            <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 28, color: '#fff', margin: '0 0 14px', letterSpacing: '-0.01em', lineHeight: 1.1 }}>{feat.title}</h3>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap', marginBottom: 20, color: '#fff' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7, fontFamily: 'var(--font-mono)', fontSize: 14 }}>
                <Ic n="calendar-clock" s={16} c="var(--orange-400)" /> {feat.date}
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 14 }}>
                {feat.from} <Ic n="arrow-right" s={14} c="var(--text-on-dark-muted)" /> {feat.to}
              </span>
            </div>
            <Button variant="primary" size="lg" iconLeft={<Ic n="navigation" s={18} />}>Участвовать</Button>
          </div>
          {/* upcoming */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {rest.map(e => (
              <Card key={e.id} interactive padding="lg">
                <div style={{ display: 'flex', alignItems: 'center', gap: 9, marginBottom: 8 }}>
                  <Badge tone={EVENT_TYPE[e.type].tone as never} size="sm">{EVENT_TYPE[e.type].label}</Badge>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5, color: 'var(--text-faint)' }}>{e.date}</span>
                </div>
                <h4 style={{ fontSize: 16, fontWeight: 700, color: 'var(--text-strong)', margin: '0 0 8px' }}>{e.title}</h4>
                <div style={{ display: 'flex', alignItems: 'center', gap: 7, fontSize: 13, color: 'var(--text-muted)' }}>
                  {e.from} <Ic n="arrow-right" s={13} c="var(--text-faint)" /> {e.to}
                  <span style={{ marginLeft: 'auto', fontFamily: 'var(--font-mono)', fontSize: 12 }}>{e.participants.toLocaleString('ru')} уч.</span>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── news ─────────────────────────────────────────────────── */
const NEWS_CAT: Record<string, string> = {
  'Обновление': 'accent', 'Сезон': 'warning', 'Событие': 'info', 'Сообщество': 'success',
};
const NEWS = [
  { id: 1, cat: 'Обновление', title: 'Карта Nordic Horizons теперь в конвоях', date: '18 июня 2026', excerpt: 'Финляндия, Швеция и Норвегия за полярным кругом — собирайте колонны по новым северным маршрутам.', featured: true },
  { id: 2, cat: 'Сезон',      title: 'Стартовал Сезон 7 — кубок дальнобоя',  date: '12 июня 2026', excerpt: 'Новые лиги, награды и сезонные челленджи. Рейтинги обнулены — самое время рвануть в топ.', featured: false },
  { id: 3, cat: 'Событие',    title: 'Большой европейский конвой: Берлин → Париж', date: '08 июня 2026', excerpt: '28 июня в 19:00 МСК — рекордная колонна сезона. Уже записались 340+ водителей.', featured: false },
  { id: 4, cat: 'Сообщество', title: 'Трекер 3.4: быстрее старт и оверлей телеметрии', date: '02 июня 2026', excerpt: 'Новая версия приложения-трекера: ускоренный запуск, оверлей скорости и поддержки ATS · Nebraska.', featured: false },
];

function PlatformNews() {
  const feat = NEWS.find(n => n.featured)!;
  const rest = NEWS.filter(n => !n.featured).slice(0, 3);
  return (
    <section style={{ background: 'var(--bg-page)', padding: '88px 0', borderTop: '1px solid var(--border-subtle)' }}>
      <div style={WRAP}>
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 16, marginBottom: 36 }}>
          <div>
            <Eyebrow><Ic n="newspaper" s={14} /> Новости платформы</Eyebrow>
            <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 40, letterSpacing: '-0.02em', color: 'var(--text-strong)', margin: '14px 0 0' }}>Что нового в TruckDrive</h2>
          </div>
          <a href="#" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: 'var(--accent)', fontWeight: 700, fontSize: 14, textDecoration: 'none' }}>
            Все новости <Ic n="arrow-right" s={16} />
          </a>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 20 }}>
          {/* featured */}
          <Card interactive padding="none" style={{ overflow: 'hidden' }}>
            <div style={{ position: 'relative', height: 200, background: 'var(--ink-900)', backgroundImage: 'radial-gradient(500px 220px at 80% -20%, rgba(255,107,26,0.3), transparent 60%)' }}>
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 5, background: 'repeating-linear-gradient(135deg,#0E1116 0 14px,var(--orange-500) 14px 28px)' }} />
              <div style={{ position: 'absolute', left: 22, bottom: 18, right: 22 }}>
                <Badge tone={NEWS_CAT[feat.cat] as never} size="sm">{feat.cat}</Badge>
              </div>
            </div>
            <div style={{ padding: 24 }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text-faint)', marginBottom: 8 }}>{feat.date}</div>
              <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 24, letterSpacing: '-0.01em', color: 'var(--text-strong)', margin: '0 0 10px', lineHeight: 1.15 }}>{feat.title}</h3>
              <p style={{ fontSize: 15, lineHeight: 1.6, color: 'var(--text-muted)', margin: 0 }}>{feat.excerpt}</p>
            </div>
          </Card>
          {/* list */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {rest.map(n => (
              <Card key={n.id} interactive padding="lg">
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                  <Badge tone={NEWS_CAT[n.cat] as never} size="sm">{n.cat}</Badge>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5, color: 'var(--text-faint)' }}>{n.date}</span>
                </div>
                <h3 style={{ fontSize: 16.5, fontWeight: 700, color: 'var(--text-strong)', margin: '0 0 5px', lineHeight: 1.25 }}>{n.title}</h3>
                <p style={{ fontSize: 13.5, lineHeight: 1.5, color: 'var(--text-muted)', margin: 0, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' } as React.CSSProperties}>{n.excerpt}</p>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── cta ──────────────────────────────────────────────────── */
function CTA() {
  const navigate = useNavigate();
  return (
    <section style={{ background: 'var(--bg-page)', padding: '80px 0' }}>
      <div style={WRAP}>
        <div style={{ position: 'relative', overflow: 'hidden', borderRadius: 'var(--radius-xl)', background: 'var(--orange-500)', backgroundImage: 'radial-gradient(600px 300px at 90% 120%, rgba(255,255,255,0.18), transparent)', padding: '56px', textAlign: 'center', boxShadow: 'var(--shadow-accent)' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 42, letterSpacing: '-0.02em', color: '#fff', margin: 0 }}>Готов вести свою компанию?</h2>
          <p style={{ fontSize: 18, color: 'rgba(255,255,255,0.9)', margin: '14px auto 28px', maxWidth: 520 }}>Создание ВТК бесплатно. Зови команду и выходи на трассу уже сегодня.</p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
            <Button variant="dark" size="lg" iconRight={<Ic n="arrow-right" s={19} />} onClick={() => navigate('/register')}>Создать компанию</Button>
            <Button variant="secondary" size="lg" style={{ background: 'rgba(255,255,255,0.14)', color: '#fff', borderColor: 'rgba(255,255,255,0.4)' }} onClick={() => navigate('/support')}>Связаться с нами</Button>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── footer ───────────────────────────────────────────────── */
const SOCIAL = {
  discord:  { label: 'Discord',  href: 'https://discord.gg/truckdrive',        color: '#5865F2', d: 'M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z' },
  telegram: { label: 'Telegram', href: 'https://t.me/truckdrive',              color: '#26A5E4', d: 'M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212-.07-.062-.174-.041-.249-.024-.106.024-1.793 1.139-5.061 3.345-.479.329-.913.489-1.302.481-.428-.009-1.252-.242-1.865-.44-.752-.244-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z' },
  youtube:  { label: 'YouTube',  href: 'https://youtube.com/@truckdrive',      color: '#FF0000', d: 'M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z' },
};

function SocialBtn({ s }: { s: typeof SOCIAL.discord }) {
  const [hover, setHover] = useState(false);
  return (
    <a href={s.href} target="_blank" rel="noreferrer" title={s.label} aria-label={s.label}
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      style={{ width: 40, height: 40, borderRadius: 'var(--radius-md)', display: 'grid', placeItems: 'center', background: hover ? s.color : 'var(--ink-700)', border: '1px solid var(--border-on-dark)', transition: 'background 0.15s' }}
    >
      <svg width={19} height={19} viewBox="0 0 24 24" fill={hover ? '#fff' : 'var(--text-on-dark-muted)'}>
        <path d={s.d} />
      </svg>
    </a>
  );
}

export function MarketingFooter() {
  const cols: [string, [string, string][]][] = [
    ['Продукт',    [['Возможности', '#features'], ['Как это работает', '#how'], ['Лидерборд', '/leaderboard']]],
    ['Ресурсы',    [['Скачать трекер', '/download'], ['Частые вопросы', '/faq']]],
    ['Сообщество', [['Discord-сервер', SOCIAL.discord.href], ['Telegram-канал', SOCIAL.telegram.href], ['YouTube', SOCIAL.youtube.href], ['Поддержка', '/support']]],
  ];
  return (
    <footer style={{ background: 'var(--ink-900)', borderTop: '1px solid var(--border-on-dark)', padding: '56px 0 36px' }}>
      <div style={{ ...WRAP, display: 'grid', gridTemplateColumns: '1.5fr 1fr 1fr 1fr', gap: 32 }}>
        <div>
          <Link to="/" style={{ display: 'inline-block', textDecoration: 'none', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 20, color: '#fff' }}>
            Truck<span style={{ color: 'var(--orange-500)' }}>Drive</span>
          </Link>
          <p style={{ color: 'var(--text-on-dark-muted)', fontSize: 14, lineHeight: 1.6, margin: '16px 0 20px', maxWidth: 280 }}>
            Платформа виртуальных транспортных компаний для Euro Truck Simulator 2 и American Truck Simulator.
          </p>
          <div style={{ display: 'flex', gap: 10 }}>
            {Object.values(SOCIAL).map(s => <SocialBtn key={s.label} s={s} />)}
          </div>
        </div>
        {cols.map(([h, links]) => (
          <div key={h}>
            <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.07em', textTransform: 'uppercase', color: '#fff', marginBottom: 14 }}>{h}</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, alignItems: 'flex-start' }}>
              {links.map(([label, href]) => {
                const isExternal = href.startsWith('http');
                const isRouter   = href.startsWith('/');
                if (isExternal) return (
                  <a key={label} href={href} target="_blank" rel="noreferrer" style={{ color: 'var(--text-on-dark-muted)', fontSize: 14, textDecoration: 'none' }}>{label}</a>
                );
                if (isRouter) return (
                  <Link key={label} to={href} style={{ color: 'var(--text-on-dark-muted)', fontSize: 14, textDecoration: 'none' }}>{label}</Link>
                );
                return (
                  <a key={label} href={href} style={{ color: 'var(--text-on-dark-muted)', fontSize: 14, textDecoration: 'none' }}>{label}</a>
                );
              })}
            </div>
          </div>
        ))}
      </div>
      <div style={{ ...WRAP, marginTop: 40, paddingTop: 20, borderTop: '1px solid var(--border-on-dark)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12, color: 'var(--text-on-dark-muted)', fontSize: 13 }}>
        <span>© 2026 TruckDrive. Не аффилировано с SCS Software.</span>
        <span style={{ display: 'flex', gap: 18 }}>
          <a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>Конфиденциальность</a>
          <a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>Условия</a>
        </span>
      </div>
    </footer>
  );
}

/* ─── page ─────────────────────────────────────────────────── */
export default function LandingPage() {
  return (
    <>
      <Helmet>
        <title>TruckDrive — Платформа виртуальных транспортных компаний</title>
        <meta name="description" content="Создай виртуальную транспортную компанию в ETS2 и ATS. Парк, водители, конвои, финансы и лиги — в одном месте." />
      </Helmet>
      <div style={{ fontFamily: 'var(--font-sans)' }}>
        <MarketingNav />
        <Hero />
        <Features />
        <HowItWorks />
        <ConvoyShowcase />
        <EventsSection />
        <PlatformNews />
        <CTA />
        <MarketingFooter />
      </div>
    </>
  );
}
