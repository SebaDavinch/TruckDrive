import { useContext, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { PageTitleContext } from '../../components/layout/AppShell';
import { Card }   from '../../components/ds/Card';
import { Badge }  from '../../components/ds/Badge';
import { Button } from '../../components/ds/Button';
import { Avatar } from '../../components/ds/Avatar';
import { Stat }   from '../../components/ds/Stat';
import { Ic, useLucide } from '../../components/ds/Ic';

const TRUCK = {
  id: 'T-014',
  model: 'Scania R 730',
  brand: 'Scania',
  plate: 'ETX-014',
  driver: 'Иван Петров',
  mileage: 284500,
  condition: 82,
  game: 'ETS2' as const,
};

const SPECS = [
  ['cog',        'Двигатель',          'V8 16.4 л'],
  ['zap',        'Мощность',           '730 л.с.'],
  ['gauge',      'Крутящий момент',    '3 500 Н·м'],
  ['fuel',       'Бак',                '1 200 л'],
  ['settings-2', 'КПП',               'Opticruise 14 ст.'],
  ['weight',     'Снаряжённая масса',  '8 200 кг'],
];

const TRIPS = [
  ['Berlin',  'Warszawa', '412 км',  '€2 480',  '2 дн назад'],
  ['Hamburg', 'München',  '775 км',  '€4 100',  '4 дн назад'],
  ['Praha',   'Wien',     '295 км',  '€1 690',  '5 дн назад'],
];

export default function TruckDetailPage() {
  const setTitle = useContext(PageTitleContext);
  const navigate = useNavigate();
  const { id: _id } = useParams();
  useEffect(() => setTitle(TRUCK.model, `${TRUCK.brand} · ${TRUCK.plate}`), [setTitle]);
  useLucide([]);

  const condTone = TRUCK.condition >= 70 ? 'var(--green-500)' : TRUCK.condition >= 40 ? 'var(--amber-500)' : 'var(--red-500)';

  return (
    <div style={{ maxWidth: 1100 }}>
      <button onClick={() => navigate(-1)} style={{ display: 'inline-flex', alignItems: 'center', gap: 7, background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', fontFamily: 'var(--font-sans)', fontWeight: 600, fontSize: 14, padding: 0, marginBottom: 16 }}>
        <Ic n="arrow-left" s={16} /> К автопарку
      </button>

      {/* Hero screenshot slot */}
      <div style={{ position: 'relative', borderRadius: 'var(--radius-lg)', overflow: 'hidden', border: '1px solid var(--border-subtle)', boxShadow: 'var(--shadow-sm)', marginBottom: 16 }}>
        <div style={{ position: 'relative', height: 300, background: 'var(--ink-900)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          {/* Placeholder art */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, opacity: 0.25 }}>
            <Ic n="truck" s={64} c="#fff" />
            <span style={{ color: '#fff', fontSize: 13 }}>Перетащите скриншот грузовика из игры</span>
          </div>
          {/* Overlay gradient */}
          <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(to top, rgba(14,17,22,0.92) 0%, rgba(14,17,22,0.1) 45%, transparent 70%)', pointerEvents: 'none' }} />
          {/* Top badges */}
          <div style={{ position: 'absolute', top: 16, left: 16, display: 'flex', gap: 8 }}>
            <Badge tone="neutral">{TRUCK.game}</Badge>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '5px 11px', borderRadius: 'var(--radius-pill)', background: 'rgba(14,17,22,0.6)', backdropFilter: 'blur(6px)', color: '#fff', fontSize: 12.5, fontWeight: 600 }}>
              <Ic n="camera" s={14} /> Скриншот из игры
            </span>
          </div>
          {/* Bottom info */}
          <div style={{ position: 'absolute', left: 24, bottom: 18, right: 24, display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 16 }}>
            <div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--orange-300)', fontWeight: 700, letterSpacing: '0.04em' }}>{TRUCK.brand.toUpperCase()}</div>
              <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 34, color: '#fff', margin: '2px 0 0', letterSpacing: '-0.01em', textShadow: '0 2px 12px rgba(0,0,0,0.5)' }}>{TRUCK.model}</h1>
            </div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '8px 14px', borderRadius: 'var(--radius-md)', background: '#F4C20D', boxShadow: 'var(--shadow-md)' }}>
              <span style={{ width: 6, height: 18, background: '#0E1116', borderRadius: 1 }} />
              <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 800, fontSize: 18, color: '#0E1116', letterSpacing: '0.06em' }}>{TRUCK.plate}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Body */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 16 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {/* Stats strip */}
          <Card padding="lg">
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 16 }}>
              <Stat label="Пробег"   value={(TRUCK.mileage / 1000).toFixed(1) + 'к'} unit="км"   icon={<Ic n="route"   s={15} />} />
              <Stat label="Рейсов"   value="186"                                                   icon={<Ic n="package" s={15} />} />
              <Stat label="Доход"    value="€842к"                                                  icon={<Ic n="coins"   s={15} />} />
            </div>
            {/* Condition bar */}
            <div style={{ marginTop: 18, paddingTop: 16, borderTop: '1px solid var(--border-subtle)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 7 }}>
                <span style={{ color: 'var(--text-muted)', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <Ic n="wrench" s={14} /> Состояние машины
                </span>
                <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, color: condTone }}>{TRUCK.condition}%</span>
              </div>
              <div style={{ height: 10, borderRadius: 'var(--radius-pill)', background: 'var(--ink-100)', overflow: 'hidden' }}>
                <div style={{ width: TRUCK.condition + '%', height: '100%', background: condTone, borderRadius: 'var(--radius-pill)' }} />
              </div>
              {TRUCK.condition < 70 && (
                <div style={{ fontSize: 12, color: 'var(--amber-600)', marginTop: 7, display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                  <Ic n="alert-triangle" s={13} /> Рекомендуется ТО
                </div>
              )}
            </div>
          </Card>

          {/* Specs */}
          <Card title="Характеристики" icon={<Ic n="cog" s={17} />}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 0 }}>
              {SPECS.map(([ic, label, val], i) => (
                <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 11, padding: '11px 4px', borderBottom: i < SPECS.length - 2 ? '1px solid var(--border-subtle)' : 'none' }}>
                  <Ic n={ic} s={17} c="var(--text-faint)" />
                  <span style={{ flex: 1, fontSize: 13.5, color: 'var(--text-muted)' }}>{label}</span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13.5, fontWeight: 700, color: 'var(--text-strong)' }}>{val}</span>
                </div>
              ))}
            </div>
          </Card>

          {/* Recent trips */}
          <Card title="Последние рейсы" icon={<Ic n="history" s={17} />}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              {TRIPS.map(([from, to, km, pay, when], i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 4px', borderTop: i ? '1px solid var(--border-subtle)' : 'none' }}>
                  <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 8, fontSize: 13.5, fontWeight: 600, color: 'var(--text-strong)' }}>
                    {from} <Ic n="arrow-right" s={14} c="var(--text-faint)" /> {to}
                  </div>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12.5, color: 'var(--text-muted)' }}>{km}</span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, fontWeight: 700, color: 'var(--green-600)', width: 64, textAlign: 'right' as const }}>{pay}</span>
                  <span style={{ fontSize: 11.5, color: 'var(--text-faint)', width: 84, textAlign: 'right' as const }}>{when}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Right rail */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <Card title="Закреплённый водитель" icon={<Ic n="user" s={17} />}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <Avatar name={TRUCK.driver} size="lg" status="driving" />
              <div>
                <div style={{ fontSize: 15.5, fontWeight: 700, color: 'var(--text-strong)' }}>{TRUCK.driver}</div>
                <div style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>Старший водитель</div>
              </div>
            </div>
            <div style={{ marginTop: 14 }}>
              <Button variant="secondary" fullWidth iconLeft={<Ic n="repeat" s={16} />}>Переназначить</Button>
            </div>
          </Card>
          <Card padding="lg">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <Button variant="primary"   fullWidth iconLeft={<Ic n="wrench"  s={16} />}>Отправить на ТО</Button>
              <Button variant="secondary" fullWidth iconLeft={<Ic n="palette" s={16} />}>Скин и брендинг</Button>
              <Button variant="ghost"     fullWidth iconLeft={<Ic n="trash-2" s={16} />}>Продать машину</Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
