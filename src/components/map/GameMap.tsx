import { useEffect, useRef, forwardRef, useImperativeHandle } from 'react';
import maplibregl, { type Map, type StyleSpecification } from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';

// ── Dark base style (CARTO dark — no API key needed) ─────────────────────────

export const DARK_STYLE: StyleSpecification = {
  version: 8,
  glyphs: 'https://demotiles.maplibre.org/font/{fontstack}/{range}.pbf',
  sources: {
    carto: {
      type: 'raster',
      tiles: [
        'https://a.basemaps.cartocdn.com/dark_nolabels/{z}/{x}/{y}@2x.png',
        'https://b.basemaps.cartocdn.com/dark_nolabels/{z}/{x}/{y}@2x.png',
        'https://c.basemaps.cartocdn.com/dark_nolabels/{z}/{x}/{y}@2x.png',
      ],
      tileSize: 256,
      attribution: '&copy; <a href="https://carto.com/">CARTO</a> &copy; <a href="https://openstreetmap.org/">OSM</a>',
      maxzoom: 19,
    },
  },
  layers: [
    { id: 'background', type: 'background', paint: { 'background-color': '#0a0f1a' } },
    { id: 'carto-tiles', type: 'raster', source: 'carto', paint: { 'raster-opacity': 0.55 } },
  ],
};

// ── Map bounds ────────────────────────────────────────────────────────────────

export const ETS2_CENTER: [number, number] = [15, 52];
export const ETS2_ZOOM = 4;
export const ATS_CENTER: [number, number] = [-110, 40];
export const ATS_ZOOM = 4.5;

// ── Component ─────────────────────────────────────────────────────────────────

export interface GameMapHandle {
  map: Map | null;
}

interface Props {
  center?: [number, number];
  zoom?: number;
  style?: string | StyleSpecification;
  className?: string;
  children?: React.ReactNode;
  onReady?: (map: Map) => void;
}

const GameMap = forwardRef<GameMapHandle, Props>(
  ({ center = ETS2_CENTER, zoom = ETS2_ZOOM, style = DARK_STYLE, className = '', onReady }, ref) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const mapRef       = useRef<Map | null>(null);

    useImperativeHandle(ref, () => ({ map: mapRef.current }));

    useEffect(() => {
      if (!containerRef.current || mapRef.current) return;

      const map = new maplibregl.Map({
        container:   containerRef.current,
        style,
        center,
        zoom,
        attributionControl: false,
        fadeDuration: 100,
      });

      map.addControl(new maplibregl.NavigationControl({ showCompass: false }), 'top-right');
      map.addControl(new maplibregl.AttributionControl({ compact: true }), 'bottom-right');

      map.on('load', () => {
        mapRef.current = map;
        onReady?.(map);
      });

      return () => {
        map.remove();
        mapRef.current = null;
      };
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return (
      <div
        ref={containerRef}
        className={className}
        style={{ width: '100%', height: '100%' }}
      />
    );
  }
);

GameMap.displayName = 'GameMap';
export default GameMap;
