import { useContext, useEffect, useState } from 'react';
import { PageTitleContext } from '../../components/layout/AppShell';
import { Card }     from '../../components/ds/Card';
import { Stat }     from '../../components/ds/Stat';
import { Badge }    from '../../components/ds/Badge';
import { Avatar as _Avatar }   from '../../components/ds/Avatar';
import { Button }   from '../../components/ds/Button';
import { Tabs }     from '../../components/ds/Tabs';
import { Progress } from '../../components/ds/Progress';
import { Input }    from '../../components/ds/Input';
import { Select }   from '../../components/ds/Select';
import { Switch }   from '../../components/ds/Switch';
import { Ic, useLucide } from '../../components/ds/Ic';

// ── Mock ─────────────────────────────────────────────────────────────────────
const ACHIEVEMENTS = [
  { icon: 'trophy',       name: 'Топ-15 сезона',     tier: 'gold' },
  { icon: 'flame',        name: '1 млн км за сезон', tier: 'gold' },
  { icon: 'users',        name: '40+ водителей',      tier: 'silver' },
  { icon: 'snowflake',    name: 'Полярный рейс',      tier: 'silver' },
  { icon: 'shield-check', name: '0 штрафов ×100',    tier: 'bronze' },
  { icon: 'route',        name: 'Все карты ЕС',       tier: 'bronze' },
] as const;

const MEDAL: Record<string, string> = {
  gold:   'var(--metal-gold)',
  silver: 'var(--metal-silver)',
  bronze: 'var(--metal-bronze)',
};

const FINANCE_ROWS = [
  { label: 'Доход от рейсов',        value: '+€84 200', dir: 'up'   },
  { label: 'Бонусы конвоев',         value: '+€12 400', dir: 'up'   },
  { label: 'Топливо и обслуживание', value: '−€31 600', dir: 'down' },
  { label: 'Штрафы',                 value: '−€1 800',  dir: 'down' },
  { label: 'Зарплаты водителей',     value: '−€38 900', dir: 'down' },
];

// ── Hero banner ──────────────────────────────────────────────────────────────
function Hero() {
  return (
    <div style={{ borderRadius: 'var(--radius-lg)', overflow: 'hidden', border: '1px solid var(--border-subtle)', boxShadow: 'var(--shadow-sm)', background: 'var(--surface-card)' }}>
      <div style={{ position: 'relative', height: 200 }}>
        {/* Banner bg */}
        <div style={{ position: 'absolute', inset: 0, background: 'var(--ink-900)' }} />
        {/* Hazard stripe */}
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 6, zIndex: 2, background: 'repeating-linear-gradient(135deg,#0E1116 0 14px,var(--orange-500) 14px 28px)' }} />
        {/* Gradient overlay */}
        <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', backgroundImage: 'radial-gradient(600px 240px at 88% -30%,rgba(255,107,26,0.22),transparent 60%),linear-gradient(180deg,rgba(14,17,22,0.35) 0%,rgba(14,17,22,0.78) 100%)' }} />
        {/* Actions */}
        <div style={{ position: 'absolute', top: 16, right: 16, zIndex: 3, display: 'flex', gap: 8 }}>
          <Button variant="secondary" size="sm" style={{ background: 'rgba(14,17,22,0.6)', color: '#fff', borderColor: 'var(--border-on-dark)', backdropFilter: 'blur(6px)' }} iconLeft={<Ic n="image" s={15} />}>
            Баннер
          </Button>
          <Button variant="primary" size="sm" iconLeft={<Ic n="pencil" s={15} />}>Изменить</Button>
        </div>
        {/* Logo + name */}
        <div style={{ position: 'absolute', left: 24, bottom: 18, right: 24, zIndex: 3, display: 'flex', alignItems: 'flex-end', gap: 18 }}>
          <div style={{ width: 92, height: 92, borderRadius: 'var(--radius-lg)', flexShrink: 0, boxShadow: '0 0 0 3px var(--surface-card),var(--shadow-lg)', background: 'var(--orange-500)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 28, color: '#fff' }}>ET</span>
          </div>
          <div style={{ flex: 1, minWidth: 0, paddingBottom: 4 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
              <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 30, color: '#fff', margin: 0, letterSpacing: '-0.01em', textShadow: '0 2px 12px rgba(0,0,0,0.5)' }}>
                EuroТранс Логистик
              </h1>
              <Badge tone="info" variant="solid">Лига Платина</Badge>
            </div>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 15, color: 'var(--orange-300)', marginTop: 7, textShadow: '0 2px 10px rgba(0,0,0,0.6)' }}>
              «Дальние конвои. Точно в срок.»
            </div>
          </div>
        </div>
      </div>
      {/* Meta strip */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 18, padding: '14px 24px', flexWrap: 'wrap' }}>
        {[
          { icon: 'hash',     text: '14 место · сезон 7' },
          { icon: 'users',    text: '42 водителя' },
          { icon: 'calendar', text: 'Основана 2 года назад' },
        ].map(m => (
          <span key={m.icon} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 13.5, color: 'var(--text-muted)' }}>
            <Ic n={m.icon} s={15} />{m.text}
          </span>
        ))}
        <div style={{ marginLeft: 'auto', minWidth: 220, flex: '0 1 320px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 5 }}>
            <span style={{ color: 'var(--text-muted)' }}>До лиги Бриллиант</span>
            <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-strong)', fontWeight: 700 }}>1.12M / 1.5M км</span>
          </div>
          <Progress value={1.12} max={1.5} tone="accent" striped />
        </div>
      </div>
    </div>
  );
}

// ── Profile tab ──────────────────────────────────────────────────────────────
function Profile() {
  useLucide([]);
  const KPI = [
    { label: 'Водителей',    value: '42',    unit: '',        icon: 'users'  },
    { label: 'Пробег',       value: '1.12',  unit: 'млн км', icon: 'route'  },
    { label: 'Доход сезона', value: '€612',  unit: 'тыс',    icon: 'wallet' },
    { label: 'Рейсов',       value: '8 940', unit: '',        icon: 'package'},
    { label: 'Рейтинг',      value: '4.9',   unit: '/ 5',    icon: 'star'   },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <Hero />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', gap: 16 }}>
        {KPI.map(k => (
          <Card key={k.label} padding="lg">
            <Stat label={k.label} value={k.value} unit={k.unit} icon={<Ic n={k.icon} s={14} />} />
          </Card>
        ))}
      </div>

      {/* ETS2 / ATS breakdown */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        {[
          { game: 'ETS2', sub: 'Euro Truck Simulator 2', km: '720K', rev: '€398K', trips: '6 240', drv: '31', ac: 'var(--blue-500)',  badge: 'EU' },
          { game: 'ATS',  sub: 'American Truck Simulator', km: '400K', rev: '€214K', trips: '2 700', drv: '18', ac: 'var(--amber-500)', badge: 'US' },
        ].map(g => (
          <Card key={g.game} padding="lg">
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
              <span style={{ width: 38, height: 38, borderRadius: 'var(--radius-md)', background: g.ac, display: 'grid', placeItems: 'center', color: '#fff', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 12, flexShrink: 0 }}>
                {g.badge}
              </span>
              <div>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 17, color: 'var(--text-strong)' }}>{g.game}</div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{g.sub}</div>
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
              <Stat label="Пробег"    value={g.km}    unit="км" size="sm" />
              <Stat label="Доход"     value={g.rev}             size="sm" />
              <Stat label="Рейсов"    value={g.trips}           size="sm" />
              <Stat label="Водителей" value={g.drv}             size="sm" />
            </div>
          </Card>
        ))}
      </div>

      {/* About + achievements */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: 16 }}>
        <Card title="О компании">
          <p style={{ fontSize: 14, lineHeight: 1.6, color: 'var(--text-body)', margin: 0 }}>
            Грузоперевозки по всей Европе с упором на дальние конвои и рефрижераторные рейсы. Дружная команда, активный голосовой чат, ежедневные колонны. Берём опытных и новичков — главное дисциплина на дороге и 0 штрафов.
          </p>
          <div style={{ display: 'flex', gap: 22, marginTop: 18 }}>
            <Stat label="Основной регион"    value="Европа" size="sm" />
            <Stat label="Язык"               value="RU · EN" size="sm" />
            <Stat label="Конвоев в неделю"   value="12"     size="sm" />
          </div>
        </Card>

        <Card title="Достижения" subtitle="38 из 60 открыто">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 12 }}>
            {ACHIEVEMENTS.map((a, i) => (
              <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 7, textAlign: 'center' }}>
                <div style={{ width: 46, height: 46, borderRadius: 'var(--radius-md)', background: 'var(--ink-50)', border: `2px solid ${MEDAL[a.tier]}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Ic n={a.icon} s={21} c={MEDAL[a.tier]} />
                </div>
                <span style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-body)', lineHeight: 1.25 }}>{a.name}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

// ── Manage tab ───────────────────────────────────────────────────────────────
function Manage() {
  useLucide([]);
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 16, maxWidth: 1180 }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <Card title="Основное">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 140px', gap: 14 }}>
            <Input label="Название компании" defaultValue="EuroТранс Логистик" />
            <Input label="Тег" defaultValue="ETX" maxLength={4} />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginTop: 14 }}>
            <Select label="Основной регион" options={['Европа', 'США', 'Россия', 'Смешанный']} defaultValue="Европа" />
            <Select label="Язык команды"    options={['RU', 'EN', 'RU · EN', 'DE']}            defaultValue="RU · EN" />
          </div>
          <div style={{ marginTop: 14 }}>
            <Input label="Слоган" defaultValue="Дальние конвои. Точно в срок." />
          </div>
        </Card>

        <Card title="Набор и доступ">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <Switch label="Открытый набор на бирже труда"    defaultChecked />
            <Switch label="Авто-приём при совпадении DLC"    defaultChecked={false} />
            <Switch label="Публичный профиль компании"       defaultChecked />
            <Switch label="Уведомления о новых заявках"      defaultChecked />
          </div>
        </Card>

        <div style={{ display: 'flex', gap: 10 }}>
          <Button variant="primary" iconLeft={<Ic n="check" s={16} />}>Сохранить изменения</Button>
          <Button variant="ghost">Отмена</Button>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <Card title="Интеграции" icon={<Ic n="plug" s={17} />}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {[
              { icon: 'globe',          name: 'TruckersMP',    desc: 'Импорт ВТК и состава по API', action: <Button variant="secondary" size="sm" iconLeft={<Ic n="download" s={14} />}>Импорт ВТК</Button> },
              { icon: 'link',           name: 'World of Trucks', desc: 'Синхронизация рейсов',       action: <Badge tone="success" dot size="sm">Подключено</Badge> },
              { icon: 'message-circle', name: 'Discord',        desc: 'Роли и уведомления',          action: <Badge tone="success" dot size="sm">Подключено</Badge> },
            ].map(it => (
              <div key={it.name} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <Ic n={it.icon} s={17} c="var(--text-muted)" />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--text-strong)' }}>{it.name}</div>
                  <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>{it.desc}</div>
                </div>
                {it.action}
              </div>
            ))}
          </div>
        </Card>

        <Card tone="dark" padding="lg">
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 17, color: '#fff', marginBottom: 4 }}>Опасная зона</div>
          <p style={{ fontSize: 12.5, color: 'var(--text-on-dark-muted)', margin: '0 0 14px', lineHeight: 1.5 }}>
            Передача владения или роспуск компании — действие необратимо.
          </p>
          <Button variant="secondary" fullWidth style={{ background: 'transparent', color: 'var(--red-400)', borderColor: 'var(--red-500)' }} iconLeft={<Ic n="alert-triangle" s={16} />}>
            Распустить компанию
          </Button>
        </Card>
      </div>
    </div>
  );
}

// ── Finance tab ───────────────────────────────────────────────────────────────
function Finance() {
  useLucide([]);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 1180 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 16 }}>
        <Card tone="dark" padding="lg">
          <Stat label="Баланс компании" value="€248" unit="тыс" icon={<Ic n="wallet" s={14} />} />
        </Card>
        <Card padding="lg">
          <Stat label="Доход за месяц"  value="€96.6" unit="тыс" delta="+12%" icon={<Ic n="trending-up" s={14} />} />
        </Card>
        <Card padding="lg">
          <Stat label="Расходы за месяц" value="€72.3" unit="тыс" icon={<Ic n="trending-down" s={14} />} />
        </Card>
      </div>

      <Card title="Движение средств" subtitle="Текущий месяц" padding="none">
        {FINANCE_ROWS.map((r, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '14px 18px', borderTop: i ? '1px solid var(--border-subtle)' : 'none' }}>
            <span style={{ width: 30, height: 30, borderRadius: 'var(--radius-sm)', display: 'flex', alignItems: 'center', justifyContent: 'center', background: r.dir === 'up' ? 'var(--green-100)' : 'var(--ink-100)', flexShrink: 0 }}>
              <Ic n={r.dir === 'up' ? 'arrow-down-left' : 'arrow-up-right'} s={16} c={r.dir === 'up' ? 'var(--green-600)' : 'var(--text-muted)'} />
            </span>
            <span style={{ flex: 1, fontSize: 14, fontWeight: 600, color: 'var(--text-strong)' }}>{r.label}</span>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 14, fontWeight: 700, color: r.dir === 'up' ? 'var(--green-600)' : 'var(--text-body)' }}>{r.value}</span>
          </div>
        ))}
      </Card>
    </div>
  );
}

// ── Page ─────────────────────────────────────────────────────────────────────
export default function CompanyPage() {
  const setTitle = useContext(PageTitleContext);
  const [tab, setTab] = useState('profile');

  useEffect(() => setTitle('Компания', 'EuroТранс Логистик · профиль и управление'), [setTitle]);
  useLucide([tab]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 1180 }}>
      <Tabs
        variant="underline"
        value={tab}
        onChange={setTab}
        tabs={[
          { value: 'profile',  label: 'Профиль' },
          { value: 'manage',   label: 'Управление' },
          { value: 'finance',  label: 'Финансы' },
        ]}
      />
      {tab === 'profile' && <Profile />}
      {tab === 'manage'  && <Manage />}
      {tab === 'finance' && <Finance />}
    </div>
  );
}
