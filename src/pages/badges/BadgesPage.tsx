import { useContext, useEffect, useState } from 'react';
import { PageTitleContext } from '../../components/layout/AppShell';
import { Card }   from '../../components/ds/Card';
import { Badge }  from '../../components/ds/Badge';
import { Button } from '../../components/ds/Button';
import { Avatar as _Avatar } from '../../components/ds/Avatar';
import { Tabs }   from '../../components/ds/Tabs';
import { Ic, useLucide } from '../../components/ds/Ic';

type Rarity = 'common' | 'rare' | 'epic' | 'legendary';

interface BadgeItem {
  id: number;
  name: string;
  desc: string;
  icon: string;
  rarity: Rarity;
  awarded: number;
}

interface AwardedBadge {
  badge: BadgeItem;
  driver: string;
  date: string;
}

const RARITY_COLOR: Record<Rarity, string> = {
  common:    '#8A94A6',
  rare:      '#2A6FDB',
  epic:      '#8A4FD8',
  legendary: '#E8A317',
};
const RARITY_GLOW: Record<Rarity, string> = {
  common:    'none',
  rare:      '0 0 12px rgba(42,111,219,0.4)',
  epic:      '0 0 16px rgba(138,79,216,0.5)',
  legendary: '0 0 20px rgba(232,163,23,0.6)',
};
const RARITY_LABEL: Record<Rarity, string> = {
  common: 'Обычный', rare: 'Редкий', epic: 'Эпический', legendary: 'Легендарный',
};

const BADGES: BadgeItem[] = [
  { id: 1, name: '1M километров',    desc: 'Суммарно проехал 1 000 000 км',     icon: 'route',         rarity: 'legendary', awarded: 12  },
  { id: 2, name: 'ADR Certified',    desc: 'Успешно завершил 100 ADR-рейсов',   icon: 'flame',         rarity: 'epic',      awarded: 84  },
  { id: 3, name: 'Ветеран конвоев',  desc: 'Участвовал в 50+ конвоях',          icon: 'radio',         rarity: 'epic',      awarded: 47  },
  { id: 4, name: 'Нулевой урон',     desc: '50 рейсов без единого штрафа',      icon: 'shield-check',  rarity: 'rare',      awarded: 193 },
  { id: 5, name: 'Топ сезона',       desc: 'Попал в топ-15 за сезон',           icon: 'trophy',        rarity: 'legendary', awarded: 15  },
  { id: 6, name: 'Первый рейс',      desc: 'Завершил первый рейс в ВТК',        icon: 'package',       rarity: 'common',    awarded: 512 },
  { id: 7, name: 'Эко-мастер',       desc: 'Средний расход < 30 л/100км × 20', icon: 'leaf',          rarity: 'rare',      awarded: 67  },
  { id: 8, name: 'Король дороги',    desc: 'Провёл 200+ часов в рейсах',        icon: 'crown',         rarity: 'epic',      awarded: 38  },
];

const ROSTER_MEMBERS = ['Иван Петров', 'Анна Лис', 'Олег Гром', 'Дарья Ким', 'mShadow'];

const RECENT_AWARDED: AwardedBadge[] = [
  { badge: BADGES[1], driver: 'Иван Петров', date: '21 июн' },
  { badge: BADGES[3], driver: 'Анна Лис',   date: '20 июн' },
  { badge: BADGES[5], driver: 'Дарья Ким',  date: '19 июн' },
];

const TABS = ['Все значки', 'Выданные'];

function BadgePlaque({ b, onAward }: { b: BadgeItem; onAward: () => void }) {
  const color = RARITY_COLOR[b.rarity];
  const glow  = RARITY_GLOW[b.rarity];
  return (
    <div style={{ borderRadius: 'var(--radius-lg)', background: 'var(--surface-card)', border: `1px solid ${color}44`, overflow: 'hidden', boxShadow: glow }}>
      <div style={{ height: 4, background: `linear-gradient(90deg,${color},${color}88)` }} />
      <div style={{ padding: '16px 16px 14px' }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 14, marginBottom: 12 }}>
          <div style={{ width: 56, height: 56, borderRadius: 'var(--radius-md)', background: color + '22', border: `2px solid ${color}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, boxShadow: glow }}>
            <Ic n={b.icon} s={26} c={color} />
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
              <span style={{ fontWeight: 800, fontSize: 14, color: 'var(--text-strong)' }}>{b.name}</span>
              <span style={{ fontSize: 10, fontWeight: 800, padding: '1px 6px', borderRadius: 'var(--radius-pill)', background: color + '22', color, border: `1px solid ${color}44`, textTransform: 'uppercase', letterSpacing: '0.06em' }}>{RARITY_LABEL[b.rarity]}</span>
            </div>
            <div style={{ fontSize: 12.5, color: 'var(--text-muted)', lineHeight: 1.45 }}>{b.desc}</div>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ fontSize: 12, color: 'var(--text-faint)', flex: 1 }}>Выдан {b.awarded} водителям</span>
          <Button variant="secondary" size="sm" onClick={onAward} iconLeft={<Ic n="award" s={14} />}>Вручить</Button>
        </div>
      </div>
    </div>
  );
}

export default function BadgesPage() {
  const setTitle = useContext(PageTitleContext);
  useEffect(() => setTitle('Значки', 'Награды и достижения'), [setTitle]);
  const [tab, setTab] = useState(0);
  const [awardOpen, setAwardOpen] = useState<BadgeItem | null>(null);
  const [selectedDriver, setSelectedDriver] = useState(ROSTER_MEMBERS[0]);
  useLucide([tab, !!awardOpen]);

  return (
    <div style={{ maxWidth: 1100 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
        <Tabs tabs={TABS} active={tab} onChange={setTab} />
        <div style={{ marginLeft: 'auto' }}>
          <Button variant="primary" iconLeft={<Ic n="plus" s={16} />}>Создать значок</Button>
        </div>
      </div>

      {tab === 0 && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(340px,1fr))', gap: 14 }}>
          {BADGES.map(b => (
            <BadgePlaque key={b.id} b={b} onAward={() => setAwardOpen(b)} />
          ))}
        </div>
      )}

      {tab === 1 && (
        <Card title="Последние выданные" padding="none" icon={<Ic n="award" s={17} />}>
          {RECENT_AWARDED.map((ra, i) => {
            const color = RARITY_COLOR[ra.badge.rarity];
            return (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '14px 18px', borderTop: i ? '1px solid var(--border-subtle)' : 'none' }}>
                <div style={{ width: 44, height: 44, borderRadius: 'var(--radius-md)', background: color + '22', border: `2px solid ${color}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Ic n={ra.badge.icon} s={20} c={color} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontWeight: 700, fontSize: 14, color: 'var(--text-strong)' }}>{ra.badge.name}</div>
                  <div style={{ fontSize: 12.5, color: 'var(--text-muted)', marginTop: 2 }}>Вручён водителю {ra.driver}</div>
                </div>
                <div style={{ textAlign: 'right', flexShrink: 0 }}>
                  <Badge tone="neutral" size="sm">{RARITY_LABEL[ra.badge.rarity]}</Badge>
                  <div style={{ fontSize: 11.5, color: 'var(--text-faint)', marginTop: 4 }}>{ra.date}</div>
                </div>
              </div>
            );
          })}
        </Card>
      )}

      {/* Award dialog */}
      {awardOpen && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 200 }} onClick={() => setAwardOpen(null)}>
          <div style={{ width: 420, borderRadius: 'var(--radius-xl)', background: 'var(--surface-card)', border: '1px solid var(--border-default)', padding: 24, boxShadow: 'var(--shadow-xl)' }} onClick={e => e.stopPropagation()}>
            <div style={{ fontWeight: 800, fontSize: 18, color: 'var(--text-strong)', marginBottom: 4 }}>Вручить значок</div>
            <div style={{ fontSize: 13.5, color: 'var(--text-muted)', marginBottom: 20 }}>Значок «{awardOpen.name}» будет добавлен в профиль водителя</div>
            <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-strong)', marginBottom: 8 }}>Выберите водителя</div>
            <select value={selectedDriver} onChange={e => setSelectedDriver(e.target.value)} style={{ width: '100%', height: 38, padding: '0 12px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-default)', background: 'var(--surface-input)', color: 'var(--text-strong)', fontFamily: 'var(--font-sans)', fontSize: 13, outline: 'none', marginBottom: 20 }}>
              {ROSTER_MEMBERS.map(m => <option key={m} value={m}>{m}</option>)}
            </select>
            <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
              <Button variant="secondary" onClick={() => setAwardOpen(null)}>Отмена</Button>
              <Button variant="primary" onClick={() => setAwardOpen(null)} iconLeft={<Ic n="check" s={16} />}>Вручить</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
