import { useContext, useEffect, useState } from 'react';
import { PageTitleContext } from '../../components/layout/AppShell';
import { Card }   from '../../components/ds/Card';
import { Badge }  from '../../components/ds/Badge';
import { Button } from '../../components/ds/Button';
import { Tabs }   from '../../components/ds/Tabs';
import { Progress } from '../../components/ds/Progress';
import { Ic, useLucide } from '../../components/ds/Ic';

interface Upgrade {
  id: string;
  name: string;
  icon: string;
  desc: string;
  level: number;
  maxLevel: number;
  cost: number;
  effect: string;
  category: string;
}

const UPGRADES: Upgrade[] = [
  { id: 'contracts',        name: 'Контракты',          icon: 'file-text',       desc: 'Увеличивает количество доступных контрактов на рынке',    level: 3, maxLevel: 5, cost: 12000, effect: '+4 слота → +5 слотов', category: 'Рост' },
  { id: 'fleet_slots',      name: 'Парк грузовиков',    icon: 'truck',           desc: 'Расширяет максимальный автопарк компании',                 level: 2, maxLevel: 5, cost: 25000, effect: '10 → 12 машин',        category: 'Рост' },
  { id: 'rep_buffer',       name: 'Буфер репутации',    icon: 'shield',          desc: 'Снижает потери репутации от нарушений и штрафов',         level: 1, maxLevel: 3, cost: 8000,  effect: '-15% штрафов',         category: 'Рост' },
  { id: 'league_access',    name: 'Лига-доступ',        icon: 'trophy',          desc: 'Открывает высшие лиги в сезонном зачёте',                 level: 0, maxLevel: 1, cost: 50000, effect: 'Платина+',             category: 'Элита' },
  { id: 'convoy_capacity',  name: 'Вместимость конвоев',icon: 'radio',           desc: 'Увеличивает максимальное количество мест в конвоях ВТК',  level: 2, maxLevel: 4, cost: 18000, effect: '30 → 40 мест',         category: 'Рост' },
  { id: 'analytics',        name: 'Аналитика',          icon: 'bar-chart-3',     desc: 'Расширенный дашборд и экспорт данных',                    level: 1, maxLevel: 3, cost: 6000,  effect: '+ Экспорт CSV',        category: 'Данные' },
  { id: 'recruitment',      name: 'Рекрутинг',          icon: 'user-plus',       desc: 'Показывает заявки быстрее, больше слотов найма',          level: 0, maxLevel: 3, cost: 9000,  effect: '+3 заявки в сутки',    category: 'Рост' },
  { id: 'branding',         name: 'Брендинг',           icon: 'palette',         desc: 'Кастомные цвета и логотип ВТК на страницах платформы',    level: 1, maxLevel: 2, cost: 15000, effect: 'Логотип + баннер',     category: 'Элита' },
];

const CATEGORIES = ['Все', 'Рост', 'Элита', 'Данные'];
const BALANCE = 284400;

function UpgradeCard({ u, onBuy }: { u: Upgrade; onBuy: () => void }) {
  const pct = Math.round((u.level / u.maxLevel) * 100);
  const maxed = u.level >= u.maxLevel;
  return (
    <div style={{ borderRadius: 'var(--radius-lg)', background: 'var(--surface-card)', border: `1px solid ${maxed ? 'rgba(30,138,91,0.3)' : 'var(--border-subtle)'}`, overflow: 'hidden' }}>
      <div style={{ height: 3, background: maxed ? 'var(--green-500)' : 'var(--orange-500)' }} />
      <div style={{ padding: '16px 18px' }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 14, marginBottom: 14 }}>
          <div style={{ width: 48, height: 48, borderRadius: 'var(--radius-md)', background: 'var(--ink-50)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <Ic n={u.icon} s={22} c="var(--accent)" />
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 3 }}>
              <span style={{ fontWeight: 800, fontSize: 15, color: 'var(--text-strong)' }}>{u.name}</span>
              {maxed && <Badge tone="success" size="sm">Макс.</Badge>}
              <Badge tone="neutral" size="sm">{u.category}</Badge>
            </div>
            <div style={{ fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.45 }}>{u.desc}</div>
          </div>
        </div>

        <div style={{ marginBottom: 12 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 5 }}>
            <span style={{ color: 'var(--text-faint)' }}>Ур. {u.level} / {u.maxLevel}</span>
            <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--orange-500)', fontWeight: 700 }}>{u.effect}</span>
          </div>
          <Progress value={pct} max={100} tone={maxed ? 'success' : 'accent'} />
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--text-muted)', flex: 1 }}>
            {maxed ? '— Улучшение недоступно —' : `€${u.cost.toLocaleString('ru')} за уровень`}
          </span>
          {!maxed && (
            <Button variant="primary" size="sm" onClick={onBuy} iconLeft={<Ic n="arrow-up" s={14} />}>
              Улучшить
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}

export default function VtcUpgradesPage() {
  const setTitle = useContext(PageTitleContext);
  useEffect(() => setTitle('Улучшения ВТК', 'Развитие и расширение компании'), [setTitle]);
  const [catIdx, setCatIdx] = useState(0);
  const [upgrades, setUpgrades] = useState(UPGRADES);
  useLucide([catIdx]);

  const cat = CATEGORIES[catIdx];
  const filtered = cat === 'Все' ? upgrades : upgrades.filter(u => u.category === cat);

  const handleBuy = (id: string) => {
    setUpgrades(prev => prev.map(u => u.id === id && u.level < u.maxLevel ? { ...u, level: u.level + 1 } : u));
  };

  const totalLevel = upgrades.reduce((s, u) => s + u.level, 0);
  const totalMax   = upgrades.reduce((s, u) => s + u.maxLevel, 0);

  return (
    <div style={{ maxWidth: 1100 }}>
      {/* Header strip */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 12, marginBottom: 20 }}>
        {([
          ['wallet',     `€${Math.round(BALANCE / 1000)}к`, 'Баланс VTC World'],
          ['trending-up', `${totalLevel}/${totalMax}`,       'Уровней прокачано'],
          ['shield-check', '2/8',                           'Элитных улучшений'],
        ] as const).map(([ic, v, l], i) => (
          <Card key={i} padding="lg">
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ width: 36, height: 36, borderRadius: 'var(--radius-md)', background: 'var(--ink-50)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Ic n={ic} s={17} c="var(--accent)" />
              </div>
              <div>
                <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 800, fontSize: 20, color: 'var(--text-strong)', lineHeight: 1 }}>{v}</div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>{l}</div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Filter */}
      <div style={{ marginBottom: 16 }}>
        <Tabs tabs={CATEGORIES} active={catIdx} onChange={setCatIdx} />
      </div>

      {/* Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(380px,1fr))', gap: 14 }}>
        {filtered.map(u => (
          <UpgradeCard key={u.id} u={u} onBuy={() => handleBuy(u.id)} />
        ))}
      </div>
    </div>
  );
}
