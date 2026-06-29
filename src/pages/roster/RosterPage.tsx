import { useContext, useEffect, useState } from 'react';
import { PageTitleContext } from '../../components/layout/AppShell';
import { Card }      from '../../components/ds/Card';
import { Stat }      from '../../components/ds/Stat';
import { Badge }     from '../../components/ds/Badge';
import { Avatar }    from '../../components/ds/Avatar';
import { Button }    from '../../components/ds/Button';
import { Tabs }      from '../../components/ds/Tabs';
import { Input }     from '../../components/ds/Input';
import { Ic, useLucide } from '../../components/ds/Ic';

type Status = 'driving' | 'online' | 'idle' | 'offline';

const DRIVERS: [string, string, string, Status, string, number, number, string][] = [
  ['Иван Петров', '@ivan_p',   'Старший водитель',       'driving', '342 180', 4.84, 24, '412 дн'],
  ['Анна Лис',    '@anna_lis', 'Водитель',               'driving', '198 400', 4.9,  19, '286 дн'],
  ['Ким Сон',     '@kim',      'Менеджер парка',         'idle',    '224 600', 4.8,  22, '318 дн'],
  ['mShadow',     '@mshadow',  'Дальнобойщик',           'driving', '284 200', 4.8,  24, '198 дн'],
  ['Олег Гром',   '@oleg_g',   'Водитель-рефрижератор',  'online',  '156 900', 4.7,  17, '241 дн'],
  ['Дарья Ким',   '@daria',    'Водитель-рефрижератор',  'online',  '51 900',  4.9,  17, '92 дн'],
  ['Viktor_77',   '@viktor77', 'Спецтранс / негабарит',  'offline', '142 600', 4.6,  31, '402 дн'],
  ['Павел Реус',  '@reus',     'Водитель',               'idle',    '88 300',  4.5,  14, '154 дн'],
  ['Лена Дорн',   '@lena',     'Новичок',                'online',  '18 400',  4.7,  9,  '34 дн'],
  ['Sara Vex',    '@saravex',  'Водитель',               'offline', '64 100',  4.6,  12, '120 дн'],
  ['Макс Орлов',  '@maxo',     'Стажёр',                 'driving', '9 200',   4.4,  5,  '11 дн'],
];

const STATUS_MAP: Record<Status, { label: string; tone: 'accent' | 'success' | 'warning' | 'neutral' }> = {
  driving: { label: 'В рейсе', tone: 'accent' },
  online:  { label: 'Онлайн',  tone: 'success' },
  idle:    { label: 'Простой', tone: 'warning' },
  offline: { label: 'Офлайн',  tone: 'neutral' },
};

const COLS = '2.1fr 150px 116px 104px 56px 84px';

function DriverRow({ d }: { d: typeof DRIVERS[number] }) {
  const [name, handle, role, status, km, rep, lvl] = d;
  const st = STATUS_MAP[status];
  return (
    <div style={{ display: 'grid', gridTemplateColumns: COLS, gap: 12, padding: '12px 18px', alignItems: 'center', borderBottom: '1px solid var(--border-subtle)' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, minWidth: 0 }}>
        <Avatar name={name} size="md" status={status} />
        <div style={{ minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-strong)', whiteSpace: 'nowrap' }}>{name}</span>
            <Badge tone="dark" size="sm">Lv. {lvl}</Badge>
          </div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5, color: 'var(--text-muted)' }}>{handle}</div>
        </div>
      </div>
      <span style={{ fontSize: 13, color: 'var(--text-body)' }}>{role}</span>
      <span><Badge tone={st.tone} dot size="sm">{st.label}</Badge></span>
      <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--text-strong)', fontVariantNumeric: 'tabular-nums' }}>{km}</span>
      <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, fontWeight: 700, color: 'var(--text-strong)' }}>{rep}</span>
      <div style={{ display: 'flex', gap: 4, justifyContent: 'flex-end' }}>
        <button title="Сообщение" style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 6, color: 'var(--text-muted)', display: 'flex', borderRadius: 'var(--radius-sm)' }}>
          <Ic n="message-square" s={16} />
        </button>
        <button title="Ещё" style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 6, color: 'var(--text-muted)', display: 'flex', borderRadius: 'var(--radius-sm)' }}>
          <Ic n="more-horizontal" s={16} />
        </button>
      </div>
    </div>
  );
}

export default function RosterPage() {
  const setTitle = useContext(PageTitleContext);
  const [tab, setTab] = useState('all');
  useEffect(() => setTitle('Состав компании', `${DRIVERS.length} водителей · 6 в рейсе`), [setTitle]);
  useLucide([tab]);

  const counts = {
    all:     DRIVERS.length,
    driving: DRIVERS.filter(d => d[3] === 'driving').length,
    online:  DRIVERS.filter(d => d[3] === 'online' || d[3] === 'driving').length,
    rookies: DRIVERS.filter(d => d[6] <= 10).length,
  };

  const list = DRIVERS.filter(d =>
    tab === 'driving' ? d[3] === 'driving' :
    tab === 'online'  ? (d[3] === 'online' || d[3] === 'driving') :
    tab === 'rookies' ? d[6] <= 10 : true
  );

  const KPI = [
    { label: 'Водителей',       value: String(DRIVERS.length), unit: '/ 60 мест', icon: 'users' },
    { label: 'Сейчас в рейсе', value: String(counts.driving), unit: '',           icon: 'truck' },
    { label: 'Онлайн',          value: String(counts.online),  unit: '',           icon: 'wifi'  },
    { label: 'Ср. рейтинг',    value: '4.74',                 unit: '/ 5',       icon: 'star'  },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 1180 }}>
      {/* KPI */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16 }}>
        {KPI.map(k => (
          <Card key={k.label} padding="lg">
            <Stat label={k.label} value={k.value} unit={k.unit} icon={<Ic n={k.icon} s={14} />} />
          </Card>
        ))}
      </div>

      {/* Toolbar */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
        <Tabs
          variant="underline" value={tab} onChange={setTab}
          tabs={[
            { value: 'all',     label: 'Все',      badge: counts.all },
            { value: 'driving', label: 'В рейсе',  badge: counts.driving },
            { value: 'online',  label: 'Онлайн' },
            { value: 'rookies', label: 'Новички' },
          ]}
        />
        <div style={{ marginLeft: 'auto', display: 'flex', gap: 10, alignItems: 'center' }}>
          <div style={{ width: 220 }}>
            <Input size="sm" placeholder="Найти водителя…" iconLeft={<Ic n="search" s={16} />} />
          </div>
          <Button variant="primary" size="md" iconLeft={<Ic n="user-plus" s={16} />}>Пригласить</Button>
        </div>
      </div>

      {/* Table */}
      <Card padding="none">
        <div style={{ display: 'grid', gridTemplateColumns: COLS, gap: 12, padding: '11px 18px', fontSize: 11, fontWeight: 700, letterSpacing: '0.05em', textTransform: 'uppercase', color: 'var(--text-faint)', borderBottom: '1px solid var(--border-subtle)' }}>
          {['Водитель', 'Роль', 'Статус', 'Пробег', '★', ''].map((h, i) => (
            <span key={i} style={{ textAlign: i === 5 ? 'right' : 'left' }}>{h}</span>
          ))}
        </div>
        {list.map((d, i) => <DriverRow key={i} d={d} />)}
      </Card>
    </div>
  );
}
