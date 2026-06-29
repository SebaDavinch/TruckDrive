import { useContext, useEffect, useState } from 'react';
import { PageTitleContext } from '../../components/layout/AppShell';
import { Card }       from '../../components/ds/Card';
import { Badge }      from '../../components/ds/Badge';
import { Button }     from '../../components/ds/Button';
import { Progress }   from '../../components/ds/Progress';
import { Stat }       from '../../components/ds/Stat';
import { Tabs }       from '../../components/ds/Tabs';
import { Switch }     from '../../components/ds/Switch';
import { Dialog }     from '../../components/ds/Dialog';
import { Select }     from '../../components/ds/Select';
import { Input }      from '../../components/ds/Input';
import { IconButton } from '../../components/ds/IconButton';
import { Ic, useLucide } from '../../components/ds/Ic';

/* ── Data ─────────────────────────────────────────────────────────────── */
const BALANCE = { current: 248400, lastWeek: 224100 };

const FLEET = [
  { id:'t1', brand:'Volvo',     model:'FH16 750',    driver:'Иван Петров',  status:'driving',  km:148200, cond:92, earn:38200, load:'Дизтопливо',    eta:'2ч 14м' },
  { id:'t2', brand:'Scania',    model:'S 580',        driver:'Анна Лис',     status:'driving',  km:94300,  cond:87, earn:21400, load:'Электроника',    eta:'4ч 02м' },
  { id:'t3', brand:'Mercedes',  model:'Actros 1863',  driver:'Олег Гром',    status:'idle',     km:72100,  cond:78, earn:0,     load:null,             eta:null },
  { id:'t4', brand:'MAN',       model:'TGX 18.640',   driver:'Сергей Вол',   status:'service',  km:203400, cond:34, earn:0,     load:null,             eta:null },
  { id:'t5', brand:'DAF',       model:'XG+ 530',      driver:'Дарья Ким',    status:'driving',  km:58700,  cond:95, earn:14800, load:'Хрупкий груз',   eta:'1ч 40м' },
  { id:'t6', brand:'Peterbilt', model:'579',          driver:'—',            status:'idle',     km:31200,  cond:100, earn:0,    load:null,             eta:null },
] as const;

const LEDGER = [
  { cat:'income',  icon:'arrow-down-left', label:'Рейсы · ETS2',           amount:+84200, date:'Сегодня' },
  { cat:'income',  icon:'arrow-down-left', label:'Рейсы · ATS',             amount:+12400, date:'Сегодня' },
  { cat:'expense', icon:'fuel',            label:'Топливо',                 amount:-18600, date:'Сегодня' },
  { cat:'expense', icon:'wrench',          label:'Техобслуживание',         amount:-4800,  date:'Вчера'   },
  { cat:'expense', icon:'users',           label:'Зарплаты (42 водителя)',  amount:-38900, date:'Пн'      },
  { cat:'income',  icon:'handshake',       label:'Партнёрский конвой',      amount:+6200,  date:'Пн'      },
  { cat:'expense', icon:'alert-triangle',  label:'Штрафы',                  amount:-1800,  date:'Пн'      },
];

const CONTRACTS = [
  { id:'c1', from:'Berlin',    to:'Warszawa',  cargo:'Дизтопливо ADR', km:412,  pay:3900, urgent:true,  expires:'2ч 30м',  dlc:'Going East!'  },
  { id:'c2', from:'Hamburg',   to:'Stockholm', cargo:'Электроника',    km:1040, pay:9360, urgent:false, expires:'18ч',     dlc:'Scandinavia'  },
  { id:'c3', from:'Amsterdam', to:'Frankfurt', cargo:'Хрупкий груз',   km:385,  pay:5000, urgent:false, expires:'8ч',      dlc:null           },
  { id:'c4', from:'München',   to:'Milano',    cargo:'Авто (спец.)',   km:510,  pay:8160, urgent:true,  expires:'1ч 10м',  dlc:'Italia'       },
  { id:'c5', from:'Praha',     to:'Bratislava',cargo:'Текстиль',       km:328,  pay:2624, urgent:false, expires:'24ч',     dlc:null           },
];

const SALARY_MODES = [
  { id:'fixed',   label:'Фиксированная',     desc:'€/неделя, без учёта пробега' },
  { id:'per_km',  label:'За километр',        desc:'€/км, умножается на пробег' },
  { id:'percent', label:'Процент от рейса',   desc:'% от выплаты за каждый рейс' },
  { id:'hybrid',  label:'Гибридная',          desc:'Фикс + % от рейсов сверх плана' },
];

const ECO_RULES = [
  ['Списывать топливо с баланса компании',     true ],
  ['Платформа рассчитывает техобслуживание',   true ],
  ['Штрафы из зарплаты водителя',              false],
  ['Бонус за конвойные рейсы (+15%)',          true ],
  ['Сезонные лиговые бонусы',                  true ],
  ['Налог с оборота (симуляция)',               false],
];

/* ── StatusBadge ────────────────────────────────────────────────────── */
function StatusBadge({ status }: { status: string }) {
  const conf: Record<string,{ tone: any; dot?: boolean; label: string }> = {
    driving: { tone:'success', dot:true,  label:'В рейсе'    },
    idle:    { tone:'neutral',             label:'Свободен'   },
    service: { tone:'warning',             label:'На сервисе' },
  };
  const c = conf[status] ?? { tone:'neutral', label: status };
  return <Badge tone={c.tone} dot={c.dot} size="sm">{c.label}</Badge>;
}

/* ── BalanceHeader ──────────────────────────────────────────────────── */
function BalanceHeader() {
  const delta = BALANCE.current - BALANCE.lastWeek;
  const pct   = Math.round(delta / BALANCE.lastWeek * 100);
  const driving = FLEET.filter(t => t.status === 'driving').length;
  const todayEarn = FLEET.reduce((s, t) => s + t.earn, 0);
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16 }}>
      <Card tone="dark" padding="lg">
        <div style={{ fontSize: 12, color: 'var(--text-on-dark-muted)', marginBottom: 4 }}>Баланс компании</div>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 36, fontWeight: 800, color: '#fff', lineHeight: 1 }}>
          €{Math.round(BALANCE.current / 1000)}К
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 8 }}>
          <Ic n={delta >= 0 ? 'trending-up' : 'trending-down'} s={14} c={delta >= 0 ? 'var(--green-400)' : 'var(--red-400)'} />
          <span style={{ fontSize: 13, color: delta >= 0 ? 'var(--green-400)' : 'var(--red-400)', fontFamily: 'var(--font-mono)' }}>
            {delta >= 0 ? '+' : ''}{Math.round(delta / 1000)}К за неделю ({pct}%)
          </span>
        </div>
      </Card>
      <Card padding="lg">
        <Stat label="Грузовиков" value={`${driving} / ${FLEET.length}`} icon={<Ic n="truck" s={14} />} />
        <div style={{ marginTop: 12 }}>
          <Progress value={driving} max={FLEET.length} tone="accent" />
        </div>
      </Card>
      <Card padding="lg">
        <Stat label="Заработок сегодня" value={`€${Math.round(todayEarn / 1000)}К`} icon={<Ic n="wallet" s={14} />} trend="+12%" />
      </Card>
    </div>
  );
}

/* ── FleetTab ───────────────────────────────────────────────────────── */
function FleetTab() {
  const [buyOpen, setBuyOpen] = useState(false);
  const COLS = '60px 1.5fr 120px 110px 90px 80px 100px 52px';
  const HEADS = ['№', 'Грузовик / Водитель', 'Статус', 'Груз', 'Пробег', 'Состояние', 'Заработок', ''];
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
        <Button variant="secondary" size="sm" iconLeft={<Ic n="wrench" s={15} />}>Сервис всех</Button>
        <Button variant="primary"   size="sm" iconLeft={<Ic n="plus"   s={15} />} onClick={() => setBuyOpen(true)}>Купить грузовик</Button>
      </div>
      <Card padding="none">
        <div style={{ display: 'grid', gridTemplateColumns: COLS, gap: 10, padding: '10px 18px', fontSize: 11, fontWeight: 700, letterSpacing: '0.05em', textTransform: 'uppercase' as const, color: 'var(--text-faint)', borderBottom: '1px solid var(--border-subtle)' }}>
          {HEADS.map(h => <span key={h}>{h}</span>)}
        </div>
        {FLEET.map((tr, i) => {
          const condColor = tr.cond > 70 ? 'var(--green-600)' : tr.cond > 40 ? 'var(--amber-500)' : 'var(--red-500)';
          return (
            <div key={tr.id} style={{ display: 'grid', gridTemplateColumns: COLS, gap: 10, padding: '13px 18px', alignItems: 'center', borderTop: i ? '1px solid var(--border-subtle)' : 'none', background: tr.status === 'service' ? 'var(--amber-50)' : 'transparent' }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: 15, color: 'var(--text-faint)' }}>{i + 1}</span>
              <div>
                <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-strong)' }}>{tr.brand} {tr.model}</div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 1 }}>
                  <Ic n="user" s={12} c="var(--text-faint)" /> {tr.driver}
                </div>
              </div>
              <StatusBadge status={tr.status} />
              <div style={{ fontSize: 12.5, color: tr.load ? 'var(--text-body)' : 'var(--text-faint)' }}>
                {tr.load || '—'}
                {tr.eta && <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--orange-600)', marginTop: 1 }}>{tr.eta}</div>}
              </div>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}>{Math.round(tr.km / 1000)}к км</span>
              <div>
                <div style={{ fontSize: 12.5, fontWeight: 700, color: condColor, marginBottom: 3 }}>{tr.cond}%</div>
                <div style={{ height: 4, borderRadius: 'var(--radius-pill)', background: 'var(--ink-100)', overflow: 'hidden' }}>
                  <div style={{ height: '100%', width: tr.cond + '%', background: condColor, borderRadius: 'var(--radius-pill)' }} />
                </div>
              </div>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, fontWeight: 700, color: tr.earn > 0 ? 'var(--green-600)' : 'var(--text-faint)' }}>
                {tr.earn > 0 ? `+€${tr.earn.toLocaleString('ru')}` : '—'}
              </span>
              <IconButton label="Управление" variant="ghost" size="sm"><Ic n="more-horizontal" s={16} /></IconButton>
            </div>
          );
        })}
      </Card>

      <Dialog open={buyOpen} onClose={() => setBuyOpen(false)} size="md" tone="accent" icon={<Ic n="truck" s={20} />} title="Купить грузовик" description="Выберите модель из автопарка платформы"
        footer={<>
          <Button variant="ghost" onClick={() => setBuyOpen(false)}>Отмена</Button>
          <Button variant="primary" iconLeft={<Ic n="shopping-cart" s={16} />}>Купить</Button>
        </>}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <Select label="Игра"  options={[{ value:'ets2', label:'ETS2' }, { value:'ats', label:'ATS' }]} />
          <Select label="Марка" options={[{ value:'volvo', label:'Volvo' }, { value:'scania', label:'Scania' }, { value:'man', label:'MAN' }]} />
          <Select label="Модель" options={[{ value:'fh16', label:'FH16 750' }, { value:'fh500', label:'FH 500' }]} />
          <Card tone="dark" padding="lg">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ color: 'var(--text-on-dark-muted)', fontSize: 13 }}>Стоимость</span>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 22, fontWeight: 800, color: '#fff' }}>€180 000</span>
            </div>
          </Card>
        </div>
      </Dialog>
    </div>
  );
}

/* ── ContractsTab ───────────────────────────────────────────────────── */
function ContractsTab() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      {CONTRACTS.map(c => {
        const perKm = Math.round(c.pay / c.km);
        return (
          <Card key={c.id} padding="lg">
            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: 15, color: 'var(--text-strong)' }}>{c.from}</span>
                  <Ic n="arrow-right" s={16} c="var(--text-faint)" />
                  <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: 15, color: 'var(--text-strong)' }}>{c.to}</span>
                  {c.urgent && <Badge tone="danger" dot size="sm">Срочный</Badge>}
                </div>
                <div style={{ display: 'flex', gap: 20 }}>
                  <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>{c.cargo}</span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text-faint)' }}>{c.km} км · €{perKm}/км</span>
                  {c.dlc && <Badge tone="info" size="sm">{c.dlc}</Badge>}
                </div>
              </div>
              <div style={{ textAlign: 'right', flexShrink: 0 }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 22, fontWeight: 800, color: 'var(--green-600)' }}>€{c.pay.toLocaleString('ru')}</div>
                <div style={{ fontSize: 12, color: c.urgent ? 'var(--red-500)' : 'var(--text-faint)', marginTop: 2, fontFamily: 'var(--font-mono)' }}>истекает через {c.expires}</div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8, flexShrink: 0 }}>
                <Button variant="primary" size="sm" iconLeft={<Ic n="navigation" s={14} />}>Взять</Button>
                <Button variant="ghost"   size="sm">Позже</Button>
              </div>
            </div>
          </Card>
        );
      })}
    </div>
  );
}

/* ── EconomyTab ─────────────────────────────────────────────────────── */
function EconomyTab() {
  const income  = LEDGER.filter(l => l.cat === 'income' ).reduce((s, l) => s + l.amount, 0);
  const expense = LEDGER.filter(l => l.cat === 'expense').reduce((s, l) => s + Math.abs(l.amount), 0);
  const profit  = income - expense;
  const summaries = [
    { icon:'trending-up',   val:`€${Math.round(income/1000)}К`,               label:'Доход',    color:'var(--green-600)' },
    { icon:'trending-down', val:`€${Math.round(expense/1000)}К`,              label:'Расходы',  color:'var(--red-500)' },
    { icon:'wallet',        val:(profit>=0?'+':'')+`€${Math.round(profit/1000)}К`, label:'Прибыль', color: profit>=0?'var(--green-600)':'var(--red-500)' },
  ];
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 16 }}>
        {summaries.map(row => (
          <Card key={row.label} padding="lg">
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{ width: 38, height: 38, borderRadius: 'var(--radius-md)', background: row.color + '18', display: 'grid', placeItems: 'center', flexShrink: 0 }}>
                <Ic n={row.icon} s={18} c={row.color} />
              </span>
              <div>
                <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 800, fontSize: 22, color: row.color }}>{row.val}</div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{row.label}</div>
              </div>
            </div>
          </Card>
        ))}
      </div>
      <Card title="Движение средств" padding="none">
        {LEDGER.map((l, i) => {
          const isIncome = l.cat === 'income';
          return (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '13px 18px', borderTop: i ? '1px solid var(--border-subtle)' : 'none' }}>
              <span style={{ width: 32, height: 32, borderRadius: 'var(--radius-md)', background: isIncome ? 'var(--green-100)' : 'var(--ink-100)', display: 'grid', placeItems: 'center', flexShrink: 0 }}>
                <Ic n={l.icon} s={16} c={isIncome ? 'var(--green-600)' : 'var(--text-muted)'} />
              </span>
              <span style={{ flex: 1, fontSize: 13.5, fontWeight: 500, color: 'var(--text-strong)' }}>{l.label}</span>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, fontWeight: 700, color: isIncome ? 'var(--green-600)' : 'var(--red-500)' }}>
                {isIncome ? '+' : ''}€{Math.abs(l.amount).toLocaleString('ru')}
              </span>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-faint)', flexShrink: 0, width: 70, textAlign: 'right' as const }}>{l.date}</span>
            </div>
          );
        })}
      </Card>
    </div>
  );
}

/* ── SettingsTab ────────────────────────────────────────────────────── */
function SettingsTab() {
  const [mode, setMode] = useState('per_km');
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <Card title="Модель зарплат" icon={<Ic n="wallet" s={17} />}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 16 }}>
          {SALARY_MODES.map(sm => {
            const on = mode === sm.id;
            return (
              <button key={sm.id} type="button" onClick={() => setMode(sm.id)} style={{ display: 'flex', flexDirection: 'column', gap: 4, padding: 14, borderRadius: 'var(--radius-md)', cursor: 'pointer', textAlign: 'left' as const, background: on ? 'var(--orange-50)' : 'var(--surface-card)', border: `2px solid ${on ? 'var(--orange-500)' : 'var(--border-subtle)'}` }}>
                <span style={{ fontWeight: 700, fontSize: 14, color: 'var(--text-strong)' }}>{sm.label}</span>
                <span style={{ fontSize: 12.5, color: 'var(--text-muted)', lineHeight: 1.4 }}>{sm.desc}</span>
              </button>
            );
          })}
        </div>
        {mode === 'per_km'  && <Input label="Ставка за км"           suffix="€/км"  defaultValue="1.8" />}
        {mode === 'fixed'   && <Input label="Фиксированная ставка"   suffix="€/нед" defaultValue="3500" />}
        {mode === 'percent' && <Input label="Процент от рейса"        suffix="%"     defaultValue="35" />}
        {mode === 'hybrid'  && (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <Input label="Фикс"                 suffix="€/нед" defaultValue="2000" />
            <Input label="Процент сверх плана"  suffix="%"     defaultValue="20" />
          </div>
        )}
      </Card>
      <Card title="Экономические правила" icon={<Ic n="settings" s={17} />}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {ECO_RULES.map(([label, def], i) => (
            <label key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 4px', borderBottom: '1px solid var(--border-subtle)', cursor: 'pointer' }}>
              <span style={{ flex: 1, fontSize: 14, color: 'var(--text-body)' }}>{label}</span>
              <Switch defaultChecked={def as boolean} size="sm" />
            </label>
          ))}
        </div>
      </Card>
      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
        <Button variant="secondary">Отмена</Button>
        <Button variant="primary" iconLeft={<Ic n="check" s={16} />}>Сохранить настройки</Button>
      </div>
    </div>
  );
}

/* ── Root ───────────────────────────────────────────────────────────── */
const TABS = [
  { value: 'fleet',     label: 'Автопарк'  },
  { value: 'contracts', label: 'Контракты' },
  { value: 'economy',   label: 'Экономика' },
  { value: 'settings',  label: 'Настройки' },
];

export default function VtcWorldPage() {
  const setTitle = useContext(PageTitleContext);
  const [tab, setTab] = useState('fleet');
  useEffect(() => setTitle('VTC World', 'Серверный режим управления компанией'), [setTitle]);
  useLucide([tab]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 1200 }}>
      <BalanceHeader />
      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        <Tabs tabs={TABS} value={tab} onChange={(v: string) => setTab(v)} />
        <Badge tone="success" dot>VTC World · Online</Badge>
      </div>
      {tab === 'fleet'     && <FleetTab />}
      {tab === 'contracts' && <ContractsTab />}
      {tab === 'economy'   && <EconomyTab />}
      {tab === 'settings'  && <SettingsTab />}
    </div>
  );
}
