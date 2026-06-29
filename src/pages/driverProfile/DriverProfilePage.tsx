import { useContext, useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { PageTitleContext } from '../../components/layout/AppShell';
import { Card }     from '../../components/ds/Card';
import { Badge }    from '../../components/ds/Badge';
import { Button }   from '../../components/ds/Button';
import { Avatar }   from '../../components/ds/Avatar';
import { Progress } from '../../components/ds/Progress';
import { Tabs }     from '../../components/ds/Tabs';
import { Ic, useLucide } from '../../components/ds/Ic';

const DRIVER = {
  nick: 'IronHauler', name: 'Иван Петров', country: 'ru',
  vtc: { name: 'EuroТранс Логистик', tag: 'ETX', color: '#E8A317' },
  role: 'Старший водитель', rank: 5, league: 'Бриллиант',
  status: 'driving' as 'online' | 'driving' | 'offline',
  stats: { km: 218400, jobs: 1090, rep: 4.8, convoys: 47, seasons: 3 },
  ets2: { km: 148200, jobs: 741, income: '€382К' },
  ats:  { km: 70200,  jobs: 349, income: '€198К' },
  bio: 'Дальнобой по всей Европе и западным штатам. Специализация: ADR класс 3, хрупкий и ценный груз. В ВТК с 2023 года, участник 40+ конвоев.',
  joined: 'Март 2023',
  skills: [
    { id: 'long_distance', label: 'Дальние расстояния', level: 6, max: 6, color: '#2A6FDB', icon: 'route' },
    { id: 'high_value',    label: 'Ценный груз',        level: 5, max: 6, color: '#E8A317', icon: 'gem' },
    { id: 'fragile',       label: 'Хрупкий груз',       level: 4, max: 6, color: '#8A4FD8', icon: 'package' },
    { id: 'adr',           label: 'ADR',                 level: 3, max: 6, color: '#D4213D', icon: 'flame' },
    { id: 'eco_driving',   label: 'Эко-вождение',        level: 5, max: 6, color: '#1F8A5B', icon: 'leaf' },
  ],
  badges: [
    { name: 'Топ-15 сезона',   icon: 'trophy',       color: '#E8A317' },
    { name: '1M км',           icon: 'route',         color: '#2A6FDB' },
    { name: 'ADR Certified',   icon: 'flame',         color: '#D4213D' },
    { name: '0 штрафов ×50',   icon: 'shield-check',  color: '#1F8A5B' },
    { name: 'Ветеран конвоев', icon: 'radio',         color: '#8A4FD8' },
  ],
  trucks: [
    { brand: 'Volvo',     model: 'FH16 750', km: 148200, cond: 92, color: '#E8A317', game: 'ETS2' },
    { brand: 'Peterbilt', model: '579',       km: 70200,  cond: 87, color: '#2A6FDB', game: 'ATS'  },
  ],
  recentJobs: [
    { from: 'Berlin',    to: 'Warszawa',  cargo: 'Дизтопливо (ADR)', km: 412,  pay: '€2 480', date: 'Сегодня 09:12' },
    { from: 'Hamburg',   to: 'Stockholm', cargo: 'Электроника',       km: 1040, pay: '€6 240', date: 'Вчера 22:40'   },
    { from: 'Paris',     to: 'Lyon',      cargo: 'Хрупкий груз',      km: 465,  pay: '€3 100', date: '21 июн'        },
    { from: 'München',   to: 'Wien',      cargo: 'Спецтранспорт',     km: 440,  pay: '€5 720', date: '20 июн'        },
  ],
};

const STATUS_TONE: Record<string, 'success' | 'accent' | 'neutral'> = { online: 'success', driving: 'accent', offline: 'neutral' };
const STATUS_LABEL: Record<string, string> = { online: 'Онлайн', driving: 'В рейсе', offline: 'Офлайн' };
const LEAGUE_COLOR: Record<string, string> = { 'Бриллиант': '#60A5FA', 'Платина': '#A78BFA', 'Золото': '#E8A317' };

const TABS = ['Профиль', 'Статистика', 'Навыки', 'Грузовики', 'Значки', 'История'];

export default function DriverProfilePage() {
  const setTitle = useContext(PageTitleContext);
  const navigate = useNavigate();
  const { id: _id } = useParams();
  useEffect(() => setTitle('Профиль водителя', DRIVER.nick), [setTitle]);
  const [tab, setTab] = useState(0);
  useLucide([tab]);

  const d = DRIVER;
  const lc = LEAGUE_COLOR[d.league] || 'var(--text-muted)';
  const stTone = STATUS_TONE[d.status];
  const stLabel = STATUS_LABEL[d.status];

  return (
    <div style={{ maxWidth: 1100 }}>
      <button onClick={() => navigate(-1)} style={{ display: 'inline-flex', alignItems: 'center', gap: 7, background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', fontFamily: 'var(--font-sans)', fontWeight: 600, fontSize: 14, padding: 0, marginBottom: 16 }}>
        <Ic n="arrow-left" s={16} /> Назад
      </button>

      {/* Hero banner */}
      <div style={{ borderRadius: 'var(--radius-lg)', overflow: 'hidden', border: '1px solid var(--border-subtle)', background: 'var(--surface-card)', marginBottom: 16 }}>
        <div style={{ position: 'relative', height: 160, background: 'var(--ink-900)', backgroundImage: 'radial-gradient(600px 200px at 80% -20%, rgba(255,107,26,0.25), transparent 60%)' }}>
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 5, background: 'repeating-linear-gradient(135deg,#0E1116 0 12px,var(--orange-500) 12px 24px)' }} />
          <div style={{ position: 'absolute', left: 24, bottom: -36 }}>
            <div style={{ width: 88, height: 88, borderRadius: '50%', overflow: 'hidden', boxShadow: '0 0 0 4px var(--surface-card)' }}>
              <Avatar name={d.name} size="xl" />
            </div>
          </div>
        </div>
        <div style={{ padding: '46px 24px 20px' }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap' as const, gap: 12 }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' as const }}>
                <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 26, color: 'var(--text-strong)', margin: 0 }}>{d.nick}</h1>
                <Badge tone={stTone} dot size="sm">{stLabel}</Badge>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text-faint)' }}>#{d.rank}</span>
              </div>
              <div style={{ fontSize: 14, color: 'var(--text-muted)', marginTop: 4 }}>{d.name} · {d.role}</div>
              <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
                <span style={{ fontWeight: 700, fontSize: 13, color: d.vtc.color, background: d.vtc.color + '18', padding: '3px 10px', borderRadius: 'var(--radius-pill)', border: `1.5px solid ${d.vtc.color}` }}>[{d.vtc.tag}] {d.vtc.name}</span>
                <span style={{ fontSize: 12.5, fontWeight: 700, padding: '3px 10px', borderRadius: 'var(--radius-pill)', background: lc + '22', color: lc, border: `1.5px solid ${lc}` }}>{d.league}</span>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <Button variant="secondary" size="sm" iconLeft={<Ic n="radio" s={14} />}>Пригласить в конвой</Button>
              <Button variant="ghost" size="sm" iconLeft={<Ic n="message-square" s={14} />}>Сообщение</Button>
            </div>
          </div>
        </div>
      </div>

      {/* Stats strip */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', gap: 12, marginBottom: 16 }}>
        {[['route',`${Math.round(d.stats.km/1000)}к`,'км','Пробег'],['package',String(d.stats.jobs),'','Рейсов'],['star',String(d.stats.rep),'/ 5','Репутация'],['radio',String(d.stats.convoys),'','Конвоев'],['layers',String(d.stats.seasons),'','Сезонов']].map(([ic,v,u,l]) => (
          <Card key={l as string} padding="lg">
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
              <Ic n={ic as string} s={14} c="var(--accent)" />
              <span style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>{l as string}</span>
            </div>
            <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: 20, color: 'var(--text-strong)' }}>{v as string}{u ? <span style={{ fontSize: 12, color: 'var(--text-muted)', marginLeft: 3 }}>{u as string}</span> : null}</div>
          </Card>
        ))}
      </div>

      {/* Tabs */}
      <div style={{ marginBottom: 16 }}><Tabs tabs={TABS} active={tab} onChange={setTab} /></div>

      {/* Profile */}
      {tab === 0 && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
          <Card title="О водителе" icon={<Ic n="user" s={16} />}>
            <p style={{ fontSize: 14, lineHeight: 1.65, color: 'var(--text-body)', margin: '0 0 18px' }}>{d.bio}</p>
            {[['calendar','На платформе с',d.joined],['trophy','Лига',d.league],['radio','Конвоев',String(d.stats.convoys)],['layers','Сезонов',String(d.stats.seasons)]].map(([ic,l,v],i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 0', borderTop: i ? '1px solid var(--border-subtle)' : 'none' }}>
                <span style={{ width: 28, height: 28, borderRadius: 'var(--radius-sm)', background: 'var(--ink-50)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}><Ic n={ic as string} s={14} c="var(--accent)" /></span>
                <span style={{ fontSize: 13, color: 'var(--text-muted)', flex: '0 0 130px' }}>{l as string}</span>
                <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-strong)' }}>{v as string}</span>
              </div>
            ))}
          </Card>
          <Card title="Значки" icon={<Ic n="award" s={16} />} subtitle={`${d.badges.length} получено`}>
            <div style={{ display: 'flex', flexWrap: 'wrap' as const, gap: 14 }}>
              {d.badges.map(b => (
                <div key={b.name} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, width: 80 }}>
                  <div style={{ width: 56, height: 56, borderRadius: 'var(--radius-lg)', background: b.color + '22', border: `2px solid ${b.color}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Ic n={b.icon} s={24} c={b.color} />
                  </div>
                  <span style={{ fontSize: 11, fontWeight: 600, textAlign: 'center' as const, color: 'var(--text-body)', lineHeight: 1.3 }}>{b.name}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}

      {/* Stats */}
      {tab === 1 && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
          {[{ game: 'ETS2', color: 'var(--blue-500)', bg: 'EU', data: d.ets2 }, { game: 'ATS', color: 'var(--amber-500)', bg: 'US', data: d.ats }].map(g => (
            <Card key={g.game} padding="lg">
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
                <span style={{ width: 38, height: 38, borderRadius: 'var(--radius-md)', background: g.color, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 11 }}>{g.bg}</span>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 17, color: 'var(--text-strong)' }}>{g.game}</div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                {[['Пробег',`${Math.round(g.data.km/1000)}к км`],['Рейсов',String(g.data.jobs)],['Доход',g.data.income]].map(([l,v]) => (
                  <div key={l}>
                    <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 3 }}>{l}</div>
                    <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: 18, color: 'var(--text-strong)' }}>{v}</div>
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Skills */}
      {tab === 2 && (
        <Card title="Навыки водителя" icon={<Ic n="zap" s={16} />}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {d.skills.map(s => (
              <div key={s.id} style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <span style={{ width: 28, height: 28, borderRadius: 'var(--radius-sm)', background: s.color + '22', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Ic n={s.icon} s={14} c={s.color} />
                </span>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
                    <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-strong)' }}>{s.label}</span>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: s.color, fontWeight: 700 }}>{s.level} / {s.max}</span>
                  </div>
                  <Progress value={Math.round(s.level / s.max * 100)} max={100} tone="accent" />
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Trucks */}
      {tab === 3 && (
        <Card title="Грузовики" icon={<Ic n="truck" s={16} />}>
          {d.trucks.map((tr, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '14px 0', borderTop: i ? '1px solid var(--border-subtle)' : 'none' }}>
              <div style={{ width: 52, height: 52, borderRadius: 'var(--radius-md)', background: tr.color + '22', border: `2px solid ${tr.color}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Ic n="truck" s={24} c={tr.color} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, fontSize: 15, color: 'var(--text-strong)' }}>{tr.brand} {tr.model}</div>
                <div style={{ fontSize: 12.5, color: 'var(--text-muted)', marginTop: 2 }}>{Math.round(tr.km / 1000)}к км · <Badge tone={tr.game === 'ETS2' ? 'info' : 'warning'} size="sm">{tr.game}</Badge></div>
              </div>
              <div style={{ textAlign: 'right', flexShrink: 0 }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: tr.cond > 80 ? 'var(--green-600)' : 'var(--amber-600)' }}>{tr.cond}%</div>
              </div>
            </div>
          ))}
        </Card>
      )}

      {/* Badges */}
      {tab === 4 && (
        <Card title="Значки" icon={<Ic n="award" s={16} />} subtitle={`${d.badges.length} получено`}>
          <div style={{ display: 'flex', flexWrap: 'wrap' as const, gap: 16 }}>
            {d.badges.map(b => (
              <div key={b.name} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, width: 96 }}>
                <div style={{ width: 64, height: 64, borderRadius: 'var(--radius-lg)', background: b.color + '22', border: `2px solid ${b.color}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Ic n={b.icon} s={28} c={b.color} />
                </div>
                <span style={{ fontSize: 11.5, fontWeight: 600, textAlign: 'center' as const, color: 'var(--text-body)', lineHeight: 1.3 }}>{b.name}</span>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* History */}
      {tab === 5 && (
        <Card title="История рейсов" padding="none" action={<Button variant="ghost" size="sm">Все рейсы</Button>}>
          {d.recentJobs.map((j, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '12px 18px', borderTop: i ? '1px solid var(--border-subtle)' : 'none' }}>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: 13, color: 'var(--text-strong)' }}>{j.from}</span>
                  <Ic n="arrow-right" s={13} c="var(--text-faint)" />
                  <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: 13, color: 'var(--text-strong)' }}>{j.to}</span>
                </div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>{j.cargo}</div>
              </div>
              <div style={{ textAlign: 'right', flexShrink: 0 }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 13, fontWeight: 700, color: 'var(--green-600)' }}>{j.pay}</div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-faint)', marginTop: 2 }}>{j.km} км</div>
              </div>
              <div style={{ textAlign: 'right', flexShrink: 0, width: 90 }}>
                <div style={{ fontSize: 11.5, color: 'var(--text-faint)' }}>{j.date}</div>
              </div>
            </div>
          ))}
        </Card>
      )}
    </div>
  );
}
