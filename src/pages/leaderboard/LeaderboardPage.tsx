import { useState } from 'react';
import { MarketingNav } from '../landing/LandingPage';
import { Card }   from '../../components/ds/Card';
import { Badge }  from '../../components/ds/Badge';
import { Avatar } from '../../components/ds/Avatar';
import { Tabs }   from '../../components/ds/Tabs';
import { Ic }     from '../../components/ds/Ic';

/* ── Types ─────────────────────────────────────────────────────────────── */
type Mode = 'economic' | 'classic';
type Tab  = 'drivers' | 'vtc';

interface VtcRow {
  rank: number; name: string; tag: string; members: number;
  km: string; income: string; rep: number; convoys: number;
  delta: number; league: string; me?: boolean;
}

interface DriverRow {
  rank: number; name: string; company: string; companyTag: string;
  km: string; income: string; rep: number; deliveries: number;
  delta: number; me?: boolean;
}

/* ── Mock data ─────────────────────────────────────────────────────────── */
const VTC_ECONOMIC: VtcRow[] = [
  { rank: 1,  name: 'NordLine Logistics',  tag: 'NDL', members: 128, km: '2.84M', income: '€1.42M', rep: 4.9, convoys: 312, delta:  0, league: 'Бриллиант' },
  { rank: 2,  name: 'Iberia Express',       tag: 'IBX', members: 94,  km: '2.41M', income: '€1.18M', rep: 4.8, convoys: 248, delta:  1, league: 'Бриллиант' },
  { rank: 3,  name: 'Autobahn Kings',       tag: 'ABK', members: 110, km: '2.28M', income: '€1.09M', rep: 4.7, convoys: 271, delta: -1, league: 'Бриллиант' },
  { rank: 4,  name: 'Baltic Haul Co',       tag: 'BHC', members: 76,  km: '1.92M', income: '€902K',  rep: 4.8, convoys: 189, delta:  2, league: 'Платина' },
  { rank: 5,  name: 'Route 66 Freight',     tag: 'R66', members: 88,  km: '1.81M', income: '€874K',  rep: 4.6, convoys: 204, delta:  0, league: 'Платина' },
  { rank: 6,  name: 'Alpine Cargo GmbH',    tag: 'ALC', members: 61,  km: '1.64M', income: '€811K',  rep: 4.5, convoys: 142, delta: -2, league: 'Платина' },
  { rank: 7,  name: 'Eastern Express',      tag: 'EEX', members: 53,  km: '1.48M', income: '€749K',  rep: 4.7, convoys: 133, delta:  4, league: 'Платина' },
  { rank: 8,  name: 'Sahara Road Co',       tag: 'SRC', members: 47,  km: '1.31M', income: '€692K',  rep: 4.4, convoys: 118, delta:  0, league: 'Золото' },
  { rank: 9,  name: 'Viking Freight',       tag: 'VKF', members: 39,  km: '1.19M', income: '€638K',  rep: 4.3, convoys: 102, delta: -1, league: 'Золото' },
  { rank: 10, name: 'Danube Cargo Line',    tag: 'DCL', members: 44,  km: '1.11M', income: '€601K',  rep: 4.5, convoys: 95,  delta:  1, league: 'Золото' },
  { rank: 14, name: 'ЕвроТранс Логистик',  tag: 'ETX', members: 42,  km: '1.12M', income: '€612K',  rep: 4.9, convoys: 88,  delta:  3, league: 'Золото', me: true },
];

const VTC_CLASSIC: VtcRow[] = [
  { rank: 1,  name: 'Autobahn Kings',       tag: 'ABK', members: 110, km: '3.12M', income: '€—',     rep: 4.9, convoys: 441, delta:  0, league: 'Легенда' },
  { rank: 2,  name: 'NordLine Logistics',   tag: 'NDL', members: 128, km: '2.97M', income: '€—',     rep: 4.8, convoys: 398, delta:  2, league: 'Легенда' },
  { rank: 3,  name: 'Route 66 Freight',     tag: 'R66', members: 88,  km: '2.78M', income: '€—',     rep: 4.7, convoys: 356, delta: -1, league: 'Мастер' },
  { rank: 4,  name: 'Viking Freight',       tag: 'VKF', members: 39,  km: '2.51M', income: '€—',     rep: 4.6, convoys: 312, delta:  1, league: 'Мастер' },
  { rank: 5,  name: 'Baltic Haul Co',       tag: 'BHC', members: 76,  km: '2.38M', income: '€—',     rep: 4.7, convoys: 289, delta: -2, league: 'Мастер' },
  { rank: 6,  name: 'Alpine Cargo GmbH',    tag: 'ALC', members: 61,  km: '2.21M', income: '€—',     rep: 4.5, convoys: 264, delta:  0, league: 'Мастер' },
  { rank: 7,  name: 'Iberia Express',       tag: 'IBX', members: 94,  km: '2.09M', income: '€—',     rep: 4.4, convoys: 231, delta:  3, league: 'Элита' },
  { rank: 8,  name: 'Eastern Express',      tag: 'EEX', members: 53,  km: '1.94M', income: '€—',     rep: 4.6, convoys: 208, delta: -1, league: 'Элита' },
  { rank: 14, name: 'ЕвроТранс Логистик',  tag: 'ETX', members: 42,  km: '1.44M', income: '€—',     rep: 4.9, convoys: 141, delta:  2, league: 'Элита', me: true },
];

const DRIVERS_ECONOMIC: DriverRow[] = [
  { rank: 1,  name: 'Viktor Sander',   company: 'NordLine Logistics',  companyTag: 'NDL', km: '184K', income: '€98.4K', rep: 5.0, deliveries: 412, delta:  0 },
  { rank: 2,  name: 'Maria Kowalski',  company: 'Iberia Express',      companyTag: 'IBX', km: '176K', income: '€91.2K', rep: 4.9, deliveries: 388, delta:  1 },
  { rank: 3,  name: 'Hans Müller',     company: 'Autobahn Kings',      companyTag: 'ABK', km: '169K', income: '€87.6K', rep: 4.9, deliveries: 371, delta: -1 },
  { rank: 4,  name: 'Ivan Petrov',     company: 'Baltic Haul Co',      companyTag: 'BHC', km: '158K', income: '€82.1K', rep: 4.8, deliveries: 344, delta:  2 },
  { rank: 5,  name: 'Luca Ferrari',    company: 'Route 66 Freight',    companyTag: 'R66', km: '151K', income: '€78.3K', rep: 4.7, deliveries: 329, delta:  0 },
  { rank: 6,  name: 'Erik Larsson',    company: 'Viking Freight',      companyTag: 'VKF', km: '144K', income: '€74.9K', rep: 4.8, deliveries: 311, delta: -3 },
  { rank: 7,  name: 'Oksana Bilyk',    company: 'Alpine Cargo GmbH',   companyTag: 'ALC', km: '138K', income: '€71.4K', rep: 4.6, deliveries: 298, delta:  1 },
  { rank: 8,  name: 'Tomáš Novak',     company: 'Eastern Express',     companyTag: 'EEX', km: '131K', income: '€68.2K', rep: 4.7, deliveries: 284, delta:  0 },
  { rank: 28, name: 'Алексей Громов',  company: 'ЕвроТранс Логистик', companyTag: 'ETX', km: '94K',  income: '€49.1K', rep: 4.9, deliveries: 201, delta:  5, me: true },
];

const DRIVERS_CLASSIC: DriverRow[] = [
  { rank: 1,  name: 'Erik Larsson',    company: 'Viking Freight',      companyTag: 'VKF', km: '241K', income: '—',       rep: 5.0, deliveries: 538, delta:  0 },
  { rank: 2,  name: 'Viktor Sander',   company: 'NordLine Logistics',  companyTag: 'NDL', km: '228K', income: '—',       rep: 4.9, deliveries: 501, delta:  1 },
  { rank: 3,  name: 'Hans Müller',     company: 'Autobahn Kings',      companyTag: 'ABK', km: '214K', income: '—',       rep: 4.8, deliveries: 476, delta:  0 },
  { rank: 4,  name: 'Tomáš Novak',     company: 'Eastern Express',     companyTag: 'EEX', km: '198K', income: '—',       rep: 4.7, deliveries: 444, delta:  3 },
  { rank: 5,  name: 'Maria Kowalski',  company: 'Iberia Express',      companyTag: 'IBX', km: '187K', income: '—',       rep: 4.9, deliveries: 418, delta: -1 },
  { rank: 6,  name: 'Luca Ferrari',    company: 'Route 66 Freight',    companyTag: 'R66', km: '172K', income: '—',       rep: 4.6, deliveries: 389, delta:  0 },
  { rank: 7,  name: 'Ivan Petrov',     company: 'Baltic Haul Co',      companyTag: 'BHC', km: '164K', income: '—',       rep: 4.8, deliveries: 363, delta: -2 },
  { rank: 28, name: 'Алексей Громов',  company: 'ЕвроТранс Логистик', companyTag: 'ETX', km: '118K', income: '—',       rep: 4.9, deliveries: 261, delta:  4, me: true },
];

/* ── Helpers ───────────────────────────────────────────────────────────── */
const MEDAL = ['var(--metal-gold,#E8B33A)', 'var(--metal-silver,#AAB4BE)', 'var(--metal-bronze,#C5803E)'];

const LEAGUE_TONE: Record<string, 'info' | 'accent' | 'warning' | 'success' | 'neutral'> = {
  'Бриллиант': 'info', 'Легенда': 'info',
  'Платина': 'neutral', 'Мастер': 'neutral',
  'Золото': 'warning', 'Элита': 'accent',
};

function DeltaBadge({ d }: { d: number }) {
  if (d === 0) return <span style={{ color: 'var(--text-faint)', fontFamily: 'var(--font-mono)', fontSize: 12 }}>—</span>;
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 2, color: d > 0 ? 'var(--green-500)' : 'var(--red-500)', fontFamily: 'var(--font-mono)', fontSize: 12, fontWeight: 700 }}>
      <Ic n={d > 0 ? 'arrow-up' : 'arrow-down'} s={12} />{Math.abs(d)}
    </span>
  );
}

function RankCell({ rank }: { rank: number }) {
  return (
    <span style={{
      fontFamily: 'var(--font-mono)', fontWeight: 800, fontSize: 15, lineHeight: 1,
      color: rank <= 3 ? MEDAL[rank - 1] : 'var(--text-strong)',
    }}>
      {rank <= 3
        ? <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
            <Ic n="trophy" s={13} c={MEDAL[rank - 1]} />{rank}
          </span>
        : rank}
    </span>
  );
}

/* ── Podium ────────────────────────────────────────────────────────────── */
function VtcPodium({ rows }: { rows: VtcRow[] }) {
  const top3 = [rows[1], rows[0], rows[2]]; // 2nd, 1st, 3rd
  const heights = [120, 160, 96];
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 12, alignItems: 'end' }}>
      {top3.map((c, i) => (
        <div key={c.tag} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
          <Avatar name={c.name} shape="rounded" size={c.rank === 1 ? 'lg' : 'md'} ring={c.rank === 1} />
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: '#fff' }}>{c.name}</div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'rgba(255,255,255,0.5)', marginTop: 2 }}>[{c.tag}] · {c.members} чел.</div>
          </div>
          <div style={{
            width: '100%', height: heights[i],
            borderRadius: 'var(--radius-lg) var(--radius-lg) 0 0',
            background: c.rank === 1 ? 'var(--orange-500)' : c.rank === 2 ? 'var(--ink-600)' : 'var(--ink-700)',
            backgroundImage: c.rank === 1 ? 'radial-gradient(ellipse 120% 60% at 50% 0,rgba(255,255,255,0.2),transparent)' : 'none',
            boxShadow: c.rank === 1 ? 'var(--shadow-accent)' : 'none',
            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 6,
          }}>
            <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: c.rank === 1 ? 44 : 34, color: c.rank === 1 ? '#fff' : MEDAL[c.rank - 1], lineHeight: 1 }}>{c.rank}</span>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'rgba(255,255,255,0.7)' }}>{c.km} км</span>
          </div>
        </div>
      ))}
    </div>
  );
}

function DriverPodium({ rows }: { rows: DriverRow[] }) {
  const top3 = [rows[1], rows[0], rows[2]];
  const heights = [120, 160, 96];
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 12, alignItems: 'end' }}>
      {top3.map((d, i) => (
        <div key={d.name + i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
          <Avatar name={d.name} size={d.rank === 1 ? 'lg' : 'md'} ring={d.rank === 1} />
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: '#fff' }}>{d.name}</div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'rgba(255,255,255,0.5)', marginTop: 2 }}>[{d.companyTag}]</div>
          </div>
          <div style={{
            width: '100%', height: heights[i],
            borderRadius: 'var(--radius-lg) var(--radius-lg) 0 0',
            background: d.rank === 1 ? 'var(--orange-500)' : d.rank === 2 ? 'var(--ink-600)' : 'var(--ink-700)',
            backgroundImage: d.rank === 1 ? 'radial-gradient(ellipse 120% 60% at 50% 0,rgba(255,255,255,0.2),transparent)' : 'none',
            boxShadow: d.rank === 1 ? 'var(--shadow-accent)' : 'none',
            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 6,
          }}>
            <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: d.rank === 1 ? 44 : 34, color: d.rank === 1 ? '#fff' : MEDAL[d.rank - 1], lineHeight: 1 }}>{d.rank}</span>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'rgba(255,255,255,0.7)' }}>{d.km} км</span>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ── VTC Table ─────────────────────────────────────────────────────────── */
const VTC_ECO_COLS  = '52px 1fr 88px 92px 96px 58px 70px 48px';
const VTC_ECO_HDRS  = ['#', 'Компания', 'Пробег', 'Доход', 'Лига', '★', 'Конвои', '±'];
const VTC_CLS_COLS  = '52px 1fr 96px 80px 96px 58px 48px';
const VTC_CLS_HDRS  = ['#', 'Компания', 'Пробег', 'Конвои', 'Лига', '★', '±'];

function VtcTable({ rows, mode }: { rows: VtcRow[]; mode: Mode }) {
  const cols = mode === 'economic' ? VTC_ECO_COLS : VTC_CLS_COLS;
  const hdrs = mode === 'economic' ? VTC_ECO_HDRS : VTC_CLS_HDRS;

  return (
    <div>
      {/* Header */}
      <div style={{
        display: 'grid', gridTemplateColumns: cols, gap: 12,
        padding: '10px 18px',
        fontSize: 11, fontWeight: 700, letterSpacing: '0.05em', textTransform: 'uppercase',
        color: 'var(--text-faint)', borderBottom: '1px solid var(--border-subtle)',
        background: 'var(--ink-25)',
      }}>
        {hdrs.map(h => <span key={h}>{h}</span>)}
      </div>

      {rows.map(c => (
        <div
          key={c.tag + c.rank}
          style={{
            display: 'grid', gridTemplateColumns: cols, gap: 12,
            padding: '13px 18px', alignItems: 'center',
            borderBottom: '1px solid var(--border-subtle)',
            background: c.me ? 'rgba(255,107,26,0.05)' : 'transparent',
            boxShadow: c.me ? 'inset 3px 0 0 var(--orange-500)' : 'none',
            transition: 'background 0.12s',
          }}
        >
          <RankCell rank={c.rank} />

          <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
            <Avatar name={c.name} shape="rounded" size="sm" />
            <div style={{ minWidth: 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                <span style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--text-strong)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{c.name}</span>
                {c.me && <Badge tone="accent" size="sm">ВЫ</Badge>}
              </div>
              <div style={{ fontSize: 11.5, color: 'var(--text-muted)', marginTop: 1 }}>[{c.tag}] · {c.members} чел.</div>
            </div>
          </div>

          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, fontWeight: 700, color: 'var(--text-strong)' }}>{c.km}</span>

          {mode === 'economic' && (
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--text-body)' }}>{c.income}</span>
          )}

          <Badge tone={LEAGUE_TONE[c.league] ?? 'neutral'} size="sm">{c.league}</Badge>

          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, fontWeight: 700, color: 'var(--text-strong)' }}>{c.rep}</span>

          {mode === 'classic' && (
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--text-body)' }}>{c.convoys}</span>
          )}

          <DeltaBadge d={c.delta} />
        </div>
      ))}
    </div>
  );
}

/* ── Driver Table ──────────────────────────────────────────────────────── */
const DRV_ECO_COLS = '52px 1fr 96px 88px 96px 58px 64px 48px';
const DRV_ECO_HDRS = ['#', 'Водитель', 'Пробег', 'Доход', 'Компания', '★', 'Рейсов', '±'];
const DRV_CLS_COLS = '52px 1fr 104px 96px 96px 58px 48px';
const DRV_CLS_HDRS = ['#', 'Водитель', 'Пробег', 'Рейсов', 'Компания', '★', '±'];

function DriverTable({ rows, mode }: { rows: DriverRow[]; mode: Mode }) {
  const cols = mode === 'economic' ? DRV_ECO_COLS : DRV_CLS_COLS;
  const hdrs = mode === 'economic' ? DRV_ECO_HDRS : DRV_CLS_HDRS;

  return (
    <div>
      <div style={{
        display: 'grid', gridTemplateColumns: cols, gap: 12,
        padding: '10px 18px',
        fontSize: 11, fontWeight: 700, letterSpacing: '0.05em', textTransform: 'uppercase',
        color: 'var(--text-faint)', borderBottom: '1px solid var(--border-subtle)',
        background: 'var(--ink-25)',
      }}>
        {hdrs.map(h => <span key={h}>{h}</span>)}
      </div>

      {rows.map(d => (
        <div
          key={d.name + d.rank}
          style={{
            display: 'grid', gridTemplateColumns: cols, gap: 12,
            padding: '13px 18px', alignItems: 'center',
            borderBottom: '1px solid var(--border-subtle)',
            background: d.me ? 'rgba(255,107,26,0.05)' : 'transparent',
            boxShadow: d.me ? 'inset 3px 0 0 var(--orange-500)' : 'none',
          }}
        >
          <RankCell rank={d.rank} />

          <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
            <Avatar name={d.name} size="sm" status={d.me ? 'online' : undefined} />
            <div style={{ minWidth: 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                <span style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--text-strong)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{d.name}</span>
                {d.me && <Badge tone="accent" size="sm">ВЫ</Badge>}
              </div>
              <div style={{ fontSize: 11.5, color: 'var(--text-muted)', marginTop: 1 }}>{d.company}</div>
            </div>
          </div>

          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, fontWeight: 700, color: 'var(--text-strong)' }}>{d.km}</span>

          {mode === 'economic' && (
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--text-body)' }}>{d.income}</span>
          )}

          {mode === 'classic' && (
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--text-body)' }}>{d.deliveries}</span>
          )}

          <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <Avatar name={d.companyTag} shape="rounded" size="xs" />
            <span style={{ fontSize: 11.5, color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>[{d.companyTag}]</span>
          </span>

          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, fontWeight: 700, color: 'var(--text-strong)' }}>{d.rep}</span>

          {mode === 'economic' && (
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--text-muted)' }}>{d.deliveries}</span>
          )}

          <DeltaBadge d={d.delta} />
        </div>
      ))}
    </div>
  );
}

/* ── Mode toggle ───────────────────────────────────────────────────────── */
function ModeToggle({ mode, onChange }: { mode: Mode; onChange: (m: Mode) => void }) {
  return (
    <div style={{ display: 'inline-flex', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)', overflow: 'hidden', background: 'var(--surface-sunken)' }}>
      {(['economic', 'classic'] as Mode[]).map(m => {
        const active = mode === m;
        return (
          <button
            key={m} type="button" onClick={() => onChange(m)}
            style={{
              padding: '0 18px', height: 38,
              fontFamily: 'var(--font-sans)', fontWeight: 600, fontSize: 13.5,
              border: 'none', cursor: 'pointer',
              background: active ? 'var(--surface-card)' : 'transparent',
              color: active ? 'var(--text-strong)' : 'var(--text-muted)',
              borderRight: m === 'economic' ? '1px solid var(--border-subtle)' : 'none',
              boxShadow: active ? 'var(--shadow-xs)' : 'none',
              transition: 'background 0.12s, color 0.12s',
              display: 'flex', alignItems: 'center', gap: 7,
            }}
          >
            <Ic n={m === 'economic' ? 'trending-up' : 'route'} s={15} c={active ? 'var(--accent)' : 'var(--text-faint)'} />
            {m === 'economic' ? 'Экономический' : 'Классический'}
          </button>
        );
      })}
    </div>
  );
}

/* ── Main ──────────────────────────────────────────────────────────────── */
export default function LeaderboardPage() {
  const [mode, setMode] = useState<Mode>('economic');
  const [tab,  setTab]  = useState<Tab>('vtc');

  const vtcRows     = mode === 'economic' ? VTC_ECONOMIC     : VTC_CLASSIC;
  const driverRows  = mode === 'economic' ? DRIVERS_ECONOMIC : DRIVERS_CLASSIC;
  const showIncome  = mode === 'economic';

  const vtcSubtitle     = mode === 'economic' ? 'Рейтинг по доходу и пробегу' : 'Рейтинг по км и конвоям';
  const driverSubtitle  = mode === 'economic' ? 'Рейтинг по заработку' : 'Рейтинг по пробегу';

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-page)' }}>
      <MarketingNav />
      <div style={{ maxWidth: 1180, margin: '0 auto', padding: '32px 24px', display: 'flex', flexDirection: 'column', gap: 16 }}>

      {/* ── Page header ── */}
      <div style={{ marginBottom: 4 }}>
        <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 32, color: 'var(--text-strong)', margin: 0, lineHeight: 1 }}>
          Лидерборд
        </h1>
        <p style={{ fontSize: 14, color: 'var(--text-muted)', marginTop: 6 }}>Сезон 7 · обновляется каждый час</p>
      </div>

      {/* ── Toolbar ── */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
        <ModeToggle mode={mode} onChange={m => { setMode(m); }} />

        <Tabs
          variant="segmented"
          value={tab}
          onChange={(v: string) => setTab(v as Tab)}
          tabs={[
            { value: 'vtc',     label: 'ВТК',      icon: <Ic n="building-2" s={14} /> },
            { value: 'drivers', label: 'Водители',  icon: <Ic n="user" s={14} /> },
          ]}
        />

        <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 8 }}>
          <Badge tone="info">Сезон 7</Badge>
          <Badge tone="neutral" dot>Обновлено 12 мин назад</Badge>
        </div>
      </div>

      {/* ── Mode description chip ── */}
      <div style={{
        display: 'inline-flex', alignItems: 'center', gap: 10, padding: '10px 14px',
        background: mode === 'economic' ? 'var(--green-100)' : 'var(--blue-100)',
        borderRadius: 'var(--radius-md)', border: `1px solid ${mode === 'economic' ? 'var(--green-100)' : 'var(--blue-100)'}`,
        fontSize: 13, color: mode === 'economic' ? 'var(--green-600)' : 'var(--blue-600)',
        alignSelf: 'flex-start',
      }}>
        <Ic n={mode === 'economic' ? 'trending-up' : 'route'} s={15} />
        {mode === 'economic'
          ? 'Экономический режим — учитываются доход, пробег и репутация. Идеально для ВТК с бизнес-фокусом.'
          : 'Классический режим — чистый пробег и конвои без финансовых метрик. Для тех, кто едет ради дороги.'}
      </div>

      {/* ── Podium ── */}
      <Card tone="dark" padding="lg">
        {tab === 'vtc'
          ? <VtcPodium rows={vtcRows} />
          : <DriverPodium rows={driverRows} />}
      </Card>

      {/* ── Table ── */}
      <Card
        title={tab === 'vtc' ? 'Рейтинг ВТК' : 'Рейтинг водителей'}
        subtitle={tab === 'vtc' ? vtcSubtitle : driverSubtitle}
        action={
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: 'var(--text-faint)' }}>
            <Ic n="refresh-cw" s={13} />
            <span>Live</span>
          </div>
        }
        padding="none"
      >
        {tab === 'vtc'
          ? <VtcTable rows={vtcRows} mode={mode} />
          : <DriverTable rows={driverRows} mode={mode} />}

        {/* "Ваша позиция" если далеко от топа */}
        {tab === 'vtc' && vtcRows.find(r => r.me && r.rank > 10) && (
          <div style={{ padding: '10px 18px', borderTop: '1px dashed var(--border-subtle)', display: 'flex', alignItems: 'center', gap: 8, background: 'rgba(255,107,26,0.03)' }}>
            <Ic n="chevrons-down" s={14} c="var(--text-faint)" />
            <span style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>Ваша компания находится ниже — позиция выделена оранжевым</span>
          </div>
        )}
        {tab === 'drivers' && driverRows.find(r => r.me && r.rank > 10) && (
          <div style={{ padding: '10px 18px', borderTop: '1px dashed var(--border-subtle)', display: 'flex', alignItems: 'center', gap: 8, background: 'rgba(255,107,26,0.03)' }}>
            <Ic n="chevrons-down" s={14} c="var(--text-faint)" />
            <span style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>Ваша позиция находится ниже — выделена оранжевым</span>
          </div>
        )}
      </Card>

      {/* ── Stats footer ── */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 12 }}>
        {[
          { label: 'Участников',    value: tab === 'vtc' ? '1 284' : '18 940', icon: 'users' },
          { label: 'Компаний',      value: '847',    icon: 'building-2' },
          { label: 'Км за сезон',   value: '284M',   icon: 'route' },
          { label: showIncome ? 'Доход за сезон' : 'Конвоев',
            value: showIncome ? '€142M' : '94 200', icon: showIncome ? 'banknote' : 'truck' },
        ].map(s => (
          <Card key={s.label} padding="md" tone="sunken">
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 36, height: 36, borderRadius: 'var(--radius-md)', background: 'var(--orange-100)', color: 'var(--accent)' }}>
                <Ic n={s.icon as never} s={18} />
              </span>
              <div>
                <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: 20, color: 'var(--text-strong)', lineHeight: 1 }}>{s.value}</div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 3 }}>{s.label}</div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      </div>
    </div>
  );
}
