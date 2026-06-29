import { useContext, useEffect, useState } from 'react';
import { PageTitleContext } from '../../components/layout/AppShell';
import { Card }     from '../../components/ds/Card';
import { Badge }    from '../../components/ds/Badge';
import { Button }   from '../../components/ds/Button';
import { Tabs }     from '../../components/ds/Tabs';
import { Progress } from '../../components/ds/Progress';
import { Ic, useLucide } from '../../components/ds/Ic';

const BALANCE = 284400;
const WEEKLY_EARN = 38200;
const MONTHLY_EARN = 152800;

const TRANSACTIONS = [
  { id: 1, label: 'Выплата зарплат — 38 водителей',  type: 'expense', amount: -89200, date: '21 июн 14:00' },
  { id: 2, label: 'Рейсы — Иван Петров (12 рейсов)',  type: 'income',  amount: +38400, date: '21 июн 09:00' },
  { id: 3, label: 'Рейсы — Анна Лис (8 рейсов)',      type: 'income',  amount: +21600, date: '20 июн 22:30' },
  { id: 4, label: 'Штраф × 3 (ADR нарушения)',        type: 'expense', amount: -1200,  date: '20 июн 18:45' },
  { id: 5, label: 'Контракт #441 — Bilberg AG',        type: 'income',  amount: +15800, date: '19 июн 12:00' },
  { id: 6, label: 'Ремонт Volvo FH16 ETX-014',         type: 'expense', amount: -4500,  date: '18 июн 09:00' },
  { id: 7, label: 'Рейсы — Олег Гром (10 рейсов)',     type: 'income',  amount: +26000, date: '17 июн 20:00' },
];

const CONTRACT_TIERS = [
  { id: 'standard', label: 'Standard',   color: 'var(--green-600)',  bar: 'var(--green-500)',  pct: 100, income: '€2 200', desc: 'Базовые маршруты, все ВТК' },
  { id: 'premium',  label: 'Premium',    color: 'var(--blue-600)',   bar: 'var(--blue-500)',   pct: 75,  income: '€4 800', desc: 'Длинные маршруты, рейтинг 4.5+' },
  { id: 'elite',    label: 'Elite',      color: 'var(--amber-600)',  bar: 'var(--amber-500)',  pct: 50,  income: '€8 400', desc: 'ADR и спецгруз, уровень ВТК 8+' },
  { id: 'vip',      label: 'VIP',        color: 'var(--purple-600)', bar: '#8A4FD8',           pct: 25,  income: '€14 000+', desc: 'Только топ-50 ВТК платформы' },
];

const LOANS = [
  { id: 'l1', name: 'Флот-кредит', total: 200000, paid: 120000, monthly: 8400, rate: 4.2, left: '10 мес.' },
  { id: 'l2', name: 'Апгрейд базы', total: 50000,  paid: 36000,  monthly: 2000, rate: 3.8, left: '7 мес.' },
];
const LOAN_PROGRAMS = [
  { id: 'micro',  name: 'Микрокредит',  max: 50000,   rate: 5.5, term: '12 мес.', icon: 'coins' },
  { id: 'fleet',  name: 'Флот-кредит', max: 500000,  rate: 3.8, term: '48 мес.', icon: 'truck' },
  { id: 'growth', name: 'На рост',      max: 1000000, rate: 4.2, term: '60 мес.', icon: 'trending-up' },
];

const LEASE_PROGRAMS = [
  { id: 'l1', name: 'Volvo FH16 750',     monthly: 4200, term: 36, deposit: 42000, color: '#E8A317' },
  { id: 'l2', name: 'Scania S 580',        monthly: 4800, term: 36, deposit: 48000, color: '#2A6FDB' },
  { id: 'l3', name: 'MAN TGX 18.640',     monthly: 3900, term: 48, deposit: 39000, color: '#1F8A5B' },
  { id: 'l4', name: 'Mercedes Actros 1863', monthly: 4400, term: 36, deposit: 44000, color: '#0EA5A0' },
];

const TABS = ['Банк', 'Кредиты', 'Лизинг'];

function BankTab() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* Balance hero */}
      <div style={{ padding: '28px 24px', borderRadius: 'var(--radius-lg)', background: 'var(--ink-900)', border: '1px solid var(--ink-700)', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: 0, right: 0, width: 300, height: 200, borderRadius: '50%', background: 'radial-gradient(circle,rgba(255,107,26,0.08) 0%,transparent 70%)', pointerEvents: 'none' }} />
        <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.35)', marginBottom: 8 }}>Баланс VTC World</div>
        <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 900, fontSize: 42, color: '#fff', lineHeight: 1 }}>€{BALANCE.toLocaleString('ru')}</div>
        <div style={{ display: 'flex', gap: 24, marginTop: 16 }}>
          <div>
            <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: 18, color: 'var(--green-400)' }}>+€{WEEKLY_EARN.toLocaleString('ru')}</div>
            <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.35)', marginTop: 2 }}>Эта неделя</div>
          </div>
          <div>
            <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: 18, color: 'var(--green-400)' }}>+€{MONTHLY_EARN.toLocaleString('ru')}</div>
            <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.35)', marginTop: 2 }}>Этот месяц</div>
          </div>
        </div>
      </div>

      {/* Contract tiers */}
      <Card title="Контрактные тиры" icon={<Ic n="layers" s={17} />}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {CONTRACT_TIERS.map(t => (
            <div key={t.id} style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <div style={{ width: 72, textAlign: 'right', flexShrink: 0 }}>
                <span style={{ fontSize: 10.5, fontWeight: 800, padding: '2px 8px', borderRadius: 'var(--radius-pill)', background: t.color + '18', color: t.color, border: `1px solid ${t.color}44` }}>{t.label}</span>
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 4 }}>
                  <span style={{ color: 'var(--text-muted)' }}>{t.desc}</span>
                  <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--green-600)', fontWeight: 700 }}>{t.income}</span>
                </div>
                <Progress value={t.pct} max={100} tone="accent" />
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Transactions */}
      <Card title="Транзакции" padding="none" action={<Button variant="ghost" size="sm" iconLeft={<Ic n="download" s={14} />}>Экспорт</Button>}>
        {TRANSACTIONS.map((tx, i) => (
          <div key={tx.id} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 18px', borderTop: i ? '1px solid var(--border-subtle)' : 'none' }}>
            <div style={{ width: 32, height: 32, borderRadius: 'var(--radius-md)', background: tx.type === 'income' ? 'var(--green-100)' : 'var(--red-50)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <Ic n={tx.type === 'income' ? 'arrow-down-left' : 'arrow-up-right'} s={15} c={tx.type === 'income' ? 'var(--green-600)' : 'var(--red-500)'} />
            </div>
            <span style={{ flex: 1, fontSize: 13.5, color: 'var(--text-body)' }}>{tx.label}</span>
            <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: 14, color: tx.type === 'income' ? 'var(--green-600)' : 'var(--red-500)' }}>
              {tx.amount > 0 ? '+' : ''}€{Math.abs(tx.amount).toLocaleString('ru')}
            </span>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5, color: 'var(--text-faint)', flexShrink: 0 }}>{tx.date}</span>
          </div>
        ))}
      </Card>
    </div>
  );
}

function LoansTab() {
  const [amount, setAmount] = useState(100000);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* Active loans */}
      {LOANS.length > 0 && (
        <Card title="Активные кредиты" icon={<Ic n="credit-card" s={17} />}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {LOANS.map((l, i) => {
              const pct = Math.round((l.paid / l.total) * 100);
              return (
                <div key={l.id} style={{ paddingTop: i ? 14 : 0, borderTop: i ? '1px solid var(--border-subtle)' : 'none' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                    <span style={{ fontWeight: 700, color: 'var(--text-strong)' }}>{l.name}</span>
                    <div style={{ display: 'flex', gap: 12 }}>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--text-muted)' }}>€{l.monthly.toLocaleString('ru')}/мес</span>
                      <Badge tone="neutral" size="sm">{l.rate}% · {l.left}</Badge>
                    </div>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: 'var(--text-faint)', marginBottom: 5 }}>
                    <span>€{l.paid.toLocaleString('ru')} погашено</span>
                    <span>€{l.total.toLocaleString('ru')}</span>
                  </div>
                  <Progress value={pct} max={100} tone="success" />
                </div>
              );
            })}
          </div>
        </Card>
      )}

      {/* Programs */}
      <Card title="Программы кредитования" icon={<Ic n="banknote" s={17} />}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 12 }}>
          {LOAN_PROGRAMS.map(p => (
            <div key={p.id} style={{ padding: '16px 14px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)', background: 'var(--surface-sunken)' }}>
              <div style={{ width: 36, height: 36, borderRadius: 'var(--radius-md)', background: 'var(--ink-50)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 10 }}>
                <Ic n={p.icon} s={18} c="var(--accent)" />
              </div>
              <div style={{ fontWeight: 800, fontSize: 14, color: 'var(--text-strong)', marginBottom: 4 }}>{p.name}</div>
              <div style={{ fontSize: 12.5, color: 'var(--text-muted)', lineHeight: 1.45, marginBottom: 12 }}>
                До €{(p.max / 1000).toFixed(0)}к · {p.rate}% · {p.term}
              </div>
              <Button variant="secondary" size="sm" fullWidth>Оформить</Button>
            </div>
          ))}
        </div>
      </Card>

      {/* Calculator */}
      <Card title="Калькулятор" icon={<Ic n="calculator" s={17} />}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div>
            <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-strong)', marginBottom: 8 }}>Сумма кредита</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <input type="range" min={10000} max={500000} step={5000} value={amount} onChange={e => setAmount(+e.target.value)} style={{ flex: 1, accentColor: 'var(--orange-500)' }} />
              <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--text-strong)', minWidth: 90 }}>€{amount.toLocaleString('ru')}</span>
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 12, paddingTop: 14, borderTop: '1px solid var(--border-subtle)' }}>
            {[
              ['Ежемесячно', `€${Math.round(amount / 36 / 100) * 100}`],
              ['Переплата', `€${Math.round(amount * 0.042)}`],
              ['Срок', '36 мес.'],
            ].map(([l, v], i) => (
              <div key={i} style={{ textAlign: 'center', padding: '10px 0' }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: 18, color: 'var(--text-strong)' }}>{v}</div>
                <div style={{ fontSize: 11.5, color: 'var(--text-muted)', marginTop: 3 }}>{l}</div>
              </div>
            ))}
          </div>
          <Button variant="primary" iconLeft={<Ic n="check" s={16} />}>Оформить кредит</Button>
        </div>
      </Card>
    </div>
  );
}

function LeaseTab() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(340px,1fr))', gap: 14 }}>
        {LEASE_PROGRAMS.map(p => (
          <div key={p.id} style={{ borderRadius: 'var(--radius-lg)', background: 'var(--surface-card)', border: '1px solid var(--border-subtle)', overflow: 'hidden' }}>
            <div style={{ height: 3, background: p.color }} />
            <div style={{ padding: '16px 18px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
                <div style={{ width: 44, height: 44, borderRadius: 'var(--radius-md)', background: p.color + '22', border: `2px solid ${p.color}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Ic n="truck" s={20} c={p.color} />
                </div>
                <div>
                  <div style={{ fontWeight: 800, fontSize: 15, color: 'var(--text-strong)' }}>{p.name}</div>
                  <div style={{ fontSize: 12.5, color: 'var(--text-muted)', marginTop: 1 }}>Лизинг · {p.term} мес.</div>
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 14 }}>
                <div style={{ padding: '10px 12px', borderRadius: 'var(--radius-md)', background: 'var(--surface-sunken)', border: '1px solid var(--border-subtle)' }}>
                  <div style={{ fontSize: 11, color: 'var(--text-faint)', marginBottom: 3 }}>В месяц</div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: 17, color: 'var(--text-strong)' }}>€{p.monthly.toLocaleString('ru')}</div>
                </div>
                <div style={{ padding: '10px 12px', borderRadius: 'var(--radius-md)', background: 'var(--surface-sunken)', border: '1px solid var(--border-subtle)' }}>
                  <div style={{ fontSize: 11, color: 'var(--text-faint)', marginBottom: 3 }}>Депозит</div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: 17, color: 'var(--text-strong)' }}>€{p.deposit.toLocaleString('ru')}</div>
                </div>
              </div>
              <Button variant="primary" fullWidth iconLeft={<Ic n="file-check" s={15} />}>Оформить лизинг</Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function EconomyPage() {
  const setTitle = useContext(PageTitleContext);
  useEffect(() => setTitle('Финансы', 'Банк, кредиты и лизинг'), [setTitle]);
  const [tab, setTab] = useState(0);
  useLucide([tab]);

  return (
    <div style={{ maxWidth: 1100 }}>
      <div style={{ marginBottom: 16 }}>
        <Tabs tabs={TABS} active={tab} onChange={setTab} />
      </div>
      {tab === 0 && <BankTab />}
      {tab === 1 && <LoansTab />}
      {tab === 2 && <LeaseTab />}
    </div>
  );
}
