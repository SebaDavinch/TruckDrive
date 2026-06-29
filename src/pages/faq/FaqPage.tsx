import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Badge }  from '../../components/ds/Badge';
import { Button } from '../../components/ds/Button';
import { Ic, useLucide } from '../../components/ds/Ic';

interface FaqEntry { id: number; q: string; a: string; cat: string; }
const FAQ: FaqEntry[] = [
  { id: 1,  q: 'Как создать ВТК?',                     a: 'Зарегистрируйтесь, перейдите в «Создать ВТК» и пройдите 3 шага мастера. Название, тег, игра и регион — всё что нужно.',                                  cat: 'Начало работы' },
  { id: 2,  q: 'Это бесплатно?',                        a: 'Да, TruckDrive полностью бесплатен для игроков и компаний. Планируется premium-тариф для крупных ВТК с расширенной аналитикой.',                          cat: 'Начало работы' },
  { id: 3,  q: 'Нужен ли Steam?',                       a: 'Да — привязка Steam обязательна для верификации аккаунта и корректной работы трекера.',                                                                    cat: 'Начало работы' },
  { id: 4,  q: 'Какие DLC нужны для конвоев?',          a: 'Зависит от маршрута. Перед вступлением в конвой платформа показывает полный список требований и сравнивает с вашей библиотекой.',                         cat: 'Конвои' },
  { id: 5,  q: 'Что такое «Живой конвой»?',             a: 'Страница конвоя с картой в реальном времени: позиции грузовиков, скорость, топливо. Данные поступают через трекер.',                                      cat: 'Конвои' },
  { id: 6,  q: 'Сколько человек может быть в конвое?',  a: 'По умолчанию до 40 машин. Для платформенных ивентов лимит поднимается до 500.',                                                                           cat: 'Конвои' },
  { id: 7,  q: 'Как подключить трекер?',                a: 'Скачайте трекер на странице /download, запустите, войдите в аккаунт TruckDrive. Телеметрия из игры синхронизируется автоматически.',                      cat: 'Трекер' },
  { id: 8,  q: 'Трекер работает на Mac и Linux?',       a: 'В бете — да. Версия 3.5.0 (Electron) поддерживает macOS 12+ и Ubuntu 22.04+. Windows — основная платформа с полной поддержкой.',                        cat: 'Трекер' },
  { id: 9,  q: 'Насколько точна телеметрия?',           a: 'Трекер использует официальный SCS Telemetry SDK. Данные отправляются каждые 250 мс. Без читов и без влияния на производительность игры.',                 cat: 'Трекер' },
  { id: 10, q: 'Как устроены лиги и сезоны?',           a: 'Лиги рассчитываются по суммарному пробегу компании за сезон (3 месяца). Бронза → Серебро → Золото → Платина → Бриллиант.',                             cat: 'Рейтинги' },
  { id: 11, q: 'Учитывается ли ATS в рейтинге ETS2?',  a: 'Нет — пробег по играм считается раздельно. В общем рейтинге компании суммируется пробег по всем играм.',                                                  cat: 'Рейтинги' },
];

const CATS = Array.from(new Set(FAQ.map(f => f.cat)));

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
            <Link key={to} to={to} style={{ padding: '6px 12px', borderRadius: 'var(--radius-md)', fontSize: 14, fontWeight: 600, color: 'rgba(255,255,255,0.65)', textDecoration: 'none' }}>{label}</Link>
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

function Item({ f, open, onToggle }: { f: FaqEntry; open: boolean; onToggle: () => void }) {
  return (
    <div style={{ borderBottom: '1px solid var(--border-subtle)' }}>
      <button
        onClick={onToggle}
        style={{ display: 'flex', alignItems: 'center', gap: 16, width: '100%', textAlign: 'left', background: 'transparent', border: 'none', cursor: 'pointer', padding: '20px 4px' }}
      >
        <span style={{ flex: 1, fontSize: 17, fontWeight: 700, color: 'var(--text-strong)' }}>{f.q}</span>
        <span style={{ flexShrink: 0, width: 30, height: 30, borderRadius: '50%', background: open ? 'var(--orange-500)' : 'var(--ink-100)', color: open ? '#fff' : 'var(--text-muted)', display: 'grid', placeItems: 'center' }}>
          <Ic n={open ? 'minus' : 'plus'} s={17} />
        </span>
      </button>
      {open && <p style={{ margin: '0 50px 22px 4px', fontSize: 15, lineHeight: 1.6, color: 'var(--text-muted)' }}>{f.a}</p>}
    </div>
  );
}

export default function FaqPage() {
  useEffect(() => { document.title = 'FAQ — TruckDrive'; }, []);
  useLucide([]);
  const [openId, setOpenId] = useState<number | null>(FAQ[0].id);

  return (
    <div style={{ fontFamily: 'var(--font-sans)', background: 'var(--bg-page)', minHeight: '100svh' }}>
      <Nav />

      {/* Header */}
      <section style={{ background: 'var(--ink-900)', backgroundImage: 'radial-gradient(800px 320px at 80% -20%,rgba(255,107,26,0.16),transparent 60%)', padding: '64px 0 56px' }}>
        <div style={{ maxWidth: 1140, margin: '0 auto', padding: '0 32px', textAlign: 'center' }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 11.5, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.45)', marginBottom: 16 }}>
            <Ic n="circle-help" s={14} c="var(--orange-400)" /> Поддержка
          </span>
          <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 48, letterSpacing: '-0.02em', color: '#fff', margin: '0 0 12px' }}>Частые вопросы</h1>
          <p style={{ fontSize: 17, color: 'rgba(255,255,255,0.5)', margin: '0 auto', maxWidth: 520, lineHeight: 1.55 }}>
            Всё о создании ВТК, трекере, найме и конвоях. Не нашли ответ — напишите в Discord.
          </p>
        </div>
      </section>

      {/* Body */}
      <section style={{ padding: '56px 0 80px' }}>
        <div style={{ maxWidth: 820, margin: '0 auto', padding: '0 32px' }}>
          {CATS.map(cat => {
            const items = FAQ.filter(f => f.cat === cat);
            return (
              <div key={cat} style={{ marginBottom: 36 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                  <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 22, color: 'var(--text-strong)', margin: 0 }}>{cat}</h2>
                  <Badge tone="neutral" size="sm">{items.length}</Badge>
                </div>
                <div style={{ background: 'var(--surface-card)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-subtle)', boxShadow: 'var(--shadow-sm)', padding: '0 20px' }}>
                  {items.map(f => (
                    <Item key={f.id} f={f} open={openId === f.id} onToggle={() => setOpenId(openId === f.id ? null : f.id)} />
                  ))}
                </div>
              </div>
            );
          })}

          {/* Discord CTA */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '22px 24px', borderRadius: 'var(--radius-lg)', background: 'var(--ink-900)', color: '#fff', marginTop: 12 }}>
            <span style={{ width: 46, height: 46, borderRadius: 'var(--radius-md)', background: 'var(--orange-500)', display: 'grid', placeItems: 'center', flexShrink: 0 }}>
              <Ic n="message-circle" s={22} c="#fff" />
            </span>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 700, fontSize: 17 }}>Остались вопросы?</div>
              <div style={{ color: 'rgba(255,255,255,0.45)', fontSize: 14, marginTop: 2 }}>Сообщество и поддержка в нашем Discord — отвечаем быстро.</div>
            </div>
            <a href="#" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'var(--orange-500)', color: '#fff', fontWeight: 700, fontSize: 14, padding: '11px 18px', borderRadius: 'var(--radius-md)', textDecoration: 'none', boxShadow: 'var(--shadow-accent)' }}>
              <Ic n="arrow-right" s={16} /> Открыть Discord
            </a>
          </div>
        </div>
      </section>

      <footer style={{ background: 'var(--ink-900)', borderTop: '1px solid rgba(255,255,255,0.06)', padding: '32px' }}>
        <div style={{ maxWidth: 1140, margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 18 }}>
            <span style={{ color: '#fff' }}>Truck</span><span style={{ color: 'var(--orange-500)' }}>Drive</span>
          </span>
          <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.35)' }}>© 2026 TruckDrive. Не аффилирован с SCS Software.</span>
        </div>
      </footer>
    </div>
  );
}
