import { useContext, useEffect, useState } from 'react';
import { PageTitleContext } from '../../components/layout/AppShell';
import { Card }   from '../../components/ds/Card';
import { Badge }  from '../../components/ds/Badge';
import { Button } from '../../components/ds/Button';
import { Switch } from '../../components/ds/Switch';
import { Ic, useLucide } from '../../components/ds/Ic';

interface Role {
  id: string;
  name: string;
  color: string;
  icon: string;
  members: number;
  perms: string[];
  locked?: boolean;
}

interface PermGroup {
  group: string;
  icon: string;
  items: [string, string][];
}

const PERM_GROUPS: PermGroup[] = [
  { group: 'Финансы', icon: 'wallet', items: [['finance.view','Просмотр финансов'],['finance.payout','Выплата зарплат'],['finance.budget','Управление бюджетом']] },
  { group: 'Состав', icon: 'users', items: [['roster.invite','Приглашать водителей'],['roster.kick','Исключать из компании'],['roster.roles','Назначать роли']] },
  { group: 'Рейсы и рынок', icon: 'package', items: [['jobs.create','Создавать контракты'],['jobs.assign','Назначать рейсы']] },
  { group: 'События', icon: 'calendar-days', items: [['events.create','Создавать конвои и ивенты'],['events.manage','Управлять событиями']] },
  { group: 'Награды', icon: 'award', items: [['badges.create','Создавать бейджи'],['badges.award','Вручать награды']] },
  { group: 'Управление', icon: 'settings', items: [['company.edit','Редактировать профиль ВТК'],['company.roles','Управление ролями'],['company.settings','Настройки компании']] },
];

const ALL_PERMS = PERM_GROUPS.flatMap(g => g.items.map(i => i[0]));

const INIT_ROLES: Role[] = [
  { id: 'owner',      name: 'Владелец',    color: '#E8A317', icon: 'crown',       members: 1,  perms: [...ALL_PERMS],                                                                                                         locked: true  },
  { id: 'manager',    name: 'Менеджер',    color: '#8A4FD8', icon: 'shield-half', members: 3,  perms: ['finance.view','finance.payout','roster.invite','roster.kick','roster.roles','jobs.create','jobs.assign','events.create','events.manage','badges.create','badges.award','company.edit'] },
  { id: 'dispatcher', name: 'Диспетчер',   color: '#2A6FDB', icon: 'radio',       members: 5,  perms: ['finance.view','jobs.create','jobs.assign','events.create','events.manage'] },
  { id: 'driver',     name: 'Водитель',    color: '#1F8A5B', icon: 'truck',       members: 30, perms: ['finance.view','jobs.assign'] },
  { id: 'rookie',     name: 'Новичок',     color: '#8A94A6', icon: 'user',        members: 3,  perms: [] },
];

const COLORS = ['#E8A317','#8A4FD8','#2A6FDB','#1F8A5B','#D4213D','#D97757','#0EA5A0','#8A94A6'];

export default function RolesPage() {
  const setTitle = useContext(PageTitleContext);
  useEffect(() => setTitle('Роли', 'Права и доступ'), [setTitle]);
  const [roles, setRoles] = useState(INIT_ROLES);
  const [activeId, setActiveId] = useState('manager');
  const [creating, setCreating] = useState(false);
  const [newName, setNewName] = useState('');
  const [newColor, setNewColor] = useState(COLORS[3]);
  useLucide([activeId, creating]);

  const role = roles.find(r => r.id === activeId) || roles[0];

  const togglePerm = (key: string) => {
    if (role.locked) return;
    setRoles(prev => prev.map(r => r.id === activeId
      ? { ...r, perms: r.perms.includes(key) ? r.perms.filter(p => p !== key) : [...r.perms, key] }
      : r
    ));
  };

  const createRole = () => {
    if (!newName.trim()) return;
    const id = 'custom_' + Date.now();
    setRoles(prev => [...prev, { id, name: newName, color: newColor, icon: 'user', members: 0, perms: [] }]);
    setActiveId(id);
    setCreating(false);
    setNewName('');
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '300px 1fr', gap: 16, maxWidth: 1100, alignItems: 'start' }}>
      {/* Role list */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <Card padding="md">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            {roles.map(r => (
              <button key={r.id} onClick={() => setActiveId(r.id)} style={{ display: 'flex', alignItems: 'center', gap: 11, width: '100%', padding: '10px 12px', border: 'none', borderRadius: 'var(--radius-md)', cursor: 'pointer', textAlign: 'left', background: activeId === r.id ? 'var(--ink-50)' : 'transparent', boxShadow: activeId === r.id ? `inset 3px 0 0 ${r.color}` : 'none' }}>
                <span style={{ width: 30, height: 30, borderRadius: 'var(--radius-sm)', background: r.color, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Ic n={r.icon} s={15} c="#fff" />
                </span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-strong)' }}>{r.name}</div>
                  <div style={{ fontSize: 11.5, color: 'var(--text-faint)' }}>{r.members} чел. · {r.perms.length === ALL_PERMS.length ? 'все права' : `${r.perms.length} прав`}</div>
                </div>
                {r.locked && <Ic n="lock" s={13} c="var(--text-faint)" />}
              </button>
            ))}
          </div>
          <div style={{ marginTop: 10, paddingTop: 10, borderTop: '1px solid var(--border-subtle)' }}>
            <Button variant="secondary" fullWidth onClick={() => setCreating(true)} iconLeft={<Ic n="plus" s={15} />}>Создать роль</Button>
          </div>
        </Card>

        <Card tone="dark" padding="lg">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
            <Ic n="info" s={15} c="var(--orange-400)" />
            <span style={{ fontWeight: 700, fontSize: 13, color: '#fff' }}>Иерархия</span>
          </div>
          <p style={{ margin: 0, fontSize: 12.5, lineHeight: 1.5, color: 'var(--text-on-dark-muted)' }}>Роли выше в списке имеют приоритет. Владельца изменить нельзя — полный доступ.</p>
        </Card>
      </div>

      {/* Permission matrix */}
      <Card padding="lg">
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, paddingBottom: 16, marginBottom: 16, borderBottom: '1px solid var(--border-subtle)' }}>
          <span style={{ width: 44, height: 44, borderRadius: 'var(--radius-md)', background: role.color, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <Ic n={role.icon} s={22} c="#fff" />
          </span>
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
              <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 20, color: 'var(--text-strong)' }}>{role.name}</span>
              {role.locked && <Badge tone="neutral" size="sm">Системная</Badge>}
            </div>
            <div style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 2 }}>
              {role.members} участников · {role.perms.length === ALL_PERMS.length ? 'полный доступ' : `${role.perms.length} из ${ALL_PERMS.length} прав`}
            </div>
          </div>
          {!role.locked && (
            <Button variant="secondary" size="sm" iconLeft={<Ic n="user-plus" s={14} />}>Назначить</Button>
          )}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          {PERM_GROUPS.map(g => (
            <div key={g.group}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
                <span style={{ width: 26, height: 26, borderRadius: 'var(--radius-sm)', background: 'var(--ink-50)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Ic n={g.icon} s={14} c="var(--accent)" />
                </span>
                <span style={{ fontSize: 12, fontWeight: 800, letterSpacing: '0.04em', textTransform: 'uppercase' as const, color: 'var(--text-strong)' }}>{g.group}</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                {g.items.map(([key, label]) => (
                  <label key={key} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '9px 10px', borderRadius: 'var(--radius-sm)', cursor: role.locked ? 'default' : 'pointer' }}>
                    <span style={{ flex: 1, fontSize: 14, color: 'var(--text-body)' }}>{label}</span>
                    <Switch checked={role.perms.includes(key)} disabled={role.locked} onChange={() => togglePerm(key)} size="sm" />
                  </label>
                ))}
              </div>
            </div>
          ))}
        </div>

        {!role.locked && (
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 20, paddingTop: 16, borderTop: '1px solid var(--border-subtle)' }}>
            <Button variant="ghost" iconLeft={<Ic n="trash-2" s={15} />}>Удалить роль</Button>
            <Button variant="primary" iconLeft={<Ic n="check" s={15} />}>Сохранить права</Button>
          </div>
        )}
      </Card>

      {/* Create dialog */}
      {creating && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 200, gridColumn: '1/-1' }} onClick={() => setCreating(false)}>
          <div style={{ width: 400, borderRadius: 'var(--radius-xl)', background: 'var(--surface-card)', border: '1px solid var(--border-default)', padding: 24, boxShadow: 'var(--shadow-xl)' }} onClick={e => e.stopPropagation()}>
            <div style={{ fontWeight: 800, fontSize: 18, color: 'var(--text-strong)', marginBottom: 16 }}>Новая роль</div>
            <label style={{ display: 'block', fontSize: 13, fontWeight: 700, color: 'var(--text-strong)', marginBottom: 6 }}>Название</label>
            <input value={newName} onChange={e => setNewName(e.target.value)} placeholder="Например: Инструктор" style={{ width: '100%', height: 38, padding: '0 12px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-default)', background: 'var(--surface-input)', color: 'var(--text-strong)', fontFamily: 'var(--font-sans)', fontSize: 13, outline: 'none', marginBottom: 14, boxSizing: 'border-box' as const }} />
            <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-strong)', marginBottom: 8 }}>Цвет роли</div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' as const, marginBottom: 20 }}>
              {COLORS.map(c => (
                <button key={c} onClick={() => setNewColor(c)} style={{ width: 32, height: 32, borderRadius: 'var(--radius-sm)', background: c, border: `2px solid ${newColor === c ? 'var(--text-strong)' : 'transparent'}`, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {newColor === c && <Ic n="check" s={14} c="#fff" />}
                </button>
              ))}
            </div>
            <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
              <Button variant="secondary" onClick={() => setCreating(false)}>Отмена</Button>
              <Button variant="primary" onClick={createRole} iconLeft={<Ic n="check" s={15} />}>Создать роль</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
