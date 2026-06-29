import { useContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PageTitleContext } from '../../components/layout/AppShell';
import { Card }   from '../../components/ds/Card';
import { Button } from '../../components/ds/Button';
import { Input }  from '../../components/ds/Input';
import { Select } from '../../components/ds/Select';
import { Badge }  from '../../components/ds/Badge';
import { Ic, useLucide } from '../../components/ds/Ic';

const GAMES = [
  { value: 'ets2', label: 'Euro Truck Simulator 2' },
  { value: 'ats',  label: 'American Truck Simulator' },
  { value: 'both', label: 'ETS2 + ATS' },
];

const REGIONS_ETS2 = ['Западная Европа', 'Скандинавия', 'Восточная Европа', 'Балканы', 'Средиземноморье'];
const REGIONS_ATS  = ['Southwest', 'Mountain West', 'Northwest', 'Midwest', 'South'];

function slugify(s: string) {
  return s.toLowerCase().replace(/[^a-z0-9Ѐ-ӿ]+/g, '-').replace(/^-|-$/g, '');
}

export default function CreateCompany() {
  const setTitle  = useContext(PageTitleContext);
  const navigate  = useNavigate();

  const [name,    setName]    = useState('');
  const [slug,    setSlug]    = useState('');
  const [slugMan, setSlugMan] = useState(false);
  const [game,    setGame]    = useState('ets2');
  const [region,  setRegion]  = useState('');
  const [desc,    setDesc]    = useState('');
  const [tag,     setTag]     = useState('');
  const [step,    setStep]    = useState(1);

  useEffect(() => setTitle('Создать ВТК', 'Новая виртуальная транспортная компания'), [setTitle]);
  useLucide([step]);

  useEffect(() => {
    if (!slugMan && name) setSlug(slugify(name));
  }, [name, slugMan]);

  const regions = game === 'ats' ? REGIONS_ATS : REGIONS_ETS2;

  const step1Valid = name.trim().length >= 3 && slug.length >= 2 && tag.trim().length >= 2;
  const step2Valid = game && region;

  function handleSubmit() {
    navigate(`/company/${slug}`);
  }

  return (
    <div style={{ maxWidth: 640, display: 'flex', flexDirection: 'column', gap: 20 }}>

      {/* Steps indicator */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 0 }}>
        {[1, 2, 3].map((s, i) => (
          <div key={s} style={{ display: 'flex', alignItems: 'center', flex: i < 2 ? 1 : undefined }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{
                width: 28, height: 28, borderRadius: '50%', flexShrink: 0,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: step > s ? 'var(--green-500)' : step === s ? 'var(--orange-500)' : 'var(--ink-200)',
                color: step >= s ? '#fff' : 'var(--text-faint)',
                fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: 13,
                boxShadow: step === s ? 'var(--shadow-accent)' : 'none',
              }}>
                {step > s ? <Ic n="check" s={15} /> : s}
              </div>
              <span style={{ fontSize: 13, fontWeight: 600, color: step === s ? 'var(--text-strong)' : 'var(--text-faint)', whiteSpace: 'nowrap' }}>
                {['Название', 'Игра и регион', 'Описание'][s - 1]}
              </span>
            </div>
            {i < 2 && <div style={{ flex: 1, height: 1, background: step > s + 0 ? 'var(--green-400)' : 'var(--border-subtle)', margin: '0 12px' }} />}
          </div>
        ))}
      </div>

      {/* Step 1 — Название и тег */}
      {step === 1 && (
        <Card padding="lg">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div>
              <label style={{ display: 'block', fontSize: 12, fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: 7 }}>
                Название компании *
              </label>
              <Input
                value={name} onChange={(e: any) => setName(e.target.value)}
                placeholder="EuroТранс Логистик"
                size="lg"
              />
              <div style={{ fontSize: 12, color: 'var(--text-faint)', marginTop: 5 }}>
                Минимум 3 символа. Именно так вас будут видеть другие игроки.
              </div>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: 12, fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: 7 }}>
                Тег (3–5 букв) *
              </label>
              <Input
                value={tag}
                onChange={(e: any) => setTag(e.target.value.toUpperCase().slice(0, 5))}
                placeholder="ETX"
                size="lg"
                style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, letterSpacing: '0.1em' }}
              />
              <div style={{ fontSize: 12, color: 'var(--text-faint)', marginTop: 5 }}>
                Короткий идентификатор — отображается рядом с именем в конвоях.
              </div>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: 12, fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: 7 }}>
                URL-адрес *
              </label>
              <div style={{ display: 'flex', alignItems: 'center', gap: 0, background: 'var(--surface-sunken)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-md)', overflow: 'hidden' }}>
                <span style={{ padding: '0 12px', fontSize: 13, color: 'var(--text-faint)', fontFamily: 'var(--font-mono)', whiteSpace: 'nowrap', borderRight: '1px solid var(--border-subtle)', height: 42, display: 'flex', alignItems: 'center' }}>
                  truckdrive.io/
                </span>
                <input
                  value={slug}
                  onChange={(e: any) => { setSlug(e.target.value); setSlugMan(true); }}
                  placeholder="euro-trans"
                  style={{ flex: 1, height: 42, padding: '0 12px', background: 'transparent', border: 'none', outline: 'none', fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--text-strong)' }}
                />
              </div>
              <div style={{ fontSize: 12, color: 'var(--text-faint)', marginTop: 5 }}>
                Заполняется автоматически. Только буквы, цифры и дефис.
              </div>
            </div>

            <Button
              variant="primary" size="lg" fullWidth
              disabled={!step1Valid}
              iconRight={<Ic n="arrow-right" s={17} />}
              onClick={() => setStep(2)}
            >
              Далее
            </Button>
          </div>
        </Card>
      )}

      {/* Step 2 — Игра и регион */}
      {step === 2 && (
        <Card padding="lg">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div>
              <label style={{ display: 'block', fontSize: 12, fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: 7 }}>
                Игра *
              </label>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 10 }}>
                {GAMES.map(g => (
                  <button
                    key={g.value}
                    onClick={() => { setGame(g.value); setRegion(''); }}
                    style={{
                      padding: '12px 8px', borderRadius: 'var(--radius-md)', cursor: 'pointer', textAlign: 'center',
                      border: `2px solid ${game === g.value ? 'var(--orange-500)' : 'var(--border-subtle)'}`,
                      background: game === g.value ? 'var(--orange-50,rgba(255,107,26,0.06))' : 'var(--surface-card)',
                      color: game === g.value ? 'var(--orange-700)' : 'var(--text-body)',
                      fontFamily: 'var(--font-sans)', fontWeight: 700, fontSize: 13,
                      boxShadow: game === g.value ? 'var(--shadow-accent)' : 'none',
                    }}
                  >
                    {g.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: 12, fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: 7 }}>
                Базовый регион *
              </label>
              <Select
                value={region}
                onChange={(e: any) => setRegion(e.target.value)}
                options={[{ value: '', label: 'Выберите регион…' }, ...regions.map(r => ({ value: r, label: r }))]}
              />
            </div>

            <div style={{ padding: '12px 14px', borderRadius: 'var(--radius-md)', background: 'var(--ink-50)', border: '1px solid var(--border-subtle)', display: 'flex', gap: 10, alignItems: 'flex-start' }}>
              <Ic n="info" s={16} c="var(--text-muted)" style={{ marginTop: 1 }} />
              <div style={{ fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.5 }}>
                Базовый регион влияет на стартовые маршруты и начальные контракты. Вы всегда сможете расширить географию позже.
              </div>
            </div>

            <div style={{ display: 'flex', gap: 10 }}>
              <Button variant="secondary" size="lg" fullWidth onClick={() => setStep(1)} iconLeft={<Ic n="arrow-left" s={17} />}>
                Назад
              </Button>
              <Button
                variant="primary" size="lg" fullWidth
                disabled={!step2Valid}
                iconRight={<Ic n="arrow-right" s={17} />}
                onClick={() => setStep(3)}
              >
                Далее
              </Button>
            </div>
          </div>
        </Card>
      )}

      {/* Step 3 — Описание и финал */}
      {step === 3 && (
        <Card padding="lg">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div>
              <label style={{ display: 'block', fontSize: 12, fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: 7 }}>
                Описание компании
              </label>
              <textarea
                value={desc}
                onChange={(e: any) => setDesc(e.target.value)}
                placeholder="Расскажите о стиле игры, требованиях к водителям, специализации…"
                rows={4}
                style={{
                  width: '100%', padding: '10px 12px', background: 'var(--surface-sunken)',
                  border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-md)',
                  fontFamily: 'var(--font-sans)', fontSize: 14, color: 'var(--text-body)',
                  outline: 'none', resize: 'vertical', boxSizing: 'border-box',
                }}
              />
            </div>

            {/* Preview card */}
            <div style={{ padding: '14px 16px', borderRadius: 'var(--radius-md)', background: 'var(--ink-900)', border: '1px solid var(--ink-700)' }}>
              <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--text-on-dark-muted)', marginBottom: 10 }}>
                Предпросмотр
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ width: 40, height: 40, borderRadius: 'var(--radius-md)', background: 'var(--orange-500)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Ic n="container" s={20} c="#fff" />
                </div>
                <div>
                  <div style={{ color: '#fff', fontWeight: 700, fontSize: 15 }}>{name || 'Название компании'}</div>
                  <div style={{ display: 'flex', gap: 8, marginTop: 4 }}>
                    <Badge tone="dark" size="sm">{tag || 'TAG'}</Badge>
                    <Badge tone={game === 'ats' ? 'warning' : 'info'} size="sm">{game.toUpperCase()}</Badge>
                    {region && <Badge tone="neutral" size="sm">{region}</Badge>}
                  </div>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: 10 }}>
              <Button variant="secondary" size="lg" fullWidth onClick={() => setStep(2)} iconLeft={<Ic n="arrow-left" s={17} />}>
                Назад
              </Button>
              <Button
                variant="primary" size="lg" fullWidth
                iconLeft={<Ic n="building-2" s={17} />}
                onClick={handleSubmit}
              >
                Создать компанию
              </Button>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
}
