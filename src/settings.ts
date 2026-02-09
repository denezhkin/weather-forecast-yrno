export const settings = {
  PORT: Number(process.env.PORT) || 3000,
  metnoURL: 'https://api.met.no/weatherapi/locationforecast/2.0/compact',
  userAgent: 'WeatherForecastApp/1.0 github.com/denezhkin',
  geonamesUsername: process.env.GEONAMES_USERNAME || '',
  defaultLocation: {
    name: 'Belgrade, Serbia',
    timezone: 'Europe/Belgrade',
    lat: 44.8163,
    lon: 20.4605,
  },
  defaultTargetHour: 14, // e.g. 14 — 14:00 local time

  cacheTTLSeconds: 60 * 5, // 5 minutes
  rateLimit: { windowMs: 60 * 1000, max: 60 },
};

if (!settings.geonamesUsername) {
  console.warn('GEONAMES_USERNAME not set, location search will fail');
}

export default settings;
