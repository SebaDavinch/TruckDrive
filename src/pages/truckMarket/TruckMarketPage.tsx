import { useContext, useEffect, useState } from 'react';
import { PageTitleContext } from '../../components/layout/AppShell';
import { Badge }  from '../../components/ds/Badge';
import { Button } from '../../components/ds/Button';
import { Tabs }   from '../../components/ds/Tabs';
import { Progress as _Progress } from '../../components/ds/Progress';
import { Ic, useLucide } from '../../components/ds/Ic';

type Game = 'ETS2' | 'ATS';

interface UsedTruck {
  id: string; brand: string; model: string; game: Game; year: number;
  color: string; km: number; condition: number; price: number;
  seller: string; sellerRep: number;
  mods: string[]; urgent: boolean; dlc?: string;
}

interface DealerTruck {
  id: string; brand: string; model: string; game: Game;
  color: string; basePrice: number; maxHp: number;
  cabins: string[]; highlights: string[];
}

const USED: UsedTruck[] = [
  { id: 'u1', brand: 'Volvo',     model: 'FH16 750',     game: 'ETS2', year: 2021, color: '#E8A317', km: 148200, condition: 88, price: 94000,  seller: 'SilverArrow',  sellerRep: 4.9, mods: ['Двигатель Tier 3','Бак XL','ESP','Зимние шины'],     urgent: false },
  { id: 'u2', brand: 'Scania',    model: 'S 580',         game: 'ETS2', year: 2022, color: '#2A6FDB', km: 72400,  condition: 95, price: 128000, seller: 'NordRunner',   sellerRep: 5.0, mods: ['Двигатель Tier 2','Климат-контроль','LED фары'],      urgent: true, dlc: 'Scandinavia' },
  { id: 'u3', brand: 'Peterbilt', model: '579',            game: 'ATS',  year: 2020, color: '#D97757', km: 201000, condition: 71, price: 58000,  seller: 'Route66Pro',   sellerRep: 4.6, mods: ['Bull bar','Стандартные шины'],                        urgent: false },
  { id: 'u4', brand: 'MAN',       model: 'TGX 18.640',    game: 'ETS2', year: 2023, color: '#1F8A5B', km: 31200,  condition: 99, price: 152000, seller: 'PolishEagle',  sellerRep: 4.8, mods: ['Двигатель Tier 3','Полуавтоматическая КПП','Ретардер'], urgent: false },
  { id: 'u5', brand: 'Kenworth',  model: 'W900',           game: 'ATS',  year: 2019, color: '#8A4FD8', km: 312000, condition: 58, price: 38000,  seller: 'LongHaulKing', sellerRep: 4.3, mods: ['Long Hood Sleeper'],                                   urgent: false },
];

const DEALER: DealerTruck[] = [
  { id: 'd1', brand: 'Volvo',          model: 'FH16 750',     game: 'ETS2', color: '#E8A317', basePrice: 180000, maxHp: 750, cabins: ['Globetrotter','Globetrotter XL','Mega'],         highlights: ['V8 D16K 750 л.с.','Топовая аэродинамика'] },
  { id: 'd2', brand: 'Scania',         model: 'S 580',         game: 'ETS2', color: '#2A6FDB', basePrice: 192000, maxHp: 660, cabins: ['Normal','Highline','Topline'],                   highlights: ['OPTICRUISE','ITOY 2017'] },
  { id: 'd3', brand: 'DAF',            model: 'XG+ 530',       game: 'ETS2', color: '#8A4FD8', basePrice: 162000, maxHp: 530, cabins: ['Space Cab','Super Space Cab'],                   highlights: ['ITOY 2022','Cummins X15'] },
  { id: 'd4', brand: 'Peterbilt',      model: '389',            game: 'ATS',  color: '#D97757', basePrice: 154000, maxHp: 625, cabins: ['Day Cab','48" Sleeper','72" Sleeper'],           highlights: ['Классический капот','PACCAR MX-13'] },
  { id: 'd5', brand: 'Kenworth',       model: 'T680',           game: 'ATS',  color: '#1F8A5B', basePrice: 160000, maxHp: 565, cabins: ['Day Cab','52" Sleeper','76" Sleeper'],           highlights: ['Аэродинамика нового поколения'] },
  { id: 'd6', brand: 'Mercedes-Benz',  model: 'Actros 1863',   game: 'ETS2', color: '#0EA5A0', basePrice: 175000, maxHp: 630, cabins: ['StreamSpace','BigSpace','GigaSpace'],             highlights: ['MirrorCam','GigaSpace 2.5м'] },
];

const condLabel = (c: number) => c >= 90 ? 'Отличное' : c >= 75 ? 'Хорошее' : c >= 55 ? 'Среднее' : 'Требует ремонта';
const condColor = (c: number) => c >= 90 ? 'var(--green-600)' : c >= 75 ? 'var(--blue-600)' : c >= 55 ? 'var(--amber-600)' : 'var(--red-600)';
const fmtKm = (n: number) => `${Math.round(n / 1000)}к км`;
const fmtPrice = (n: number) => `€${n.toLocaleString('ru')}`;

const TABS = ['Вторичный рынок', 'Новые автомобили'];
const GAME_TABS = ['Все', 'ETS2', 'ATS'];

function UsedCard({ t }: { t: UsedTruck }) {
  const [_expanded, _setExpanded] = useState(false);
  const pct = t.condition;
  return (
    <div style={{ borderRadius: 'var(--radius-lg)', background: 'var(--surface-card)', border: `1px solid ${t.urgent ? 'rgba(255,107,26,0.35)' : 'var(--border-subtle)'}`, overflow: 'hidden' }}>
      <div style={{ height: 3, background: t.color }} />
      <div style={{ padding: '16px 18px' }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 14, marginBottom: 14 }}>
          <div style={{ width: 52, height: 52, borderRadius: 'var(--radius-md)', background: t.color + '22', border: `2px solid ${t.color}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <Ic n="truck" s={26} c={t.color} />
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' as const, marginBottom: 4 }}>
              <span style={{ fontWeight: 800, fontSize: 15, color: 'var(--text-strong)' }}>{t.brand} {t.model}</span>
              {t.urgent && <Badge tone="danger" dot size="sm">Срочно</Badge>}
              <Badge tone={t.game === 'ETS2' ? 'info' : 'warning'} size="sm">{t.game}</Badge>
            </div>
            <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' as const }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--text-muted)' }}>{fmtKm(t.km)}</span>
              <span style={{ fontSize: 13, fontWeight: 700, color: condColor(t.condition) }}>{condLabel(t.condition)} ({t.condition}%)</span>
              <span style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>{t.year} г.</span>
            </div>
          </div>
          <div style={{ textAlign: 'right', flexShrink: 0 }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 900, fontSize: 22, color: 'var(--text-strong)', lineHeight: 1 }}>{fmtPrice(t.price)}</div>
            <div style={{ fontSize: 11, color: 'var(--text-faint)', marginTop: 3 }}>от €{Math.round(t.price / 36 / 100) * 100}/мес</div>
          </div>
        </div>
        <div style={{ height: 5, borderRadius: 'var(--radius-pill)', background: 'var(--ink-100)', overflow: 'hidden', marginBottom: 12 }}>
          <div style={{ height: '100%', width: `${pct}%`, background: condColor(t.condition), borderRadius: 'var(--radius-pill)' }} />
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
          <Ic n="user" s={13} c="var(--text-faint)" />
          <span style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>{t.seller}</span>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, fontWeight: 700, color: 'var(--amber-600)' }}>★ {t.sellerRep}</span>
          {t.dlc && <Badge tone="info" size="sm">Требует: {t.dlc}</Badge>}
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap' as const, gap: 5, marginBottom: 14 }}>
          {t.mods.map(m => <span key={m} style={{ fontSize: 11.5, fontWeight: 600, padding: '2px 8px', borderRadius: 'var(--radius-pill)', background: 'var(--ink-100)', color: 'var(--text-muted)' }}>{m}</span>)}
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <Button variant="primary" size="sm" iconLeft={<Ic n="shopping-cart" s={14} />} style={{ flex: 1 }}>Купить · {fmtPrice(t.price)}</Button>
          <Button variant="secondary" size="sm" iconLeft={<Ic n="heart" s={14} />} />
          <Button variant="ghost" size="sm" iconLeft={<Ic n="message-square" s={14} />}>Написать</Button>
        </div>
      </div>
    </div>
  );
}

function DealerCard({ t }: { t: DealerTruck }) {
  return (
    <div style={{ borderRadius: 'var(--radius-lg)', background: 'var(--surface-card)', border: '1px solid var(--border-subtle)', overflow: 'hidden' }}>
      <div style={{ height: 3, background: t.color }} />
      <div style={{ padding: '16px 18px' }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 14, marginBottom: 14 }}>
          <div style={{ width: 52, height: 52, borderRadius: 'var(--radius-md)', background: t.color + '22', border: `2px solid ${t.color}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <Ic n="truck" s={26} c={t.color} />
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
              <span style={{ fontWeight: 800, fontSize: 15, color: 'var(--text-strong)' }}>{t.brand} {t.model}</span>
              <Badge tone={t.game === 'ETS2' ? 'info' : 'warning'} size="sm">{t.game}</Badge>
              <Badge tone="success" size="sm">В наличии</Badge>
            </div>
            <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>До {t.maxHp} л.с. · {t.cabins.length} конфигурации кабины</div>
          </div>
          <div style={{ textAlign: 'right', flexShrink: 0 }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 900, fontSize: 22, color: 'var(--text-strong)', lineHeight: 1 }}>от {fmtPrice(t.basePrice)}</div>
          </div>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap' as const, gap: 5, marginBottom: 12 }}>
          {t.highlights.map(h => <span key={h} style={{ fontSize: 11.5, fontWeight: 600, padding: '2px 8px', borderRadius: 'var(--radius-pill)', background: 'var(--green-100)', color: 'var(--green-700)' }}>{h}</span>)}
        </div>
        <div style={{ fontSize: 12.5, color: 'var(--text-muted)', marginBottom: 12 }}>Кабины: {t.cabins.join(', ')}</div>
        <div style={{ display: 'flex', gap: 8 }}>
          <Button variant="primary" size="sm" iconLeft={<Ic n="settings-2" s={14} />} style={{ flex: 1 }}>Сконфигурировать</Button>
          <Button variant="secondary" size="sm" iconLeft={<Ic n="heart" s={14} />} />
        </div>
      </div>
    </div>
  );
}

export default function TruckMarketPage() {
  const setTitle = useContext(PageTitleContext);
  useEffect(() => setTitle('Рынок грузовиков', 'Вторичный рынок и автосалон'), [setTitle]);
  const [tab, setTab] = useState(0);
  const [gameIdx, setGameIdx] = useState(0);
  const [q, setQ] = useState('');
  useLucide([tab, gameIdx]);

  const game = GAME_TABS[gameIdx];
  const filterFn = (t: { game: Game; brand: string; model: string }) =>
    (game === 'Все' || t.game === game) &&
    (!q || (t.brand + ' ' + t.model).toLowerCase().includes(q.toLowerCase()));

  const usedList   = USED.filter(filterFn);
  const dealerList = DEALER.filter(filterFn);

  return (
    <div style={{ maxWidth: 1100 }}>
      {/* Toolbar */}
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' as const, marginBottom: 16, alignItems: 'center' }}>
        <Tabs tabs={TABS} active={tab} onChange={setTab} />
        <Tabs tabs={GAME_TABS} active={gameIdx} onChange={setGameIdx} />
        <div style={{ flex: 1, minWidth: 200, position: 'relative' }}>
          <Ic n="search" s={14} c="var(--text-faint)" style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' } as any} />
          <input value={q} onChange={e => setQ(e.target.value)} placeholder="Volvo, Scania…"
            style={{ width: '100%', height: 36, paddingLeft: 32, paddingRight: 12, borderRadius: 'var(--radius-md)', border: '1px solid var(--border-default)', background: 'var(--surface-input)', color: 'var(--text-strong)', fontFamily: 'var(--font-sans)', fontSize: 13, outline: 'none', boxSizing: 'border-box' }} />
        </div>
        {tab === 0 && <Button variant="secondary" size="sm" iconLeft={<Ic n="plus" s={14} />}>Продать грузовик</Button>}
      </div>

      {/* Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(480px,1fr))', gap: 14 }}>
        {tab === 0
          ? usedList.map(t => <UsedCard key={t.id} t={t} />)
          : dealerList.map(t => <DealerCard key={t.id} t={t} />)}
        {(tab === 0 ? usedList : dealerList).length === 0 && (
          <div style={{ gridColumn: '1/-1', padding: '60px 0', textAlign: 'center', color: 'var(--text-faint)', fontSize: 14 }}>
            <Ic n="truck" s={32} c="var(--text-faint)" />
            <div style={{ marginTop: 10 }}>Грузовики не найдены</div>
          </div>
        )}
      </div>
    </div>
  );
}
