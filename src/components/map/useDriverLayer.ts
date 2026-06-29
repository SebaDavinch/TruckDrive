import { useEffect } from 'react';
import type { Map, GeoJSONSource, MapMouseEvent } from 'maplibre-gl';
import maplibregl from 'maplibre-gl';
import type { FeatureCollection, Point } from 'geojson';

export interface DriverPin {
  id:          string;
  username:    string;
  companyName: string;
  companySlug: string;
  status:      'driving' | 'online' | 'idle';
  lat:         number;
  lng:         number;
}

export function useDriverLayer(map: Map | null, drivers: DriverPin[]) {
  useEffect(() => {
    if (!map) return;

    const SRC = 'dm-drivers';

    const geojson: FeatureCollection<Point> = {
      type: 'FeatureCollection',
      features: drivers.map(d => ({
        type: 'Feature',
        geometry: { type: 'Point', coordinates: [d.lng, d.lat] },
        properties: {
          id:          d.id,
          username:    d.username,
          companyName: d.companyName,
          companySlug: d.companySlug,
          status:      d.status,
        },
      })),
    };

    const existing = map.getSource(SRC) as GeoJSONSource | undefined;
    if (existing) { existing.setData(geojson); return; }

    map.addSource(SRC, { type: 'geojson', data: geojson });

    // Pulse ring (driving only)
    map.addLayer({
      id: 'dm-driver-pulse',
      type: 'circle',
      source: SRC,
      filter: ['==', ['get', 'status'], 'driving'],
      paint: {
        'circle-radius':       14,
        'circle-color':        'transparent',
        'circle-stroke-width': 2,
        'circle-stroke-color': 'rgba(249,115,22,0.4)',
        'circle-stroke-opacity': ['interpolate', ['linear'], ['zoom'], 3, 0.6, 8, 0.9],
      },
    });

    // Main dot
    map.addLayer({
      id: 'dm-driver-dot',
      type: 'circle',
      source: SRC,
      paint: {
        'circle-radius':       7,
        'circle-color': [
          'match', ['get', 'status'],
          'driving', '#f97316',
          'online',  '#22c55e',
          '#94a3b8',
        ],
        'circle-stroke-width': 2,
        'circle-stroke-color': '#0a0f1a',
      },
    });

    // Tooltip popup
    const popup = new maplibregl.Popup({ closeButton: false, closeOnClick: false, offset: 12, className: 'dm-map-popup' });

    const onEnter = (e: MapMouseEvent & { features?: maplibregl.MapGeoJSONFeature[] }) => {
      if (!e.features?.length) return;
      map.getCanvas().style.cursor = 'pointer';
      const f = e.features[0];
      const { username, companyName, status } = f.properties as Record<string, string>;
      const statusLabel = status === 'driving' ? '🚛 В рейсе' : '🟢 Онлайн';
      popup
        .setLngLat((f.geometry as Point).coordinates as [number, number])
        .setHTML(`
          <div style="font-family:var(--font-sans,sans-serif);min-width:140px">
            <div style="font-weight:700;font-size:13px;color:#fff;margin-bottom:2px">${username}</div>
            <div style="font-size:11px;color:rgba(255,255,255,0.55);margin-bottom:4px">${companyName}</div>
            <div style="font-size:11px;color:${status === 'driving' ? '#f97316' : '#22c55e'}">${statusLabel}</div>
          </div>
        `)
        .addTo(map);
    };

    const onLeave = () => {
      map.getCanvas().style.cursor = '';
      popup.remove();
    };

    map.on('mouseenter', 'dm-driver-dot', onEnter);
    map.on('mouseleave', 'dm-driver-dot', onLeave);

    return () => {
      map.off('mouseenter', 'dm-driver-dot', onEnter);
      map.off('mouseleave', 'dm-driver-dot', onLeave);
      popup.remove();
      ['dm-driver-pulse', 'dm-driver-dot'].forEach(id => {
        if (map.getLayer(id)) map.removeLayer(id);
      });
      if (map.getSource(SRC)) map.removeSource(SRC);
    };
  }, [map, drivers]);
}
