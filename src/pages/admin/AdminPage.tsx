import { useContext, useEffect, useState } from 'react';
import { PageTitleContext } from '../../components/layout/AppShell';
import { Card }      from '../../components/ds/Card';
import { Stat }      from '../../components/ds/Stat';
import { Badge }     from '../../components/ds/Badge';
import { Avatar }    from '../../components/ds/Avatar';
import { Button }    from '../../components/ds/Button';
import { IconButton } from '../../components/ds/IconButton';
import { Tabs }      from '../../components/ds/Tabs';
import { Tag }       from '../../components/ds/Tag';
import { Input }     from '../../components/ds/Input';
import { Select }    from '../../components/ds/Select';
import { Switch }    from '../../components/ds/Switch';
import { Dialog }    from '../../components/ds/Dialog';
import { Table }     from '../../components/ds/Table';
import { Progress }  from '../../components/ds/Progress';
import { Ic, useLucide } from '../../components/ds/Ic';

// ─── Mock data ─────────────────────────────────────────────────────────────

type UserStatus = 'active' | 'banned' | 'pending';
interface AdminUser { id: number; name: string; handle: string; role: string; company: string; lvl: number; km: string; status: UserStatus; reports: number; joined: string; }

const USERS_INIT: AdminUser[] = [
  { id: 1,  name: 'Иван Петров',  handle: '@ivan_p',   role: 'Владелец',  company: 'EuroТранс Логистик', lvl: 24, km: '342 180', status: 'active',  reports: 0, joined: '12.03.24' },
  { id: 2,  name: 'mShadow',      handle: '@mshadow',  role: 'Игрок',     company: '—',                  lvl: 24, km: '284 200', status: 'active',  reports: 1, joined: '08.11.24' },
  { id: 3,  name: 'Viktor_77',    handle: '@viktor77', role: 'Менеджер',  company: 'NordLine Logistics', lvl: 31, km: '142 600', status: 'active',  reports: 0, joined: '02.01.24' },
  { id: 4,  name: 'Дарья Ким',    handle: '@daria',    role: 'Игрок',     company: 'Iberia Express',     lvl: 17, km: '51 900',  status: 'active',  reports: 0, joined: '19.05.25' },
  { id: 5,  name: 'xR1der',       handle: '@xr1der',   role: 'Игрок',     company: '—',                  lvl: 12, km: '38 400',  status: 'banned',  reports: 6, joined: '23.02.25' },
  { id: 6,  name: 'Анна Лис',     handle: '@anna_lis', role: 'Менеджер',  company: 'EuroТранс Логистик', lvl: 19, km: '198 400', status: 'active',  reports: 0, joined: '14.04.24' },
  { id: 7,  name: 'SpeedDemon',   handle: '@speed',    role: 'Игрок',     company: 'Autobahn Kings',     lvl: 28, km: '210 300', status: 'pending', reports: 3, joined: '30.05.25' },
  { id: 8,  name: 'Лена Дорн',    handle: '@lena',     role: 'Игрок',     company: 'EuroТранс Логистик', lvl: 9,  km: '18 400',  status: 'active',  reports: 0, joined: '21.05.26' },
  { id: 9,  name: 'GhostHauler',  handle: '@ghost',    role: 'Игрок',     company: '—',                  lvl: 15, km: '72 100',  status: 'pending', reports: 2, joined: '11.06.26' },
  { id: 10, name: 'Ким Сон',      handle: '@kim',      role: 'Менеджер',  company: 'EuroТранс Логистик', lvl: 22, km: '224 600', status: 'active',  reports: 0, joined: '05.02.24' },
  { id: 11, name: 'modJulia',     handle: '@julia',    role: 'Модератор', company: '—',                  lvl: 40, km: '410 000', status: 'active',  reports: 0, joined: '01.09.23' },
  { id: 12, name: 'TollBypass',   handle: '@toll',     role: 'Игрок',     company: 'Route 66 Freight',   lvl: 33, km: '301 200', status: 'banned',  reports: 9, joined: '17.07.24' },
];

type CmpStatus = 'verified' | 'active' | 'review' | 'suspended';
interface AdminCompany { id: number; name: string; tag: string; code: string; league: string; members: number; reports: number; status: CmpStatus; founded: string; }
const COMPANIES_INIT: AdminCompany[] = [
  { id: 1, name: 'EuroТранс Логистик', tag: 'ETX', code: 'ru', league: 'Платина',   members: 42, reports: 0, status: 'verified',  founded: '2024' },
  { id: 2, name: 'NordLine Logistics', tag: 'NLL', code: 'no', league: 'Золото',    members: 28, reports: 0, status: 'active',    founded: '2024' },
  { id: 3, name: 'Iberia Express',     tag: 'IBX', code: 'es', league: 'Серебро',   members: 17, reports: 0, status: 'review',    founded: '2025' },
  { id: 4, name: 'Autobahn Kings',     tag: 'AUK', code: 'de', league: 'Бриллиант', members: 54, reports: 0, status: 'verified',  founded: '2023' },
  { id: 5, name: 'GreyMarket Trans',   tag: 'GMT', code: 'pl', league: 'Бронза',    members: 9,  reports: 4, status: 'review',    founded: '2026' },
  { id: 6, name: 'Route 66 Freight',   tag: 'R66', code: 'us', league: 'Золото',    members: 36, reports: 3, status: 'suspended', founded: '2024' },
];

type ReportStatus = 'open' | 'review' | 'resolved' | 'dismissed';
type ReportSev = 'high' | 'med' | 'low';
interface Report { id: number; type: string; target: string; targetType: 'user' | 'company'; reporter: string; sev: ReportSev; status: ReportStatus; time: string; note: string; }
const REPORTS_INIT: Report[] = [
  { id: 1, type: 'Читы',             target: 'xR1der',           targetType: 'user',    reporter: '@anna_lis', sev: 'high', status: 'open',     time: '8 мин',  note: 'Телепорт в конвое, нереальная скорость 180+ км/ч.' },
  { id: 2, type: 'Токсичность',      target: 'SpeedDemon',       targetType: 'user',    reporter: '@kim',      sev: 'med',  status: 'open',     time: '24 мин', note: 'Оскорбления в голосовом чате конвоя.' },
  { id: 3, type: 'Мошенничество',    target: 'GreyMarket Trans', targetType: 'company', reporter: '@ivan_p',   sev: 'high', status: 'review',   time: '1 ч',    note: 'Фейковые контракты на бирже, обман по зарплате.' },
  { id: 4, type: 'Спам',             target: 'GhostHauler',      targetType: 'user',    reporter: '@daria',    sev: 'low',  status: 'open',     time: '2 ч',    note: 'Реклама стороннего сервера в заявках.' },
  { id: 5, type: 'Нарушение конвоя', target: 'TollBypass',       targetType: 'user',    reporter: '@viktor77', sev: 'med',  status: 'open',     time: '3 ч',    note: 'Намеренные тараны, блокировка колонны.' },
  { id: 6, type: 'Читы',             target: 'TollBypass',       targetType: 'user',    reporter: '@mshadow',  sev: 'high', status: 'review',   time: '5 ч',    note: 'Money-хак: +€2M за час, аномальный доход.' },
  { id: 7, type: 'Мошенничество',    target: 'Route 66 Freight', targetType: 'company', reporter: '@speed',    sev: 'med',  status: 'open',     time: '6 ч',    note: 'Накрутка пробега ботами для рейтинга.' },
  { id: 8, type: 'Токсичность',      target: 'xR1der',           targetType: 'user',    reporter: '@lena',     sev: 'low',  status: 'resolved', time: 'Вчера',  note: 'Спам в общем чате — выдано предупреждение.' },
];

interface NewsItem { id: number; title: string; cat: string; date: string; excerpt: string; published: boolean; featured: boolean; views: number; }
const NEWS_INIT: NewsItem[] = [
  { id: 1, title: 'Сезон 7: Скандинавия и новые лиги',   cat: 'Обновление', date: '15 июн 2026', excerpt: 'Новые маршруты, переработанная система лиг, улучшенный трекер.',       published: true,  featured: true,  views: 14820 },
  { id: 2, title: 'Скоро: ATS регион Средний Запад',     cat: 'Анонс',      date: '20 июн 2026', excerpt: 'Открываем новый регион для компаний на ATS с уникальными контрактами.', published: true,  featured: false, views: 8410 },
  { id: 3, title: 'Технический перерыв 23 июня 03:00',   cat: 'Сервис',     date: '22 июн 2026', excerpt: 'Плановые работы, около 1 часа. Конвои будут недоступны.',                published: true,  featured: false, views: 6220 },
  { id: 4, title: 'Трекер 3.5.0: Electron переход',      cat: 'Трекер',     date: '01 июл 2026', excerpt: 'Кросс-платформенная версия трекера с мини-дашбордом и чатом.',           published: false, featured: false, views: 0 },
];

interface FaqItem { id: number; q: string; a: string; cat: string; published: boolean; views: number; }
const FAQ_INIT: FaqItem[] = [
  { id: 1, q: 'Как создать ВТК?',                  a: 'Зарегистрируйтесь, перейдите в «Создать ВТК» и пройдите 3 шага мастера.',                            cat: 'Начало работы', published: true,  views: 4820 },
  { id: 2, q: 'Какие DLC нужны для конвоев?',      a: 'Зависит от маршрута — перед вступлением показываем полный список требований.',                        cat: 'Конвои',        published: true,  views: 3110 },
  { id: 3, q: 'Как подключить трекер?',             a: 'Скачайте трекер на странице /download, запустите, войдите в аккаунт — рейсы синхронизируются сами.', cat: 'Трекер',        published: true,  views: 5640 },
  { id: 4, q: 'Как устроены лиги и сезоны?',       a: 'Лиги рассчитываются по пробегу за сезон. Сезон длится 3 месяца.',                                    cat: 'Рейтинги',      published: true,  views: 2890 },
  { id: 5, q: 'Можно ли сыграть без Steam?',       a: 'Нет — привязка Steam обязательна для верификации аккаунта и работы трекера.',                         cat: 'Начало работы', published: false, views: 0 },
];

interface EventItem { id: number; title: string; type: string; date: string; from: string; to: string; participants: number; published: boolean; featured: boolean; }
const EVENTS_INIT: EventItem[] = [
  { id: 1, title: 'Берлин — Осло: Скандинавский марш', type: 'Конвой',          date: '28 июн · 20:00', from: 'Берлин',       to: 'Осло',      participants: 61, published: true,  featured: true  },
  { id: 2, title: 'Los Angeles — Las Vegas Sprint',     type: 'Соревнование',    date: '30 июн · 18:00', from: 'Лос-Анджелес', to: 'Лас-Вегас', participants: 38, published: true,  featured: false },
  { id: 3, title: 'Charity Haul для детского фонда',   type: 'Благотворительное',date: '12 июл · 17:00', from: 'Лондон',       to: 'Париж',     participants: 144,published: true,  featured: false },
  { id: 4, title: 'Большой европейский конвой',         type: 'Сезонное',        date: '28 июл · 19:00', from: 'Лиссабон',     to: 'Варшава',   participants: 0,  published: false, featured: false },
];

const ROLE_TONE: Record<string, string> = { 'Владелец': 'accent', 'Менеджер': 'info', 'Модератор': 'dark', 'Игрок': 'neutral' };
const STATUS_MAP: Record<UserStatus, [string, string]> = { active: ['success', 'Активен'], banned: ['danger', 'Бан'], pending: ['warning', 'Проверка'] };
const CMP_ST: Record<CmpStatus, [string, string]> = { verified: ['info', 'Верифиц.'], active: ['success', 'Активна'], review: ['warning', 'Проверка'], suspended: ['danger', 'Заморожена'] };
const SEV_MAP: Record<ReportSev, [string, string]> = { high: ['danger', 'Высокий'], med: ['warning', 'Средний'], low: ['neutral', 'Низкий'] };
const TYPE_IC: Record<string, string> = { 'Читы': 'bug', 'Токсичность': 'message-square-warning', 'Спам': 'mail', 'Мошенничество': 'shield-x', 'Нарушение конвоя': 'truck' };
const NEWS_CAT_TONE: Record<string, string> = { 'Обновление': 'accent', 'Анонс': 'info', 'Сервис': 'warning', 'Трекер': 'success' };

// ─── Tabs ──────────────────────────────────────────────────────────────────

function OverviewTab({ users, reports }: { users: AdminUser[]; reports: Report[] }) {
  const openR  = reports.filter(r => r.status !== 'resolved' && r.status !== 'dismissed').slice(0, 5);
  const recent = [...users.filter(u => u.status === 'pending'), ...users.filter(u => u.status === 'active')].slice(0, 5);
  const KPI = [
    { label: 'Пользователей',     value: '89 234', icon: 'users',        warn: false },
    { label: 'Компаний',          value: '12 480', icon: 'building-2',   warn: false },
    { label: 'Открытых репортов', value: String(openR.length), icon: 'shield-alert', warn: true },
    { label: 'Забанено',          value: String(users.filter(u => u.status === 'banned').length), icon: 'ban', warn: false },
  ];
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16 }}>
        {KPI.map(k => (
          <Card key={k.label} padding="lg" tone={k.warn ? 'accent' : 'default'}>
            <Stat label={k.label} value={k.value} icon={<Ic n={k.icon} s={14} />} />
          </Card>
        ))}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: 16 }}>
        <Card title="Очередь модерации" subtitle={`${openR.length} открытых`} padding="none">
          {openR.map((r, i) => (
            <div key={r.id} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 18px', borderTop: i ? '1px solid var(--border-subtle)' : 'none' }}>
              <span style={{ width: 32, height: 32, borderRadius: 'var(--radius-sm)', background: 'var(--ink-50)', display: 'grid', placeItems: 'center', flexShrink: 0 }}>
                <Ic n="flag" s={16} c="var(--text-muted)" />
              </span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--text-strong)' }}>{r.type} · {r.target}</div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{r.note}</div>
              </div>
              <Badge tone={SEV_MAP[r.sev][0] as any} size="sm">{SEV_MAP[r.sev][1]}</Badge>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-faint)' }}>{r.time}</span>
            </div>
          ))}
        </Card>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <Card title="Новые игроки">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {recent.map(u => (
                <div key={u.id} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <Avatar name={u.name} size="sm" />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-strong)' }}>{u.name}</div>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-muted)' }}>{u.joined}</div>
                  </div>
                  {u.status === 'pending' ? <Badge tone="warning" size="sm">Проверка</Badge> : <Badge tone="success" dot size="sm">Актив</Badge>}
                </div>
              ))}
            </div>
          </Card>
          <Card tone="dark" padding="lg">
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
              <Ic n="app-window" s={18} c="var(--orange-400)" />
              <span style={{ color: '#fff', fontWeight: 700, fontSize: 15 }}>Трекер 3.4.2</span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
              <Stat label="Онлайн"    value="6 420"   size="sm" />
              <Stat label="Установок" value="142 380" size="sm" />
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

function UsersTab() {
  const [users, setUsers] = useState(USERS_INIT);
  const [tab, setTab] = useState('all');
  const [ban, setBan] = useState<AdminUser | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const flash = (m: string) => { setToast(m); setTimeout(() => setToast(null), 2400); };
  const doBan = () => { if (!ban) return; setUsers(us => us.map(u => u.id === ban.id ? { ...u, status: (u.status === 'banned' ? 'active' : 'banned') as UserStatus } : u)); flash((ban.status === 'banned' ? 'Разбан: ' : 'Забанен: ') + ban.name); setBan(null); };
  const verify = (u: AdminUser) => { setUsers(us => us.map(x => x.id === u.id ? { ...x, status: 'active' as UserStatus } : x)); flash('Подтверждён: ' + u.name); };
  const counts = { all: users.length, pending: users.filter(u => u.status === 'pending').length, banned: users.filter(u => u.status === 'banned').length, reported: users.filter(u => u.reports > 0).length };
  const list = users.filter(u => tab === 'all' ? true : tab === 'pending' ? u.status === 'pending' : tab === 'banned' ? u.status === 'banned' : u.reports > 0);
  const columns = [
    { key: 'name', header: 'Пользователь', render: (_: any, u: AdminUser) => (
      <div style={{ display: 'flex', alignItems: 'center', gap: 11 }}>
        <Avatar name={u.name} size="sm" status={u.status === 'banned' ? 'offline' : u.status === 'pending' ? 'idle' : 'online'} />
        <div><div style={{ fontWeight: 700, fontSize: 13.5, color: 'var(--text-strong)' }}>{u.name}</div><div style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5, color: 'var(--text-muted)' }}>{u.handle} · Lv.{u.lvl}</div></div>
      </div>) },
    { key: 'role',    header: 'Роль',     width: 120, render: (v: string) => <Badge tone={ROLE_TONE[v] as any || 'neutral'} size="sm">{v}</Badge> },
    { key: 'company', header: 'Компания', width: 180, render: (v: string) => <span style={{ fontSize: 13, color: v === '—' ? 'var(--text-faint)' : 'var(--text-body)' }}>{v}</span> },
    { key: 'reports', header: 'Жалобы',   width: 86,  align: 'center' as const, render: (v: number) => v > 0 ? <Badge tone="danger" size="sm">{v}</Badge> : <span style={{ color: 'var(--text-faint)', fontFamily: 'var(--font-mono)', fontSize: 13 }}>0</span> },
    { key: 'status',  header: 'Статус',   width: 110, render: (v: UserStatus) => <Badge tone={STATUS_MAP[v][0] as any} dot size="sm">{STATUS_MAP[v][1]}</Badge> },
    { key: 'act', header: '', width: 130, align: 'right' as const, render: (_: any, u: AdminUser) => (
      <div style={{ display: 'flex', gap: 4, justifyContent: 'flex-end' }}>
        {u.status === 'pending' && <IconButton label="Подтвердить" variant="ghost" size="sm" onClick={() => verify(u)}><Ic n="check" s={16} c="var(--green-600)" /></IconButton>}
        <IconButton label="Бан" variant="ghost" size="sm" onClick={() => setBan(u)}><Ic n={u.status === 'banned' ? 'rotate-ccw' : 'ban'} s={16} c={u.status === 'banned' ? 'var(--text-muted)' : 'var(--red-500)'} /></IconButton>
        <IconButton label="Ещё" variant="ghost" size="sm"><Ic n="more-horizontal" s={16} /></IconButton>
      </div>) },
  ];
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
        <Tabs variant="underline" value={tab} onChange={setTab} tabs={[{ value: 'all', label: 'Все', badge: counts.all }, { value: 'pending', label: 'На проверке', badge: counts.pending }, { value: 'reported', label: 'С жалобами', badge: counts.reported }, { value: 'banned', label: 'Забанены', badge: counts.banned }]} />
        <div style={{ marginLeft: 'auto' }}><Input size="sm" placeholder="Поиск аккаунта…" iconLeft={<Ic n="search" s={16} />} /></div>
      </div>
      {toast && <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '11px 14px', borderRadius: 'var(--radius-md)', background: 'var(--ink-100)', color: 'var(--text-body)', fontWeight: 600, fontSize: 13.5 }}><Ic n="info" s={16} />{toast}</div>}
      <Table columns={columns} rows={list} />
      <Dialog open={!!ban} onClose={() => setBan(null)} tone="danger" size="sm" icon={<Ic n={ban?.status === 'banned' ? 'rotate-ccw' : 'ban'} s={20} />} title={ban?.status === 'banned' ? 'Снять бан?' : 'Забанить игрока?'} description={ban ? `${ban.name} · ${ban.handle}` : ''} footer={<><Button variant="ghost" onClick={() => setBan(null)}>Отмена</Button><Button variant={ban?.status === 'banned' ? 'primary' : 'danger'} onClick={doBan}>{ban?.status === 'banned' ? 'Разбанить' : 'Забанить'}</Button></>}>
        {ban && (ban.status === 'banned' ? 'Игрок снова получит доступ.' : `Активные рейсы будут отменены. У игрока ${ban.reports} жалоб.`)}
      </Dialog>
    </div>
  );
}

function CompaniesTab() {
  const [rows, setRows] = useState(COMPANIES_INIT);
  const [tab, setTab] = useState('all');
  const [dlg, setDlg] = useState<{ c: AdminCompany; kind: 'verify' | 'suspend' | 'restore' } | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const flash = (m: string) => { setToast(m); setTimeout(() => setToast(null), 2400); };
  const apply = () => { if (!dlg) return; const { c, kind } = dlg; setRows(rows.map(x => x.id === c.id ? { ...x, status: (kind === 'verify' ? 'verified' : kind === 'suspend' ? 'suspended' : 'active') as CmpStatus } : x)); flash((kind === 'verify' ? 'Верифицирована: ' : kind === 'suspend' ? 'Заморожена: ' : 'Восстановлена: ') + c.name); setDlg(null); };
  const counts = { all: rows.length, review: rows.filter(c => c.status === 'review').length, suspended: rows.filter(c => c.status === 'suspended').length, reported: rows.filter(c => c.reports > 0).length };
  const list = rows.filter(c => tab === 'all' ? true : tab === 'review' ? c.status === 'review' : tab === 'suspended' ? c.status === 'suspended' : c.reports > 0);
  const columns = [
    { key: 'name', header: 'Компания', render: (_: any, c: AdminCompany) => (
      <div style={{ display: 'flex', alignItems: 'center', gap: 11 }}>
        <div style={{ position: 'relative', flexShrink: 0 }}>
          <Avatar name={c.name} shape="rounded" size="sm" />
          <img src={`https://flagcdn.com/w40/${c.code}.png`} alt="" style={{ position: 'absolute', right: -3, bottom: -3, width: 16, height: 12, borderRadius: 2, boxShadow: '0 0 0 2px var(--surface-card)', objectFit: 'cover' }} />
        </div>
        <div><div style={{ fontWeight: 700, fontSize: 13.5, color: 'var(--text-strong)' }}>{c.name}</div><div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>Основана {c.founded}</div></div>
      </div>) },
    { key: 'tag',     header: 'Тег',      width: 84,  render: (v: string) => <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 800, fontSize: 12, letterSpacing: '0.08em', color: 'var(--text-strong)' }}>[{v}]</span> },
    { key: 'league',  header: 'Лига',     width: 110, render: (v: string) => <Badge tone={v === 'Бриллиант' ? 'info' : v === 'Платина' ? 'neutral' : v === 'Золото' ? 'warning' : 'neutral'} size="sm">{v}</Badge> },
    { key: 'members', header: 'Водители', width: 96,  align: 'right' as const, render: (v: number) => <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--text-strong)' }}>{v}</span> },
    { key: 'reports', header: 'Жалобы',   width: 86,  align: 'center' as const, render: (v: number) => v > 0 ? <Badge tone="danger" size="sm">{v}</Badge> : <span style={{ color: 'var(--text-faint)', fontFamily: 'var(--font-mono)', fontSize: 13 }}>0</span> },
    { key: 'status',  header: 'Статус',   width: 116, render: (v: CmpStatus) => <Badge tone={CMP_ST[v][0] as any} dot size="sm">{CMP_ST[v][1]}</Badge> },
    { key: 'act', header: '', width: 120, align: 'right' as const, render: (_: any, c: AdminCompany) => (
      <div style={{ display: 'flex', gap: 4, justifyContent: 'flex-end' }}>
        {c.status !== 'verified' && <IconButton label="Верифицировать" variant="ghost" size="sm" onClick={() => setDlg({ c, kind: 'verify' })}><Ic n="badge-check" s={16} c="var(--blue-500)" /></IconButton>}
        <IconButton label={c.status === 'suspended' ? 'Восстановить' : 'Заморозить'} variant="ghost" size="sm" onClick={() => setDlg({ c, kind: c.status === 'suspended' ? 'restore' : 'suspend' })}><Ic n={c.status === 'suspended' ? 'play' : 'pause'} s={16} c={c.status === 'suspended' ? 'var(--green-600)' : 'var(--red-500)'} /></IconButton>
        <IconButton label="Ещё" variant="ghost" size="sm"><Ic n="more-horizontal" s={16} /></IconButton>
      </div>) },
  ];
  const d = dlg?.kind;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
        <Tabs variant="underline" value={tab} onChange={setTab} tabs={[{ value: 'all', label: 'Все', badge: counts.all }, { value: 'review', label: 'На проверке', badge: counts.review }, { value: 'reported', label: 'С жалобами', badge: counts.reported }, { value: 'suspended', label: 'Заморожены', badge: counts.suspended }]} />
        <div style={{ marginLeft: 'auto' }}><Input size="sm" placeholder="Поиск компании…" iconLeft={<Ic n="search" s={16} />} /></div>
      </div>
      {toast && <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '11px 14px', borderRadius: 'var(--radius-md)', background: 'var(--ink-100)', fontWeight: 600, fontSize: 13.5 }}><Ic n="info" s={16} />{toast}</div>}
      <Table columns={columns} rows={list} />
      <Dialog open={!!dlg} onClose={() => setDlg(null)} tone={d === 'suspend' ? 'danger' : 'accent'} size="sm" icon={<Ic n={d === 'verify' ? 'badge-check' : d === 'suspend' ? 'pause' : 'play'} s={20} />} title={d === 'verify' ? 'Верифицировать?' : d === 'suspend' ? 'Заморозить?' : 'Восстановить?'} description={dlg ? `${dlg.c.name} · ${dlg.c.members} водителей` : ''} footer={<><Button variant="ghost" onClick={() => setDlg(null)}>Отмена</Button><Button variant={d === 'suspend' ? 'danger' : 'primary'} onClick={apply}>{d === 'verify' ? 'Верифицировать' : d === 'suspend' ? 'Заморозить' : 'Восстановить'}</Button></>}>
        {dlg && (d === 'verify' ? 'Компания получит значок проверки и приоритет в рейтингах.' : d === 'suspend' ? `Рейсы и набор будут приостановлены. ${dlg.c.reports} жалоб.` : 'Компания вернётся к обычной работе.')}
      </Dialog>
    </div>
  );
}

function EventsAdminTab() {
  const [items, setItems] = useState(EVENTS_INIT);
  const [tab, setTab] = useState('all');
  const togglePub = (id: number) => setItems(it => it.map(e => e.id === id ? { ...e, published: !e.published } : e));
  const setFeatured = (id: number) => setItems(it => it.map(e => ({ ...e, featured: e.id === id })));
  const list = items.filter(e => tab === 'all' ? true : tab === 'published' ? e.published : !e.published);
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 16 }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <Tabs variant="underline" value={tab} onChange={setTab} tabs={[{ value: 'all', label: 'Все', badge: items.length }, { value: 'published', label: 'Опубликованы' }, { value: 'draft', label: 'Черновики' }]} />
        {list.map(e => (
          <Card key={e.id} padding="lg" style={e.featured ? { boxShadow: 'inset 3px 0 0 var(--orange-500),var(--shadow-sm)' } : undefined}>
            <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
              <span style={{ width: 42, height: 42, borderRadius: 'var(--radius-md)', flexShrink: 0, display: 'grid', placeItems: 'center', background: 'var(--ink-50)' }}>
                <Ic n="truck" s={21} c="var(--orange-500)" />
              </span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 9, flexWrap: 'wrap', marginBottom: 6 }}>
                  <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 16, color: 'var(--text-strong)' }}>{e.title}</span>
                  <Badge tone="info" size="sm">{e.type}</Badge>
                  {e.featured && <Badge tone="accent" variant="solid" size="sm">FEATURED</Badge>}
                  {e.published ? <Badge tone="success" dot size="sm">Опубликован</Badge> : <Badge tone="neutral" size="sm">Черновик</Badge>}
                </div>
                <div style={{ display: 'flex', gap: 14, fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text-muted)', flexWrap: 'wrap' }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}><Ic n="calendar" s={13} />{e.date}</span>
                  <span>{e.from} → {e.to}</span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}><Ic n="users" s={13} />{e.participants}</span>
                </div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 8, flexShrink: 0 }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: 7, fontSize: 12, color: 'var(--text-muted)', cursor: 'pointer' }}>
                  На главной <Switch checked={e.featured} onChange={() => setFeatured(e.id)} size="sm" />
                </label>
                <div style={{ display: 'flex', gap: 4 }}>
                  <IconButton label={e.published ? 'Снять' : 'Опубликовать'} variant="ghost" size="sm" onClick={() => togglePub(e.id)}><Ic n={e.published ? 'eye-off' : 'eye'} s={16} /></IconButton>
                  <IconButton label="Редактировать" variant="ghost" size="sm"><Ic n="pencil" s={16} /></IconButton>
                  <IconButton label="Удалить" variant="ghost" size="sm"><Ic n="trash-2" s={16} c="var(--red-500)" /></IconButton>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <Card title="Новый ивент" icon={<Ic n="calendar-plus" s={17} />}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <Input label="Название" placeholder="Большой европейский конвой" size="sm" />
            <Select label="Тип" options={[{ value: 'convoy', label: 'Конвой' }, { value: 'race', label: 'Соревнование' }, { value: 'seasonal', label: 'Сезонное' }, { value: 'charity', label: 'Благотворительное' }]} size="sm" />
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              <Input label="Откуда" placeholder="Berlin" size="sm" />
              <Input label="Куда"   placeholder="Paris"  size="sm" />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              <Input label="Дата"  placeholder="28 июня · 19:00" size="sm" />
              <Input label="Мест"  placeholder="500"              size="sm" />
            </div>
            <Button variant="primary" fullWidth iconLeft={<Ic n="plus" s={16} />}>Создать ивент</Button>
          </div>
        </Card>
        <Card title="Сводка">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {[['Всего ивентов', items.length, 'var(--text-strong)'], ['Опубликовано', items.filter(e => e.published).length, 'var(--green-600)'], ['На главной', items.filter(e => e.featured).length, 'var(--orange-600)']].map(([l, v, c]: any) => (
              <div key={l} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13.5 }}>
                <span style={{ color: 'var(--text-muted)' }}>{l}</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, color: c }}>{v}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

function ContentListTab<T extends { id: number; published: boolean; views: number }>({
  items: initItems, getTitle, getMeta, getCat, getCatTone, addLabel, allCats,
}: {
  items: T[]; getTitle: (i: T) => string; getMeta: (i: T) => React.ReactNode;
  getCat: (i: T) => string; getCatTone: (c: string) => string; addLabel: string; allCats: string[];
}) {
  const [items, setItems] = useState(initItems);
  const [cat, setCat] = useState('all');
  const toggle = (id: number) => setItems(it => it.map(x => x.id === id ? { ...x, published: !x.published } : x));
  const list = items.filter(i => cat === 'all' ? true : getCat(i) === cat);
  const published = items.filter(i => i.published).length;
  const cats = ['all', ...allCats];
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 280px', gap: 16 }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
          <Tabs variant="segmented" value={cat} onChange={setCat} tabs={cats.map(c => ({ value: c, label: c === 'all' ? 'Все' : c }))} />
          <Button variant="primary" size="md" style={{ marginLeft: 'auto' }} iconLeft={<Ic n="plus" s={16} />}>{addLabel}</Button>
        </div>
        {list.map(item => (
          <Card key={item.id} padding="lg">
            <div style={{ display: 'flex', gap: 14 }}>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 9, marginBottom: 8, flexWrap: 'wrap' }}>
                  <Badge tone={getCatTone(getCat(item)) as any} size="sm">{getCat(item)}</Badge>
                  {item.published ? <Badge tone="success" dot size="sm">Опубликован</Badge> : <Badge tone="neutral" size="sm">Черновик</Badge>}
                  <span style={{ marginLeft: 'auto', display: 'inline-flex', alignItems: 'center', gap: 5, fontFamily: 'var(--font-mono)', fontSize: 11.5, color: 'var(--text-faint)' }}><Ic n="eye" s={13} />{item.views}</span>
                </div>
                <h3 style={{ fontSize: 16, fontWeight: 700, color: 'var(--text-strong)', margin: '0 0 6px' }}>{getTitle(item)}</h3>
                {getMeta(item)}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 10, flexShrink: 0 }}>
                <Switch checked={item.published} onChange={() => toggle(item.id)} size="sm" />
                <div style={{ display: 'flex', gap: 4 }}>
                  <IconButton label="Редактировать" variant="ghost" size="sm"><Ic n="pencil" s={16} /></IconButton>
                  <IconButton label="Удалить" variant="ghost" size="sm"><Ic n="trash-2" s={16} c="var(--red-500)" /></IconButton>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <Card title="Сводка">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {[['Всего', items.length, 'var(--text-strong)'], ['Опубликовано', published, 'var(--green-600)'], ['Черновиков', items.length - published, 'var(--text-muted)']].map(([l, v, c]: any) => (
              <div key={l} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13.5 }}>
                <span style={{ color: 'var(--text-muted)' }}>{l}</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, color: c }}>{v}</span>
              </div>
            ))}
          </div>
        </Card>
        <Card title="Категории" icon={<Ic n="folder" s={16} />}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
            {allCats.map(c => <Tag key={c} active={cat === c} onClick={() => setCat(c)}>{c}</Tag>)}
          </div>
        </Card>
      </div>
    </div>
  );
}

function TrackerTab() {
  const [force, setForce] = useState(false);
  const RELEASES = [
    { v: '3.4.2', channel: 'stable', date: '14 июн 2026', notes: 'Фикс отключений телеметрии при смене сервера, улучшен UI трея.',         downloads: '84 200' },
    { v: '3.4.1', channel: 'stable', date: '02 июн 2026', notes: 'Патч: корректное завершение рейса при вылете из игры.',                   downloads: '112 400' },
    { v: '3.5.0', channel: 'beta',   date: '20 июн 2026', notes: 'Electron-переход: кросс-платформа, мини-дашборд, встроенный чат.',         downloads: '9 820' },
  ];
  const PLATFORMS = [
    { os: 'Windows', icon: 'monitor',  share: 82, ver: '3.4.2' },
    { os: 'macOS',   icon: 'command',  share: 11, ver: '3.4.1' },
    { os: 'Linux',   icon: 'terminal', share: 7,  ver: '3.4.2' },
  ];
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16 }}>
        <Card tone="dark" padding="lg">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
            <Ic n="app-window-mac" s={16} c="var(--orange-400)" />
            <span style={{ fontSize: 12, color: 'var(--text-on-dark-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Версия</span>
          </div>
          <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: 28, color: '#fff', marginBottom: 4 }}>3.4.2</div>
          <Badge tone="success" dot size="sm">канал stable</Badge>
        </Card>
        <Card padding="lg"><Stat label="Сейчас онлайн" value="6 420"   icon={<Ic n="activity"  s={14} />} /></Card>
        <Card padding="lg"><Stat label="Всего установок" value="142 380" icon={<Ic n="download"  s={14} />} /></Card>
        <Card padding="lg"><Stat label="На последней"   value="78" unit="%" icon={<Ic n="check-circle" s={14} />} /></Card>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: 16 }}>
        <Card title="Релизы" subtitle="История версий" padding="none" action={<Button variant="primary" size="sm" iconLeft={<Ic n="upload" s={15} />}>Опубликовать</Button>}>
          {RELEASES.map((r, i) => (
            <div key={r.v} style={{ padding: '14px 18px', borderTop: i ? '1px solid var(--border-subtle)' : 'none' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: 15, color: 'var(--text-strong)' }}>{r.v}</span>
                <Badge tone={r.channel === 'beta' ? 'warning' : 'success'} size="sm">{r.channel}</Badge>
                {i === 0 && <Badge tone="accent" variant="solid" size="sm">LIVE</Badge>}
                <span style={{ marginLeft: 'auto', fontFamily: 'var(--font-mono)', fontSize: 11.5, color: 'var(--text-faint)' }}>{r.date}</span>
              </div>
              <p style={{ fontSize: 13, color: 'var(--text-muted)', margin: '7px 0 9px', lineHeight: 1.45 }}>{r.notes}</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text-muted)' }}><Ic n="download" s={13} />{r.downloads}</span>
                <div style={{ marginLeft: 'auto', display: 'flex', gap: 6 }}>
                  <Button variant="ghost" size="sm" iconLeft={<Ic n="file-text" s={14} />}>Лог</Button>
                  {i !== 0 && <Button variant="ghost" size="sm" iconLeft={<Ic n="rotate-ccw" s={14} />}>Откат</Button>}
                </div>
              </div>
            </div>
          ))}
        </Card>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <Card title="Конфигурация" icon={<Ic n="settings-2" s={17} />}>
            <div style={{ marginBottom: 14 }}>
              <Select label="Канал по умолчанию" options={[{ value: 'stable', label: 'stable' }, { value: 'beta', label: 'beta' }, { value: 'nightly', label: 'nightly' }]} />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 13 }}>
              <Switch label="Принудительное обновление" checked={force} onChange={() => setForce(f => !f)} />
              {force && <div style={{ display: 'flex', gap: 8, alignItems: 'center', fontSize: 12, color: 'var(--amber-600)', background: 'var(--amber-100)', padding: '8px 10px', borderRadius: 'var(--radius-sm)' }}><Ic n="alert-triangle" s={14} />Старые версии будут заблокированы</div>}
              <Switch label="Авто-уведомление в трекере" defaultChecked />
              <Switch label="Бета-канал для всех" defaultChecked={false} />
            </div>
          </Card>
          <Card title="Платформы" icon={<Ic n="monitor-smartphone" s={17} />}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {PLATFORMS.map(p => (
                <div key={p.os}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                    <Ic n={p.icon} s={15} c="var(--text-muted)" />
                    <span style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--text-strong)', flex: 1 }}>{p.os}</span>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text-muted)' }}>{p.share}% · v{p.ver}</span>
                  </div>
                  <Progress value={p.share} max={100} tone="accent" />
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

function ModerationTab() {
  const [reports, setReports] = useState(REPORTS_INIT);
  const [tab, setTab] = useState('open');
  const [toast, setToast] = useState<{ kind: string; target: string; t: string } | null>(null);
  const act = (id: number, kind: 'ban' | 'resolve' | 'dismiss') => {
    const r = reports.find(x => x.id === id)!;
    setReports(rs => rs.map(x => x.id === id ? { ...x, status: (kind === 'dismiss' ? 'dismissed' : 'resolved') as ReportStatus } : x));
    setToast({ kind, t: r.type, target: r.target });
    setTimeout(() => setToast(null), 2600);
  };
  const openList = reports.filter(r => r.status === 'open' || r.status === 'review');
  const list = reports.filter(r => tab === 'open' ? (r.status === 'open' || r.status === 'review') : tab === 'high' ? ((r.status === 'open' || r.status === 'review') && r.sev === 'high') : tab === 'resolved' ? r.status === 'resolved' : r.status === 'dismissed');
  const bySev = { high: openList.filter(r => r.sev === 'high').length, med: openList.filter(r => r.sev === 'med').length, low: openList.filter(r => r.sev === 'low').length };
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: 16 }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <Tabs variant="underline" value={tab} onChange={setTab} tabs={[{ value: 'open', label: 'Открытые', badge: openList.length }, { value: 'high', label: 'Высокий приоритет', badge: bySev.high }, { value: 'resolved', label: 'Решённые' }, { value: 'dismissed', label: 'Отклонённые' }]} />
        {toast && <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '11px 14px', borderRadius: 'var(--radius-md)', background: toast.kind === 'ban' ? 'var(--red-100)' : 'var(--green-100)', color: toast.kind === 'ban' ? 'var(--red-600)' : 'var(--green-600)', fontWeight: 600, fontSize: 13.5 }}><Ic n={toast.kind === 'ban' ? 'ban' : 'check-circle'} s={17} />{toast.kind === 'ban' ? `${toast.target} забанен` : `Репорт «${toast.t}» закрыт`}</div>}
        {list.length === 0 ? (
          <Card padding="lg"><div style={{ textAlign: 'center', padding: '32px 0', color: 'var(--text-muted)' }}><Ic n="check-check" s={30} c="var(--green-500)" /><div style={{ marginTop: 10, fontWeight: 600 }}>Очередь пуста</div></div></Card>
        ) : list.map(r => {
          const sevBg = r.sev === 'high' ? 'var(--red-100)' : r.sev === 'med' ? 'var(--amber-100)' : 'var(--ink-100)';
          const sevClr = r.sev === 'high' ? 'var(--red-600)' : r.sev === 'med' ? 'var(--amber-600)' : 'var(--text-muted)';
          return (
            <Card key={r.id} padding="lg">
              <div style={{ display: 'flex', gap: 16 }}>
                <span style={{ width: 42, height: 42, borderRadius: 'var(--radius-md)', flexShrink: 0, display: 'grid', placeItems: 'center', background: sevBg, color: sevClr }}><Ic n={TYPE_IC[r.type] || 'flag'} s={21} /></span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 9, flexWrap: 'wrap' }}>
                    <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 17, color: 'var(--text-strong)' }}>{r.type}</span>
                    <Badge tone={SEV_MAP[r.sev][0] as any} size="sm">{SEV_MAP[r.sev][1]}</Badge>
                    {r.status === 'review' && <Badge tone="info" size="sm">В работе</Badge>}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, margin: '10px 0', fontSize: 13.5 }}>
                    <Avatar name={r.target} size="xs" /><b style={{ color: 'var(--text-strong)' }}>{r.target}</b><span style={{ color: 'var(--text-faint)' }}>{r.targetType === 'company' ? 'компания' : 'игрок'}</span>
                    <span style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', fontSize: 12.5 }}>← {r.reporter}</span>
                  </div>
                  <p style={{ fontSize: 13.5, lineHeight: 1.5, color: 'var(--text-muted)', margin: '0 0 14px', background: 'var(--surface-sunken)', padding: '10px 12px', borderRadius: 'var(--radius-sm)' }}>«{r.note}»</p>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8, width: 150, flexShrink: 0 }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-faint)', textAlign: 'right' }}>{r.time}</span>
                  <Button variant="danger"  size="sm" fullWidth iconLeft={<Ic n="ban"   s={15} />} onClick={() => act(r.id, 'ban')}>Бан</Button>
                  <Button variant="primary" size="sm" fullWidth iconLeft={<Ic n="check" s={15} />} onClick={() => act(r.id, 'resolve')}>Решить</Button>
                  <Button variant="ghost"   size="sm" fullWidth onClick={() => act(r.id, 'dismiss')}>Отклонить</Button>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <Card title="Сводка очереди">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {(['high', 'med', 'low'] as const).map(sev => (
              <div key={sev} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span style={{ width: 9, height: 9, borderRadius: '50%', background: sev === 'high' ? 'var(--red-500)' : sev === 'med' ? 'var(--amber-500)' : 'var(--ink-400)' }} />
                <span style={{ flex: 1, fontSize: 13.5, color: 'var(--text-body)' }}>{SEV_MAP[sev][1]} приоритет</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: 14, color: 'var(--text-strong)' }}>{bySev[sev]}</span>
              </div>
            ))}
          </div>
        </Card>
        <Card title="Инструменты" icon={<Ic n="gavel" s={17} />}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <Button variant="secondary" fullWidth iconLeft={<Ic n="user-search" s={16} />}>Проверить аккаунт</Button>
            <Button variant="secondary" fullWidth iconLeft={<Ic n="history"     s={16} />}>Журнал действий</Button>
            <Button variant="ghost"     fullWidth iconLeft={<Ic n="settings-2"  s={16} />}>Авто-модерация</Button>
          </div>
        </Card>
      </div>
    </div>
  );
}

function SettingsTab() {
  const [maint, setMaint] = useState(false);
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 16 }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <Card title="Сезон и лиги" icon={<Ic n="trophy" s={17} />}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
            <Input label="Текущий сезон" defaultValue="7" />
            <Select label="Сброс рейтингов" options={[{ value: 'season', label: 'Каждый сезон' }, { value: 'monthly', label: 'Ежемесячно' }, { value: 'never', label: 'Никогда' }]} />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginTop: 14 }}>
            <Input label="Порог лиги Бриллиант" defaultValue="1 500 000" />
            <Input label="Порог лиги Платина"   defaultValue="900 000" />
          </div>
        </Card>
        <Card title="Регистрация и доступ" icon={<Ic n="user-plus" s={17} />}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 13 }}>
            <Switch label="Открытая регистрация"                    defaultChecked />
            <Switch label="Подтверждение e-mail обязательно"        defaultChecked />
            <Switch label="Привязка Steam обязательна"              defaultChecked />
            <Switch label="Ручная модерация новых компаний"         defaultChecked={false} />
          </div>
        </Card>
        <Card title="Лимиты платформы" icon={<Ic n="sliders-horizontal" s={17} />}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
            <Input label="Макс. водителей в компании" defaultValue="60" />
            <Input label="Макс. машин в конвое"       defaultValue="40" />
            <Input label="Контрактов на бирже / день" defaultValue="500" />
            <Input label="Жалоб до авто-ревью"        defaultValue="5" />
          </div>
        </Card>
        <div style={{ display: 'flex', gap: 10 }}>
          <Button variant="primary" iconLeft={<Ic n="check" s={16} />}>Сохранить</Button>
          <Button variant="ghost">Отмена</Button>
        </div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <Card title="Интеграции" icon={<Ic n="plug" s={17} />}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {[['Discord', 'message-circle', true], ['Steam', 'gamepad-2', true], ['TruckersMP', 'globe', false], ['Telegram', 'send', false]].map(([n, ic, on]: any) => (
              <div key={n} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <Ic n={ic} s={17} c="var(--text-muted)" />
                <span style={{ flex: 1, fontSize: 13.5, fontWeight: 600, color: 'var(--text-strong)' }}>{n}</span>
                {on ? <Badge tone="success" dot size="sm">Подключено</Badge> : <Button variant="ghost" size="sm">Подключить</Button>}
              </div>
            ))}
          </div>
        </Card>
        <div style={{ padding: '16px', borderRadius: 'var(--radius-lg)', background: 'var(--ink-900)', border: '1px solid var(--ink-700)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
            <Ic n="wrench" s={18} c="var(--orange-400)" />
            <span style={{ color: '#fff', fontWeight: 700, fontSize: 15 }}>Режим обслуживания</span>
          </div>
          <p style={{ fontSize: 12.5, color: 'rgba(255,255,255,0.5)', margin: '0 0 14px', lineHeight: 1.5 }}>Закрывает доступ к платформе всем, кроме админов.</p>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Switch checked={maint} onChange={() => setMaint(m => !m)} />
            <span style={{ fontSize: 13, fontWeight: 600, color: maint ? 'var(--orange-400)' : 'rgba(255,255,255,0.4)' }}>{maint ? 'Включён' : 'Выключен'}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Root ──────────────────────────────────────────────────────────────────

export default function AdminPage() {
  const setTitle = useContext(PageTitleContext);
  const [tab, setTab] = useState('overview');
  const [users] = useState(USERS_INIT);
  const [reports] = useState(REPORTS_INIT);

  useEffect(() => setTitle('Администрирование', 'Управление платформой'), [setTitle]);
  useLucide([tab]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20, maxWidth: 1180 }}>
      <Tabs
        variant="pills" value={tab} onChange={setTab}
        tabs={[
          { value: 'overview',    label: 'Обзор' },
          { value: 'users',       label: 'Пользователи' },
          { value: 'companies',   label: 'Компании' },
          { value: 'events',      label: 'Ивенты' },
          { value: 'news',        label: 'Новости' },
          { value: 'faq',         label: 'FAQ' },
          { value: 'tracker',     label: 'Трекер' },
          { value: 'moderation',  label: 'Модерация' },
          { value: 'settings',    label: 'Настройки' },
        ]}
      />
      {tab === 'overview'   && <OverviewTab users={users} reports={reports} />}
      {tab === 'users'      && <UsersTab />}
      {tab === 'companies'  && <CompaniesTab />}
      {tab === 'events'     && <EventsAdminTab />}
      {tab === 'news'       && <ContentListTab
        items={NEWS_INIT}
        getTitle={i => i.title}
        getMeta={i => <><div style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5, color: 'var(--text-faint)', marginBottom: 7 }}>{i.date}</div><p style={{ fontSize: 13.5, lineHeight: 1.5, color: 'var(--text-muted)', margin: 0 }}>{i.excerpt}</p></>}
        getCat={i => i.cat}
        getCatTone={c => NEWS_CAT_TONE[c] || 'neutral'}
        addLabel="Новость"
        allCats={['Обновление', 'Анонс', 'Сервис', 'Трекер']}
      />}
      {tab === 'faq'        && <ContentListTab
        items={FAQ_INIT}
        getTitle={i => i.q}
        getMeta={i => <p style={{ fontSize: 13.5, lineHeight: 1.5, color: 'var(--text-muted)', margin: 0 }}>{i.a}</p>}
        getCat={i => i.cat}
        getCatTone={() => 'neutral'}
        addLabel="Новый вопрос"
        allCats={['Начало работы', 'Конвои', 'Трекер', 'Рейтинги']}
      />}
      {tab === 'tracker'    && <TrackerTab />}
      {tab === 'moderation' && <ModerationTab />}
      {tab === 'settings'   && <SettingsTab />}
    </div>
  );
}
