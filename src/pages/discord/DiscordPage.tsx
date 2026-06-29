import { useContext, useEffect, useState } from 'react';
import { PageTitleContext } from '../../components/layout/AppShell';
import { Card }   from '../../components/ds/Card';
import { Badge }  from '../../components/ds/Badge';
import { Button } from '../../components/ds/Button';
import { Switch } from '../../components/ds/Switch';
import { Tabs }   from '../../components/ds/Tabs';
import { Ic, useLucide } from '../../components/ds/Ic';

const DISCORD_PURPLE = '#5865F2';

const SERVER = { name: 'EuroТранс Логистик', members: 87, online: 34, id: '1284967123456' };

const CHANNELS = [
  { id: 'announce', label: 'Анонсы',     value: '#анонсы-втк',  icon: 'megaphone'   },
  { id: 'convoys',  label: 'Конвои',     value: '#конвои',       icon: 'radio'        },
  { id: 'logs',     label: 'Логи',       value: '#логи-бота',    icon: 'scroll-text'  },
  { id: 'stats',    label: 'Статистика', value: '#статистика',   icon: 'bar-chart-3'  },
  { id: 'finance',  label: 'Финансы',    value: '#финансы',      icon: 'wallet'       },
  { id: 'hiring',   label: 'Найм',       value: '#заявки',       icon: 'user-plus'    },
];

const NOTIF_GROUPS = [
  { label: 'Конвои и ивенты', items: [
    ['Конвой начинается', '#конвои', true, 'radio'],
    ['Конвой завершён', '#логи-бота', true, 'flag'],
    ['Новый ивент ВТК', '#анонсы-втк', true, 'calendar-days'],
  ]},
  { label: 'Состав', items: [
    ['Новая заявка в ВТК', '#заявки', true, 'user-plus'],
    ['Водитель принят', '#анонсы-втк', true, 'check-circle'],
    ['Водитель покинул ВТК', '#логи-бота', true, 'log-out'],
  ]},
  { label: 'Финансы', items: [
    ['Выплата зарплат', '#финансы', true, 'wallet'],
    ['Крупный рейс (>€5К)', '#финансы', false, 'trending-up'],
    ['Штраф водителя', '#логи-бота', true, 'alert-triangle'],
  ]},
];

const COMMANDS = [
  { cmd: '/stats',       args: '[@user]',  desc: 'Статистика водителя — пробег, рейсы, репутация' },
  { cmd: '/company',     args: '',         desc: 'Профиль ВТК — участники, лига, достижения' },
  { cmd: '/convoy',      args: '[id]',     desc: 'Инфо о конвое или ближайшем запланированном' },
  { cmd: '/leaderboard', args: '[season]', desc: 'Топ-10 водителей компании за сезон' },
  { cmd: '/jobs',        args: '[limit]',  desc: 'Открытые контракты на рынке грузов' },
  { cmd: '/roster',      args: '',         desc: 'Онлайн-состав — кто сейчас в рейсе' },
  { cmd: '/ping',        args: '',         desc: 'Проверка связи бота с платформой' },
];

const LOGS = [
  { time: '14:32', icon: 'radio',          tone: 'accent',  text: 'Конвой «Берлин → Варшава» анонсирован в #конвои' },
  { time: '13:10', icon: 'user-plus',      tone: 'success', text: 'Заявка от mShadow опубликована в #заявки' },
  { time: '12:00', icon: 'wallet',         tone: 'info',    text: 'Выплата €38 900 отправлена в #финансы' },
  { time: '11:45', icon: 'trophy',         tone: 'warning', text: 'EuroТранс поднялась до #14 — анонс в #анонсы-втк' },
  { time: '09:20', icon: 'alert-triangle', tone: 'danger',  text: 'Штраф: Олег Гром −€400 записан в #логи-бота' },
];

const TONE_BG: Record<string, string> = {
  accent: 'var(--orange-100)', success: 'var(--green-100)', info: 'var(--blue-100)', warning: 'var(--amber-100)', danger: 'var(--red-50)',
};
const TONE_C: Record<string, string> = {
  accent: 'var(--orange-700)', success: 'var(--green-600)', info: 'var(--blue-600)', warning: 'var(--amber-600)', danger: 'var(--red-500)',
};

const TABS = ['Каналы', 'Уведомления', 'Команды', 'Логи'];

function DiscordLogo({ size = 20, color = '#fff' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
      <path d="M20.317 4.37a19.791 19.791 0 00-4.885-1.515.074.074 0 00-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 00-5.487 0 12.64 12.64 0 00-.617-1.25.077.077 0 00-.079-.037A19.736 19.736 0 003.677 4.37a.07.07 0 00-.032.027C.533 9.046-.32 13.58.099 18.057c.002.022.015.043.032.054a19.9 19.9 0 005.993 3.03.078.078 0 00.084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 00-.041-.106 13.107 13.107 0 01-1.872-.892.077.077 0 01-.008-.128 10.2 10.2 0 00.372-.292.074.074 0 01.077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 01.078.01c.12.098.246.198.373.292a.077.077 0 01-.006.127 12.299 12.299 0 01-1.873.892.077.077 0 00-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 00.084.028 19.839 19.839 0 006.002-3.03.077.077 0 00.032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 00-.031-.03z" />
    </svg>
  );
}

export default function DiscordPage() {
  const setTitle = useContext(PageTitleContext);
  useEffect(() => setTitle('Discord', 'Интеграция с Discord-сервером'), [setTitle]);
  const [connected, setConnected] = useState(true);
  const [tab, setTab] = useState(0);
  useLucide([tab, connected]);

  if (!connected) {
    return (
      <div style={{ maxWidth: 900 }}>
        <div style={{ display: 'flex', gap: 20, alignItems: 'center', padding: '28px 24px', borderRadius: 'var(--radius-lg)', background: 'var(--ink-900)', border: '1px solid var(--ink-700)' }}>
          <span style={{ width: 64, height: 64, borderRadius: 'var(--radius-lg)', background: DISCORD_PURPLE, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <DiscordLogo size={32} />
          </span>
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 22, color: '#fff', marginBottom: 6 }}>Подключите Discord-сервер</div>
            <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.5)', margin: 0, lineHeight: 1.55, maxWidth: 520 }}>
              Добавьте TruckDrive-бота — ваши водители получат статистику, уведомления о конвоях и автоматическую выдачу ролей.
            </p>
          </div>
          <button onClick={() => setConnected(true)} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '12px 22px', borderRadius: 'var(--radius-md)', border: 'none', cursor: 'pointer', background: DISCORD_PURPLE, color: '#fff', fontWeight: 700, fontSize: 15 }}>
            <DiscordLogo size={18} /> Добавить бота
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 1100 }}>
      {/* Server card */}
      <Card padding="lg" style={{ marginBottom: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <span style={{ width: 52, height: 52, borderRadius: 'var(--radius-lg)', background: DISCORD_PURPLE, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <DiscordLogo size={26} />
          </span>
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 18, color: 'var(--text-strong)' }}>{SERVER.name}</span>
              <Badge tone="success" dot size="sm">Бот активен</Badge>
            </div>
            <div style={{ display: 'flex', gap: 20, marginTop: 6 }}>
              <span style={{ fontSize: 13, color: 'var(--text-muted)' }}><b style={{ color: 'var(--text-strong)', fontFamily: 'var(--font-mono)' }}>{SERVER.members}</b> участников</span>
              <span style={{ fontSize: 13, color: 'var(--text-muted)' }}><b style={{ color: 'var(--green-600)', fontFamily: 'var(--font-mono)' }}>{SERVER.online}</b> онлайн</span>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text-faint)' }}>ID: {SERVER.id}</span>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <Button variant="secondary" size="sm" iconLeft={<Ic n="external-link" s={13} />}>Открыть сервер</Button>
            <Button variant="ghost" size="sm" style={{ color: 'var(--red-500)' }} onClick={() => setConnected(false)} iconLeft={<Ic n="unlink" s={13} />}>Отключить</Button>
          </div>
        </div>
      </Card>

      {/* Tabs */}
      <div style={{ marginBottom: 16 }}>
        <Tabs tabs={TABS} active={tab} onChange={setTab} />
      </div>

      {/* Channels */}
      {tab === 0 && (
        <Card title="Каналы для уведомлений" subtitle="Укажите, в какой канал отправлять каждый тип событий" icon={<Ic n="hash" s={17} />}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            {CHANNELS.map(ch => (
              <div key={ch.id} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 14px', borderRadius: 'var(--radius-md)', background: 'var(--ink-50)', border: '1px solid var(--border-subtle)' }}>
                <span style={{ width: 34, height: 34, borderRadius: 'var(--radius-sm)', background: DISCORD_PURPLE + '20', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Ic n={ch.icon} s={16} c={DISCORD_PURPLE} />
                </span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-muted)', marginBottom: 4 }}>{ch.label}</div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--text-strong)' }}>{ch.value}</div>
                </div>
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 14 }}>
            <Button variant="primary" size="sm" iconLeft={<Ic n="check" s={14} />}>Сохранить каналы</Button>
          </div>
        </Card>
      )}

      {/* Notifications */}
      {tab === 1 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {NOTIF_GROUPS.map(g => (
            <Card key={g.label} title={g.label}>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                {g.items.map(([label, channel, def, icon], i) => (
                  <label key={label as string} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '11px 4px', borderTop: i ? '1px solid var(--border-subtle)' : 'none', cursor: 'pointer' }}>
                    <span style={{ width: 30, height: 30, borderRadius: 'var(--radius-sm)', background: 'var(--ink-50)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <Ic n={icon as string} s={14} c="var(--accent)" />
                    </span>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-strong)' }}>{label as string}</div>
                      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text-faint)' }}>{channel as string}</div>
                    </div>
                    <Switch defaultChecked={def as boolean} size="sm" />
                  </label>
                ))}
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Commands */}
      {tab === 2 && (
        <Card title="Команды бота" subtitle="Доступны на вашем Discord-сервере" icon={<Ic n="terminal" s={17} />}>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {COMMANDS.map((c, i) => (
              <div key={c.cmd} style={{ display: 'flex', alignItems: 'flex-start', gap: 16, padding: '13px 0', borderTop: i ? '1px solid var(--border-subtle)' : 'none' }}>
                <div style={{ minWidth: 0, flex: '0 0 240px' }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: 14, color: DISCORD_PURPLE }}>{c.cmd}</span>
                  {c.args && <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12.5, color: 'var(--text-faint)', marginLeft: 6 }}>{c.args}</span>}
                </div>
                <span style={{ fontSize: 13.5, color: 'var(--text-muted)', lineHeight: 1.5 }}>{c.desc}</span>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Logs */}
      {tab === 3 && (
        <Card title="Последние действия бота" subtitle="Сегодня" padding="none" action={<Button variant="ghost" size="sm" iconLeft={<Ic n="refresh-cw" s={13} />}>Обновить</Button>}>
          {LOGS.map((l, i) => (
            <div key={i} style={{ display: 'flex', gap: 12, alignItems: 'flex-start', padding: '13px 18px', borderTop: i ? '1px solid var(--border-subtle)' : 'none' }}>
              <span style={{ width: 32, height: 32, borderRadius: 'var(--radius-md)', background: TONE_BG[l.tone], display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Ic n={l.icon} s={15} c={TONE_C[l.tone]} />
              </span>
              <span style={{ flex: 1, fontSize: 13.5, color: 'var(--text-body)', lineHeight: 1.5, paddingTop: 5 }}>{l.text}</span>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5, color: 'var(--text-faint)', paddingTop: 6, flexShrink: 0 }}>{l.time}</span>
            </div>
          ))}
        </Card>
      )}
    </div>
  );
}
