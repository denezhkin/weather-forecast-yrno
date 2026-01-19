import { fetchForecast } from '../infrastructure/metno.client.js';
import { getFromCache, setCache } from '../utils/cache.js';
import settings from '../settings.js';

export async function getWeatherByCoords(lat: number = 0, lon: number = 0) {
  const key = `forecast:${lat}:${lon}`;
  const cached = getFromCache<any>(key);
  if (cached) return cached;

  const data = await fetchForecast(lat, lon);
  setCache(key, data, settings.cacheTTLSeconds);
  return data;
}

export default { getWeatherByCoords };
