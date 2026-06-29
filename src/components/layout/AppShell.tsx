import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation, Outlet } from 'react-router-dom';
import { useAuthStore }    from '../../store/auth';
import { useMyCompany }    from '../../hooks/useCompany';
import { useUnreadCount }  from '../../hooks/useNotifications';
import { Ic }              from '../ds/Ic';

const NAV_MAIN = [
  { id: 'dashboard',   label: 'Обзор',        icon: 'layout-dashboard', path: '/dashboard' },
  { id: 'market',      label: 'Рынок',         icon: 'store',            path: '/market' },
  { id: 'leaderboard', label: 'Рейтинги',      icon: 'trophy',           path: '/leaderboard' },
  { id: 'hiring',      label: 'Биржа найма',   icon: 'briefcase',        path: '/hiring', badge: 4 },
  { id: 'convoy',      label: 'Конвой',        icon: 'truck',            path: '/convoy' },
  { id: 'events',      label: 'События',       icon: 'calendar',         path: '/events' },
  { id: 'servers',     label: 'Серверы',       icon: 'server',           path: '/servers' },
];

const NAV_VTC = [
  { id: 'company',  label: 'Компания',    icon: 'building-2',   path: '/company' },
  { id: 'roster',   label: 'Состав',      icon: 'users',         path: '/roster' },
  { id: 'vak',      label: 'ВАК',         icon: 'shield-check',  path: '/vak' },
  { id: 'profile',  label: 'Мой профиль', icon: 'user',          path: '/profile' },
  { id: 'settings', label: 'Настройки',   icon: 'settings',      path: '/settings' },
];

function NavItem({ label, icon, path, badge }: { label: string; icon: string; path: string; badge?: number | string }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [hover, setHover] = useState(false);
  const active = location.pathname === path ||
    (path.length > 1 && path !== '/dashboard' && location.pathname.startsWith(path));

  return (
    <button
      onClick={() => navigate(path)}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        display: 'flex', alignItems: 'center', gap: 11, width: '100%', height: 40,
        padding: '0 12px', border: 'none', borderRadius: 'var(--radius-md)',
        cursor: 'pointer', textAlign: 'left', lineHeight: 1,
        background: active ? 'var(--orange-500)' : hover ? 'rgba(255,255,255,0.06)' : 'transparent',
        color: active || hover ? '#fff' : 'var(--text-on-dark-muted)',
        fontFamily: 'var(--font-sans)', fontWeight: 600, fontSize: 14,
        boxShadow: active ? 'var(--shadow-accent)' : 'none',
        transition: 'background var(--dur-fast), color var(--dur-fast)',
      }}
    >
      <Ic n={icon} s={18} />
      <span style={{ flex: 1 }}>{label}</span>
      {badge != null && (
        <span style={{
          fontFamily: 'var(--font-mono)', fontSize: 10.5, fontWeight: 700,
          padding: '2px 6px', borderRadius: 'var(--radius-pill)', color: '#fff',
          background: active ? 'rgba(255,255,255,0.25)' : 'rgba(255,255,255,0.12)',
        }}>
          {badge}
        </span>
      )}
    </button>
  );
}

function ThemeToggle() {
  const [dark, setDark] = useState(() => {
    try { return localStorage.getItem('td-theme') === 'dark'; } catch { return false; }
  });

  useEffect(() => {
    if (dark) document.documentElement.setAttribute('data-theme', 'dark');
    else document.documentElement.removeAttribute('data-theme');
    try { localStorage.setItem('td-theme', dark ? 'dark' : 'light'); } catch {}
  }, [dark]);

  return (
    <button
      onClick={() => setDark(v => !v)}
      title="Переключить тему"
      style={{
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
        width: 36, height: 36, border: '1px solid var(--border-subtle)',
        borderRadius: 'var(--radius-md)', background: 'transparent',
        color: 'var(--text-muted)', cursor: 'pointer',
      }}
    >
      <Ic n={dark ? 'sun' : 'moon'} s={18} />
    </button>
  );
}

function Sidebar() {
  const navigate = useNavigate();
  const { user, isAuth, logout } = useAuthStore();
  const { data: company } = useMyCompany(user?.id);
  return (
    <aside style={{
      width: 248, flexShrink: 0,
      background: 'var(--ink-900)', borderRight: '1px solid var(--ink-800)',
      display: 'flex', flexDirection: 'column', padding: 14,
      height: '100vh', position: 'sticky', top: 0,
      overflowY: 'auto', boxSizing: 'border-box',
    }}>
      {/* Logo */}
      <div style={{ padding: '6px 8px 16px', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 22, letterSpacing: '-0.01em' }}>
        <span style={{ color: '#fff' }}>Truck</span><span style={{ color: 'var(--orange-500)' }}>Drive</span>
      </div>

      {/* Company switcher */}
      <button
        onClick={() => navigate(isAuth ? '/company/create' : '/login')}
        style={{
          display: 'flex', alignItems: 'center', gap: 10, padding: 10, marginBottom: 16,
          borderRadius: 'var(--radius-md)', background: 'var(--ink-800)', border: '1px solid var(--ink-700)',
          cursor: 'pointer', width: '100%', textAlign: 'left',
        }}
      >
        <div style={{ width: 34, height: 34, borderRadius: 'var(--radius-sm)', background: 'var(--orange-500)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          <Ic n="container" s={18} c="#fff" />
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ color: '#fff', fontWeight: 700, fontSize: 13.5, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            {company?.name ?? (isAuth ? '…' : 'Создать ВТК')}
          </div>
          <div style={{ color: 'var(--text-on-dark-muted)', fontSize: 11.5 }}>
            {company ? `${company.league ?? 'Новичок'}` : 'Ваша компания'}
          </div>
        </div>
        <Ic n="chevrons-up-down" s={16} c="var(--text-on-dark-muted)" />
      </button>

      {/* Main nav */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
        {NAV_MAIN.map(it => <NavItem key={it.id} {...it} />)}
      </div>

      <div style={{ height: 1, background: 'var(--ink-800)', margin: '14px 4px' }} />

      {/* VTC nav */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
        {NAV_VTC.map(it => <NavItem key={it.id} {...it} />)}
      </div>

      {/* Driver card */}
      <div style={{ marginTop: 'auto', paddingTop: 12 }}>
        {isAuth && user ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px', borderRadius: 'var(--radius-md)', background: 'var(--ink-800)' }}>
            <div style={{
              width: 36, height: 36, borderRadius: '50%', background: 'var(--orange-500)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: '#fff', fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 15, flexShrink: 0,
            }}>
              {(user.username ?? '?')[0].toUpperCase()}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ color: '#fff', fontWeight: 600, fontSize: 13, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {user.username}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 1 }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--orange-400)', fontWeight: 700 }}>Lv. {user.level ?? 1}</span>
                <span style={{ fontSize: 11, color: 'var(--text-on-dark-muted)' }}>Водитель</span>
              </div>
            </div>
            <button
              onClick={() => { logout(); navigate('/'); }}
              title="Выйти"
              style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4, color: 'var(--text-on-dark-muted)', display: 'flex', borderRadius: 'var(--radius-sm)' }}
            >
              <Ic n="log-out" s={16} />
            </button>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <button
              onClick={() => navigate('/login')}
              style={{ padding: '10px 12px', background: 'var(--ink-800)', border: '1px solid var(--ink-700)', borderRadius: 'var(--radius-md)', color: 'var(--text-on-dark-muted)', fontFamily: 'var(--font-sans)', fontWeight: 600, fontSize: 13, cursor: 'pointer', textAlign: 'left', display: 'flex', alignItems: 'center', gap: 8 }}
            >
              <Ic n="log-in" s={15} /> Войти
            </button>
            <button
              onClick={() => navigate('/register')}
              style={{ padding: '10px 12px', background: 'var(--orange-500)', border: 'none', borderRadius: 'var(--radius-md)', color: '#fff', fontFamily: 'var(--font-sans)', fontWeight: 600, fontSize: 13, cursor: 'pointer', boxShadow: 'var(--shadow-accent)', display: 'flex', alignItems: 'center', gap: 8 }}
            >
              <Ic n="plus" s={15} /> Создать ВТК
            </button>
          </div>
        )}
      </div>
    </aside>
  );
}

function Topbar({ title, subtitle }: { title: string; subtitle?: string }) {
  const { user } = useAuthStore();
  const { data: unread = 0 } = useUnreadCount(user?.id);
  return (
    <header style={{
      height: 60, flexShrink: 0,
      borderBottom: '1px solid var(--border-subtle)',
      background: 'var(--surface-card)',
      display: 'flex', alignItems: 'center', gap: 16, padding: '0 24px',
    }}>
      <div>
        <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 21, letterSpacing: '-0.01em', color: 'var(--text-strong)', lineHeight: 1.1 }}>
          {title}
        </div>
        {subtitle && <div style={{ fontSize: 12.5, color: 'var(--text-muted)', marginTop: 1 }}>{subtitle}</div>}
      </div>
      <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{ width: 220 }}>
          <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
            <span style={{ position: 'absolute', left: 10, display: 'flex', pointerEvents: 'none' }}>
              <Ic n="search" s={15} c="var(--text-faint)" />
            </span>
            <input
              placeholder="Поиск…"
              style={{
                width: '100%', height: 34, paddingLeft: 32, paddingRight: 10,
                background: 'var(--surface-sunken)', border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-md)', fontFamily: 'var(--font-sans)', fontSize: 13,
                color: 'var(--text-body)', outline: 'none',
              }}
            />
          </div>
        </div>
        <ThemeToggle />
        <button
          title="Уведомления"
          style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 36, height: 36, border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-md)', background: 'transparent', color: 'var(--text-muted)', cursor: 'pointer', position: 'relative' }}
        >
          <Ic n="bell" s={18} />
          {unread > 0 && (
            <span style={{ position: 'absolute', top: 6, right: 6, width: 7, height: 7, borderRadius: '50%', background: 'var(--orange-500)', border: '1.5px solid var(--surface-card)' }} />
          )}
        </button>
      </div>
    </header>
  );
}

export const PageTitleContext = React.createContext<(title: string, subtitle?: string) => void>(() => {});

export function AppShell() {
  const [title, setTitle] = useState('TruckDrive');
  const [subtitle, setSubtitle] = useState<string | undefined>();
  const setPageTitle = (t: string, s?: string) => { setTitle(t); setSubtitle(s); };

  return (
    <PageTitleContext.Provider value={setPageTitle}>
      <div style={{ display: 'flex', height: '100vh', overflow: 'hidden', background: 'var(--bg-page)' }}>
        <Sidebar />
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
          <Topbar title={title} subtitle={subtitle} />
          <main style={{ flex: 1, overflowY: 'auto', padding: 24 }}>
            <Outlet />
          </main>
        </div>
      </div>
    </PageTitleContext.Provider>
  );
}
