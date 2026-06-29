import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Badge }  from '../../components/ds/Badge';
import { Button } from '../../components/ds/Button';
import { Ic, useLucide } from '../../components/ds/Ic';

const PLATFORMS = [
  { os: 'Windows', icon: 'monitor',  note: 'Windows 10 / 11 · 64-bit',          primary: true },
  { os: 'macOS',   icon: 'command',  note: 'macOS 12+ · Intel & Apple Silicon',  primary: false },
  { os: 'Linux',   icon: 'terminal', note: '.AppImage · Ubuntu 22.04+',          primary: false },
];

const STEPS = [
  { icon: 'download',   title: 'Скачайте трекер',   desc: 'Выберите вашу платформу и установите приложение.' },
  { icon: 'gamepad-2',  title: 'Запустите игру',    desc: 'Включите telemetry-плагин в ETS2 или ATS — трекер подхватит его сам.' },
  { icon: 'radio',      title: 'Выходите в рейс',   desc: 'Рейсы, конвои и доход синхронизируются с панелью компании в реальном времени.' },
];

function Nav() {
  const navigate = useNavigate();
  useLucide([]);
  return (
    <header style={{ position: 'sticky', top: 0, zIndex: 100, background: 'rgba(14,17,22,0.92)', backdropFilter: 'blur(12px)', borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
      <div style={{ maxWidth: 1140, margin: '0 auto', padding: '0 32px', display: 'flex', alignItems: 'center', height: 64, gap: 32 }}>
        <Link to="/" style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 20, textDecoration: 'none', letterSpacing: '-0.01em' }}>
          <span style={{ color: '#fff' }}>Truck</span><span style={{ color: 'var(--orange-500)' }}>Drive</span>
        </Link>
        <nav style={{ display: 'flex', gap: 4 }}>
          {[['/', 'Главная'], ['/download', 'Скачать'], ['/faq', 'FAQ']].map(([to, label]) => (
            <Link key={to} to={to} style={{ padding: '6px 12px', borderRadius: 'var(--radius-md)', fontSize: 14, fontWeight: 600, color: 'rgba(255,255,255,0.65)', textDecoration: 'none' }}>
              {label}
            </Link>
          ))}
        </nav>
        <div style={{ marginLeft: 'auto', display: 'flex', gap: 10 }}>
          <Button variant="secondary" size="sm" style={{ background: 'transparent', color: '#fff', borderColor: 'rgba(255,255,255,0.18)' }} onClick={() => navigate('/login')}>Войти</Button>
          <Button variant="primary" size="sm" onClick={() => navigate('/register')}>Создать ВТК</Button>
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer style={{ background: 'var(--ink-900)', borderTop: '1px solid rgba(255,255,255,0.06)', padding: '48px 0 32px' }}>
      <div style={{ maxWidth: 1140, margin: '0 auto', padding: '0 32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
        <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 18 }}>
          <span style={{ color: '#fff' }}>Truck</span><span style={{ color: 'var(--orange-500)' }}>Drive</span>
        </span>
        <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.35)' }}>© 2026 TruckDrive. Не аффилирован с SCS Software.</span>
      </div>
    </footer>
  );
}

export default function DownloadPage() {
  useEffect(() => { document.title = 'Скачать трекер — TruckDrive'; }, []);
  useLucide([]);

  return (
    <div style={{ fontFamily: 'var(--font-sans)', background: 'var(--bg-page)', minHeight: '100svh' }}>
      <Nav />

      {/* Hero */}
      <section style={{ position: 'relative', background: 'var(--ink-900)', overflow: 'hidden' }}>
        <div style={{ height: 6, background: 'repeating-linear-gradient(135deg,#0E1116 0 16px,var(--orange-500) 16px 32px)' }} />
        <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', backgroundImage: 'radial-gradient(800px 360px at 82% -10%,rgba(255,107,26,0.20),transparent 60%),linear-gradient(to bottom,transparent 70%,var(--ink-900))' }} />
        <div style={{ maxWidth: 760, margin: '0 auto', padding: '64px 32px 72px', position: 'relative', zIndex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 12, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.5)' }}>
              <Ic n="app-window-mac" s={14} c="var(--orange-400)" /> Трекер TruckDrive
            </span>
            <Badge tone="success" dot size="sm">v3.4.2</Badge>
          </div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 52, lineHeight: 1.03, letterSpacing: '-0.02em', color: '#fff', margin: '0 0 18px' }}>
            Скачай трекер и <span style={{ color: 'var(--orange-500)' }}>синхронизируй</span> рейсы
          </h1>
          <p style={{ fontSize: 18, color: 'rgba(255,255,255,0.55)', lineHeight: 1.55, margin: '0 0 30px', maxWidth: 540 }}>
            Лёгкое приложение связывает ETS2 и ATS с панелью компании: пробег, доход, конвои и телеметрия — автоматически.
          </p>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            {PLATFORMS.map(p => (
              <Button key={p.os} variant={p.primary ? 'primary' : 'secondary'} size="lg" iconLeft={<Ic n={p.icon} s={19} />}
                style={!p.primary ? { background: 'transparent', color: '#fff', borderColor: 'rgba(255,255,255,0.2)' } : undefined}>
                {p.os}
              </Button>
            ))}
          </div>
          <div style={{ display: 'flex', gap: 20, marginTop: 22, color: 'rgba(255,255,255,0.45)', fontSize: 13.5, flexWrap: 'wrap' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}><Ic n="download" s={15} c="var(--orange-400)" /> 142 380 установок</span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}><Ic n="activity" s={15} c="var(--orange-400)" /> 6 420 сейчас онлайн</span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}><Ic n="shield-check" s={15} c="var(--orange-400)" /> Без рекламы</span>
          </div>
        </div>
      </section>

      {/* Platform strip */}
      <section style={{ background: 'var(--ink-800)', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <div style={{ maxWidth: 1140, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 24, padding: '22px 32px' }}>
          {PLATFORMS.map(p => (
            <div key={p.os} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <Ic n={p.icon} s={18} c="var(--orange-400)" />
              <div>
                <div style={{ color: '#fff', fontWeight: 700, fontSize: 14 }}>{p.os}</div>
                <div style={{ color: 'rgba(255,255,255,0.45)', fontSize: 12 }}>{p.note}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section style={{ padding: '72px 0' }}>
        <div style={{ maxWidth: 1140, margin: '0 auto', padding: '0 32px' }}>
          <div style={{ textAlign: 'center', marginBottom: 44 }}>
            <span style={{ fontSize: 11.5, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--orange-500)' }}>Установка</span>
            <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 36, letterSpacing: '-0.02em', color: 'var(--text-strong)', margin: '12px 0 0' }}>
              Три шага до синхронизации
            </h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 24 }}>
            {STEPS.map((s, i) => (
              <div key={s.title} style={{ background: 'var(--surface-card)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-subtle)', boxShadow: 'var(--shadow-sm)', padding: 24 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
                  <span style={{ width: 44, height: 44, borderRadius: 'var(--radius-md)', background: 'rgba(255,107,26,0.1)', display: 'grid', placeItems: 'center' }}>
                    <Ic n={s.icon} s={22} c="var(--orange-700)" />
                  </span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: 22, color: 'var(--orange-200)' }}>0{i + 1}</span>
                </div>
                <h3 style={{ fontSize: 18, fontWeight: 700, color: 'var(--text-strong)', margin: '0 0 6px' }}>{s.title}</h3>
                <p style={{ fontSize: 14.5, lineHeight: 1.55, color: 'var(--text-muted)', margin: 0 }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
