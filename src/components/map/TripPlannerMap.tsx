import { useCallback, useState } from 'react';
import type { Map } from 'maplibre-gl';
import GameMap, { ATS_CENTER, ATS_ZOOM, ETS2_CENTER, ETS2_ZOOM } from './GameMap';
import { useCityLayer } from './useCityLayer';
import { useRouteLayer } from './useRouteLayer';
import { ETS2_CITIES, ATS_CITIES, findCity, cityDistance, routeDlcs, driveMinutes, formatDuration, type CityDef } from '../../lib/map/cities';
import type { GameType } from '../../lib/map/cities';

// ── Props ─────────────────────────────────────────────────────────────────────

interface Props {
  /** Pre-fill cities (e.g. from a job contract) */
  fromCity?: string;
  toCity?:   string;
  game?:     GameType;
  /** Called when user changes the route */
  onChange?: (route: RouteResult | null) => void;
  /** Show city selector controls */
  interactive?: boolean;
  /** Height of the map container */
  height?: number | string;
}

export interface RouteResult {
  from:     CityDef;
  to:       CityDef;
  km:       number;
  minutes:  number;
  dlcs:     string[];
}

// ── CityCombobox ──────────────────────────────────────────────────────────────

function CityCombobox({ label, value, onChange, options, placeholder }: {
  label:       string;
  value:       CityDef | null;
  onChange:    (c: CityDef | null) => void;
  options:     CityDef[];
  placeholder: string;
}) {
  const [q, setQ] = useState('');
  const [open, setOpen] = useState(false);

  const filtered = q.length < 1 ? [] : options.filter(c =>
    c.name.toLowerCase().includes(q.toLowerCase())
  ).slice(0, 8);

  const select = (c: CityDef) => {
    onChange(c);
    setQ('');
    setOpen(false);
  };

  return (
    <div style={{ position: 'relative', flex: 1 }}>
      <label style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.05em', textTransform: 'uppercase', color: 'var(--text-faint)', display: 'block', marginBottom: 4 }}>
        {label}
      </label>
      <div
        style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '0 10px', height: 38, borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)', background: 'var(--ink-50)', cursor: 'text' }}
        onClick={() => setOpen(true)}
      >
        {!open && value ? (
          <span style={{ flex: 1, fontSize: 14, fontWeight: 600, color: 'var(--text-strong)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            {value.name}
          </span>
        ) : (
          <input
            autoFocus={open}
            value={q}
            onChange={e => { setQ(e.target.value); setOpen(true); }}
            onBlur={() => setTimeout(() => setOpen(false), 150)}
            placeholder={value ? value.name : placeholder}
            style={{ flex: 1, background: 'transparent', border: 'none', outline: 'none', fontSize: 14, color: 'var(--text-strong)', fontFamily: 'var(--font-sans)' }}
          />
        )}
        {value && (
          <button
            type="button"
            onClick={e => { e.stopPropagation(); onChange(null); setQ(''); }}
            style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-faint)', padding: 2, lineHeight: 1 }}
          >
            ×
          </button>
        )}
      </div>
      {open && filtered.length > 0 && (
        <div style={{ position: 'absolute', top: 'calc(100% + 4px)', left: 0, right: 0, background: 'var(--surface-card)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-lg)', zIndex: 100, overflow: 'hidden' }}>
          {filtered.map(c => (
            <button
              key={c.id}
              type="button"
              onMouseDown={() => select(c)}
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', padding: '9px 12px', background: 'transparent', border: 'none', borderBottom: '1px solid var(--border-subtle)', cursor: 'pointer', textAlign: 'left', fontFamily: 'var(--font-sans)' }}
            >
              <span style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--text-strong)' }}>{c.name}</span>
              {c.dlc && <span style={{ fontSize: 10, color: 'var(--text-faint)', background: 'var(--ink-100)', padding: '1px 6px', borderRadius: 4 }}>{c.dlc}</span>}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

// ── Route stats bar ───────────────────────────────────────────────────────────

function RouteStats({ from, to, game }: { from: CityDef; to: CityDef; game: GameType }) {
  const km   = cityDistance(from, to);
  const mins = driveMinutes(km, game);
  const dlcs = routeDlcs(from, to);

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 20, padding: '10px 14px', background: 'var(--ink-900)', borderTop: '1px solid var(--border-subtle)' }}>
      <StatChip icon="📍" label={`${km.toLocaleString('ru')} км`} />
      <StatChip icon="⏱" label={formatDuration(mins)} />
      {dlcs.length > 0 && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <span style={{ fontSize: 12, color: 'var(--text-faint)' }}>DLC:</span>
          {dlcs.map(d => (
            <span key={d} style={{ fontSize: 11, padding: '2px 7px', borderRadius: 4, background: 'var(--amber-900)', color: 'var(--amber-300)', border: '1px solid var(--amber-700)' }}>{d}</span>
          ))}
        </div>
      )}
      <div style={{ marginLeft: 'auto', fontSize: 11, color: 'var(--text-faint)', fontFamily: 'var(--font-mono)' }}>
        {game.toUpperCase()}
      </div>
    </div>
  );
}

function StatChip({ icon, label }: { icon: string; label: string }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
      <span style={{ fontSize: 13 }}>{icon}</span>
      <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: 14, color: 'var(--text-strong)' }}>{label}</span>
    </div>
  );
}

// ── Main component ────────────────────────────────────────────────────────────

export default function TripPlannerMap({
  fromCity,
  toCity,
  game = 'ets2',
  onChange,
  interactive = true,
  height = 320,
}: Props) {
  const [map, setMap] = useState<Map | null>(null);

  const cities = game === 'ets2' ? ETS2_CITIES : ATS_CITIES;
  const center = game === 'ets2' ? ETS2_CENTER  : ATS_CENTER;
  const zoom   = game === 'ets2' ? ETS2_ZOOM    : ATS_ZOOM;

  const [from, setFrom] = useState<CityDef | null>(() => fromCity ? (findCity(fromCity) ?? null) : null);
  const [to,   setTo]   = useState<CityDef | null>(() => toCity   ? (findCity(toCity)   ?? null) : null);

  useCityLayer(map, cities);
  useRouteLayer(map, { from, to });

  const handleFrom = useCallback((c: CityDef | null) => {
    setFrom(c);
    if (c && to) onChange?.({ from: c, to, km: cityDistance(c, to), minutes: driveMinutes(cityDistance(c, to), game), dlcs: routeDlcs(c, to) });
    else onChange?.(null);
  }, [to, game, onChange]);

  const handleTo = useCallback((c: CityDef | null) => {
    setTo(c);
    if (from && c) onChange?.({ from, to: c, km: cityDistance(from, c), minutes: driveMinutes(cityDistance(from, c), game), dlcs: routeDlcs(from, c) });
    else onChange?.(null);
  }, [from, game, onChange]);

  const handleMapReady = useCallback((m: Map) => setMap(m), []);

  return (
    <div style={{ borderRadius: 'var(--radius-lg)', overflow: 'hidden', border: '1px solid var(--border-subtle)', background: '#0a0f1a', display: 'flex', flexDirection: 'column' }}>
      {/* Controls */}
      {interactive && (
        <div style={{ display: 'flex', gap: 10, padding: '12px 14px', background: 'var(--surface-card)', borderBottom: '1px solid var(--border-subtle)', alignItems: 'flex-end' }}>
          <CityCombobox
            label="Откуда"
            value={from}
            onChange={handleFrom}
            options={cities}
            placeholder="Выберите город…"
          />
          <div style={{ paddingBottom: 6, color: 'var(--text-faint)', flexShrink: 0 }}>→</div>
          <CityCombobox
            label="Куда"
            value={to}
            onChange={handleTo}
            options={cities}
            placeholder="Выберите город…"
          />
        </div>
      )}

      {/* Map */}
      <div style={{ height }}>
        <GameMap center={center} zoom={zoom} onReady={handleMapReady} />
      </div>

      {/* Route info bar */}
      {from && to && <RouteStats from={from} to={to} game={game} />}
    </div>
  );
}
