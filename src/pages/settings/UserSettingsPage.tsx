import { useContext, useEffect, useState } from 'react';
import { PageTitleContext } from '../../components/layout/AppShell';
import { Card }   from '../../components/ds/Card';
import { Badge }  from '../../components/ds/Badge';
import { Button } from '../../components/ds/Button';
import { Switch } from '../../components/ds/Switch';
import { Tabs }   from '../../components/ds/Tabs';
import { Avatar } from '../../components/ds/Avatar';
import { Progress } from '../../components/ds/Progress';
import { Ic, useLucide } from '../../components/ds/Ic';

const TABS = ['Профиль', 'Статистика', 'Привязки', 'Приватность', 'Уведомления'];

const SKILLS = [
  { id: 'long_distance', label: 'Дальние расстояния', level: 6, max: 6, color: '#2A6FDB', icon: 'route' },
  { id: 'high_value',    label: 'Ценный груз',        level: 5, max: 6, color: '#E8A317', icon: 'gem' },
  { id: 'fragile',       label: 'Хрупкий груз',       level: 4, max: 6, color: '#8A4FD8', icon: 'package' },
  { id: 'adr',           label: 'ADR',                 level: 3, max: 6, color: '#D4213D', icon: 'flame' },
  { id: 'eco_driving',   label: 'Эко-вождение',        level: 5, max: 6, color: '#1F8A5B', icon: 'leaf' },
];

const TRUCKS = [
  { id: 'v1', brand: 'Volvo',     model: 'FH16 750', km: 148200, cond: 92, color: '#E8A317', game: 'ETS2', active: true  },
  { id: 'p1', brand: 'Peterbilt', model: '579',       km: 70200,  cond: 87, color: '#2A6FDB', game: 'ATS',  active: false },
];

const CONNECTIONS = [
  { name: 'Steam',          color: '#1B2838', icon: 's', connected: true,  username: 'IronHauler_76',   desc: 'Для входа и синхронизации статистики' },
  { name: 'World of Trucks',color: '#FF6A00', icon: 'w', connected: true,  username: 'ivan_petrov_wot', desc: 'Синхронизация достижений WoT' },
  { name: 'Discord',        color: '#5865F2', icon: 'd', connected: false, username: '',                desc: 'Получайте уведомления в Discord' },
  { name: 'Telegram',       color: '#26A5E4', icon: 't', connected: false, username: '',                desc: 'Получайте уведомления в Telegram' },
];

const PRIVACY_ITEMS = [
  ['Показывать мой профиль публично', true],
  ['Показывать статистику другим ВТК', true],
  ['Показывать онлайн-статус', true],
  ['Разрешить приглашения в компанию', true],
  ['Индексировать в поиске платформы', false],
];

const NOTIF_GROUPS = [
  { label: 'Рейсы', items: [['Рейс завершён', true], ['Штраф или нарушение', true], ['Новый контракт', false]] },
  { label: 'Компания', items: [['Новый участник', true], ['Обновление рейтинга', true], ['Выплата зарплат', false]] },
  { label: 'Конвои', items: [['Конвой начинается', true], ['Новое событие', true], ['Конвой отменён', false]] },
];

function Section({ title, icon, children }: { title: string; icon: string; children: React.ReactNode }) {
  return (
    <Card padding="lg">
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, paddingBottom: 16, marginBottom: 16, borderBottom: '1px solid var(--border-subtle)' }}>
        <span style={{ width: 32, height: 32, borderRadius: 'var(--radius-md)', background: 'var(--ink-50)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Ic n={icon} s={16} c="var(--accent)" />
        </span>
        <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 16, color: 'var(--text-strong)' }}>{title}</span>
      </div>
      {children}
    </Card>
  );
}

function ProfileTab() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <Section title="Профиль" icon="user">
        <div style={{ display: 'flex', gap: 20, alignItems: 'flex-start' }}>
          <div style={{ flexShrink: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
            <div style={{ position: 'relative', cursor: 'pointer' }}>
              <Avatar name="Иван Петров" size="xl" shape="circle" />
              <div style={{ position: 'absolute', bottom: 2, right: 2, width: 26, height: 26, borderRadius: '50%', background: 'var(--orange-500)', border: '3px solid var(--surface-card)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Ic n="camera" s={12} c="#fff" />
              </div>
            </div>
          </div>
          <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
            {[['Никнейм','IronHauler','at-sign'],['Имя','Иван Петров','user']].map(([l,v,ic]) => (
              <div key={l}>
                <div style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--text-strong)', marginBottom: 6 }}>{l}</div>
                <div style={{ position: 'relative' }}>
                  <Ic n={ic} s={14} c="var(--text-faint)" style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)' } as any} />
                  <input defaultValue={v} style={{ width: '100%', height: 38, paddingLeft: 32, paddingRight: 12, borderRadius: 'var(--radius-md)', border: '1px solid var(--border-default)', background: 'var(--surface-input)', color: 'var(--text-strong)', fontFamily: 'var(--font-sans)', fontSize: 13, outline: 'none', boxSizing: 'border-box' as const }} />
                </div>
              </div>
            ))}
            <div>
              <div style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--text-strong)', marginBottom: 6 }}>Страна</div>
              <select style={{ width: '100%', height: 38, padding: '0 12px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-default)', background: 'var(--surface-input)', color: 'var(--text-strong)', fontFamily: 'var(--font-sans)', fontSize: 13, outline: 'none' }}>
                <option>Россия</option><option>Беларусь</option><option>Украина</option><option>Казахстан</option>
              </select>
            </div>
            <div>
              <div style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--text-strong)', marginBottom: 6 }}>Язык</div>
              <select style={{ width: '100%', height: 38, padding: '0 12px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-default)', background: 'var(--surface-input)', color: 'var(--text-strong)', fontFamily: 'var(--font-sans)', fontSize: 13, outline: 'none' }}>
                <option value="ru">Русский</option><option value="en">English</option>
              </select>
            </div>
            <div style={{ gridColumn: '1/-1' }}>
              <div style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--text-strong)', marginBottom: 6 }}>О себе</div>
              <input placeholder="Расскажите о себе…" style={{ width: '100%', height: 38, padding: '0 12px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-default)', background: 'var(--surface-input)', color: 'var(--text-strong)', fontFamily: 'var(--font-sans)', fontSize: 13, outline: 'none', boxSizing: 'border-box' as const }} />
            </div>
          </div>
        </div>
      </Section>
      <Section title="Безопасность" icon="shield">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
          {['Новый пароль','Повторите пароль'].map(l => (
            <div key={l}>
              <div style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--text-strong)', marginBottom: 6 }}>{l}</div>
              <input type="password" placeholder="••••••••" style={{ width: '100%', height: 38, padding: '0 12px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-default)', background: 'var(--surface-input)', color: 'var(--text-strong)', fontFamily: 'var(--font-sans)', fontSize: 13, outline: 'none', boxSizing: 'border-box' as const }} />
            </div>
          ))}
        </div>
        <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 14, padding: 14, borderRadius: 'var(--radius-md)', background: 'var(--ink-50)' }}>
          <div>
            <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-strong)' }}>Двухфакторная аутентификация</div>
            <div style={{ fontSize: 12.5, color: 'var(--text-muted)', marginTop: 1 }}>Через приложение-аутентификатор или SMS</div>
          </div>
          <Switch defaultChecked={false} />
        </label>
      </Section>
      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
        <Button variant="secondary">Отменить</Button>
        <Button variant="primary" iconLeft={<Ic n="check" s={15} />}>Сохранить</Button>
      </div>
    </div>
  );
}

function StatsTab() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 12 }}>
        {[['route','218к','км','Общий пробег'],['package','1090','','Всего рейсов'],['star','4.8','/ 5','Репутация'],['layers','3','','Сезонов']].map(([ic,v,u,l]) => (
          <Card key={l as string} padding="lg">
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{ width: 34, height: 34, borderRadius: 'var(--radius-sm)', background: 'var(--ink-50)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Ic n={ic as string} s={16} c="var(--accent)" />
              </span>
              <div>
                <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 800, fontSize: 20, color: 'var(--text-strong)', lineHeight: 1 }}>
                  {v as string}{u ? <span style={{ fontSize: 13, color: 'var(--text-muted)', marginLeft: 3 }}>{u as string}</span> : null}
                </div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>{l as string}</div>
              </div>
            </div>
          </Card>
        ))}
      </div>
      <Card title="Навыки" icon={<Ic n="zap" s={16} />}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {SKILLS.map(s => (
            <div key={s.id} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <span style={{ width: 28, height: 28, borderRadius: 'var(--radius-sm)', background: s.color + '22', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Ic n={s.icon} s={14} c={s.color} />
              </span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                  <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-strong)' }}>{s.label}</span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: s.color, fontWeight: 700 }}>{s.level} / {s.max}</span>
                </div>
                <Progress value={Math.round(s.level / s.max * 100)} max={100} tone="accent" />
              </div>
            </div>
          ))}
        </div>
      </Card>
      <Card title="Мои грузовики" icon={<Ic n="truck" s={16} />}>
        {TRUCKS.map((tr, i) => (
          <div key={tr.id} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '13px 0', borderTop: i ? '1px solid var(--border-subtle)' : 'none' }}>
            <div style={{ width: 46, height: 46, borderRadius: 'var(--radius-md)', background: tr.color + '22', border: `2px solid ${tr.color}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <Ic n="truck" s={22} c={tr.color} />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ fontWeight: 700, fontSize: 14, color: 'var(--text-strong)' }}>{tr.brand} {tr.model}</span>
                {tr.active && <Badge tone="success" size="sm">Активный</Badge>}
                <Badge tone={tr.game === 'ETS2' ? 'info' : 'warning'} size="sm">{tr.game}</Badge>
              </div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>{Math.round(tr.km / 1000)}к км</div>
            </div>
            <div style={{ textAlign: 'right', flexShrink: 0 }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: tr.cond > 80 ? 'var(--green-600)' : 'var(--amber-600)' }}>{tr.cond}%</div>
              <Progress value={tr.cond} max={100} tone={tr.cond > 80 ? 'success' : 'warning'} />
            </div>
          </div>
        ))}
      </Card>
    </div>
  );
}

function ConnectionsTab() {
  return (
    <Section title="Привязанные аккаунты" icon="link">
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {CONNECTIONS.map((c, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '14px 16px', borderRadius: 'var(--radius-md)', background: c.connected ? 'var(--ink-50)' : 'var(--surface-card)', border: '1px solid var(--border-subtle)' }}>
            <span style={{ width: 44, height: 44, borderRadius: 'var(--radius-md)', background: c.color, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, fontWeight: 900, fontSize: 18, color: '#fff', fontFamily: 'var(--font-display)' }}>
              {c.icon.toUpperCase()}
            </span>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-strong)' }}>{c.name}</div>
              <div style={{ fontSize: 12.5, color: 'var(--text-muted)', marginTop: 1 }}>{c.connected ? c.username : c.desc}</div>
            </div>
            {c.connected
              ? <><Badge tone="success" dot size="sm">Привязан</Badge><Button variant="ghost" size="sm">Отвязать</Button></>
              : <Button variant="secondary" size="sm" iconLeft={<Ic n="link" s={14} />}>Привязать</Button>}
          </div>
        ))}
      </div>
    </Section>
  );
}

function PrivacyTab() {
  return (
    <Section title="Приватность" icon="eye">
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        {PRIVACY_ITEMS.map(([label, def], i) => (
          <label key={i as number} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 4px', borderBottom: '1px solid var(--border-subtle)', cursor: 'pointer' }}>
            <span style={{ flex: 1, fontSize: 14, color: 'var(--text-body)' }}>{label as string}</span>
            <Switch defaultChecked={def as boolean} size="sm" />
          </label>
        ))}
      </div>
    </Section>
  );
}

function NotificationsTab() {
  return (
    <Section title="Уведомления" icon="bell">
      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        {NOTIF_GROUPS.map(g => (
          <div key={g.label}>
            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase' as const, color: 'var(--text-faint)', marginBottom: 8 }}>{g.label}</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              {g.items.map(([label, def], i) => (
                <label key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 4px', borderBottom: '1px solid var(--border-subtle)', cursor: 'pointer' }}>
                  <span style={{ flex: 1, fontSize: 14, color: 'var(--text-body)' }}>{label as string}</span>
                  <Switch defaultChecked={def as boolean} size="sm" />
                </label>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

export default function UserSettingsPage() {
  const setTitle = useContext(PageTitleContext);
  useEffect(() => setTitle('Настройки', 'Профиль и безопасность'), [setTitle]);
  const [tab, setTab] = useState(0);
  useLucide([tab]);

  const screens = [<ProfileTab />, <StatsTab />, <ConnectionsTab />, <PrivacyTab />, <NotificationsTab />];

  return (
    <div style={{ maxWidth: 800 }}>
      <div style={{ marginBottom: 16 }}>
        <Tabs tabs={TABS} active={tab} onChange={setTab} />
      </div>
      {screens[tab]}
    </div>
  );
}
