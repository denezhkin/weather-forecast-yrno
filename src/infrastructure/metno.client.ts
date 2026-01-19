import settings from '../settings.js';

export async function fetchForecast(lat: number, lon: number) {
  const url = `${settings.metnoURL}?lat=${encodeURIComponent(lat)}&lon=${encodeURIComponent(lon)}`;
  const res = await fetch(url, {
    headers: {
      'User-Agent': settings.userAgent,
      Accept: 'application/json',
    },
  });
  if (!(res.status === 200))
    throw new Error(`met.no API error: ${res.status} ${res.statusText}`);
  return await res.json();
}

export default { fetchForecast };
