import { useContext, useEffect } from 'react';
import { PageTitleContext } from '../../components/layout/AppShell';
import { Card }   from '../../components/ds/Card';
import { Stat }   from '../../components/ds/Stat';
import { Badge }  from '../../components/ds/Badge';
import { Button } from '../../components/ds/Button';
import { Ic, useLucide } from '../../components/ds/Ic';

const SERVERS: [string, string, number, number, number, string][] = [
  ['Simulation 1', 'ETS2', 3820, 4500, 142, 'online'],
  ['Simulation 2', 'ETS2', 2610, 4500, 0,   'online'],
  ['Arcade',       'ETS2', 1440, 3000, 0,   'online'],
  ['ProMods',      'ETS2', 980,  2000, 0,   'online'],
  ['Simulation 1', 'ATS',  1130, 3000, 0,   'online'],
  ['Event Server', 'ETS2', 0,    5000, 0,   'offline'],
];

const totalOnline = SERVERS.reduce((n, s) => n + s[2], 0);
const upCount     = SERVERS.filter(s => s[5] === 'online').length;
const queueTotal  = SERVERS.reduce((n, s) => n + s[4], 0);

function ServerRow({ s, first }: { s: typeof SERVERS[number]; first?: boolean }) {
  const [name, game, players, limit, q, status] = s;
  const pct  = Math.round(players / limit * 100);
  const load = pct >= 90 ? 'var(--red-500)' : pct >= 65 ? 'var(--amber-500)' : 'var(--green-500)';

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 150px 120px 120px', gap: 14, alignItems: 'center', padding: '14px 18px', borderTop: first ? 'none' : '1px solid var(--border-subtle)' }}>
      {/* Server name */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 11, minWidth: 0 }}>
        <span style={{ width: 9, height: 9, borderRadius: '50%', background: status === 'online' ? 'var(--green-500)' : 'var(--ink-400)', flexShrink: 0, boxShadow: status === 'online' ? '0 0 0 3px rgba(25,164,91,0.18)' : 'none' }} />
        <div>
          <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-strong)' }}>{name}</div>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, fontWeight: 700, color: game === 'ETS2' ? 'var(--blue-600)' : 'var(--amber-600)' }}>{game}</span>
        </div>
      </div>
      {/* Players / load bar */}
      {status === 'offline' ? (
        <Badge tone="neutral" size="sm">Оффлайн</Badge>
      ) : (
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-mono)', fontSize: 11.5, color: 'var(--text-muted)', marginBottom: 4 }}>
            <span>{players.toLocaleString('ru')}</span>
            <span style={{ color: 'var(--text-faint)' }}>/ {limit.toLocaleString('ru')}</span>
          </div>
          <div style={{ height: 6, borderRadius: 999, background: 'var(--ink-100)', overflow: 'hidden' }}>
            <div style={{ width: `${pct}%`, height: '100%', background: load, borderRadius: 999 }} />
          </div>
        </div>
      )}
      {/* Queue */}
      <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: q > 0 ? 'var(--amber-600)' : 'var(--text-faint)', textAlign: 'center' }}>
        {q > 0 ? `очередь ${q}` : '—'}
      </span>
      {/* Action */}
      <div style={{ textAlign: 'right' }}>
        {status === 'online' ? (
          <Button variant="secondary" size="sm" iconLeft={<Ic n="log-in" s={14} />}>Зайти</Button>
        ) : (
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text-faint)' }}>старт 28.06</span>
        )}
      </div>
    </div>
  );
}

export default function ServersPage() {
  const setTitle = useContext(PageTitleContext);
  useEffect(() => setTitle('Серверы', 'TruckersMP · статус в реальном времени'), [setTitle]);
  useLucide([]);

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: 16, maxWidth: 1180 }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {/* KPI */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16 }}>
          <Card padding="lg"><Stat label="Игроков онлайн"  value={totalOnline.toLocaleString('ru')} icon={<Ic n="users"    s={14} />} /></Card>
          <Card padding="lg"><Stat label="Серверов онлайн" value={`${upCount} / ${SERVERS.length}`} icon={<Ic n="server"   s={14} />} /></Card>
          <Card padding="lg"><Stat label="В очереди"       value={String(queueTotal)}                icon={<Ic n="hourglass" s={14} />} /></Card>
          <Card padding="lg"><Stat label="Пинг до MP"      value="38" unit="мс"                     icon={<Ic n="activity"  s={14} />} /></Card>
        </div>

        {/* Table */}
        <Card
          title="Серверы TruckersMP"
          subtitle="Обновление каждые 30 сек"
          padding="none"
          action={<Badge tone="success" dot size="sm">LIVE</Badge>}
        >
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 150px 120px 120px', gap: 14, padding: '10px 18px', fontSize: 11, fontWeight: 700, letterSpacing: '0.05em', textTransform: 'uppercase', color: 'var(--text-faint)', borderBottom: '1px solid var(--border-subtle)' }}>
            {['Сервер', 'Игроки', 'Очередь', ''].map((h, i) => (
              <span key={i} style={{ textAlign: i === 3 ? 'right' : i === 2 ? 'center' : 'left' }}>{h}</span>
            ))}
          </div>
          {SERVERS.map((s, i) => <ServerRow key={i} s={s} first={i === 0} />)}
        </Card>
      </div>

      {/* Right rail */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <Card title="Подключение TruckersMP" icon={<Ic n="plug" s={17} />}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
            <Badge tone="success" dot size="sm">API подключён</Badge>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5, color: 'var(--text-faint)' }}>v2</span>
          </div>
          <p style={{ fontSize: 12.5, color: 'var(--text-muted)', margin: '0 0 12px', lineHeight: 1.5 }}>
            Статусы серверов и данные ВТК тянутся через официальный API TruckersMP.
          </p>
          <Button variant="secondary" size="sm" fullWidth iconLeft={<Ic n="settings" s={15} />}>
            Настроить интеграцию
          </Button>
        </Card>

        <div style={{ padding: '16px', borderRadius: 'var(--radius-lg)', background: 'var(--ink-900)', border: '1px solid var(--ink-700)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 9, marginBottom: 8 }}>
            <Ic n="triangle-alert" s={17} c="var(--amber-400)" />
            <span style={{ color: '#fff', fontWeight: 700, fontSize: 14 }}>Event Server</span>
          </div>
          <p style={{ fontSize: 12.5, color: 'rgba(255,255,255,0.5)', margin: 0, lineHeight: 1.5 }}>
            Запустится 28 июня к «Большому европейскому конвою». Следите за расписанием в разделе «События».
          </p>
        </div>
      </div>
    </div>
  );
}
