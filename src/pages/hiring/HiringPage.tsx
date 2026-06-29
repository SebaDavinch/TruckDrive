import { useContext, useEffect, useState } from 'react';
import { PageTitleContext } from '../../components/layout/AppShell';
import { Card }    from '../../components/ds/Card';
import { Badge }   from '../../components/ds/Badge';
import { Button }  from '../../components/ds/Button';
import { Avatar }  from '../../components/ds/Avatar';
import { Tabs }    from '../../components/ds/Tabs';
import { Stat }    from '../../components/ds/Stat';
import { DlcChip } from '../../components/ds/DlcChip';
import { Ic, useLucide } from '../../components/ds/Ic';

interface Applicant {
  id: number;
  name: string;
  lvl: number;
  km: string;
  rep: number;
  role: string;
  games: string[];
  owned: { name: string; game: 'ETS2' | 'ATS'; region: string }[];
  missing: { name: string; game: 'ETS2' | 'ATS'; region: string }[];
  note: string;
}

const APPLICANTS: Applicant[] = [
  {
    id: 1, name: 'mShadow', lvl: 24, km: '84 200', rep: 4.8, role: 'Дальнобой',
    games: ['ETS2', 'ATS'],
    owned: [
      { name: 'Iberia', game: 'ETS2', region: '#C60B1E' },
      { name: 'Road to the Black Sea', game: 'ETS2', region: '#E30A17' },
      { name: 'Texas', game: 'ATS', region: '#BF0A30' },
    ],
    missing: [],
    note: '2 года в ВТК «NordLine». Ищу активный конвой.',
  },
  {
    id: 2, name: 'Дарья Ким', lvl: 17, km: '51 900', rep: 4.9, role: 'Рефрижератор',
    games: ['ETS2'],
    owned: [
      { name: 'Scandinavia', game: 'ETS2', region: '#006DAC' },
      { name: 'Nordic Horizons', game: 'ETS2', region: '#003F87' },
    ],
    missing: [
      { name: 'Iberia', game: 'ETS2', region: '#C60B1E' },
    ],
    note: 'Люблю северные маршруты, всегда на связи.',
  },
  {
    id: 3, name: 'Viktor_77', lvl: 31, km: '142 600', rep: 4.6, role: 'Негабарит',
    games: ['ETS2', 'ATS'],
    owned: [
      { name: 'Vive la France!', game: 'ETS2', region: '#0055A4' },
      { name: 'Italia', game: 'ETS2', region: '#009246' },
      { name: 'Texas', game: 'ATS', region: '#BF0A30' },
      { name: 'Oregon', game: 'ATS', region: '#006400' },
    ],
    missing: [],
    note: 'Опыт спецтранспорта. Готов быть менеджером парка.',
  },
  {
    id: 4, name: 'Лена Дорн', lvl: 9, km: '18 400', rep: 4.7, role: 'Новичок',
    games: ['ETS2'],
    owned: [
      { name: 'Going East!', game: 'ETS2', region: '#D4213D' },
    ],
    missing: [
      { name: 'Beyond the Baltic Sea', game: 'ETS2', region: '#3DA5A0' },
      { name: 'Greece', game: 'ETS2', region: '#0D5EAF' },
    ],
    note: 'Недавно начала, быстро учусь. Нужна команда.',
  },
];

const POSITIONS = [
  { title: 'Старший водитель',      spots: 12, apps: 8, sub: 'Постоянный конвой ЕС' },
  { title: 'Водитель-рефрижератор', spots: 6,  apps: 3, sub: 'Скандинавия' },
  { title: 'Менеджер парка',        spots: 1,  apps: 5, sub: 'Управление 40+ машин' },
];

interface ToastState { kind: 'hire' | 'pass'; name: string }

function ApplicantCard({ a, onAct }: { a: Applicant; onAct: (id: number, kind: 'hire' | 'pass') => void }) {
  const hasMissing = a.missing.length > 0;
  return (
    <Card padding="lg">
      <div style={{ display: 'flex', gap: 16 }}>
        <Avatar name={a.name} size="lg" ring status="online" />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
            <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 19, color: 'var(--text-strong)' }}>{a.name}</span>
            <Badge tone="dark" size="sm">Lv. {a.lvl}</Badge>
            <span style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--text-muted)', padding: '3px 8px', borderRadius: 'var(--radius-sm)', background: 'var(--ink-50)', border: '1px solid var(--border-subtle)' }}>{a.role}</span>
          </div>
          <div style={{ display: 'flex', gap: 22, margin: '12px 0 4px' }}>
            <Stat label="Пробег"    value={a.km}            unit="км" size="sm" />
            <Stat label="Репутация" value={String(a.rep)}   unit="/5" size="sm" />
            <Stat label="Игры"      value={a.games.join(' · ')}       size="sm" />
          </div>
          <p style={{ fontSize: 13.5, lineHeight: 1.5, color: 'var(--text-muted)', margin: '8px 0 12px' }}>{a.note}</p>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--text-faint)', marginBottom: 7 }}>
            Карты DLC
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
            {a.owned.map(d => (
              <DlcChip key={d.name} name={d.name} game={d.game} region={d.region} owned size="sm" />
            ))}
            {a.missing.map(d => (
              <DlcChip key={d.name} name={d.name} game={d.game} region={d.region} owned={false} size="sm" />
            ))}
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, width: 130, flexShrink: 0 }}>
          {hasMissing ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11.5, fontWeight: 600, color: 'var(--amber-600)', background: 'var(--amber-100)', padding: '6px 9px', borderRadius: 'var(--radius-sm)' }}>
              <Ic n="alert-triangle" s={14} />
              Нет {a.missing.length} DLC
            </div>
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11.5, fontWeight: 600, color: 'var(--green-600)', background: 'var(--green-100)', padding: '6px 9px', borderRadius: 'var(--radius-sm)' }}>
              <Ic n="check-circle" s={14} />
              Готов
            </div>
          )}
          <Button variant="primary"   size="sm" fullWidth iconLeft={<Ic n="check" s={15} />} onClick={() => onAct(a.id, 'hire')}>Принять</Button>
          <Button variant="secondary" size="sm" fullWidth                                      onClick={() => onAct(a.id, 'pass')}>Отклонить</Button>
          <Button variant="ghost"     size="sm" fullWidth iconLeft={<Ic n="message-square" s={15} />}>Чат</Button>
        </div>
      </div>
    </Card>
  );
}

export default function HiringPage() {
  const setTitle = useContext(PageTitleContext);
  const [tab, setTab] = useState('applicants');
  const [list, setList] = useState(APPLICANTS);
  const [toast, setToast] = useState<ToastState | null>(null);

  useEffect(() => setTitle('Биржа найма', `${APPLICANTS.length} заявки на рассмотрении`), [setTitle]);
  useLucide([tab, list.length]);

  const act = (id: number, kind: 'hire' | 'pass') => {
    const a = list.find(x => x.id === id)!;
    setList(prev => prev.filter(x => x.id !== id));
    setToast({ kind, name: a.name });
    setTimeout(() => setToast(null), 2600);
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 16, maxWidth: 1180 }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <Tabs
          variant="underline" value={tab} onChange={setTab}
          tabs={[
            { value: 'applicants', label: 'Заявки',           badge: list.length },
            { value: 'market',     label: 'Рынок водителей' },
            { value: 'invites',    label: 'Приглашения' },
          ]}
        />

        {toast && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '11px 14px', borderRadius: 'var(--radius-md)', background: toast.kind === 'hire' ? 'var(--green-100)' : 'var(--ink-100)', color: toast.kind === 'hire' ? 'var(--green-600)' : 'var(--text-body)', fontWeight: 600, fontSize: 13.5 }}>
            <Ic n={toast.kind === 'hire' ? 'user-check' : 'user-x'} s={17} />
            {toast.kind === 'hire' ? `${toast.name} принят в компанию` : `Заявка ${toast.name} отклонена`}
          </div>
        )}

        {list.length === 0 ? (
          <Card padding="lg">
            <div style={{ textAlign: 'center', padding: '32px 0', color: 'var(--text-muted)' }}>
              <Ic n="inbox" s={30} c="var(--text-faint)" />
              <div style={{ marginTop: 10, fontWeight: 600 }}>Все заявки обработаны</div>
            </div>
          </Card>
        ) : (
          list.map(a => <ApplicantCard key={a.id} a={a} onAct={act} />)
        )}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <Card tone="dark" padding="lg">
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 18, color: '#fff', marginBottom: 4 }}>
            Открытый набор
          </div>
          <p style={{ fontSize: 13, color: 'var(--text-on-dark-muted)', margin: '0 0 16px', lineHeight: 1.5 }}>
            Ваши вакансии видны на бирже труда всем игрокам.
          </p>
          <Button variant="primary" fullWidth iconLeft={<Ic n="plus" s={16} />}>Новая вакансия</Button>
        </Card>

        <Card title="Вакансии компании" padding="none">
          {POSITIONS.map((p, i) => (
            <div key={i} style={{ padding: '13px 18px', borderTop: i ? '1px solid var(--border-subtle)' : 'none' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ flex: 1, fontSize: 14, fontWeight: 600, color: 'var(--text-strong)' }}>{p.title}</span>
                <Badge tone="accent" size="sm">{p.apps} заявок</Badge>
              </div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 3 }}>
                {p.sub} · {p.spots} мест
              </div>
            </div>
          ))}
        </Card>

        <Card title="Требования для вступления" icon={<Ic n="shield-check" s={17} />}>
          <div style={{ fontSize: 12.5, color: 'var(--text-muted)', marginBottom: 10 }}>
            Минимум для новых водителей:
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
            <DlcChip name="Going East!"           game="ETS2" region="#D4213D" size="sm" />
            <DlcChip name="Beyond the Baltic Sea" game="ETS2" region="#3DA5A0" size="sm" />
          </div>
        </Card>
      </div>
    </div>
  );
}
