// Hand-kept numbers for the 2026 Wrapped in the year-in-review post
// (src/components/Wrapped2026.astro). Everything the content collections can
// answer, the component counts itself; this file holds what they can't.
//
// Flights come from a Flighty export (20 Dec 2026), reduced to totals and
// routes. Two holiday trips (Krabi in January, Málaga in July) are left out;
// the Dash0 offsite in Dubrovnik is in. Distances are great-circle.

export const EVENTS = {
  conferences: 20,
  meetups: 3,
  virtual: 3,
  organised: 1,
  countries: 12,
  continents: 3,
};

/** Where the events were, for the map. */
export const CITIES: { name: string; lat: number; lon: number }[] = [
  { name: 'London', lat: 51.51, lon: -0.13 },
  { name: 'Cologne', lat: 50.94, lon: 6.96 },
  { name: 'Aarhus', lat: 56.16, lon: 10.2 },
  { name: 'Amsterdam', lat: 52.37, lon: 4.9 },
  { name: 'Prague', lat: 50.08, lon: 14.44 },
  { name: 'Bucharest', lat: 44.43, lon: 26.1 },
  { name: 'Munich', lat: 48.14, lon: 11.58 },
  { name: 'Dublin', lat: 53.35, lon: -6.26 },
  { name: 'Hamburg', lat: 53.55, lon: 9.99 },
  { name: 'Copenhagen', lat: 55.68, lon: 12.57 },
  { name: 'Edinburgh', lat: 55.95, lon: -3.19 },
  { name: 'Warsaw', lat: 52.23, lon: 21.01 },
  { name: 'Malmö', lat: 55.61, lon: 13.0 },
  { name: 'Salt Lake City', lat: 40.76, lon: -111.89 },
  { name: 'Melbourne', lat: -37.81, lon: 144.96 },
  { name: 'Brisbane', lat: -27.47, lon: 153.03 },
  { name: 'Aix-en-Provence', lat: 43.53, lon: 5.45 },
];

export const AIRPORTS: Record<string, [number, number]> = {
  AAR: [56.3, 10.62], AMS: [52.31, 4.77], AUH: [24.43, 54.65], BLL: [55.74, 9.15],
  BNE: [-27.38, 153.12], BOS: [42.37, -71.01], CPH: [55.62, 12.66], DBV: [42.56, 18.27],
  DOH: [25.27, 51.61], DUB: [53.42, -6.27], DUS: [51.29, 6.77], EDI: [55.95, -3.37],
  FRA: [50.04, 8.56], LGW: [51.15, -0.19], LHR: [51.47, -0.45], MAD: [40.5, -3.57],
  MEL: [-37.67, 144.84], MRS: [43.44, 5.22], MUC: [48.35, 11.79], OTP: [44.57, 26.09],
  PRG: [50.1, 14.26], SLC: [40.79, -111.98], STN: [51.89, 0.24], WAW: [52.17, 20.97],
};

/** Every route flown at least once, either direction. */
export const ROUTES: [string, string][] = [
  ['AAR', 'STN'], ['AMS', 'BLL'], ['AMS', 'DBV'], ['AMS', 'DUB'], ['AMS', 'DUS'],
  ['AMS', 'EDI'], ['AMS', 'MRS'], ['AMS', 'MUC'], ['AMS', 'SLC'], ['AMS', 'WAW'],
  ['AUH', 'FRA'], ['AUH', 'MEL'], ['BLL', 'CPH'], ['BLL', 'FRA'], ['BLL', 'LGW'],
  ['BLL', 'LHR'], ['BLL', 'OTP'], ['BLL', 'WAW'], ['BNE', 'DOH'], ['BNE', 'MEL'],
  ['BOS', 'CPH'], ['BOS', 'SLC'], ['CPH', 'PRG'], ['DOH', 'MAD'], ['FRA', 'PRG'],
  ['MAD', 'MRS'], ['OTP', 'PRG'],
];

export const FLIGHTS = {
  count: 52,
  km: 82_225,
  airports: 24,
  /** Estimated from distance; the export's times carry no time zone. */
  hours: 130,
  longest: { from: 'Brisbane', to: 'Doha', km: 12_330 },
  shortest: { from: 'Amsterdam', to: 'Düsseldorf', km: 178 },
  topAirline: { name: 'KLM', count: 28 },
  hub: { name: 'Schiphol', legs: 28 },
  topAircraft: { name: 'Airbus A321neo', count: 9 },
  /** The long way home from Australia to KCD Provence. */
  wayHome: ['Brisbane', 'Doha', 'Madrid', 'Marseille'],
};

export const TRAINS = ['GOTO Copenhagen', 'ContainerDays Hamburg', 'Øredev', 'Cloud Native Denmark'];

/** Code RED editions published in 2026 (#23–#44). */
export const NEWSLETTERS = 22;
