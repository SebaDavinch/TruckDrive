import { useContext, useEffect } from 'react';
import { PageTitleContext } from '../../components/layout/AppShell';
import { Card }    from '../../components/ds/Card';
import { Stat }    from '../../components/ds/Stat';
import { Badge }   from '../../components/ds/Badge';
import { Avatar }  from '../../components/ds/Avatar';
import { Button }  from '../../components/ds/Button';
import { Progress } from '../../components/ds/Progress';
import { Tabs }    from '../../components/ds/Tabs';
import { DlcChip } from '../../components/ds/DlcChip';
import { Ic, useLucide } from '../../components/ds/Ic';

const TRIPS = [
  { cargo: 'Дизельное топливо',     route: 'Берлин → Варшава',  km: '578 км', income: '+€2 480', rating: '4.9', cat: { color: 'var(--orange-500)', icon: 'fuel' } },
  { cargo: 'Замороженные продукты', route: 'Гамбург → Берлин',  km: '289 км', income: '+€1 120', rating: '5.0', cat: { color: 'var(--blue-500)',   icon: 'thermometer' } },
  { cargo: 'Станки',                route: 'Мюнхен → Прага',    km: '383 км', income: '+€1 760', rating: '4.7', cat: { color: 'var(--ink-400)',   icon: 'cog' } },
  { cargo: 'Стальные рулоны',       route: 'Прага → Вена',      km: '334 км', income: '+€1 540', rating: '4.8', cat: { color: 'var(--amber-600)', icon: 'weight' } },
  { cargo: 'Овощи',                 route: 'Вена → Будапешт',   km: '243 км', income: '+€980',   rating: '4.6', cat: { color: 'var(--green-600)', icon: 'leaf' } },
];

const ACH = [
  { icon: 'award',      name: 'Король дороги',     tier: 'gold' },
  { icon: 'flame',      name: 'Серия 30 рейсов',   tier: 'gold' },
  { icon: 'snowflake',  name: 'Полярный круг',      tier: 'silver' },
  { icon: 'clock',      name: 'Точно в срок ×50',  tier: 'silver' },
  { icon: 'mountain',   name: 'Альпийский перевал', tier: 'bronze' },
  { icon: 'anchor',     name: 'Паромщик',           tier: 'bronze' },
];

const MEDAL: Record<string, string> = {
  gold:   'var(--metal-gold,  #F5C842)',
  silver: 'var(--metal-silver,#B0B8C1)',
  bronze: 'var(--metal-bronze,#CD7F32)',
};

const DLC_ETS2 = [
  { name: 'Going East!',           region: '#D4213D' },
  { name: 'Scandinavia',           region: '#006DAC' },
  { name: "Vive la France!",       region: '#0055A4' },
  { name: 'Iberia',                region: '#C60B1E' },
  { name: 'Road to the Black Sea', region: '#E30A17' },
  { name: 'West Balkans',          region: '#003DA5' },
];

const DLC_ATS = [
  { name: 'Texas',   region: '#BF0A30' },
  { name: 'Oregon',  region: '#006400' },
  { name: 'Utah',    region: '#8B0000' },
  { name: 'Montana', region: '#4A235A' },
];

function GameCard({ game, sub, km, income, trips, rating, region, accent }: {
  game: string; sub: string; km: string; income: string; trips: string; rating: string; region: string; accent: string;
}) {
  return (
    <Card padding="lg">
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
        <span style={{ width: 38, height: 38, borderRadius: 'var(--radius-md)', background: accent, display: 'grid', placeItems: 'center', color: '#fff', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 12, flexShrink: 0 }}>
          {game === 'ETS2' ? 'EU' : 'US'}
        </span>
        <div>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 17, color: 'var(--text-strong)' }}>{game}</div>
          <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{sub}</div>
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
        <Stat label="Пробег"  value={km}     unit="км" size="sm" />
        <Stat label="Доход"   value={income} unit="тыс" size="sm" />
        <Stat label="Рейсов"  value={trips}  size="sm" />
        <Stat label="Рейтинг" value={rating} unit="/5" size="sm" />
      </div>
      <div style={{ marginTop: 12, paddingTop: 12, borderTop: '1px solid var(--border-subtle)', display: 'flex', alignItems: 'center', gap: 7, fontSize: 12.5, color: 'var(--text-muted)' }}>
        <Ic n="map-pin" s={14} c={accent} />
        Любимый регион: <b style={{ color: 'var(--text-body)' }}>{region}</b>
      </div>
    </Card>
  );
}

export default function ProfilePage() {
  const setTitle = useContext(PageTitleContext);
  useEffect(() => setTitle('Иван Петров', '@ivan_p · Lv. 24'), [setTitle]);
  useLucide([]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 1180 }}>
      {/* Hero */}
      <div style={{ position: 'relative', borderRadius: 'var(--radius-lg)', overflow: 'hidden', background: 'var(--ink-900)', backgroundImage: 'radial-gradient(700px 280px at 88% -20%, rgba(255,107,26,0.22), transparent 60%)', padding: 24 }}>
        <div style={{ height: 6, position: 'absolute', top: 0, left: 0, right: 0, background: 'repeating-linear-gradient(135deg,#0E1116 0 14px,var(--orange-500) 14px 28px)' }} />
        <div style={{ display: 'flex', gap: 20, alignItems: 'center', marginTop: 8 }}>
          <Avatar name="Иван Петров" size="xl" ring status="driving" />
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
              <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 32, color: '#fff', margin: 0, letterSpacing: '-0.01em' }}>Иван Петров</h1>
              <Badge tone="accent" variant="solid">Lv. 24</Badge>
              <Badge tone="dark">@ivan_p</Badge>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginTop: 8, color: 'var(--text-on-dark-muted)', fontSize: 14 }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}><Ic n="container" s={15} /> EuroТранс Логистик</span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}><Ic n="shield" s={15} /> Старший водитель</span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}><Ic n="calendar" s={15} /> С нами 412 дней</span>
            </div>
            <div style={{ marginTop: 16, maxWidth: 420 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 6 }}>
                <span style={{ color: 'var(--text-on-dark-muted)' }}>До 25 уровня</span>
                <span style={{ fontFamily: 'var(--font-mono)', color: '#fff', fontWeight: 700 }}>7 420 / 9 000 XP</span>
              </div>
              <Progress value={7420} max={9000} tone="accent" striped />
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <Button variant="primary" iconLeft={<Ic n="navigation" s={16} />}>Начать рейс</Button>
            <Button variant="secondary" style={{ background: 'transparent', color: '#fff', borderColor: 'var(--border-on-dark)' }} iconLeft={<Ic n="share-2" s={16} />}>Профиль</Button>
          </div>
        </div>
      </div>

      {/* KPI */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16 }}>
        {([['Всего пробег', '342 180', 'км', 'route'], ['Доход всего', '€186', 'тыс', 'wallet'], ['Рейсов', '1 284', '', 'package'], ['Ср. рейтинг', '4.84', '/ 5', 'star']] as const).map(([l, v, u, ic]) => (
          <Card key={l} padding="lg"><Stat label={l} value={v} unit={u} icon={<Ic n={ic} s={14} />} /></Card>
        ))}
      </div>

      {/* Per-game */}
      <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--text-faint)' }}>Статистика по играм</div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        <GameCard game="ETS2" sub="Euro Truck Simulator 2"    km="248 600" income="€128" trips="920" rating="4.86" region="Германия" accent="var(--blue-500)" />
        <GameCard game="ATS"  sub="American Truck Simulator"  km="93 580"  income="€58"  trips="364" rating="4.79" region="Texas"    accent="var(--amber-500)" />
      </div>

      {/* Trips + side */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.6fr 1fr', gap: 16 }}>
        <Card title="Недавние рейсы" subtitle="Журнал доставок" padding="none"
          action={<Tabs variant="segmented" defaultValue="all" tabs={[{ value: 'all', label: 'Все' }, { value: 'eu', label: 'ЕС' }, { value: 'us', label: 'США' }]} />}>
          <div>
            <div style={{ display: 'grid', gridTemplateColumns: '210px 1fr 80px 90px 54px', gap: 12, padding: '10px 18px', fontSize: 11, fontWeight: 700, letterSpacing: '0.05em', textTransform: 'uppercase', color: 'var(--text-faint)', borderBottom: '1px solid var(--border-subtle)' }}>
              {['Груз', 'Маршрут', 'Дист.', 'Доход', '★'].map(h => <span key={h}>{h}</span>)}
            </div>
            {TRIPS.map((t, i) => (
              <div key={i} style={{ display: 'grid', gridTemplateColumns: '210px 1fr 80px 90px 54px', gap: 12, padding: '13px 18px', alignItems: 'center', borderBottom: '1px solid var(--border-subtle)' }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, minWidth: 0 }}>
                  <span style={{ width: 22, height: 22, borderRadius: 6, background: t.cat.color, display: 'grid', placeItems: 'center', flexShrink: 0 }}>
                    <Ic n={t.cat.icon} s={13} c="#fff" />
                  </span>
                  <span style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--text-strong)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{t.cargo}</span>
                </span>
                <span style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--text-strong)' }}>{t.route}</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--text-muted)' }}>{t.km}</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, fontWeight: 700, color: 'var(--green-600)' }}>{t.income}</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, fontWeight: 700, color: 'var(--text-strong)' }}>{t.rating}</span>
              </div>
            ))}
          </div>
        </Card>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {/* World of Trucks */}
          <Card title="World of Trucks" icon={<Ic n="globe" s={17} />}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 11, marginBottom: 12 }}>
              <span style={{ width: 40, height: 40, borderRadius: 'var(--radius-md)', background: 'var(--ink-900)', display: 'grid', placeItems: 'center', flexShrink: 0 }}>
                <Ic n="link" s={18} c="var(--orange-400)" />
              </span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                  <span style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--text-strong)' }}>ivan_petrov</span>
                  <Badge tone="success" dot size="sm">Подключён</Badge>
                </div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5, color: 'var(--text-muted)' }}>синхр. 4 мин назад</div>
              </div>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: 11.5, fontWeight: 600, color: 'var(--green-600)' }}>
                <Ic n="refresh-cw" s={13} /> Авто
              </span>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <Button variant="secondary" size="sm" fullWidth iconLeft={<Ic n="external-link" s={15} />}>Открыть профиль</Button>
              <Button variant="ghost" size="sm" iconLeft={<Ic n="unlink" s={15} />}>Отвязать</Button>
            </div>
          </Card>

          {/* Achievements */}
          <Card title="Достижения" subtitle="23 из 60 открыто">
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 12 }}>
              {ACH.map((a, i) => (
                <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 7, textAlign: 'center' }}>
                  <div style={{ width: 48, height: 48, borderRadius: 'var(--radius-md)', background: 'var(--ink-50)', border: `2px solid ${MEDAL[a.tier]}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Ic n={a.icon} s={22} c={MEDAL[a.tier]} />
                  </div>
                  <span style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-body)', lineHeight: 1.25 }}>{a.name}</span>
                </div>
              ))}
            </div>
          </Card>

          {/* DLC */}
          <Card title="Мои карты DLC" icon={<Ic n="map" s={17} />} subtitle="10 из 14 карт">
            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.05em', textTransform: 'uppercase', color: 'var(--text-faint)', marginBottom: 7 }}>ETS2</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7, marginBottom: 12 }}>
              {DLC_ETS2.map(d => <DlcChip key={d.name} name={d.name} game="ETS2" region={d.region} owned size="sm" />)}
            </div>
            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.05em', textTransform: 'uppercase', color: 'var(--text-faint)', marginBottom: 7 }}>ATS</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
              {DLC_ATS.map(d => <DlcChip key={d.name} name={d.name} game="ATS" region={d.region} owned size="sm" />)}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
