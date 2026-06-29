import { useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { PageTitleContext } from '../../components/layout/AppShell';
import { Card }   from '../../components/ds/Card';
import { Badge }  from '../../components/ds/Badge';
import { Button } from '../../components/ds/Button';
import { Ic, useLucide } from '../../components/ds/Ic';
import TripPlannerMap from '../../components/map/TripPlannerMap';

const JOB = {
  id: 441,
  from: 'Berlin', fromCountry: 'de',
  to: 'Warszawa', toCountry: 'pl',
  cargo: 'Дизельное топливо', cargoIcon: 'flame', cargoTone: 'danger' as const,
  km: 412, pay: 2480, urgent: true,
  dlc: 'Going East!',
  tags: ['ADR кл. 3', 'Цистерна', 'Реф.'],
};

const REQS = [
  { icon: 'truck',        title: 'Тягач',     desc: 'Любой класса 6×4 или 6×2' },
  { icon: 'package',      title: 'Прицеп',    desc: 'Цистерна ADR (предоставляется)' },
  { icon: 'shield-alert', title: 'Допуск',    desc: 'Сертификат ADR класс 3' },
  { icon: 'gauge',        title: 'Состояние', desc: 'Износ тягача < 40%' },
];

const DRIVERS = [
  { value: 'auto',  label: 'Авто-распределение' },
  { value: 'ivan',  label: 'Иван Петров · свободен' },
  { value: 'anna',  label: 'Анна Лис · свободна' },
  { value: 'oleg',  label: 'Олег Гром · в рейсе', disabled: true },
];

function Flag({ code }: { code: string }) {
  return <img src={`https://flagcdn.com/w40/${code}.png`} width={24} height={18} style={{ borderRadius: 3, verticalAlign: 'middle' }} />;
}

export default function JobDetailPage() {
  const setTitle = useContext(PageTitleContext);
  const navigate = useNavigate();
  useEffect(() => setTitle('Контракт #' + JOB.id, `${JOB.from} → ${JOB.to}`), [setTitle]);
  useLucide([]);

  const perKm = Math.round(JOB.pay / JOB.km);

  return (
    <div style={{ maxWidth: 1100 }}>
      <button onClick={() => navigate('/market')} style={{ display: 'inline-flex', alignItems: 'center', gap: 7, background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', fontFamily: 'var(--font-sans)', fontWeight: 600, fontSize: 14, padding: 0, marginBottom: 16 }}>
        <Ic n="arrow-left" s={16} /> К рынку грузов
      </button>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 16 }}>
        {/* Left */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {/* Route hero */}
          <Card padding="lg">
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
              {JOB.urgent && <Badge tone="danger" dot>Срочный груз</Badge>}
              <Badge tone="neutral">Контракт #{JOB.id}</Badge>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 18, flexWrap: 'wrap' as const, marginBottom: 20 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
                <Flag code={JOB.fromCountry} />
                <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 22, color: 'var(--text-strong)' }}>{JOB.from}</span>
              </div>
              <div style={{ flex: '0 1 120px', height: 2, background: 'linear-gradient(90deg,var(--orange-300),var(--orange-500))' }}>
                <Ic n="truck" s={20} c="var(--orange-500)" />
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
                <Flag code={JOB.toCountry} />
                <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 22, color: 'var(--text-strong)' }}>{JOB.to}</span>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 24, paddingTop: 16, borderTop: '1px solid var(--border-subtle)' }}>
              {[['route','Расстояние',JOB.km+' км'],['clock','В пути','~'+Math.round(JOB.km/80)+' ч'],['coins','Ставка','€'+perKm+'/км']].map(([ic,l,v]) => (
                <div key={l as string} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <Ic n={ic as string} s={15} c="var(--accent)" />
                  <div>
                    <div style={{ fontSize: 11, color: 'var(--text-faint)' }}>{l as string}</div>
                    <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: 15, color: 'var(--text-strong)' }}>{v as string}</div>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Cargo */}
          <Card title="Груз" icon={<Ic n="box" s={16} />}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <span style={{ width: 56, height: 56, borderRadius: 'var(--radius-md)', background: 'var(--red-500)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Ic n={JOB.cargoIcon} s={28} c="#fff" />
              </span>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 18, color: 'var(--text-strong)', marginBottom: 6 }}>{JOB.cargo}</div>
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' as const }}>
                  {JOB.tags.map(t => <Badge key={t} tone="danger" size="sm">{t}</Badge>)}
                </div>
              </div>
              <Badge tone="info" size="sm">Требует: {JOB.dlc}</Badge>
            </div>
          </Card>

          {/* Route map */}
          <Card title="Маршрут на карте" icon={<Ic n="map" s={16} />} padding="none">
            <TripPlannerMap
              fromCity={JOB.from}
              toCity={JOB.to}
              game="ets2"
              interactive={false}
              height={280}
            />
          </Card>

          {/* Requirements */}
          <Card title="Требования" icon={<Ic n="clipboard-check" s={16} />}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              {REQS.map(r => (
                <div key={r.title} style={{ display: 'flex', gap: 11, padding: 12, borderRadius: 'var(--radius-md)', background: 'var(--ink-50)' }}>
                  <span style={{ width: 34, height: 34, borderRadius: 'var(--radius-md)', background: 'var(--surface-card)', border: '1px solid var(--border-subtle)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <Ic n={r.icon} s={16} c="var(--accent)" />
                  </span>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-strong)' }}>{r.title}</div>
                    <div style={{ fontSize: 12.5, color: 'var(--text-muted)', marginTop: 1 }}>{r.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Right rail */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <Card tone="dark" padding="lg">
            <div style={{ fontSize: 13, color: 'var(--text-on-dark-muted)', marginBottom: 4 }}>Оплата за рейс</div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 38, fontWeight: 700, color: '#fff', lineHeight: 1 }}>€{JOB.pay.toLocaleString('ru')}</div>
            <div style={{ fontSize: 12.5, color: 'var(--orange-300)', marginTop: 6 }}>€{perKm}/км · выше среднего на рынке</div>
            <div style={{ height: 1, background: 'var(--border-on-dark)', margin: '16px 0' }} />
            <div style={{ fontSize: 13, color: 'var(--text-on-dark-muted)', marginBottom: 8 }}>Назначить водителя</div>
            <select style={{ width: '100%', height: 38, padding: '0 10px', borderRadius: 'var(--radius-md)', border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.05)', color: '#fff', fontFamily: 'var(--font-sans)', fontSize: 13, outline: 'none', marginBottom: 14 }}>
              {DRIVERS.map(d => <option key={d.value} value={d.value} disabled={d.disabled}>{d.label}</option>)}
            </select>
            <Button variant="primary" size="lg" fullWidth iconLeft={<Ic n="navigation" s={17} />}>Взять рейс</Button>
          </Card>

          <Card title="Заказчик" icon={<Ic n="building" s={16} />}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <span style={{ width: 44, height: 44, borderRadius: 'var(--radius-md)', background: 'var(--ink-100)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Ic n="factory" s={22} c="var(--text-muted)" />
              </span>
              <div>
                <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-strong)' }}>Bilberg Logistics AG</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 12.5, color: 'var(--text-muted)', marginTop: 2 }}>
                  <Ic n="star" s={13} c="var(--amber-500)" /> 4.8 · 1 240 рейсов
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
