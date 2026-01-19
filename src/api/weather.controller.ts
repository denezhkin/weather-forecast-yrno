import { Request, Response } from 'express';
import { ParsedQs } from 'qs';
import settings from '../settings.js';
import weatherService from '../services/weather.service.js';
import { mapWeatherForecast } from '../application/weather.mapper.js';
import { getCoordsFromGeoNames } from '../infrastructure/geonames.client.js';

type WeatherQuery = {} | { q: string } | { lat: string; lon: string };

function isCoordsQuery(query: ParsedQs): query is { lat: string; lon: string } {
  return (
    Object.keys(query).length === 2 &&
    'lat' in query &&
    'lon' in query &&
    typeof query.lat === 'string' &&
    typeof query.lon === 'string'
  );
}

function isTextQuery(query: ParsedQs): query is { q: string } {
  return (
    Object.keys(query).length === 1 &&
    'q' in query &&
    typeof query.q === 'string'
  );
}

function isEmptyQuery(query: ParsedQs): query is {} {
  return Object.keys(query).length === 0;
}

export async function getWeather(req: Request, res: Response) {
  try {
    const query: WeatherQuery = req.query;

    if (!isEmptyQuery(query) && !isCoordsQuery(query) && !isTextQuery(query)) {
      return res.status(400).json({
        error:
          'Invalid query params. Allowed: no params, q, or lat & lon together.',
      });
    }

    let lat: number;
    let lon: number;
    let locationName: string;

    if (isCoordsQuery(query)) {
      lat = Number(query.lat);
      lon = Number(query.lon);

      if (isNaN(lat) || isNaN(lon)) {
        return res.status(400).json({
          error: 'lat and lon must be valid numbers',
        });
      }
      locationName = '';
    } else if (isTextQuery(query)) {
      const q: string = query.q;
      if (q.trim().length === 0) {
        return res.status(400).json({
          error: 'Query parameter q cannot be empty.',
        });
      }

      // Get coordinates from geonames.org based on query.q
      const geoResult = await getCoordsFromGeoNames(q);
      if (!geoResult || geoResult.length === 0 || !geoResult[0]) {
        return res.status(404).json({ error: `Location "${q}" not found` });
      }
      ({ lat, lon, name: locationName } = geoResult[0]);
    } else {
      lat = settings.defaultLocation.lat;
      lon = settings.defaultLocation.lon;
      locationName = settings.defaultLocation.name;
    }

    const rawData = await weatherService.getWeatherByCoords(lat, lon);

    const result = mapWeatherForecast({
      raw: rawData,
      lat,
      lon,
      locationName,
    });
    console.log(result);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({
      error: err.message || 'Internal Server Error has occurred.',
    });
  }
}

export default { getWeather };
