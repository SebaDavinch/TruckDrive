export type GameType = 'ets2' | 'ats';

export interface CityDef {
  id:      string;
  name:    string;
  lat:     number;
  lng:     number;
  country: string;
  game:    GameType;
  dlc?:    string;
}

// ── ETS2 Cities ───────────────────────────────────────────────────────────────

export const ETS2_CITIES: CityDef[] = [
  // Base game — Western/Central Europe
  { id: 'calais',      name: 'Calais',       lat: 50.95,  lng:   1.85, country: 'fr', game: 'ets2' },
  { id: 'paris',       name: 'Paris',        lat: 48.85,  lng:   2.35, country: 'fr', game: 'ets2' },
  { id: 'lyon',        name: 'Lyon',         lat: 45.75,  lng:   4.83, country: 'fr', game: 'ets2' },
  { id: 'strasbourg',  name: 'Strasbourg',   lat: 48.57,  lng:   7.75, country: 'fr', game: 'ets2' },
  { id: 'brussels',    name: 'Brussels',     lat: 50.85,  lng:   4.35, country: 'be', game: 'ets2' },
  { id: 'amsterdam',   name: 'Amsterdam',    lat: 52.37,  lng:   4.90, country: 'nl', game: 'ets2' },
  { id: 'rotterdam',   name: 'Rotterdam',    lat: 51.92,  lng:   4.48, country: 'nl', game: 'ets2' },
  { id: 'hamburg',     name: 'Hamburg',      lat: 53.55,  lng:  10.00, country: 'de', game: 'ets2' },
  { id: 'dortmund',    name: 'Dortmund',     lat: 51.51,  lng:   7.47, country: 'de', game: 'ets2' },
  { id: 'berlin',      name: 'Berlin',       lat: 52.52,  lng:  13.41, country: 'de', game: 'ets2' },
  { id: 'frankfurt',   name: 'Frankfurt',    lat: 50.11,  lng:   8.68, country: 'de', game: 'ets2' },
  { id: 'munich',      name: 'Munich',       lat: 48.14,  lng:  11.58, country: 'de', game: 'ets2' },
  { id: 'nuremberg',   name: 'Nuremberg',    lat: 49.45,  lng:  11.08, country: 'de', game: 'ets2' },
  { id: 'stuttgart',   name: 'Stuttgart',    lat: 48.78,  lng:   9.18, country: 'de', game: 'ets2' },
  { id: 'cologne',     name: 'Cologne',      lat: 50.94,  lng:   6.96, country: 'de', game: 'ets2' },
  { id: 'zurich',      name: 'Zurich',       lat: 47.38,  lng:   8.54, country: 'ch', game: 'ets2' },
  { id: 'bern',        name: 'Bern',         lat: 46.95,  lng:   7.45, country: 'ch', game: 'ets2' },
  { id: 'vienna',      name: 'Vienna',       lat: 48.21,  lng:  16.37, country: 'at', game: 'ets2' },
  { id: 'graz',        name: 'Graz',         lat: 47.07,  lng:  15.44, country: 'at', game: 'ets2' },
  { id: 'innsbruck',   name: 'Innsbruck',    lat: 47.27,  lng:  11.40, country: 'at', game: 'ets2' },
  { id: 'prague',      name: 'Prague',       lat: 50.08,  lng:  14.43, country: 'cz', game: 'ets2', dlc: 'Going East!' },
  { id: 'brno',        name: 'Brno',         lat: 49.20,  lng:  16.61, country: 'cz', game: 'ets2', dlc: 'Going East!' },
  { id: 'bratislava',  name: 'Bratislava',   lat: 48.15,  lng:  17.11, country: 'sk', game: 'ets2', dlc: 'Going East!' },
  { id: 'budapest',    name: 'Budapest',     lat: 47.50,  lng:  19.04, country: 'hu', game: 'ets2', dlc: 'Going East!' },
  { id: 'warsaw',      name: 'Warsaw',       lat: 52.23,  lng:  21.01, country: 'pl', game: 'ets2', dlc: 'Going East!' },
  { id: 'krakow',      name: 'Krakow',       lat: 50.06,  lng:  19.94, country: 'pl', game: 'ets2', dlc: 'Going East!' },
  { id: 'wroclaw',     name: 'Wroclaw',      lat: 51.11,  lng:  17.04, country: 'pl', game: 'ets2', dlc: 'Going East!' },
  { id: 'poznan',      name: 'Poznan',       lat: 52.41,  lng:  16.93, country: 'pl', game: 'ets2', dlc: 'Going East!' },
  // Scandinavia DLC
  { id: 'oslo',        name: 'Oslo',         lat: 59.91,  lng:  10.75, country: 'no', game: 'ets2', dlc: 'Scandinavia' },
  { id: 'bergen',      name: 'Bergen',       lat: 60.39,  lng:   5.32, country: 'no', game: 'ets2', dlc: 'Scandinavia' },
  { id: 'stockholm',   name: 'Stockholm',    lat: 59.33,  lng:  18.07, country: 'se', game: 'ets2', dlc: 'Scandinavia' },
  { id: 'gothenburg',  name: 'Gothenburg',   lat: 57.71,  lng:  11.97, country: 'se', game: 'ets2', dlc: 'Scandinavia' },
  { id: 'malmo',       name: 'Malmö',        lat: 55.60,  lng:  13.00, country: 'se', game: 'ets2', dlc: 'Scandinavia' },
  { id: 'copenhagen',  name: 'Copenhagen',   lat: 55.68,  lng:  12.57, country: 'dk', game: 'ets2', dlc: 'Scandinavia' },
  // Vive la France DLC
  { id: 'marseille',   name: 'Marseille',    lat: 43.30,  lng:   5.37, country: 'fr', game: 'ets2', dlc: 'Vive la France!' },
  { id: 'bordeaux',    name: 'Bordeaux',     lat: 44.84,  lng:  -0.58, country: 'fr', game: 'ets2', dlc: 'Vive la France!' },
  { id: 'toulouse',    name: 'Toulouse',     lat: 43.60,  lng:   1.44, country: 'fr', game: 'ets2', dlc: 'Vive la France!' },
  { id: 'nantes',      name: 'Nantes',       lat: 47.22,  lng:  -1.55, country: 'fr', game: 'ets2', dlc: 'Vive la France!' },
  { id: 'lille',       name: 'Lille',        lat: 50.63,  lng:   3.06, country: 'fr', game: 'ets2', dlc: 'Vive la France!' },
  // Italia DLC
  { id: 'milan',       name: 'Milan',        lat: 45.46,  lng:   9.19, country: 'it', game: 'ets2', dlc: 'Italia' },
  { id: 'venice',      name: 'Venice',       lat: 45.44,  lng:  12.33, country: 'it', game: 'ets2', dlc: 'Italia' },
  { id: 'bologna',     name: 'Bologna',      lat: 44.49,  lng:  11.34, country: 'it', game: 'ets2', dlc: 'Italia' },
  { id: 'florence',    name: 'Florence',     lat: 43.77,  lng:  11.25, country: 'it', game: 'ets2', dlc: 'Italia' },
  { id: 'rome',        name: 'Rome',         lat: 41.90,  lng:  12.50, country: 'it', game: 'ets2', dlc: 'Italia' },
  { id: 'naples',      name: 'Naples',       lat: 40.84,  lng:  14.25, country: 'it', game: 'ets2', dlc: 'Italia' },
  { id: 'palermo',     name: 'Palermo',      lat: 38.12,  lng:  13.36, country: 'it', game: 'ets2', dlc: 'Italia' },
  // Beyond the Baltic Sea DLC
  { id: 'helsinki',    name: 'Helsinki',     lat: 60.17,  lng:  24.94, country: 'fi', game: 'ets2', dlc: 'Beyond the Baltic Sea' },
  { id: 'tampere',     name: 'Tampere',      lat: 61.50,  lng:  23.77, country: 'fi', game: 'ets2', dlc: 'Beyond the Baltic Sea' },
  { id: 'turku',       name: 'Turku',        lat: 60.45,  lng:  22.27, country: 'fi', game: 'ets2', dlc: 'Beyond the Baltic Sea' },
  { id: 'tallinn',     name: 'Tallinn',      lat: 59.44,  lng:  24.75, country: 'ee', game: 'ets2', dlc: 'Beyond the Baltic Sea' },
  { id: 'riga',        name: 'Riga',         lat: 56.95,  lng:  24.11, country: 'lv', game: 'ets2', dlc: 'Beyond the Baltic Sea' },
  { id: 'vilnius',     name: 'Vilnius',      lat: 54.69,  lng:  25.28, country: 'lt', game: 'ets2', dlc: 'Beyond the Baltic Sea' },
  { id: 'gdansk',      name: 'Gdansk',       lat: 54.35,  lng:  18.65, country: 'pl', game: 'ets2', dlc: 'Beyond the Baltic Sea' },
  { id: 'kaliningrad', name: 'Kaliningrad',  lat: 54.71,  lng:  20.51, country: 'ru', game: 'ets2', dlc: 'Beyond the Baltic Sea' },
  { id: 'minsk',       name: 'Minsk',        lat: 53.90,  lng:  27.57, country: 'by', game: 'ets2', dlc: 'Beyond the Baltic Sea' },
  { id: 'kyiv',        name: 'Kyiv',         lat: 50.45,  lng:  30.52, country: 'ua', game: 'ets2', dlc: 'Beyond the Baltic Sea' },
  // Road to the Black Sea DLC
  { id: 'bucharest',   name: 'Bucharest',    lat: 44.43,  lng:  26.10, country: 'ro', game: 'ets2', dlc: 'Road to the Black Sea' },
  { id: 'constanta',   name: 'Constanta',    lat: 44.18,  lng:  28.65, country: 'ro', game: 'ets2', dlc: 'Road to the Black Sea' },
  { id: 'sofia',       name: 'Sofia',        lat: 42.70,  lng:  23.32, country: 'bg', game: 'ets2', dlc: 'Road to the Black Sea' },
  { id: 'varna',       name: 'Varna',        lat: 43.21,  lng:  27.91, country: 'bg', game: 'ets2', dlc: 'Road to the Black Sea' },
  { id: 'istanbul',    name: 'Istanbul',     lat: 41.01,  lng:  28.96, country: 'tr', game: 'ets2', dlc: 'Road to the Black Sea' },
  { id: 'ankara',      name: 'Ankara',       lat: 39.93,  lng:  32.86, country: 'tr', game: 'ets2', dlc: 'Road to the Black Sea' },
  // Iberia DLC
  { id: 'madrid',      name: 'Madrid',       lat: 40.42,  lng:  -3.70, country: 'es', game: 'ets2', dlc: 'Iberia' },
  { id: 'barcelona',   name: 'Barcelona',    lat: 41.39,  lng:   2.17, country: 'es', game: 'ets2', dlc: 'Iberia' },
  { id: 'bilbao',      name: 'Bilbao',       lat: 43.26,  lng:  -2.93, country: 'es', game: 'ets2', dlc: 'Iberia' },
  { id: 'seville',     name: 'Seville',      lat: 37.39,  lng:  -5.99, country: 'es', game: 'ets2', dlc: 'Iberia' },
  { id: 'valencia',    name: 'Valencia',     lat: 39.47,  lng:  -0.37, country: 'es', game: 'ets2', dlc: 'Iberia' },
  { id: 'lisbon',      name: 'Lisbon',       lat: 38.72,  lng:  -9.14, country: 'pt', game: 'ets2', dlc: 'Iberia' },
  { id: 'porto',       name: 'Porto',        lat: 41.16,  lng:  -8.63, country: 'pt', game: 'ets2', dlc: 'Iberia' },
  // West Balkans DLC
  { id: 'zagreb',      name: 'Zagreb',       lat: 45.81,  lng:  15.98, country: 'hr', game: 'ets2', dlc: 'West Balkans' },
  { id: 'belgrade',    name: 'Belgrade',     lat: 44.80,  lng:  20.46, country: 'rs', game: 'ets2', dlc: 'West Balkans' },
  { id: 'sarajevo',    name: 'Sarajevo',     lat: 43.85,  lng:  18.38, country: 'ba', game: 'ets2', dlc: 'West Balkans' },
  { id: 'ljubljana',   name: 'Ljubljana',    lat: 46.05,  lng:  14.51, country: 'si', game: 'ets2', dlc: 'West Balkans' },
  // Greece DLC
  { id: 'athens',      name: 'Athens',       lat: 37.98,  lng:  23.73, country: 'gr', game: 'ets2', dlc: 'Greece' },
  { id: 'thessaloniki',name: 'Thessaloniki', lat: 40.64,  lng:  22.94, country: 'gr', game: 'ets2', dlc: 'Greece' },
];

// ── ATS Cities ─────────────────────────────────────────────────────────────────

export const ATS_CITIES: CityDef[] = [
  // California (base)
  { id: 'los_angeles',    name: 'Los Angeles',    lat: 34.05, lng: -118.24, country: 'us', game: 'ats' },
  { id: 'san_francisco',  name: 'San Francisco',  lat: 37.77, lng: -122.42, country: 'us', game: 'ats' },
  { id: 'sacramento',     name: 'Sacramento',     lat: 38.58, lng: -121.49, country: 'us', game: 'ats' },
  { id: 'fresno',         name: 'Fresno',         lat: 36.75, lng: -119.77, country: 'us', game: 'ats' },
  { id: 'bakersfield',    name: 'Bakersfield',    lat: 35.37, lng: -119.02, country: 'us', game: 'ats' },
  { id: 'san_diego',      name: 'San Diego',      lat: 32.72, lng: -117.16, country: 'us', game: 'ats' },
  // Nevada (base)
  { id: 'las_vegas',      name: 'Las Vegas',      lat: 36.17, lng: -115.14, country: 'us', game: 'ats' },
  { id: 'reno',           name: 'Reno',           lat: 39.53, lng: -119.81, country: 'us', game: 'ats' },
  { id: 'elko',           name: 'Elko',           lat: 40.83, lng: -115.76, country: 'us', game: 'ats' },
  // Arizona DLC
  { id: 'phoenix',        name: 'Phoenix',        lat: 33.45, lng: -112.07, country: 'us', game: 'ats', dlc: 'Arizona' },
  { id: 'tucson',         name: 'Tucson',         lat: 32.22, lng: -110.97, country: 'us', game: 'ats', dlc: 'Arizona' },
  { id: 'flagstaff',      name: 'Flagstaff',      lat: 35.20, lng: -111.65, country: 'us', game: 'ats', dlc: 'Arizona' },
  // New Mexico DLC
  { id: 'albuquerque',    name: 'Albuquerque',    lat: 35.08, lng: -106.65, country: 'us', game: 'ats', dlc: 'New Mexico' },
  { id: 'santa_fe',       name: 'Santa Fe',       lat: 35.69, lng: -105.94, country: 'us', game: 'ats', dlc: 'New Mexico' },
  { id: 'el_paso',        name: 'El Paso',        lat: 31.76, lng: -106.49, country: 'us', game: 'ats', dlc: 'New Mexico' },
  // Oregon DLC
  { id: 'portland',       name: 'Portland',       lat: 45.52, lng: -122.68, country: 'us', game: 'ats', dlc: 'Oregon' },
  { id: 'eugene',         name: 'Eugene',         lat: 44.05, lng: -123.09, country: 'us', game: 'ats', dlc: 'Oregon' },
  { id: 'bend',           name: 'Bend',           lat: 44.06, lng: -121.31, country: 'us', game: 'ats', dlc: 'Oregon' },
  // Washington DLC
  { id: 'seattle',        name: 'Seattle',        lat: 47.61, lng: -122.33, country: 'us', game: 'ats', dlc: 'Washington' },
  { id: 'spokane',        name: 'Spokane',        lat: 47.66, lng: -117.43, country: 'us', game: 'ats', dlc: 'Washington' },
  { id: 'olympia',        name: 'Olympia',        lat: 47.04, lng: -122.90, country: 'us', game: 'ats', dlc: 'Washington' },
  // Utah DLC
  { id: 'salt_lake_city', name: 'Salt Lake City', lat: 40.76, lng: -111.89, country: 'us', game: 'ats', dlc: 'Utah' },
  { id: 'provo',          name: 'Provo',          lat: 40.23, lng: -111.66, country: 'us', game: 'ats', dlc: 'Utah' },
  { id: 'st_george',      name: 'St. George',     lat: 37.10, lng: -113.58, country: 'us', game: 'ats', dlc: 'Utah' },
  // Colorado DLC
  { id: 'denver',         name: 'Denver',         lat: 39.74, lng: -104.98, country: 'us', game: 'ats', dlc: 'Colorado' },
  { id: 'colorado_springs', name: 'Colorado Springs', lat: 38.83, lng: -104.82, country: 'us', game: 'ats', dlc: 'Colorado' },
  { id: 'grand_junction', name: 'Grand Junction', lat: 39.06, lng: -108.55, country: 'us', game: 'ats', dlc: 'Colorado' },
  // Idaho DLC
  { id: 'boise',          name: 'Boise',          lat: 43.62, lng: -116.20, country: 'us', game: 'ats', dlc: 'Idaho' },
  { id: 'twin_falls',     name: 'Twin Falls',     lat: 42.56, lng: -114.46, country: 'us', game: 'ats', dlc: 'Idaho' },
  { id: 'pocatello',      name: 'Pocatello',      lat: 42.87, lng: -112.45, country: 'us', game: 'ats', dlc: 'Idaho' },
  // Texas DLC
  { id: 'houston',        name: 'Houston',        lat: 29.76, lng: -95.37,  country: 'us', game: 'ats', dlc: 'Texas' },
  { id: 'dallas',         name: 'Dallas',         lat: 32.78, lng: -96.80,  country: 'us', game: 'ats', dlc: 'Texas' },
  { id: 'san_antonio',    name: 'San Antonio',    lat: 29.42, lng: -98.49,  country: 'us', game: 'ats', dlc: 'Texas' },
  { id: 'austin',         name: 'Austin',         lat: 30.27, lng: -97.74,  country: 'us', game: 'ats', dlc: 'Texas' },
  { id: 'lubbock',        name: 'Lubbock',        lat: 33.57, lng: -101.85, country: 'us', game: 'ats', dlc: 'Texas' },
  // Montana DLC
  { id: 'billings',       name: 'Billings',       lat: 45.78, lng: -108.50, country: 'us', game: 'ats', dlc: 'Montana' },
  { id: 'great_falls',    name: 'Great Falls',    lat: 47.50, lng: -111.30, country: 'us', game: 'ats', dlc: 'Montana' },
  { id: 'missoula',       name: 'Missoula',       lat: 46.87, lng: -114.02, country: 'us', game: 'ats', dlc: 'Montana' },
  // Wyoming DLC
  { id: 'cheyenne',       name: 'Cheyenne',       lat: 41.14, lng: -104.82, country: 'us', game: 'ats', dlc: 'Wyoming' },
  { id: 'casper',         name: 'Casper',         lat: 42.87, lng: -106.33, country: 'us', game: 'ats', dlc: 'Wyoming' },
];

// ── Lookup helpers ─────────────────────────────────────────────────────────────

export const ALL_CITIES = [...ETS2_CITIES, ...ATS_CITIES];

const cityIndex = new Map<string, CityDef>(
  ALL_CITIES.flatMap(c => [
    [c.id,                            c],
    [c.name.toLowerCase(),            c],
    [c.name.toLowerCase().replace(/\s+/g, '_'), c],
  ])
);

export function findCity(nameOrId: string): CityDef | undefined {
  return cityIndex.get(nameOrId.toLowerCase()) ??
         cityIndex.get(nameOrId.toLowerCase().replace(/\s+/g, '_'));
}

/** Haversine distance in km */
export function cityDistance(a: CityDef, b: CityDef): number {
  const R = 6371;
  const dLat = (b.lat - a.lat) * Math.PI / 180;
  const dLng = (b.lng - a.lng) * Math.PI / 180;
  const sinLat = Math.sin(dLat / 2);
  const sinLng = Math.sin(dLng / 2);
  const chord = sinLat * sinLat + Math.cos(a.lat * Math.PI / 180) * Math.cos(b.lat * Math.PI / 180) * sinLng * sinLng;
  return Math.round(R * 2 * Math.atan2(Math.sqrt(chord), Math.sqrt(1 - chord)));
}

/** Required DLCs for a route (deduped) */
export function routeDlcs(from: CityDef, to: CityDef): string[] {
  const dlcs = new Set<string>();
  if (from.dlc) dlcs.add(from.dlc);
  if (to.dlc)   dlcs.add(to.dlc);
  return [...dlcs];
}

/** Estimated drive time in minutes (avg 80 km/h in ETS2, 75 mph ~120 km/h in ATS) */
export function driveMinutes(km: number, game: GameType): number {
  const speed = game === 'ats' ? 110 : 80;
  return Math.round((km / speed) * 60);
}

export function formatDuration(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return h > 0 ? `${h}ч ${m}м` : `${m}м`;
}
