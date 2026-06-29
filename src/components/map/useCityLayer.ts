import { useEffect } from 'react';
import type { Map, GeoJSONSource } from 'maplibre-gl';
import type { FeatureCollection, Point } from 'geojson';
import type { CityDef } from '../../lib/map/cities';

export function useCityLayer(map: Map | null, cities: CityDef[]) {
  useEffect(() => {
    if (!map) return;

    const SRC = 'dm-cities';

    const geojson: FeatureCollection<Point> = {
      type: 'FeatureCollection',
      features: cities.map(c => ({
        type: 'Feature',
        geometry: { type: 'Point', coordinates: [c.lng, c.lat] },
        properties: { name: c.name, dlc: c.dlc ?? null },
      })),
    };

    const existing = map.getSource(SRC) as GeoJSONSource | undefined;
    if (existing) { existing.setData(geojson); return; }

    map.addSource(SRC, { type: 'geojson', data: geojson });

    map.addLayer({
      id: 'dm-city-dots',
      type: 'circle',
      source: SRC,
      paint: {
        'circle-radius':       ['interpolate', ['linear'], ['zoom'], 3, 2, 7, 4, 10, 6],
        'circle-color':        'rgba(255,255,255,0.18)',
        'circle-stroke-width': 1,
        'circle-stroke-color': 'rgba(255,255,255,0.35)',
      },
    });

    map.addLayer({
      id: 'dm-city-labels',
      type: 'symbol',
      source: SRC,
      minzoom: 5,
      layout: {
        'text-field':  ['get', 'name'],
        'text-size':   11,
        'text-offset': [0, 1.2],
        'text-anchor': 'top',
        'text-font':   ['Noto Sans Regular'],
      },
      paint: {
        'text-color':      'rgba(255,255,255,0.55)',
        'text-halo-color': '#0a0f1a',
        'text-halo-width': 1,
      },
    });

    return () => {
      if (map.getLayer('dm-city-dots'))   map.removeLayer('dm-city-dots');
      if (map.getLayer('dm-city-labels')) map.removeLayer('dm-city-labels');
      if (map.getSource(SRC))             map.removeSource(SRC);
    };
  }, [map, cities]);
}
