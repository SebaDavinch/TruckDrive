import { useContext, useEffect } from 'react';
import { PageTitleContext } from '../../components/layout/AppShell';
import { Card }    from '../../components/ds/Card';
import { Badge }   from '../../components/ds/Badge';
import { Avatar }  from '../../components/ds/Avatar';
import { Button }  from '../../components/ds/Button';
import { DlcChip } from '../../components/ds/DlcChip';
import { Ic, useLucide } from '../../components/ds/Ic';

const MEMBERS: [string, string, number, 'driving' | 'idle', boolean][] = [
  ['Иван Петров', 'M 777 PT', 88, 'driving', true],
  ['Анна Лис',    'B 204 KX', 84, 'driving', true],
  ['Олег Гром',   'K 918 AT', 81, 'driving', false],
  ['Ким Сон',     'P 330 LM', 79, 'idle',    true],
  ['mShadow',     'D 552 RT', 90, 'driving', true],
  ['Лена Дорн',   'F 071 WL', 72, 'driving', true],
];

const PINS: [number, number][] = [[210, 360], [300, 300], [360, 250], [470, 200], [430, 150]];

function MapLabel({ x, y, name, kind }: { x: string; y: string; name: string; kind: 'start' | 'end' }) {
  return (
    <div style={{ position: 'absolute', left: x, top: y, transform: 'translate(-50%,-50%)', display: 'flex', alignItems: 'center', gap: 6, padding: '4px 9px', borderRadius: 'var(--radius-pill)', background: 'rgba(14,17,22,0.82)', border: '1px solid var(--border-on-dark)' }}>
      <span style={{ width: 7, height: 7, borderRadius: '50%', background: kind === 'start' ? 'var(--green-500)' : 'var(--orange-500)' }} />
      <span style={{ fontSize: 12, fontWeight: 700, color: '#fff' }}>{name}</span>
    </div>
  );
}

export default function ConvoyPage() {
  const setTitle = useContext(PageTitleContext);
  useEffect(() => setTitle('Живой конвой', 'Берлин → Варшава · 8 машин в колонне'), [setTitle]);
  useLucide([]);

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 330px', gap: 16, maxWidth: 1180, height: 'calc(100vh - 60px - 48px)' }}>
      {/* Map panel */}
      <div style={{ position: 'relative', borderRadius: 'var(--radius-lg)', overflow: 'hidden', border: '1px solid var(--ink-700)', boxShadow: 'var(--shadow-md)', background: 'linear-gradient(160deg,#13212c,#0c1117)' }}>
        {/* Grid */}
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(255,255,255,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.04) 1px,transparent 1px)', backgroundSize: '44px 44px' }} />
        {/* Route SVG */}
        <svg width="100%" height="100%" viewBox="0 0 800 480" preserveAspectRatio="xMidYMid slice" style={{ position: 'absolute', inset: 0 }}>
          <path d="M120 420 C 220 360, 220 300, 320 280 S 430 220, 470 200 S 560 130, 640 90" fill="none" stroke="rgba(255,107,26,0.22)" strokeWidth="14" strokeLinecap="round" />
          <path d="M120 420 C 220 360, 220 300, 320 280 S 430 220, 470 200 S 560 130, 640 90" fill="none" stroke="var(--orange-500)" strokeWidth="3" strokeDasharray="2 10" strokeLinecap="round" />
          <circle cx="120" cy="420" r="8" fill="var(--green-500)" stroke="#0c1117" strokeWidth="3" />
          <circle cx="640" cy="90"  r="8" fill="var(--orange-500)" stroke="#0c1117" strokeWidth="3" />
        </svg>

        {/* City labels */}
        <MapLabel x="12%" y="85%" name="Берлин"  kind="start" />
        <MapLabel x="78%" y="16%" name="Варшава" kind="end" />

        {/* Truck pins */}
        {PINS.map(([x, y], i) => (
          <div key={i} style={{ position: 'absolute', left: `${x / 800 * 100}%`, top: `${y / 480 * 100}%`, transform: 'translate(-50%,-50%)' }}>
            <div style={{ width: 34, height: 34, borderRadius: '50%', background: i === 0 ? 'var(--orange-500)' : 'var(--ink-900)', border: `2px solid ${i === 0 ? '#fff' : 'var(--orange-500)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 0 7px rgba(255,107,26,0.14)' }}>
              <Ic n="truck" s={16} c="#fff" />
            </div>
          </div>
        ))}

        {/* Top overlay: convoy header */}
        <div style={{ position: 'absolute', top: 16, left: 16, right: 16, display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 14px', borderRadius: 'var(--radius-md)', background: 'rgba(14,17,22,0.78)', backdropFilter: 'blur(8px)', border: '1px solid var(--border-on-dark)' }}>
            <Badge tone="danger" dot>LIVE</Badge>
            <span style={{ color: '#fff', fontWeight: 700, fontSize: 15 }}>Берлин → Варшава</span>
            <span style={{ color: 'var(--text-on-dark-muted)', fontFamily: 'var(--font-mono)', fontSize: 13 }}>412 км · ~4ч 50м</span>
          </div>
          <div style={{ marginLeft: 'auto', display: 'flex', gap: 8 }}>
            <button style={{ width: 36, height: 36, borderRadius: 'var(--radius-md)', background: 'rgba(14,17,22,0.78)', border: '1px solid var(--border-on-dark)', color: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Ic n="plus" s={18} />
            </button>
            <button style={{ width: 36, height: 36, borderRadius: 'var(--radius-md)', background: 'rgba(14,17,22,0.78)', border: '1px solid var(--border-on-dark)', color: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Ic n="locate-fixed" s={18} />
            </button>
          </div>
        </div>

        {/* Bottom telemetry */}
        <div style={{ position: 'absolute', bottom: 16, left: 16, display: 'flex', gap: 10 }}>
          {([['gauge', '82', 'км/ч'], ['fuel', '64', '% бак'], ['users', '8', 'машин']] as const).map(([ic, v, u], i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 9, padding: '9px 13px', borderRadius: 'var(--radius-md)', background: 'rgba(14,17,22,0.78)', backdropFilter: 'blur(8px)', border: '1px solid var(--border-on-dark)' }}>
              <Ic n={ic} s={16} c="var(--orange-400)" />
              <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: 16, color: '#fff' }}>{v}</span>
              <span style={{ fontSize: 12, color: 'var(--text-on-dark-muted)' }}>{u}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Right rail */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16, minHeight: 0 }}>
        {/* DLC requirements */}
        <Card title="Требования к конвою" icon={<Ic n="shield-check" s={18} />}>
          <div style={{ fontSize: 12.5, color: 'var(--text-muted)', marginBottom: 12 }}>Для участия нужны карты:</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            <DlcChip name="Going East!"           game="ETS2" region="#D4213D" owned />
            <DlcChip name="Beyond the Baltic Sea" game="ETS2" region="#3DA5A0" owned />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 14, padding: '9px 11px', borderRadius: 'var(--radius-sm)', background: 'var(--green-100)' }}>
            <Ic n="check-circle" s={16} c="var(--green-600)" />
            <span style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--green-600)' }}>Все DLC установлены — можно ехать</span>
          </div>
        </Card>

        {/* Members list */}
        <Card title="Колонна" subtitle="6 из 8 на связи" padding="none" style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
          <div style={{ overflowY: 'auto', flex: 1 }}>
            {MEMBERS.map((m, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 11, padding: '11px 16px', borderTop: '1px solid var(--border-subtle)' }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, fontWeight: 700, color: 'var(--text-faint)', width: 16 }}>{i + 1}</span>
                <Avatar name={m[0]} size="sm" status={m[3] === 'driving' ? 'driving' : 'idle'} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-strong)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{m[0]}</div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-muted)' }}>{m[1]}</div>
                </div>
                <Ic n={m[4] ? 'mic' : 'mic-off'} s={15} c={m[4] ? 'var(--green-500)' : 'var(--text-faint)'} />
              </div>
            ))}
          </div>
          <div style={{ padding: 12, borderTop: '1px solid var(--border-subtle)' }}>
            <Button variant="dark" fullWidth iconLeft={<Ic n="log-out" s={16} />}>Покинуть конвой</Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
