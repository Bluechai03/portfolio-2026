// Works out where the sun is for a visitor, from their clock and time zone. It never asks for a location:
// a time zone is named after a city, and that is close enough for sunrise and sunset.

type Place = readonly [latitude: number, longitude: number];

export const CITIES: Record<string, Place> = {
  "Africa/Cairo": [30, 31],
  "Africa/Casablanca": [34, -8],
  "Africa/Johannesburg": [-26, 28],
  "Africa/Lagos": [6, 3],
  "Africa/Nairobi": [-1, 37],
  "America/Argentina/Buenos_Aires": [-35, -58],
  "America/Bogota": [5, -74],
  "America/Chicago": [42, -88],
  "America/Denver": [40, -105],
  "America/Halifax": [45, -64],
  "America/Los_Angeles": [34, -118],
  "America/Mexico_City": [19, -99],
  "America/New_York": [41, -74],
  "America/Phoenix": [33, -112],
  "America/Santiago": [-33, -71],
  "America/Sao_Paulo": [-24, -47],
  "America/Toronto": [44, -79],
  "America/Vancouver": [49, -123],
  "Asia/Bahrain": [26, 51],
  "Asia/Bangkok": [14, 101],
  "Asia/Beirut": [34, 36],
  "Asia/Calcutta": [23, 80],
  "Asia/Colombo": [7, 80],
  "Asia/Dhaka": [24, 90],
  "Asia/Dubai": [25, 55],
  "Asia/Ho_Chi_Minh": [11, 107],
  "Asia/Hong_Kong": [22, 114],
  "Asia/Jakarta": [-6, 107],
  "Asia/Jerusalem": [32, 35],
  "Asia/Karachi": [25, 67],
  "Asia/Kolkata": [23, 80],
  "Asia/Kuala_Lumpur": [3, 102],
  "Asia/Manila": [15, 121],
  "Asia/Qatar": [25, 52],
  "Asia/Riyadh": [25, 47],
  "Asia/Saigon": [11, 107],
  "Asia/Seoul": [38, 127],
  "Asia/Shanghai": [31, 121],
  "Asia/Singapore": [1, 104],
  "Asia/Taipei": [25, 121],
  "Asia/Tokyo": [36, 140],
  "Australia/Brisbane": [-27, 153],
  "Australia/Melbourne": [-38, 145],
  "Australia/Perth": [-32, 116],
  "Australia/Sydney": [-34, 151],
  "Europe/Amsterdam": [52, 5],
  "Europe/Athens": [38, 24],
  "Europe/Berlin": [53, 13],
  "Europe/Brussels": [51, 4],
  "Europe/Bucharest": [44, 26],
  "Europe/Copenhagen": [56, 13],
  "Europe/Dublin": [53, -6],
  "Europe/Helsinki": [60, 25],
  "Europe/Istanbul": [41, 29],
  "Europe/Kiev": [50, 31],
  "Europe/Kyiv": [50, 31],
  "Europe/Lisbon": [39, -9],
  "Europe/London": [52, 0],
  "Europe/Madrid": [40, -4],
  "Europe/Oslo": [60, 11],
  "Europe/Paris": [49, 2],
  "Europe/Prague": [50, 14],
  "Europe/Rome": [42, 12],
  "Europe/Stockholm": [59, 18],
  "Europe/Vienna": [48, 16],
  "Europe/Warsaw": [52, 21],
  "Europe/Zurich": [47, 9],
  "Pacific/Auckland": [-37, 175],
};

/**
 * Where to put the sun, from 0 to 1. Daylight runs from sunrise (0.02) to sunset (0.86), and the rest is night.
 * `offset` is the time zone's distance from UTC in minutes, for zones that aren't on the list.
 * Like makeLight, its code also runs in the page before the first paint, so it uses nothing from outside itself.
 */
export function sunAt(date: Date, city: Place | undefined, offset: number) {
  const DAY_MS = 86_400_000;
  const radians = (degrees: number) => (degrees * Math.PI) / 180;
  const [latitude, longitude] = city ?? [0, offset / 4];

  const day = Math.floor((date.getTime() - Date.UTC(date.getUTCFullYear(), 0, 0)) / DAY_MS);
  const tilt = radians(-23.44 * Math.cos((2 * Math.PI * (day + 10)) / 365));
  // The sun runs up to 16 minutes ahead of or behind the clock through the year.
  const b = (2 * Math.PI * (day - 81)) / 364;
  const ahead = (9.87 * Math.sin(2 * b) - 7.53 * Math.cos(b) - 1.5 * Math.sin(b)) / 60;
  const lat = radians(latitude);
  // -0.833 degrees: the top edge of the sun touches the horizon, bent a little by the air.
  const cos = (Math.sin(radians(-0.833)) - Math.sin(lat) * Math.sin(tilt)) / (Math.cos(lat) * Math.cos(tilt));
  // Half the length of the day, and the middle of it in UTC, both in hours.
  const half = Math.acos(Math.min(1, Math.max(-1, cos))) * (12 / Math.PI);
  const noon = 12 - longitude / 15 - ahead;

  const hour = (date.getTime() % DAY_MS) / 3_600_000;
  const fromNoon = ((((hour - noon + 12) % 24) + 24) % 24) - 12;
  if (Math.abs(fromNoon) <= half) return 0.02 + (half ? (fromNoon + half) / (2 * half) : 0.5) * 0.84;
  const sinceSunset = fromNoon > 0 ? fromNoon - half : fromNoon + 24 - half;
  return 0.9 + (sinceSunset / (24 - 2 * half)) * 0.1;
}

/** Where the sun is for this visitor right now. */
export function sunNow() {
  const date = new Date();
  return sunAt(date, CITIES[Intl.DateTimeFormat().resolvedOptions().timeZone], -date.getTimezoneOffset());
}
