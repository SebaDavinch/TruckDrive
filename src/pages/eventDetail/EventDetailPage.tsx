import { useContext, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { PageTitleContext } from '../../components/layout/AppShell';
import { Card }     from '../../components/ds/Card';
import { Badge }    from '../../components/ds/Badge';
import { Button }   from '../../components/ds/Button';
import { Avatar }   from '../../components/ds/Avatar';
import { Progress } from '../../components/ds/Progress';
import { Stat }     from '../../components/ds/Stat';
import { Ic, useLucide } from '../../components/ds/Ic';

const EVENT = {
  id: 'evt-09',
  title: 'Большой летний конвой',
  type: 'convoy',
  typeTone: 'accent' as const,
  typeLabel: 'Конвой',
  host: 'EuroТранс Логистик',
  from: 'Berlin', fromCode: 'de',
  to: 'Stockholm', toCode: 'se',
  km: 1380,
  date: '12 июля · 19:00',
  participants: 142,
  slots: 200,
  status: 'soon' as 'soon' | 'open',
  isPlatform: false,
};

const PARTICIPANTS = [
  { name: 'Иван Петров',  vtc: 'EuroТранс Логистик',  status: 'driving' },
  { name: 'Анна Лис',     vtc: 'NordLine Logistics',   status: 'online'  },
  { name: 'mShadow',      vtc: 'Route 66 Freight',     status: 'online'  },
  { name: 'Олег Гром',    vtc: 'EuroТранс Логистик',   status: 'offline' },
  { name: 'SpeedDemon',   vtc: 'Iberia Express',        status: 'online'  },
  { name: 'GhostHauler',  vtc: 'Baltic Haul Co',        status: 'offline' },
];

const RULES = [
  ['gauge',  'Ограничение скорости 90 км/ч в колонне'],
  ['users',  'Держите дистанцию 50 м до впереди идущего'],
  ['radio',  'Голосовая связь в Discord обязательна'],
  ['ban',    'Таран и блокировка — мгновенный кик'],
];

const ROUTE = [
  { city: 'Berlin',     code: 'de', label: 'Старт' },
  { city: 'Kopenhagen', code: 'dk', label: 'Чекпойнт' },
  { city: 'Stockholm',  code: 'se', label: 'Финиш' },
];

export default function EventDetailPage() {
  const setTitle = useContext(PageTitleContext);
  const navigate = useNavigate();
  const { id: _id } = useParams();
  useEffect(() => setTitle(EVENT.title, `${EVENT.from} → ${EVENT.to}`), [setTitle]);
  useLucide([]);

  const pct = Math.round(EVENT.participants / EVENT.slots * 100);

  return (
    <div style={{ maxWidth: 1100 }}>
      <button onClick={() => navigate('/events')} style={{ display: 'inline-flex', alignItems: 'center', gap: 7, background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', fontFamily: 'var(--font-sans)', fontWeight: 600, fontSize: 14, padding: 0, marginBottom: 16 }}>
        <Ic n="arrow-left" s={16} /> К порталу мероприятий
      </button>

      {/* Hero */}
      <div style={{ position: 'relative', borderRadius: 'var(--radius-lg)', overflow: 'hidden', background: 'var(--ink-900)', backgroundImage: 'radial-gradient(700px 320px at 82% -20%, rgba(255,107,26,0.26), transparent 60%)', padding: 32, marginBottom: 16 }}>
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 6, background: 'repeating-linear-gradient(135deg,#0E1116 0 14px,var(--orange-500) 14px 28px)' }} />
        <div style={{ display: 'flex', alignItems: 'center', gap: 9, marginTop: 6, marginBottom: 14 }}>
          <Badge tone={EVENT.typeTone}>{EVENT.typeLabel}</Badge>
          {EVENT.isPlatform
            ? <Badge tone="danger" dot>СОБЫТИЕ ПЛАТФОРМЫ</Badge>
            : <Badge tone="neutral">Событие компании</Badge>}
          {EVENT.status === 'soon' && <Badge tone="warning">Скоро</Badge>}
        </div>
        <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 38, color: '#fff', margin: '0 0 18px', letterSpacing: '-0.02em', lineHeight: 1.05, maxWidth: 640 }}>{EVENT.title}</h1>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' as const }}>
          {[{ city: EVENT.from, code: EVENT.fromCode }, null, { city: EVENT.to, code: EVENT.toCode }].map((item, _i) =>
            item === null
              ? <div key="sep" style={{ flex: '0 1 120px', height: 2, background: 'linear-gradient(90deg,var(--orange-500),transparent)', position: 'relative' }}>
                  <Ic n="truck" s={18} c="var(--orange-400)" />
                </div>
              : <div key={item.city} style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
                  <img src={`https://flagcdn.com/w40/${item.code}.png`} alt="" style={{ width: 30, height: 22, borderRadius: 3, boxShadow: '0 0 0 1px rgba(255,255,255,0.15)' }} />
                  <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 20, color: '#fff' }}>{item.city}</span>
                </div>
          )}
          <span style={{ marginLeft: 8, fontFamily: 'var(--font-mono)', fontSize: 14, color: 'rgba(255,255,255,0.4)' }}>{EVENT.km} км</span>
        </div>
      </div>

      {/* Body */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 16 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {/* Quick stats */}
          <Card padding="lg">
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16 }}>
              <Stat label="Дата и время" value={EVENT.date} size="sm" icon={<Ic n="calendar-clock" s={14} />} />
              <Stat label="Дистанция" value={EVENT.km} unit="км" size="sm" icon={<Ic n="route" s={14} />} />
              <Stat label="Участников" value={EVENT.participants.toLocaleString('ru')} size="sm" icon={<Ic n="users" s={14} />} />
              <Stat label="Организатор" value={EVENT.host} size="sm" icon={<Ic n="megaphone" s={14} />} />
            </div>
          </Card>

          {/* About */}
          <Card title="Об этом событии" icon={<Ic n="info" s={17} />}>
            <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.65, color: 'var(--text-body)' }}>
              Присоединяйтесь к колонне дальнобойщиков на маршруте {EVENT.from} → {EVENT.to}. Сбор за 30 минут до старта на стоянке отправления. Колонна идёт единым темпом, с остановками на заправках. Это отличный шанс прокатиться с сообществом, сделать красивые скриншоты и заработать очки в сезонный зачёт компании.
            </p>
          </Card>

          {/* Rules */}
          <Card title="Правила участия" icon={<Ic n="shield-check" s={17} />}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {RULES.map(([ic, txt]) => (
                <div key={txt} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <span style={{ width: 32, height: 32, borderRadius: 'var(--radius-md)', background: 'var(--ink-50)', display: 'grid', placeItems: 'center', flexShrink: 0 }}>
                    <Ic n={ic} s={16} c="var(--accent)" />
                  </span>
                  <span style={{ fontSize: 14, color: 'var(--text-body)' }}>{txt}</span>
                </div>
              ))}
            </div>
          </Card>

          {/* Participants */}
          <Card title="Участники" icon={<Ic n="users" s={17} />} action={<Badge tone="neutral" size="sm">{EVENT.participants.toLocaleString('ru')}</Badge>}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: 10 }}>
              {PARTICIPANTS.map(p => (
                <div key={p.name} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: 8, borderRadius: 'var(--radius-md)', background: 'var(--ink-50)' }}>
                  <Avatar name={p.name} size="sm" status={p.status as any} />
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--text-strong)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{p.name}</div>
                    <div style={{ fontSize: 11.5, color: 'var(--text-faint)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{p.vtc}</div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Right rail */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {/* Join card */}
          <Card padding="lg">
            <div style={{ marginBottom: 16 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 6 }}>
                <span style={{ color: 'var(--text-muted)' }}>Записалось</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--text-strong)' }}>{EVENT.participants.toLocaleString('ru')} / {EVENT.slots.toLocaleString('ru')}</span>
              </div>
              <Progress value={EVENT.participants} max={EVENT.slots} tone="accent" />
              <div style={{ fontSize: 11.5, color: 'var(--text-faint)', marginTop: 6 }}>{pct}% мест занято</div>
            </div>
            {EVENT.status === 'soon'
              ? <Button variant="secondary" size="lg" fullWidth iconLeft={<Ic n="bell" s={18} />}>Напомнить о старте</Button>
              : <Button variant="primary" size="lg" fullWidth iconLeft={<Ic n="check" s={18} />}>Участвовать</Button>}
            <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
              <Button variant="secondary" fullWidth iconLeft={<Ic n="calendar-plus" s={16} />}>В календарь</Button>
              <Button variant="secondary" iconLeft={<Ic n="share-2" s={16} />}>Поделиться</Button>
            </div>
          </Card>

          {/* Route card */}
          <Card title="Маршрут" icon={<Ic n="map" s={17} />}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
              {ROUTE.map((stop, i) => (
                <div key={stop.city} style={{ display: 'flex', gap: 12 }}>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <span style={{ width: 12, height: 12, borderRadius: '50%', background: i === 0 ? 'var(--green-500)' : i === ROUTE.length - 1 ? 'var(--orange-500)' : 'var(--ink-300)', border: '2px solid var(--surface-card)', boxShadow: `0 0 0 1.5px ${i === 0 ? 'var(--green-500)' : i === ROUTE.length - 1 ? 'var(--orange-500)' : 'var(--ink-300)'}`, marginTop: 4 }} />
                    {i < ROUTE.length - 1 && <span style={{ width: 2, flex: 1, minHeight: 26, background: 'var(--border-subtle)' }} />}
                  </div>
                  <div style={{ paddingBottom: 14 }}>
                    <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.05em', textTransform: 'uppercase' as const, color: 'var(--text-faint)' }}>{stop.label}</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginTop: 3 }}>
                      <img src={`https://flagcdn.com/w20/${stop.code}.png`} alt="" style={{ width: 20, height: 15, borderRadius: 2 }} />
                      <span style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-strong)' }}>{stop.city}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
