import { useCallback, useContext, useEffect, useState } from 'react';
import type { Map } from 'maplibre-gl';
import { useQuery } from '@tanstack/react-query';
import { PageTitleContext } from '../../components/layout/AppShell';
import GameMap, { ATS_CENTER, ATS_ZOOM, ETS2_CENTER, ETS2_ZOOM } from '../../components/map/GameMap';
import { useCityLayer } from '../../components/map/useCityLayer';
import { useDriverLayer, type DriverPin } from '../../components/map/useDriverLayer';
import { ETS2_CITIES, ATS_CITIES, findCity } from '../../lib/map/cities';
import type { GameType } from '../../lib/map/cities';
import { pb } from '../../lib/pb';
import type { CompanyMember } from '../../types';

// ── Helpers ───────────────────────────────────────────────────────────────────

const STATUS_COLOR: Record<string, string> = {
  driving: 'var(--orange-500)',
  online:  'var(--green-500)',
  idle:    'var(--text-faint)',
};

const STATUS_LABEL: Record<string, string> = {
  driving: 'В рейсе',
  online:  'Онлайн',
  idle:    'Активен',
};

/** Derive approximate position from member's current_city field (set by tracker) */
function memberToPin(m: CompanyMember): DriverPin | null {
  const cityName: string = (m as any).current_city ?? '';
  const city = cityName ? findCity(cityName) : null;

  if (!city) return null;

  // Small jitter so overlapping drivers don't stack
  const jitter = () => (Math.random() - 0.5) * 0.15;
  return {
    id:          m.id,
    username:    m.expand?.user?.username ?? 'Водитель',
    companyName: m.expand?.company?.name ?? '—',
    companySlug: m.expand?.company?.slug ?? '',
    status:      (m.status ?? 'online') as DriverPin['status'],
    lat:         city.lat + jitter(),
    lng:         city.lng + jitter(),
  };
}

// ── Online stats sidebar ──────────────────────────────────────────────────────

interface SidebarProps {
  members:  CompanyMember[];
  game:     GameType;
  onGame:   (g: GameType) => void;
}

function Sidebar({ members, game, onGame }: SidebarProps) {
  const driving = members.filter(m => m.status === 'driving').length;
  const online  = members.filter(m => m.status !== 'offline').length;

  // Group by company
  const byCompany = members.reduce<Record<string, CompanyMember[]>>((acc, m) => {
    const slug = m.expand?.company?.slug ?? 'unknown';
    (acc[slug] ??= []).push(m);
    return acc;
  }, {});

  return (
    <aside style={{ width: 260, flexShrink: 0, display: 'flex', flexDirection: 'column', background: 'var(--surface-card)', borderLeft: '1px solid var(--border-subtle)' }}>
      {/* Header */}
      <div style={{ padding: '14px 16px', borderBottom: '1px solid var(--border-subtle)' }}>
        <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--text-faint)', marginBottom: 10 }}>
          Онлайн сейчас
        </div>
        <div style={{ display: 'flex', gap: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--orange-500)', flexShrink: 0 }} />
            <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: 18, color: 'var(--text-strong)' }}>{driving}</span>
            <span style={{ fontSize: 12, color: 'var(--text-faint)' }}>в рейсе</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--green-500)', flexShrink: 0 }} />
            <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: 18, color: 'var(--text-strong)' }}>{online}</span>
            <span style={{ fontSize: 12, color: 'var(--text-faint)' }}>онлайн</span>
          </div>
        </div>
      </div>

      {/* Game toggle */}
      <div style={{ display: 'flex', padding: '10px 16px', gap: 8, borderBottom: '1px solid var(--border-subtle)' }}>
        {(['ets2', 'ats'] as GameType[]).map(g => (
          <button
            key={g}
            type="button"
            onClick={() => onGame(g)}
            style={{ flex: 1, height: 32, borderRadius: 'var(--radius-md)', border: `1px solid ${game === g ? 'var(--orange-500)' : 'var(--border-subtle)'}`, background: game === g ? 'var(--orange-50)' : 'transparent', fontWeight: 700, fontSize: 12, color: game === g ? 'var(--orange-600)' : 'var(--text-muted)', cursor: 'pointer', fontFamily: 'var(--font-sans)', textTransform: 'uppercase', letterSpacing: '0.05em' }}
          >
            {g}
          </button>
        ))}
      </div>

      {/* Company groups */}
      <div style={{ flex: 1, overflowY: 'auto' }}>
        {Object.entries(byCompany).map(([slug, ms]) => {
          const company = ms[0].expand?.company;
          return (
            <div key={slug}>
              <div style={{ padding: '10px 16px 6px', fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', letterSpacing: '0.04em', borderBottom: '1px solid var(--border-subtle)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{company?.name ?? slug}</span>
                <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-faint)', flexShrink: 0 }}>{ms.length}</span>
              </div>
              {ms.map(m => {
                const name = m.expand?.user?.username ?? m.user;
                const city = (m as any).current_city as string | undefined;
                return (
                  <div key={m.id} style={{ display: 'flex', alignItems: 'center', gap: 9, padding: '7px 16px', borderBottom: '1px solid var(--border-subtle)' }}>
                    <span style={{ width: 7, height: 7, borderRadius: '50%', flexShrink: 0, background: STATUS_COLOR[m.status] ?? 'var(--text-faint)' }} />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-strong)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{name}</div>
                      {city && <div style={{ fontSize: 11, color: 'var(--text-faint)', fontFamily: 'var(--font-mono)' }}>{city}</div>}
                    </div>
                    <span style={{ fontSize: 11, color: STATUS_COLOR[m.status], flexShrink: 0 }}>{STATUS_LABEL[m.status] ?? ''}</span>
                  </div>
                );
              })}
            </div>
          );
        })}

        {members.length === 0 && (
          <div style={{ padding: 24, textAlign: 'center', color: 'var(--text-faint)', fontSize: 13 }}>
            Никого в сети
          </div>
        )}
      </div>

      {/* Legend */}
      <div style={{ padding: '10px 16px', borderTop: '1px solid var(--border-subtle)', fontSize: 11, color: 'var(--text-faint)', display: 'flex', gap: 12 }}>
        <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          <span style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--orange-500)' }} /> В рейсе
        </span>
        <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          <span style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--green-500)' }} /> Онлайн
        </span>
      </div>
    </aside>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────────

export default function MapPage() {
  const setTitle = useContext(PageTitleContext);
  const [map,  setMap]  = useState<Map | null>(null);
  const [game, setGame] = useState<GameType>('ets2');

  useEffect(() => setTitle('Карта онлайна', 'Все водители платформы в реальном времени'), [setTitle]);

  const cities = game === 'ets2' ? ETS2_CITIES : ATS_CITIES;

  // Fetch all online members
  const { data: members = [] } = useQuery<CompanyMember[]>({
    queryKey:  ['map-members', game],
    queryFn:   () => pb.collection('company_members').getFullList<CompanyMember>({
      filter: `status != "offline"`,
      expand: 'user,company',
    }),
    refetchInterval: 15_000,
  });

  // Filter by game
  const filtered = members.filter(m => {
    const g = m.expand?.company?.game;
    return !g || g === game || g === 'both';
  });

  const pins: DriverPin[] = filtered.flatMap(m => {
    const p = memberToPin(m);
    return p ? [p] : [];
  });

  useCityLayer(map, cities);
  useDriverLayer(map, pins);

  const handleMapReady = useCallback((m: Map) => setMap(m), []);

  const handleGameChange = (g: GameType) => {
    setGame(g);
    if (!map) return;
    const [center, zoom] = g === 'ets2' ? [ETS2_CENTER, ETS2_ZOOM] : [ATS_CENTER, ATS_ZOOM];
    map.flyTo({ center, zoom, duration: 800 });
  };

  return (
    <div style={{ display: 'flex', height: 'calc(100vh - 60px)', margin: '-24px', overflow: 'hidden' }}>
      {/* Map */}
      <div style={{ flex: 1, position: 'relative' }}>
        <GameMap
          center={ETS2_CENTER}
          zoom={ETS2_ZOOM}
          onReady={handleMapReady}
          style={undefined}
        />

        {/* Top badge */}
        <div style={{ position: 'absolute', top: 12, left: 12, display: 'flex', alignItems: 'center', gap: 8, padding: '8px 14px', borderRadius: 'var(--radius-md)', background: 'rgba(10,15,26,0.85)', backdropFilter: 'blur(8px)', border: '1px solid rgba(255,255,255,0.08)' }}>
          <span style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--green-500)', boxShadow: '0 0 0 3px rgba(34,197,94,0.2)' }} />
          <span style={{ fontWeight: 700, fontSize: 13, color: '#fff' }}>Live</span>
          <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.45)', fontFamily: 'var(--font-mono)' }}>
            {filtered.length} водителей
          </span>
        </div>
      </div>

      {/* Sidebar */}
      <Sidebar members={filtered} game={game} onGame={handleGameChange} />
    </div>
  );
}
