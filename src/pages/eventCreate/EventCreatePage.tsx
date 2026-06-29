import { useContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PageTitleContext } from '../../components/layout/AppShell';
import { Card }   from '../../components/ds/Card';
import { Badge }  from '../../components/ds/Badge';
import { Button } from '../../components/ds/Button';
import { Switch } from '../../components/ds/Switch';
import { Ic, useLucide } from '../../components/ds/Ic';

const TYPES = [
  { id: 'convoy',  name: 'Конвой',           icon: 'radio',              desc: 'Совместная поездка колонной',        tone: 'accent'  as const },
  { id: 'race',    name: 'Соревнование',      icon: 'flag-triangle-right', desc: 'Гонка на время по маршруту',         tone: 'info'    as const },
  { id: 'season',  name: 'Сезонное',          icon: 'sparkles',           desc: 'Длительный зачёт за период',         tone: 'warning' as const },
  { id: 'charity', name: 'Благотворительное', icon: 'heart-handshake',    desc: 'Сбор и доставка грузов помощи',      tone: 'success' as const },
];

const STEPS = ['Тип', 'Маршрут', 'Детали', 'Правила'];

const RULE_PRESETS = [
  { id: 'speed',    icon: 'gauge',  text: 'Ограничение скорости 90 км/ч' },
  { id: 'distance', icon: 'users',  text: 'Дистанция 50 м в колонне' },
  { id: 'voice',    icon: 'radio',  text: 'Голосовая связь обязательна' },
  { id: 'noram',    icon: 'ban',    text: 'Запрет тарана и блокировки' },
  { id: 'photo',    icon: 'camera', text: 'Скриншоты приветствуются' },
];

const CITIES = ['Berlin','Paris','London','Amsterdam','Stockholm','Oslo','Praha','Wien','Warszawa','Madrid','Roma','München'];

function Stepper({ step }: { step: number }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', marginBottom: 26 }}>
      {STEPS.map((s, i) => (
        <div key={s} style={{ display: 'flex', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
            <span style={{ width: 28, height: 28, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: 13, background: i < step ? 'var(--green-500)' : i === step ? 'var(--orange-500)' : 'var(--ink-100)', color: i <= step ? '#fff' : 'var(--text-faint)' }}>
              {i < step ? <Ic n="check" s={14} c="#fff" /> : (i + 1)}
            </span>
            <span style={{ fontSize: 13, fontWeight: 700, color: i === step ? 'var(--text-strong)' : 'var(--text-faint)' }}>{s}</span>
          </div>
          {i < STEPS.length - 1 && <div style={{ width: 40, height: 2, margin: '0 12px', background: i < step ? 'var(--green-500)' : 'var(--border-subtle)' }} />}
        </div>
      ))}
    </div>
  );
}

export default function EventCreatePage() {
  const setTitle = useContext(PageTitleContext);
  const navigate = useNavigate();
  useEffect(() => setTitle('Создать событие', 'Новый конвой или ивент'), [setTitle]);
  const [step, setStep] = useState(0);
  const [type, setType] = useState('convoy');
  const [rules, setRules] = useState(['speed', 'distance', 'voice']);
  const [fromCity, setFromCity] = useState('Berlin');
  const [toCity, setToCity] = useState('Paris');
  useLucide([step, type]);

  const tdef = TYPES.find(t => t.id === type)!;
  const toggleRule = (k: string) => setRules(r => r.includes(k) ? r.filter(x => x !== k) : [...r, k]);

  const stepType = (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
      {TYPES.map(t => (
        <button key={t.id} onClick={() => setType(t.id)} style={{ display: 'flex', gap: 13, alignItems: 'flex-start', padding: 16, borderRadius: 'var(--radius-md)', cursor: 'pointer', textAlign: 'left', background: type === t.id ? 'var(--orange-50)' : 'var(--surface-card)', border: `2px solid ${type === t.id ? 'var(--orange-500)' : 'var(--border-subtle)'}` }}>
          <span style={{ width: 42, height: 42, borderRadius: 'var(--radius-md)', background: 'var(--ink-50)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <Ic n={t.icon} s={21} c="var(--accent)" />
          </span>
          <div>
            <div style={{ fontSize: 15, fontWeight: 800, color: 'var(--text-strong)' }}>{t.name}</div>
            <div style={{ fontSize: 12.5, color: 'var(--text-muted)', marginTop: 3, lineHeight: 1.4 }}>{t.desc}</div>
          </div>
        </button>
      ))}
    </div>
  );

  const stepRoute = (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', gap: 14, alignItems: 'end' }}>
        <div>
          <div style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--text-strong)', marginBottom: 6 }}>Город отправления</div>
          <select value={fromCity} onChange={e => setFromCity(e.target.value)} style={{ width: '100%', height: 38, padding: '0 12px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-default)', background: 'var(--surface-input)', color: 'var(--text-strong)', fontFamily: 'var(--font-sans)', fontSize: 13, outline: 'none' }}>
            {CITIES.map(c => <option key={c}>{c}</option>)}
          </select>
        </div>
        <span style={{ paddingBottom: 6 }}><Ic n="arrow-right" s={20} c="var(--text-faint)" /></span>
        <div>
          <div style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--text-strong)', marginBottom: 6 }}>Город назначения</div>
          <select value={toCity} onChange={e => setToCity(e.target.value)} style={{ width: '100%', height: 38, padding: '0 12px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-default)', background: 'var(--surface-input)', color: 'var(--text-strong)', fontFamily: 'var(--font-sans)', fontSize: 13, outline: 'none' }}>
            {CITIES.filter(c => c !== fromCity).map(c => <option key={c}>{c}</option>)}
          </select>
        </div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: 14, borderRadius: 'var(--radius-md)', background: 'var(--ink-50)' }}>
        <Ic n="map-pin" s={16} c="var(--orange-500)" />
        <span style={{ fontWeight: 700, color: 'var(--text-strong)' }}>{fromCity}</span>
        <div style={{ flex: '0 1 90px', height: 2, background: 'linear-gradient(90deg,var(--orange-400),var(--orange-500))' }} />
        <span style={{ fontWeight: 700, color: 'var(--text-strong)' }}>{toCity}</span>
        <span style={{ marginLeft: 'auto', fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--text-muted)' }}>~1 080 км</span>
      </div>
    </div>
  );

  const stepDetails = (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div>
        <div style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--text-strong)', marginBottom: 6 }}>Название мероприятия</div>
        <input placeholder="Например: Большой летний конвой" style={{ width: '100%', height: 38, padding: '0 12px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-default)', background: 'var(--surface-input)', color: 'var(--text-strong)', fontFamily: 'var(--font-sans)', fontSize: 13, outline: 'none', boxSizing: 'border-box' as const }} />
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
        <div>
          <div style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--text-strong)', marginBottom: 6 }}>Дата и время</div>
          <input type="datetime-local" defaultValue="2026-07-12T19:00" style={{ width: '100%', height: 38, padding: '0 12px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-default)', background: 'var(--surface-input)', color: 'var(--text-strong)', fontFamily: 'var(--font-sans)', fontSize: 13, outline: 'none', boxSizing: 'border-box' as const }} />
        </div>
        <div>
          <div style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--text-strong)', marginBottom: 6 }}>Лимит участников</div>
          <input type="number" defaultValue={200} style={{ width: '100%', height: 38, padding: '0 12px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-default)', background: 'var(--surface-input)', color: 'var(--text-strong)', fontFamily: 'var(--font-sans)', fontSize: 13, outline: 'none', boxSizing: 'border-box' as const }} />
        </div>
      </div>
      <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: 14, borderRadius: 'var(--radius-md)', background: 'var(--ink-50)', cursor: 'pointer' }}>
        <div>
          <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-strong)' }}>Открыть для других ВТК</div>
          <div style={{ fontSize: 12.5, color: 'var(--text-muted)', marginTop: 1 }}>Событие появится в общем портале платформы</div>
        </div>
        <Switch defaultChecked />
      </label>
    </div>
  );

  const stepRules = (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      <div style={{ fontSize: 13.5, color: 'var(--text-muted)', marginBottom: 4 }}>Отметьте правила для участников:</div>
      {RULE_PRESETS.map(r => (
        <label key={r.id} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 14px', borderRadius: 'var(--radius-md)', cursor: 'pointer', background: rules.includes(r.id) ? 'var(--orange-50)' : 'var(--surface-card)', border: `1px solid ${rules.includes(r.id) ? 'var(--orange-300)' : 'var(--border-subtle)'}` }}>
          <span style={{ width: 32, height: 32, borderRadius: 'var(--radius-md)', background: 'var(--ink-50)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <Ic n={r.icon} s={16} c="var(--accent)" />
          </span>
          <span style={{ flex: 1, fontSize: 14, color: 'var(--text-body)' }}>{r.text}</span>
          <Switch checked={rules.includes(r.id)} onChange={() => toggleRule(r.id)} size="sm" />
        </label>
      ))}
    </div>
  );

  const bodies = [stepType, stepRoute, stepDetails, stepRules];

  return (
    <div style={{ maxWidth: 920 }}>
      <button onClick={() => navigate('/events')} style={{ display: 'inline-flex', alignItems: 'center', gap: 7, background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', fontFamily: 'var(--font-sans)', fontWeight: 600, fontSize: 14, padding: 0, marginBottom: 16 }}>
        <Ic n="arrow-left" s={16} /> К порталу мероприятий
      </button>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: 16, alignItems: 'start' }}>
        <Card padding="lg">
          <Stepper step={step} />
          {bodies[step]}
          <div style={{ display: 'flex', gap: 10, marginTop: 24, paddingTop: 18, borderTop: '1px solid var(--border-subtle)' }}>
            {step > 0 && <Button variant="secondary" onClick={() => setStep(step - 1)} iconLeft={<Ic n="arrow-left" s={15} />}>Назад</Button>}
            <div style={{ marginLeft: 'auto' }}>
              {step < STEPS.length - 1
                ? <Button variant="primary" onClick={() => setStep(step + 1)} iconRight={<Ic n="arrow-right" s={15} />}>Далее</Button>
                : <Button variant="primary" onClick={() => navigate('/events')} iconLeft={<Ic n="check" s={15} />}>Опубликовать событие</Button>}
            </div>
          </div>
        </Card>

        {/* Live preview */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.05em', textTransform: 'uppercase' as const, color: 'var(--text-faint)' }}>Предпросмотр</div>
          <div style={{ position: 'relative', borderRadius: 'var(--radius-lg)', overflow: 'hidden', background: 'var(--ink-900)', backgroundImage: 'radial-gradient(360px 160px at 85% -20%, rgba(255,107,26,0.26), transparent 60%)', padding: 18 }}>
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 5, background: 'repeating-linear-gradient(135deg,#0E1116 0 12px,var(--orange-500) 12px 24px)' }} />
            <Badge tone={tdef.tone} size="sm">{tdef.name}</Badge>
            <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 19, color: '#fff', margin: '10px 0 12px', lineHeight: 1.15 }}>Большой летний конвой</h3>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8, fontSize: 13, color: 'rgba(255,255,255,0.7)' }}>
              <Ic n="map-pin" s={13} c="var(--orange-400)" />
              <span style={{ fontWeight: 600 }}>{fromCity}</span>
              <Ic n="arrow-right" s={13} c="rgba(255,255,255,0.3)" />
              <span style={{ fontWeight: 600 }}>{toCity}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'rgba(255,255,255,0.4)', fontFamily: 'var(--font-mono)', fontSize: 12 }}>
              <Ic n="calendar-clock" s={13} c="var(--orange-400)" /> 12 июля · 19:00
            </div>
          </div>
          <div style={{ fontSize: 12, color: 'var(--text-faint)', lineHeight: 1.5 }}>Так событие увидят водители в портале мероприятий.</div>
        </div>
      </div>
    </div>
  );
}
