import { useContext, useEffect, useState } from 'react';
import { PageTitleContext } from '../../components/layout/AppShell';
import { Card }   from '../../components/ds/Card';
import { Badge }  from '../../components/ds/Badge';
import { Avatar } from '../../components/ds/Avatar';
import { Button } from '../../components/ds/Button';
import { Tag }    from '../../components/ds/Tag';
import { Tabs }   from '../../components/ds/Tabs';
import { Ic, useLucide } from '../../components/ds/Ic';

interface Event {
  id: number;
  title: string;
  game: 'ETS2' | 'ATS' | 'ETS2+ATS';
  kind: 'convoy' | 'race' | 'meetup' | 'charity';
  date: string;
  from: [string, string]; // [city, country_code]
  to:   [string, string];
  km: number;
  organizer: string;
  slots: number;
  taken: number;
  featured?: boolean;
}

const EVENTS: Event[] = [
  { id: 1, title: 'Берлин — Осло: Скандинавский марш',   game: 'ETS2',     kind: 'convoy',  date: '28 июн 2026, 20:00', from: ['Берлин','de'],  to: ['Осло','no'],    km: 1160, organizer: 'mShadow',       slots: 80,  taken: 61, featured: true },
  { id: 2, title: 'Los Angeles — Las Vegas Sprint',        game: 'ATS',      kind: 'race',    date: '30 июн 2026, 18:00', from: ['Лос-Анджелес','us'], to: ['Лас-Вегас','us'], km: 430,  organizer: 'RoadKingUS',    slots: 40,  taken: 38 },
  { id: 3, title: 'Альпийский конвой: Мюнхен — Милан',   game: 'ETS2',     kind: 'convoy',  date: '5 июл 2026, 19:30',  from: ['Мюнхен','de'],  to: ['Милан','it'],   km: 340,  organizer: 'AlpineTruck',   slots: 60,  taken: 27 },
  { id: 4, title: 'Charity Haul для детского фонда',      game: 'ETS2+ATS', kind: 'charity', date: '12 июл 2026, 17:00', from: ['Лондон','gb'],  to: ['Париж','fr'],   km: 490,  organizer: 'TruckDrive HQ', slots: 200, taken: 144 },
  { id: 5, title: 'Pacific Coast Highway Cruise',          game: 'ATS',      kind: 'meetup',  date: '19 июл 2026, 21:00', from: ['Сиэтл','us'],   to: ['Сан-Диего','us'], km: 1960, organizer: 'CaliTruckers',  slots: 50,  taken: 12 },
];

const KIND_ICON: Record<string, string> = { convoy: 'truck', race: 'timer', meetup: 'users', charity: 'heart-handshake' };
const KIND_COLOR: Record<string, string> = { convoy: 'var(--orange-500)', race: 'var(--red-500)', meetup: 'var(--blue-500)', charity: 'var(--green-500)' };
const KIND_LABEL: Record<string, string> = { convoy: 'Конвой', race: 'Гонка', meetup: 'Митап', charity: 'Благотворительность' };

const TABS = ['Все', 'Конвой', 'Гонка', 'Митап', 'Charity'];

function Flag({ code }: { code: string }) {
  return <img src={`https://flagcdn.com/w40/${code}.png`} width={20} height={14} style={{ borderRadius: 2, objectFit: 'cover', verticalAlign: 'middle' }} />;
}

function AvatarStack({ n }: { n: number }) {
  const items = Array.from({ length: Math.min(n, 4) }, (_, i) => i);
  return (
    <div style={{ display: 'flex', alignItems: 'center' }}>
      {items.map(i => (
        <div key={i} style={{ width: 22, height: 22, borderRadius: '50%', background: `hsl(${i * 60},50%,40%)`, border: '2px solid var(--surface-card)', marginLeft: i === 0 ? 0 : -6, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 9, fontWeight: 700, color: '#fff' }}>
          {String.fromCharCode(65 + i)}
        </div>
      ))}
    </div>
  );
}

function EventCard({ ev }: { ev: Event }) {
  const pct = Math.round(ev.taken / ev.slots * 100);
  const color = KIND_COLOR[ev.kind];
  return (
    <div style={{ display: 'flex', gap: 14, padding: '16px 0', borderBottom: '1px solid var(--border-subtle)', alignItems: 'flex-start' }}>
      <div style={{ width: 42, height: 42, borderRadius: 'var(--radius-md)', background: `${color}22`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
        <Ic n={KIND_ICON[ev.kind]} s={20} c={color} />
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8, flexWrap: 'wrap' }}>
          <span style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-strong)', flex: 1 }}>{ev.title}</span>
          <Badge tone={ev.game === 'ATS' ? 'warning' : ev.game === 'ETS2+ATS' ? 'success' : 'info'} size="sm">{ev.game}</Badge>
          <Tag label={KIND_LABEL[ev.kind]} />
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 6, fontSize: 12.5, color: 'var(--text-muted)', flexWrap: 'wrap' }}>
          <Ic n="calendar" s={13} c="var(--text-faint)" />
          <span>{ev.date}</span>
          <span style={{ color: 'var(--border-subtle)' }}>·</span>
          <Flag code={ev.from[1]} />
          <span>{ev.from[0]}</span>
          <Ic n="arrow-right" s={12} c="var(--text-faint)" />
          <Flag code={ev.to[1]} />
          <span>{ev.to[0]}</span>
          <span style={{ color: 'var(--border-subtle)' }}>·</span>
          <span style={{ fontFamily: 'var(--font-mono)' }}>{ev.km.toLocaleString()} км</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 8 }}>
          <Avatar name={ev.organizer} size="xs" />
          <span style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>{ev.organizer}</span>
          <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 8 }}>
            <AvatarStack n={4} />
            <span style={{ fontSize: 12, color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>{ev.taken}/{ev.slots}</span>
            <div style={{ width: 64, height: 4, borderRadius: 2, background: 'var(--border-subtle)', overflow: 'hidden' }}>
              <div style={{ height: '100%', width: `${pct}%`, background: pct > 80 ? 'var(--red-500)' : 'var(--orange-500)', borderRadius: 2 }} />
            </div>
            <Button size="sm" variant={pct >= 100 ? 'secondary' : 'primary'} disabled={pct >= 100}>
              {pct >= 100 ? 'Мест нет' : 'Участвовать'}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

const MY_EVENTS = [
  { title: 'Берлин — Осло: Скандинавский марш', date: '28 июн', status: 'Скоро' },
];

export default function EventsPage() {
  const setTitle = useContext(PageTitleContext);
  useEffect(() => setTitle('События', 'Конвои, гонки и митапы сообщества'), [setTitle]);
  const [tab, setTab] = useState(0);
  useLucide([tab]);

  const featured = EVENTS[0];
  const filtered = EVENTS.slice(1).filter(ev => {
    if (tab === 0) return true;
    const kinds = ['convoy','race','meetup','charity'];
    return ev.kind === kinds[tab - 1];
  });

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: 20, maxWidth: 1180, alignItems: 'start' }}>
      {/* Main */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>

        {/* Featured banner */}
        <div style={{ position: 'relative', borderRadius: 'var(--radius-lg)', overflow: 'hidden', padding: '32px 28px', background: 'linear-gradient(135deg,#0e1116,#1a2535)', border: '1px solid var(--ink-700)' }}>
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 4, backgroundImage: 'repeating-linear-gradient(90deg,var(--orange-500) 0,var(--orange-500) 16px,transparent 16px,transparent 24px)' }} />
          <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: 14 }}>
            <Badge tone="danger" dot>ГЛАВНОЕ СОБЫТИЕ</Badge>
            <Badge tone="info" size="sm">{featured.game}</Badge>
            <Tag label={KIND_LABEL[featured.kind]} />
          </div>
          <h2 style={{ fontSize: 24, fontWeight: 800, color: '#fff', margin: 0, letterSpacing: '-0.01em', lineHeight: 1.2 }}>{featured.title}</h2>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 12, fontSize: 13, color: 'rgba(255,255,255,0.6)' }}>
            <Ic n="calendar" s={14} c="var(--orange-400)" />
            <span>{featured.date}</span>
            <span style={{ opacity: 0.4 }}>·</span>
            <Flag code={featured.from[1]} />
            <span>{featured.from[0]}</span>
            <Ic n="arrow-right" s={13} c="rgba(255,255,255,0.4)" />
            <Flag code={featured.to[1]} />
            <span>{featured.to[0]}</span>
            <span style={{ opacity: 0.4 }}>·</span>
            <span style={{ fontFamily: 'var(--font-mono)' }}>{featured.km.toLocaleString()} км</span>
          </div>
          <div style={{ marginTop: 20, display: 'flex', gap: 10, alignItems: 'center' }}>
            <Button iconLeft={<Ic n="check-circle" s={16} />}>Участвовать</Button>
            <Button variant="dark" iconLeft={<Ic n="share-2" s={16} />}>Поделиться</Button>
            <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 8 }}>
              <AvatarStack n={4} />
              <span style={{ fontSize: 12.5, color: 'rgba(255,255,255,0.5)', fontFamily: 'var(--font-mono)' }}>{featured.taken} / {featured.slots} мест</span>
            </div>
          </div>
        </div>

        {/* Tabs filter */}
        <Tabs tabs={TABS} active={tab} onChange={setTab} />

        {/* Event list */}
        <div>
          {filtered.length === 0 ? (
            <div style={{ padding: '40px 0', textAlign: 'center', color: 'var(--text-faint)', fontSize: 14 }}>
              <Ic n="calendar-x" s={32} c="var(--text-faint)" />
              <div style={{ marginTop: 10 }}>Нет событий в этой категории</div>
            </div>
          ) : (
            filtered.map(ev => <EventCard key={ev.id} ev={ev} />)
          )}
        </div>
      </div>

      {/* Right rail */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {/* Create event */}
        <div style={{ padding: '18px 16px', borderRadius: 'var(--radius-lg)', background: 'var(--ink-900)', border: '1px solid var(--ink-700)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
            <div style={{ width: 36, height: 36, borderRadius: 'var(--radius-md)', background: 'rgba(255,107,26,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Ic n="plus-circle" s={18} c="var(--orange-500)" />
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: 14, color: '#fff' }}>Создать событие</div>
              <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.45)' }}>Организуй конвой для сообщества</div>
            </div>
          </div>
          <Button variant="primary" fullWidth iconLeft={<Ic n="plus" s={16} />}>Создать</Button>
        </div>

        {/* Portal stats */}
        <Card title="Статистика портала">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            {([
              ['calendar', '38', 'Активных событий'],
              ['users',    '4 820', 'Участников'],
              ['truck',    '12 400', 'Конвоев всего'],
              ['trophy',   '94%',  'Завершено'],
            ] as const).map(([ic, v, l], i) => (
              <div key={i} style={{ padding: '10px 12px', borderRadius: 'var(--radius-md)', background: 'var(--surface-sunken)', border: '1px solid var(--border-subtle)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
                  <Ic n={ic} s={13} c="var(--orange-500)" />
                  <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>{l}</span>
                </div>
                <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: 18, color: 'var(--text-strong)' }}>{v}</div>
              </div>
            ))}
          </div>
        </Card>

        {/* My registrations */}
        <Card title="Мои записи" icon={<Ic n="bookmark" s={16} />}>
          {MY_EVENTS.length === 0 ? (
            <div style={{ fontSize: 13, color: 'var(--text-faint)', textAlign: 'center', padding: '12px 0' }}>
              Ещё нет записей
            </div>
          ) : (
            MY_EVENTS.map((e, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 0', borderTop: i === 0 ? 'none' : '1px solid var(--border-subtle)' }}>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-strong)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{e.title}</div>
                  <div style={{ fontSize: 11.5, color: 'var(--text-muted)', marginTop: 2 }}>{e.date}</div>
                </div>
                <Badge tone="success" size="sm">{e.status}</Badge>
              </div>
            ))
          )}
        </Card>
      </div>
    </div>
  );
}
