import { useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { PageTitleContext } from '../../components/layout/AppShell';
import { Card }   from '../../components/ds/Card';
import { Button } from '../../components/ds/Button';
import { Ic, useLucide } from '../../components/ds/Ic';

const JOB = {
  id: 'job_2024_06_22_001',
  from: 'Hamburg',   fromCode: 'de',
  to: 'Stockholm',   toCode: 'se',
  cargo: 'Электроника', mass: 18.4,
  game: 'ETS2', truck: 'Volvo FH16 750',
  driver: 'Иван Петров',
  date: 'Вчера, 22:40', duration: '12ч 42м',
  km: 1040, avgSpeed: 82, topSpeed: 98,
  pay: 6240, bonusCargo: 780, bonusTime: 310, fines: 0, fuelCost: 420, netIncome: 6910,
  fuelUsed: 184, fuelPer100: 17.7, avgRpm: 1380,
  harshBrakes: 2, speedViolations: 1, cargoIntegrity: 100,
  repBefore: 4.78, repAfter: 4.80,
  waypoints: [
    { city: 'Hamburg',    time: '10:00' },
    { city: 'Kopenhagen', time: '13:20' },
    { city: 'Malmö',      time: '15:05' },
    { city: 'Stockholm',  time: '22:40' },
  ],
  events: [
    { time: '10:00', icon: 'navigation',     color: 'var(--green-500)', text: 'Рейс начат · Hamburg, Kühne+Nagel' },
    { time: '11:42', icon: 'alert-triangle', color: 'var(--amber-400)', text: 'Незначительное превышение скорости (94/90 км/ч)' },
    { time: '13:21', icon: 'flag',           color: 'var(--blue-400)',  text: 'Чекпоинт Kopenhagen пройден' },
    { time: '15:06', icon: 'flag',           color: 'var(--blue-400)',  text: 'Чекпоинт Malmö пройден' },
    { time: '19:15', icon: 'fuel',           color: 'var(--orange-400)', text: 'Заправка · 340 л' },
    { time: '22:40', icon: 'check-circle',   color: 'var(--green-500)', text: 'Рейс завершён · Stockholm, DB Schenker' },
  ],
  skills: [
    { icon: 'route',    color: 'var(--blue-500)',  label: 'Дальние расстояния', xp: 480 },
    { icon: 'package',  color: 'var(--amber-500)', label: 'Хрупкий груз',        xp: 220 },
    { icon: 'leaf',     color: 'var(--green-500)', label: 'Эко-вождение',         xp: 160 },
  ],
};

function StatBox({ label, value, unit, big, color }: { label: string; value: string | number; unit?: string; big?: boolean; color?: string }) {
  return (
    <div style={{ background: 'var(--ink-50)', borderRadius: 'var(--radius-md)', padding: '12px 14px' }}>
      <div style={{ fontSize: 11.5, color: 'var(--text-faint)', marginBottom: 3 }}>{label}</div>
      <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 800, fontSize: big ? 22 : 17, color: color || 'var(--text-strong)', lineHeight: 1 }}>
        {value}{unit && <span style={{ fontSize: 12, color: 'var(--text-muted)', marginLeft: 3 }}>{unit}</span>}
      </div>
    </div>
  );
}

const PAY_ROWS = [
  ['Базовая оплата',   `+€${JOB.pay}`,        'var(--green-600)', false],
  ['Бонус за груз',    `+€${JOB.bonusCargo}`,  'var(--green-500)', false],
  ['Бонус за время',   `+€${JOB.bonusTime}`,   'var(--green-500)', false],
  ['Штрафы',           JOB.fines ? `-€${JOB.fines}` : '—', 'var(--red-500)',  false],
  ['Топливо',          `-€${JOB.fuelCost}`,    'var(--text-muted)', false],
  ['Чистая прибыль',   `+€${JOB.netIncome}`,   'var(--green-600)', true ],
] as const;

export default function CompletedJobDetailPage() {
  const setTitle = useContext(PageTitleContext);
  const navigate = useNavigate();
  useEffect(() => setTitle(`Рейс #${JOB.id.slice(-3)}`, `${JOB.from} → ${JOB.to} · завершён`), [setTitle]);
  useLucide([]);

  return (
    <div style={{ maxWidth: 1100 }}>
      <button onClick={() => navigate(-1)} style={{ display: 'inline-flex', alignItems: 'center', gap: 7, background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', fontFamily: 'var(--font-sans)', fontWeight: 600, fontSize: 14, padding: 0, marginBottom: 16 }}>
        <Ic n="arrow-left" s={16} /> Назад
      </button>

      {/* Hero */}
      <div style={{ borderRadius: 'var(--radius-lg)', background: 'var(--ink-900)', border: '1px solid var(--border-subtle)', padding: 24, marginBottom: 16, position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 4, background: 'linear-gradient(90deg,var(--green-500),var(--blue-500))' }} />
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 20 }}>
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase' as const, color: 'var(--green-400)', marginBottom: 6 }}>✓ Рейс завершён · {JOB.game}</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <img src={`https://flagcdn.com/w20/${JOB.fromCode}.png`} alt="" style={{ width: 24, height: 18, borderRadius: 3 }} />
              <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 900, fontSize: 28, color: '#fff' }}>{JOB.from}</span>
              <Ic n="arrow-right" s={22} c="rgba(255,255,255,0.2)" />
              <img src={`https://flagcdn.com/w20/${JOB.toCode}.png`} alt="" style={{ width: 24, height: 18, borderRadius: 3 }} />
              <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 900, fontSize: 28, color: '#fff' }}>{JOB.to}</span>
            </div>
            <div style={{ fontSize: 13.5, color: 'rgba(255,255,255,0.4)', marginTop: 4 }}>{JOB.cargo} · {JOB.mass}т · {JOB.truck}</div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 900, fontSize: 32, color: 'var(--green-400)', lineHeight: 1 }}>€{JOB.netIncome.toLocaleString('ru')}</div>
            <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.3)', marginTop: 4 }}>{JOB.date} · {JOB.duration}</div>
          </div>
        </div>
        {/* Waypoints */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 0 }}>
          {JOB.waypoints.map((w, i) => (
            <div key={w.city} style={{ display: 'flex', alignItems: 'center', flex: i < JOB.waypoints.length - 1 ? 1 : 'none' }}>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                <div style={{ width: 12, height: 12, borderRadius: '50%', background: 'var(--green-500)', border: '2px solid var(--green-500)' }} />
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1 }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, color: 'rgba(255,255,255,0.5)', whiteSpace: 'nowrap' as const }}>{w.city}</span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'rgba(255,255,255,0.3)' }}>{w.time}</span>
                </div>
              </div>
              {i < JOB.waypoints.length - 1 && <div style={{ flex: 1, height: 2, background: 'var(--green-500)', opacity: 0.5 }} />}
            </div>
          ))}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 16 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {/* Payment */}
          <Card title="Расчёт оплаты" icon={<Ic n="wallet" s={17} />}>
            <div>
              {PAY_ROWS.map(([label, value, color, isTot], i) => (
                <div key={label} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderTop: i ? '1px solid var(--border-subtle)' : 'none', borderBottom: isTot ? '2px solid var(--border-subtle)' : 'none', marginTop: isTot ? 4 : 0 }}>
                  <span style={{ fontSize: isTot ? 14 : 13.5, fontWeight: isTot ? 800 : 500, color: 'var(--text-body)' }}>{label}</span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontWeight: isTot ? 900 : 700, fontSize: isTot ? 18 : 13.5, color }}>{value}</span>
                </div>
              ))}
            </div>
          </Card>

          {/* Driving stats */}
          <Card title="Статистика вождения" icon={<Ic n="activity" s={17} />}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 10 }}>
              <StatBox label="Пробег"             value={JOB.km}              unit="км"   big />
              <StatBox label="Ср. скорость"        value={JOB.avgSpeed}        unit="км/ч" />
              <StatBox label="Макс. скорость"      value={JOB.topSpeed}        unit="км/ч" />
              <StatBox label="Расход топлива"      value={JOB.fuelUsed}        unit="л"   />
              <StatBox label="Л/100км"             value={JOB.fuelPer100}                  />
              <StatBox label="Ср. RPM"             value={JOB.avgRpm}                      />
              <StatBox label="Резких торможений"   value={JOB.harshBrakes}    color={JOB.harshBrakes > 3 ? 'var(--red-500)' : undefined} />
              <StatBox label="Нарушений скорости"  value={JOB.speedViolations} color={JOB.speedViolations > 0 ? 'var(--amber-600)' : undefined} />
              <StatBox label="Целостность груза"   value={JOB.cargoIntegrity + '%'} color="var(--green-600)" />
            </div>
          </Card>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {/* Reputation */}
          <Card title="Репутация" icon={<Ic n="star" s={17} />}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '8px 0' }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 900, fontSize: 28, color: 'var(--text-strong)' }}>{JOB.repBefore}</div>
                <div style={{ fontSize: 11.5, color: 'var(--text-muted)', marginTop: 2 }}>До рейса</div>
              </div>
              <Ic n="arrow-right" s={20} c="var(--text-faint)" />
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 900, fontSize: 28, color: 'var(--green-600)' }}>{JOB.repAfter}</div>
                <div style={{ fontSize: 11.5, color: 'var(--text-muted)', marginTop: 2 }}>После рейса</div>
              </div>
              <div style={{ marginLeft: 'auto', padding: '6px 14px', borderRadius: 'var(--radius-pill)', background: 'var(--green-100)', color: 'var(--green-700)', fontFamily: 'var(--font-mono)', fontWeight: 800, fontSize: 16 }}>
                +{((JOB.repAfter - JOB.repBefore) * 100).toFixed(0)}%
              </div>
            </div>
          </Card>

          {/* Skills XP */}
          <Card title="Опыт навыков" icon={<Ic n="zap" s={17} />}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {JOB.skills.map(s => (
                <div key={s.label} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <span style={{ width: 26, height: 26, borderRadius: 'var(--radius-sm)', background: s.color + '22', display: 'grid', placeItems: 'center', flexShrink: 0 }}>
                    <Ic n={s.icon} s={14} c={s.color} />
                  </span>
                  <span style={{ flex: 1, fontSize: 13.5, color: 'var(--text-body)' }}>{s.label}</span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 800, fontSize: 14, color: 'var(--blue-600)' }}>+{s.xp} XP</span>
                </div>
              ))}
            </div>
          </Card>

          {/* Event log */}
          <Card title="События рейса" padding="none">
            {JOB.events.map((e, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, padding: '11px 18px', borderTop: i ? '1px solid var(--border-subtle)' : 'none' }}>
                <span style={{ width: 28, height: 28, borderRadius: 'var(--radius-sm)', background: 'var(--ink-50)', display: 'grid', placeItems: 'center', flexShrink: 0 }}>
                  <Ic n={e.icon} s={14} c={e.color} />
                </span>
                <span style={{ flex: 1, fontSize: 13, color: 'var(--text-body)', lineHeight: 1.45 }}>{e.text}</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-faint)', flexShrink: 0 }}>{e.time}</span>
              </div>
            ))}
          </Card>

          {/* Actions */}
          <div style={{ display: 'flex', gap: 10 }}>
            <Button variant="primary" fullWidth iconLeft={<Ic n="repeat" s={16} />}>Повторить маршрут</Button>
            <Button variant="secondary" iconLeft={<Ic n="share-2" s={16} />}>Поделиться</Button>
          </div>
        </div>
      </div>
    </div>
  );
}
