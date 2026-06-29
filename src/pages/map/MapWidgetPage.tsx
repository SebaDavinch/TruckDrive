import { useCallback, useEffect, useState } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import type { Map } from 'maplibre-gl';
import { useQuery } from '@tanstack/react-query';
import GameMap, { ATS_CENTER, ATS_ZOOM, ETS2_CENTER, ETS2_ZOOM } from '../../components/map/GameMap';
import { useCityLayer } from '../../components/map/useCityLayer';
import { useDriverLayer, type DriverPin } from '../../components/map/useDriverLayer';
import { ETS2_CITIES, ATS_CITIES, findCity } from '../../lib/map/cities';
import type { GameType } from '../../lib/map/cities';
import { pb } from '../../lib/pb';
import type { CompanyMember, Company } from '../../types';

// ── Widget page — rendered in an iframe ──────────────────────────────────────
// URL: /map/widget/:slug?game=ets2&theme=dark

function memberToPin(m: CompanyMember): DriverPin | null {
  const cityName: string = (m as any).current_city ?? '';
  const city = cityName ? findCity(cityName) : null;
  if (!city) return null;
  const jitter = () => (Math.random() - 0.5) * 0.12;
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

export default function MapWidgetPage() {
  const { slug }          = useParams<{ slug: string }>();
  const [params]          = useSearchParams();
  const game              = (params.get('game') ?? 'ets2') as GameType;

  const [map, setMap]     = useState<Map | null>(null);
  const [company, setCo]  = useState<Company | null>(null);

  const cities = game === 'ets2' ? ETS2_CITIES : ATS_CITIES;
  const center = game === 'ets2' ? ETS2_CENTER  : ATS_CENTER;
  const zoom   = game === 'ets2' ? ETS2_ZOOM    : ATS_ZOOM;

  // Fetch company by slug
  useEffect(() => {
    if (!slug) return;
    pb.collection('companies').getFirstListItem<Company>(`slug="${slug}"`)
      .then(setCo)
      .catch(() => {});
  }, [slug]);

  // Fetch online members of this company
  const { data: members = [] } = useQuery<CompanyMember[]>({
    queryKey:  ['widget-members', company?.id],
    queryFn:   () => pb.collection('company_members').getFullList<CompanyMember>({
      filter: `company="${company!.id}" && status != "offline"`,
      expand: 'user,company',
    }),
    enabled:         !!company?.id,
    refetchInterval: 10_000,
  });

  const pins: DriverPin[] = members.flatMap(m => {
    const p = memberToPin(m);
    return p ? [p] : [];
  });

  useCityLayer(map, cities);
  useDriverLayer(map, pins);

  const handleMapReady = useCallback((m: Map) => setMap(m), []);

  const driving = members.filter(m => m.status === 'driving').length;
  const online  = members.filter(m => m.status !== 'offline').length;

  return (
    <div style={{ width: '100vw', height: '100vh', display: 'flex', flexDirection: 'column', background: '#0a0f1a', fontFamily: 'var(--font-sans, system-ui, sans-serif)' }}>
      {/* Top bar */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '0 14px', height: 44, background: 'rgba(10,15,26,0.92)', borderBottom: '1px solid rgba(255,255,255,0.06)', flexShrink: 0 }}>
        {company?.logo && (
          <img src={pb.files.getURL(company, company.logo)} alt="" style={{ width: 28, height: 28, borderRadius: 6, objectFit: 'cover' }} />
        )}
        <span style={{ fontWeight: 700, fontSize: 13, color: '#fff', flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
          {company?.name ?? slug}
        </span>
        <div style={{ display: 'flex', gap: 12, flexShrink: 0 }}>
          <Chip color="var(--orange-500)" count={driving} label="в рейсе" />
          <Chip color="var(--green-500)"  count={online}  label="онлайн" />
        </div>
        <span style={{ fontSize: 10, color: 'rgba(255,255,255,0.25)', fontFamily: 'monospace', flexShrink: 0 }}>{game.toUpperCase()}</span>
      </div>

      {/* Map */}
      <div style={{ flex: 1 }}>
        <GameMap center={center} zoom={zoom} onReady={handleMapReady} />
      </div>

      {/* Footer */}
      <div style={{ height: 24, display: 'flex', alignItems: 'center', justifyContent: 'flex-end', padding: '0 10px', background: 'rgba(10,15,26,0.85)', borderTop: '1px solid rgba(255,255,255,0.04)' }}>
        <span style={{ fontSize: 10, color: 'rgba(255,255,255,0.18)' }}>powered by DriveManager</span>
      </div>
    </div>
  );
}

function Chip({ color, count, label }: { color: string; count: number; label: string }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
      <span style={{ width: 7, height: 7, borderRadius: '50%', background: color }} />
      <span style={{ fontFamily: 'monospace', fontWeight: 700, fontSize: 13, color: '#fff' }}>{count}</span>
      <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.45)' }}>{label}</span>
    </div>
  );
}
