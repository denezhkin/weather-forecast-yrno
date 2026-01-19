import settings from '../settings.js';

export type GeoNamesLocation = {
  lat: number;
  lon: number;
  name: string;
};

export async function getCoordsFromGeoNames(
  query: string,
): Promise<GeoNamesLocation[]> {
  const username = settings.geonamesUsername;
  const url = `http://api.geonames.org/searchJSON?q=${encodeURIComponent(query)}&maxRows=5&username=${username}`;

  const res = await fetch(url);
  if (!(res.status === 200)) {
    throw new Error(`GeoNames API error: ${res.status} ${res.statusText}`);
  }

  const data = (await res.json()) as {
    geonames?: Array<{
      lat: string;
      lng: string;
      name: string;
      countryName?: string;
    }>;
  };

  return (data.geonames || []).map((loc: any) => ({
    lat: parseFloat(loc.lat),
    lon: parseFloat(loc.lng),
    name: loc.name + (loc.countryName ? `, ${loc.countryName}` : ''),
  }));
}
