import { useEffect } from 'react';
import type { Map, GeoJSONSource } from 'maplibre-gl';
import type { FeatureCollection, LineString, Point } from 'geojson';
import type { CityDef } from '../../lib/map/cities';

interface RouteLayerOptions {
  from: CityDef | null;
  to:   CityDef | null;
}

export function useRouteLayer(map: Map | null, { from, to }: RouteLayerOptions) {
  useEffect(() => {
    if (!map) return;

    const LINE_SRC  = 'dm-route-line';
    const PINS_SRC  = 'dm-route-pins';

    const hasRoute = !!(from && to);

    const lineGeo: FeatureCollection<LineString> = {
      type: 'FeatureCollection',
      features: hasRoute ? [{
        type: 'Feature',
        geometry: { type: 'LineString', coordinates: [[from!.lng, from!.lat], [to!.lng, to!.lat]] },
        properties: {},
      }] : [],
    };

    const pinsGeo: FeatureCollection<Point> = {
      type: 'FeatureCollection',
      features: hasRoute ? [
        { type: 'Feature', geometry: { type: 'Point', coordinates: [from!.lng, from!.lat] }, properties: { kind: 'from', label: from!.name } },
        { type: 'Feature', geometry: { type: 'Point', coordinates: [to!.lng, to!.lat] },     properties: { kind: 'to',   label: to!.name   } },
      ] : [],
    };

    const lineSrc = map.getSource(LINE_SRC) as GeoJSONSource | undefined;
    const pinsSrc = map.getSource(PINS_SRC) as GeoJSONSource | undefined;

    if (lineSrc) { lineSrc.setData(lineGeo); pinsSrc?.setData(pinsGeo); return; }

    map.addSource(LINE_SRC, { type: 'geojson', data: lineGeo });
    map.addSource(PINS_SRC, { type: 'geojson', data: pinsGeo });

    // Glow
    map.addLayer({
      id: 'dm-route-glow',
      type: 'line',
      source: LINE_SRC,
      paint: {
        'line-color':   'rgba(249,115,22,0.25)',
        'line-width':   12,
        'line-blur':    6,
      },
    });

    // Solid line
    map.addLayer({
      id: 'dm-route-line',
      type: 'line',
      source: LINE_SRC,
      paint: {
        'line-color':     '#f97316',
        'line-width':     2.5,
        'line-dasharray': [4, 6],
      },
    });

    // City pins
    map.addLayer({
      id: 'dm-route-pins',
      type: 'circle',
      source: PINS_SRC,
      paint: {
        'circle-radius':       9,
        'circle-color':        ['case', ['==', ['get', 'kind'], 'from'], '#22c55e', '#f97316'],
        'circle-stroke-width': 2.5,
        'circle-stroke-color': '#0a0f1a',
      },
    });

    return () => {
      ['dm-route-glow', 'dm-route-line', 'dm-route-pins'].forEach(id => {
        if (map.getLayer(id)) map.removeLayer(id);
      });
      if (map.getSource(LINE_SRC)) map.removeSource(LINE_SRC);
      if (map.getSource(PINS_SRC)) map.removeSource(PINS_SRC);
    };
  }, [map, from, to]);

  // Fit bounds when route changes
  useEffect(() => {
    if (!map || !from || !to) return;
    const pad = 80;
    map.fitBounds(
      [[Math.min(from.lng, to.lng), Math.min(from.lat, to.lat)],
       [Math.max(from.lng, to.lng), Math.max(from.lat, to.lat)]],
      { padding: pad, duration: 600, maxZoom: 8 }
    );
  }, [map, from, to]);
}
