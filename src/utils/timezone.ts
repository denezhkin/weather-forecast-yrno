import { find } from 'geo-tz';

export const getTimeZoneByCoords = (lat: number, lon: number): string =>
  find(lat, lon)[0] as string;

export const getTimeZoneOffsetFromUTC = (
  timezone: string,
  dt: Date = new Date(),
): number => {
  // TODO: examine and maybe refactor this function
  const string = dt.toLocaleString('en-GB', {
    timeZone: timezone,
    timeZoneName: 'longOffset',
  }); // e.g. '27/03/2024, 14:00:00 GMT-10:00' or '27/03/2024, 14:00:00 GMT+14:00'
  const offsetStr = string.substring(24, 27); // e.g. '-10' or '+14'
  const offsetNum = parseInt(offsetStr || '0');
  return isNaN(offsetNum) ? 0 : offsetNum;
};

export function convertToTimeZone(date: string, timezone: string): string {
  return Intl.DateTimeFormat('sv-SE', {
    timeZone: timezone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  }).format(new Date(date));
}