import { useContext, useEffect, useState } from 'react';
import { PageTitleContext } from '../../components/layout/AppShell';
import { Card }    from '../../components/ds/Card';
import { Badge }   from '../../components/ds/Badge';
import { Button }  from '../../components/ds/Button';
import { Tabs }    from '../../components/ds/Tabs';
import { Stat }    from '../../components/ds/Stat';
import { DlcChip } from '../../components/ds/DlcChip';
import { Ic, useLucide } from '../../components/ds/Ic';

const FLAGS: Record<string, string> = {
  de: 'https://flagcdn.com/w40/de.png',
  pl: 'https://flagcdn.com/w40/pl.png',
  se: 'https://flagcdn.com/w40/se.png',
  no: 'https://flagcdn.com/w40/no.png',
  es: 'https://flagcdn.com/w40/es.png',
  pt: 'https://flagcdn.com/w40/pt.png',
  it: 'https://flagcdn.com/w40/it.png',
  ro: 'https://flagcdn.com/w40/ro.png',
  tr: 'https://flagcdn.com/w40/tr.png',
  fi: 'https://flagcdn.com/w40/fi.png',
  ee: 'https://flagcdn.com/w40/ee.png',
  'us-tx': 'https://flagcdn.com/w40/us.png',
};

const CATS: Record<string, { color: string; icon: string; label: string }> = {
  chemicals:    { color: 'var(--red-500)',    icon: 'flask-conical', label: 'Химикаты' },
  refrigerated: { color: 'var(--blue-500)',   icon: 'thermometer',   label: 'Рефрижератор' },
  heavy:        { color: 'var(--amber-600)',  icon: 'weight',        label: 'Тяжёлый' },
  vehicles:     { color: 'var(--green-600)',  icon: 'car',           label: 'Автомобили' },
  industrial:   { color: 'var(--ink-500)',    icon: 'factory',       label: 'Промышленный' },
  fuel:         { color: 'var(--orange-500)', icon: 'fuel',          label: 'Топливо' },
  electronics:  { color: 'var(--blue-400)',   icon: 'cpu',           label: 'Электроника' },
  machinery:    { color: 'var(--ink-400)',    icon: 'cog',           label: 'Оборудование' },
};

interface JobData {
  id: number;
  from: [string, string];
  to: [string, string];
  cargo: string;
  cargoMass: number;
  cat: string;
  tags: string[];
  km: number;
  pay: number;
  dlcName: string;
  dlcGame: 'ETS2' | 'ATS';
  dlcRegion: string;
  urgent: boolean;
}

const JOBS: JobData[] = [
  { id: 1, from: ['Berlin', 'de'],     to: ['Warszawa', 'pl'],  cargo: 'Дизельное топливо',     cargoMass: 24, cat: 'fuel',         tags: ['adr'],             km: 412, pay: 2480, dlcName: 'Going East!',           dlcGame: 'ETS2', dlcRegion: '#D4213D', urgent: true },
  { id: 2, from: ['Göteborg', 'se'],   to: ['Oslo', 'no'],      cargo: 'Замороженные продукты', cargoMass: 22, cat: 'refrigerated', tags: ['fridge'],          km: 295, pay: 1760, dlcName: 'Scandinavia',            dlcGame: 'ETS2', dlcRegion: '#006DAC', urgent: false },
  { id: 3, from: ['Madrid', 'es'],     to: ['Lisboa', 'pt'],    cargo: 'Легковые автомобили',   cargoMass: 18, cat: 'vehicles',     tags: [],                  km: 625, pay: 3920, dlcName: 'Iberia',                dlcGame: 'ETS2', dlcRegion: '#C60B1E', urgent: false },
  { id: 4, from: ['München', 'de'],    to: ['Milano', 'it'],    cargo: 'Станки',                cargoMass: 28, cat: 'machinery',    tags: ['heavy'],           km: 480, pay: 2240, dlcName: 'Italia',                dlcGame: 'ETS2', dlcRegion: '#009246', urgent: false },
  { id: 5, from: ['București', 'ro'],  to: ['İstanbul', 'tr'],  cargo: 'Трансформатор',         cargoMass: 48, cat: 'heavy',        tags: ['heavy', 'oversize'], km: 690, pay: 5600, dlcName: 'Road to the Black Sea', dlcGame: 'ETS2', dlcRegion: '#E30A17', urgent: true },
  { id: 6, from: ['Houston', 'us-tx'], to: ['Dallas', 'us-tx'], cargo: 'Сжиженный газ (LPG)',   cargoMass: 30, cat: 'chemicals',    tags: ['adr'],             km: 385, pay: 2100, dlcName: 'Texas',                 dlcGame: 'ATS',  dlcRegion: '#BF0A30', urgent: false },
  { id: 7, from: ['Helsinki', 'fi'],   to: ['Tallinn', 'ee'],   cargo: 'Электроника',           cargoMass: 12, cat: 'electronics',  tags: ['fragile'],         km: 95,  pay: 1480, dlcName: 'Beyond the Baltic Sea', dlcGame: 'ETS2', dlcRegion: '#3DA5A0', urgent: true },
];

const TAG_LABELS: Record<string, { label: string; tone: 'danger' | 'info' | 'warning' }> = {
  adr:      { label: 'ADR',       tone: 'danger' },
  fridge:   { label: 'Рефриж.',   tone: 'info' },
  oversize: { label: 'Негабарит', tone: 'warning' },
  fragile:  { label: 'Хрупкий',   tone: 'warning' },
  heavy:    { label: 'Тяжёлый',   tone: 'warning' },
};

function FlagCity({ city, code }: { city: string; code: string }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
      <img
        src={FLAGS[code] || `https://flagcdn.com/w40/${code}.png`}
        alt="" loading="lazy"
        style={{ width: 24, height: 18, borderRadius: 3, objectFit: 'cover', boxShadow: '0 0 0 1px rgba(0,0,0,0.1)', flexShrink: 0 }}
      />
      <span style={{ fontSize: 15, fontWeight: 700, color: 'var(--text-strong)', whiteSpace: 'nowrap' }}>{city}</span>
    </div>
  );
}

function JobCard({ j }: { j: JobData }) {
  const cat = CATS[j.cat] || CATS.industrial;
  const tags = j.tags.filter(t => TAG_LABELS[t]);
  return (
    <Card padding="lg" interactive>
      <div style={{ display: 'flex', gap: 20, alignItems: 'center' }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
            <FlagCity city={j.from[0]} code={j.from[1]} />
            <Ic n="arrow-right" s={18} c="var(--text-faint)" />
            <FlagCity city={j.to[0]} code={j.to[1]} />
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12.5, color: 'var(--text-muted)', marginLeft: 4 }}>{j.km} км</span>
            {j.urgent && <Badge tone="danger" dot size="sm">Срочно</Badge>}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 13, flexWrap: 'wrap' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '5px 11px 5px 7px', borderRadius: 'var(--radius-pill)', background: 'var(--ink-50)', border: '1px solid var(--border-subtle)' }}>
              <span style={{ width: 22, height: 22, borderRadius: 6, background: cat.color, display: 'grid', placeItems: 'center', flexShrink: 0 }}>
                <Ic n={cat.icon} s={13} c="#fff" />
              </span>
              <span style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--text-strong)' }}>{j.cargo}</span>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text-muted)' }}>{j.cargoMass} т</span>
            </span>
            {tags.map(t => (
              <Badge key={t} tone={TAG_LABELS[t].tone} size="sm">{TAG_LABELS[t].label}</Badge>
            ))}
            <DlcChip name={j.dlcName} game={j.dlcGame} region={j.dlcRegion} owned size="sm" />
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 10, flexShrink: 0, width: 150 }}>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 24, fontWeight: 700, color: 'var(--green-600)', lineHeight: 1 }}>
              €{j.pay.toLocaleString('ru')}
            </div>
            <div style={{ fontSize: 11, color: 'var(--text-faint)', marginTop: 3 }}>
              ~€{Math.round(j.pay / j.km)}/км
            </div>
          </div>
          <Button variant="primary" size="sm" fullWidth iconLeft={<Ic n="navigation" s={15} />}>
            Взять рейс
          </Button>
        </div>
      </div>
    </Card>
  );
}

export default function MarketPage() {
  const setTitle = useContext(PageTitleContext);
  const [tab, setTab] = useState('all');
  useEffect(() => setTitle('Рынок грузов', 'Открытые контракты'), [setTitle]);
  useLucide([tab]);

  const list = JOBS.filter(j =>
    tab === 'all'    ? true :
    tab === 'urgent' ? j.urgent :
    tab === 'long'   ? j.km >= 500 :
    tab === 'adr'    ? j.tags.includes('adr') :
    tab === 'fridge' ? j.tags.includes('fridge') : true
  );

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 16, maxWidth: 1180 }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <Tabs
          variant="underline" value={tab} onChange={setTab}
          tabs={[
            { value: 'all',    label: 'Все',            badge: JOBS.length },
            { value: 'urgent', label: 'Срочные' },
            { value: 'long',   label: 'Дальние (500+)' },
            { value: 'adr',    label: 'ADR' },
            { value: 'fridge', label: 'Рефрижератор' },
          ]}
        />
        {list.length > 0 ? (
          list.map(j => <JobCard key={j.id} j={j} />)
        ) : (
          <Card padding="lg">
            <div style={{ textAlign: 'center', padding: '32px 0', color: 'var(--text-muted)' }}>
              <Ic n="package-search" s={30} c="var(--text-faint)" />
              <div style={{ marginTop: 10, fontWeight: 600 }}>Нет контрактов по фильтру</div>
            </div>
          </Card>
        )}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <Card tone="dark" padding="lg">
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 18, color: '#fff', marginBottom: 4 }}>
            Создать груз
          </div>
          <p style={{ fontSize: 13, color: 'var(--text-on-dark-muted)', margin: '0 0 16px', lineHeight: 1.5 }}>
            Выложите свой контракт — его увидят водители на открытом рынке.
          </p>
          <Button variant="primary" fullWidth iconLeft={<Ic n="plus" s={16} />}>Новый контракт</Button>
        </Card>

        <Card title="Сводка рынка">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            <Stat label="Открыто"    value={String(JOBS.length)}                              size="sm" icon={<Ic n="package" s={14} />} />
            <Stat label="Ср. ставка" value="€5.4" unit="/км"                                 size="sm" icon={<Ic n="coins" s={14} />} />
            <Stat label="Срочных"    value={String(JOBS.filter(j => j.urgent).length)}        size="sm" icon={<Ic n="zap" s={14} />} />
            <Stat label="Стран"      value="7"                                                size="sm" icon={<Ic n="flag" s={14} />} />
          </div>
        </Card>

        <Card title="Топ категории" icon={<Ic n="layers" s={17} />}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
            {(['chemicals', 'refrigerated', 'heavy', 'vehicles'] as const).map(k => {
              const c = CATS[k];
              return (
                <span key={k} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '5px 10px 5px 6px', borderRadius: 'var(--radius-pill)', background: 'var(--ink-50)', border: '1px solid var(--border-subtle)', cursor: 'pointer' }}>
                  <span style={{ width: 18, height: 18, borderRadius: 5, background: c.color, display: 'grid', placeItems: 'center' }}>
                    <Ic n={c.icon} s={11} c="#fff" />
                  </span>
                  <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-body)' }}>{c.label}</span>
                </span>
              );
            })}
          </div>
        </Card>
      </div>
    </div>
  );
}
