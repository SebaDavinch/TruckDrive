import { useContext, useEffect } from 'react';
import { PageTitleContext } from '../../components/layout/AppShell';
import { Card }     from '../../components/ds/Card';
import { Stat }     from '../../components/ds/Stat';
import { Badge }    from '../../components/ds/Badge';
import { Avatar }   from '../../components/ds/Avatar';
import { Button }   from '../../components/ds/Button';
import { Progress } from '../../components/ds/Progress';
import { Tabs }     from '../../components/ds/Tabs';
import { Ic, useLucide } from '../../components/ds/Ic';
import { useAuthStore }      from '../../store/auth';
import { useMyCompany }      from '../../hooks/useCompany';
import { useCompanyMembers } from '../../hooks/useCompany';
import { useCompanyTrips }   from '../../hooks/useTrips';
import { useActiveConvoy }   from '../../hooks/useConvoy';
import type { CompanyMember, Trip } from '../../types';

// ── Revenue chart (still mock until tracker sends data) ───────────────────────

const revenue = [42, 51, 38, 64, 58, 72, 84];
const days    = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];

function RevenueChart() {
  const max = Math.max(...revenue);
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 14, height: 168, paddingTop: 8 }}>
      {revenue.map((v, i) => {
        const last = i === revenue.length - 1;
        return (
          <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, height: '100%', justifyContent: 'flex-end' }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, fontWeight: 700, color: last ? 'var(--orange-600)' : 'var(--text-muted)' }}>
              €{v}к
            </span>
            <div style={{ width: '100%', maxWidth: 38, height: `${(v / max) * 100}%`, borderRadius: '6px 6px 2px 2px', background: last ? 'var(--orange-500)' : 'var(--ink-200)', boxShadow: last ? 'var(--shadow-accent)' : 'none' }} />
            <span style={{ fontSize: 11.5, fontWeight: 600, color: 'var(--text-faint)' }}>{days[i]}</span>
          </div>
        );
      })}
    </div>
  );
}

// ── Skeleton ──────────────────────────────────────────────────────────────────

function Skeleton({ w = '100%', h = 16 }: { w?: string | number; h?: number }) {
  return (
    <div style={{ width: w, height: h, borderRadius: 6, background: 'var(--ink-100)', animation: 'pulse 1.5s ease-in-out infinite' }} />
  );
}

// ── Fleet row ─────────────────────────────────────────────────────────────────

function FleetRow({ m }: { m: CompanyMember }) {
  const u = m.expand?.user;
  const name = u?.username ?? m.user;
  const pct  = m.km_season > 0 ? Math.min(Math.round(m.km_season / 1000), 100) : 0;
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '13px 18px', borderTop: '1px solid var(--border-subtle)' }}>
      <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, fontWeight: 700, color: 'var(--text-muted)', flexShrink: 0, letterSpacing: '0.04em' }}>
        {name.slice(0, 8).toUpperCase()}
      </span>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--text-strong)' }}>{name}</div>
        <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
          {m.status === 'driving' ? 'В рейсе' : m.status === 'online' ? 'Онлайн' : 'Простой'}
        </div>
      </div>
      <div style={{ width: 120 }}>
        <Progress value={pct} size="sm" tone={pct < 40 ? 'warning' : 'accent'} />
      </div>
      <Badge tone={m.status === 'driving' ? 'success' : m.status === 'online' ? 'info' : 'warning'} dot size="sm">
        {m.status === 'driving' ? 'В рейсе' : m.status === 'online' ? 'Онлайн' : 'Простой'}
      </Badge>
    </div>
  );
}

// ── Activity row ──────────────────────────────────────────────────────────────


function TripActivity({ t }: { t: Trip }) {
  const u    = t.expand?.user;
  const name = u?.username ?? '—';
  return (
    <div style={{ display: 'flex', gap: 12, padding: '13px 18px', borderTop: '1px solid var(--border-subtle)' }}>
      <div style={{ width: 32, height: 32, flexShrink: 0, borderRadius: 'var(--radius-sm)', background: 'var(--ink-50)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Ic n="check-circle" s={17} c="var(--green-500)" />
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--text-strong)' }}>Рейс завершён · {name}</div>
        <div style={{ fontSize: 12.5, color: 'var(--text-muted)', marginTop: 1 }}>
          {t.from_city} → {t.to_city} · +€{t.income.toLocaleString('ru')}
        </div>
      </div>
      <span style={{ fontSize: 12, color: 'var(--text-faint)', whiteSpace: 'nowrap' }}>
        {new Date(t.created).toLocaleTimeString('ru', { hour: '2-digit', minute: '2-digit' })}
      </span>
    </div>
  );
}

// ── Page ─────────────────────────────────────────────────────────────────────

export default function DashboardPage() {
  const setTitle = useContext(PageTitleContext);
  const { user }  = useAuthStore();

  const { data: company, isLoading: loadingCompany } = useMyCompany(user?.id);
  const { data: members, isLoading: loadingMembers } = useCompanyMembers(company?.id);
  const { data: tripsPage }                          = useCompanyTrips(company?.id);
  const { data: convoy }                             = useActiveConvoy(company?.id);

  const trips   = tripsPage?.items ?? [];
  const driving = members?.filter(m => m.status === 'driving') ?? [];

  const kmWeek   = members?.reduce((s, m) => s + m.km_season, 0) ?? 0;
  const incWeek  = trips.slice(0, 7).reduce((s, t) => s + t.income, 0);
  const avgRating = members?.length
    ? (members.reduce((s, m) => s + m.rating, 0) / members.length).toFixed(1)
    : '—';

  useLucide([company?.id, convoy?.id]);

  useEffect(() => {
    const name = company?.name ?? 'Компания';
    setTitle('Обзор', `${name} · сезон 7`);
  }, [company?.name, setTitle]);

  const KPI = [
    { label: 'Доход / нед',      value: incWeek  ? `€${(incWeek / 1000).toFixed(1)}к` : '—', icon: 'wallet',     loading: loadingCompany },
    { label: 'Пробег сезон',     value: kmWeek   ? `${kmWeek.toLocaleString('ru')} км` : '—', icon: 'route',      loading: loadingMembers },
    { label: 'Сейчас в рейсе',  value: loadingMembers ? '—' : String(driving.length),          icon: 'navigation', loading: loadingMembers },
    { label: 'Ср. рейтинг',     value: String(avgRating),                                      icon: 'star',       loading: loadingMembers },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18, maxWidth: 1180 }}>

      {/* KPI */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16 }}>
        {KPI.map(k => (
          <Card key={k.label} padding="lg">
            {k.loading
              ? <><Skeleton h={12} w="60%" /><Skeleton h={28} w="40%" /><Skeleton h={10} w="50%" /></>
              : <Stat label={k.label} value={k.value} icon={<Ic n={k.icon} s={14} />} />}
          </Card>
        ))}
      </div>

      {/* Chart + convoy */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: 16 }}>
        <Card
          title="Доход компании"
          subtitle="Последние 7 дней"
          action={<Tabs variant="segmented" defaultValue="week" tabs={[{ value: 'week', label: 'Неделя' }, { value: 'month', label: 'Месяц' }]} />}
        >
          <RevenueChart />
        </Card>

        {convoy ? (
          <Card tone="dark" title="Активный конвой" icon={<Ic n="radio" s={18} />} action={<Badge tone="success" dot>LIVE</Badge>}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 22, color: '#fff' }}>
                  {convoy.from_city} → {convoy.to_city}
                </div>
                <div style={{ fontSize: 13, color: 'var(--text-on-dark-muted)', marginTop: 2 }}>
                  {driving.length} машин · {convoy.distance} км
                </div>
              </div>
              <Progress value={64} tone="accent" />
              <div style={{ display: 'flex', alignItems: 'center' }}>
                {driving.slice(0, 4).map((m, i) => (
                  <div key={m.id} style={{ marginLeft: i ? -8 : 0 }}>
                    <Avatar name={m.expand?.user?.username ?? m.user} size="sm" status="driving" />
                  </div>
                ))}
                {driving.length > 4 && (
                  <span style={{ marginLeft: 12, fontSize: 13, color: 'var(--text-on-dark-muted)' }}>
                    +{driving.length - 4} в колонне
                  </span>
                )}
              </div>
              <Button variant="primary" fullWidth iconLeft={<Ic n="map" s={16} />}>
                Открыть карту
              </Button>
            </div>
          </Card>
        ) : (
          <Card tone="dark" padding="lg">
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, padding: '24px 0', textAlign: 'center' }}>
              <Ic n="truck" s={32} c="var(--text-on-dark-muted)" />
              <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: 14 }}>Нет активного конвоя</div>
              <Button variant="primary" size="sm" iconLeft={<Ic n="plus" s={15} />}>Создать конвой</Button>
            </div>
          </Card>
        )}
      </div>

      {/* Fleet + activity */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: 16 }}>
        <Card
          title="Парк в работе"
          subtitle={loadingMembers ? '…' : `${driving.length} из ${members?.length ?? 0} водителей на линии`}
          padding="none"
          action={<Button variant="ghost" size="sm" iconRight={<Ic n="arrow-right" s={15} />}>Весь состав</Button>}
        >
          {loadingMembers ? (
            <div style={{ padding: '16px 18px', display: 'flex', flexDirection: 'column', gap: 12 }}>
              {[1, 2, 3].map(i => <Skeleton key={i} h={44} />)}
            </div>
          ) : members?.length ? (
            members.slice(0, 5).map(m => <FleetRow key={m.id} m={m} />)
          ) : (
            <div style={{ padding: '32px 18px', textAlign: 'center', color: 'var(--text-faint)', fontSize: 13 }}>
              Нет водителей
            </div>
          )}
        </Card>

        <Card title="Активность" padding="none">
          {trips.length ? (
            trips.slice(0, 5).map(t => <TripActivity key={t.id} t={t} />)
          ) : (
            <div style={{ padding: '32px 18px', textAlign: 'center', color: 'var(--text-faint)', fontSize: 13 }}>
              Рейсов пока нет
            </div>
          )}
        </Card>
      </div>

    </div>
  );
}
