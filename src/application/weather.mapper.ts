import {
  WeatherForecastItemDto,
  WeatherForecastResponseDto,
} from '../api/weather.dto.js';
import settings from '../settings.js';
import {
  getTimeZoneByCoords,
  getTimeZoneOffsetFromUTC,
  convertToTimeZone,
} from '../utils/timezone.js';

type TimeseriesItem = {
  time: string;
  data: {
    instant: {
      details: {
        air_temperature: number;
      };
    };
  };
};

export function mapWeatherForecast(params: {
  raw: any;
  lat: number;
  lon: number;
  locationName: string;
}): WeatherForecastResponseDto {
  const { raw, lat, lon, locationName } = params;

  const targetHour = settings.defaultTargetHour;

  const timezone = getTimeZoneByCoords(lat, lon);
  const offset = getTimeZoneOffsetFromUTC(timezone);

  const targetHourUTC = (targetHour - offset + 24) % 24;
  const thresholdHourUTC = targetHourUTC - (targetHourUTC % 6);

  const forecastMap: Record<string, WeatherForecastItemDto> = {};

  for (const item of raw.properties.timeseries as TimeseriesItem[]) {
    const hour = Number(item.time.substring(11, 13));

    const pick = (h: number) => {
      if (hour === h) {
        const date = item.time.substring(0, 10);
        forecastMap[date] = {
          time: convertToTimeZone(item.time, timezone),
          temperature: item.data.instant.details.air_temperature,
        };
      }
    };

    pick(thresholdHourUTC);
    if (thresholdHourUTC !== targetHourUTC) {
      pick(targetHourUTC);
    }
  }

  return {
    location: {
      name: locationName,
      lat,
      lon,
      timezone,
    },
    targetHour,
    forecast: Object.values(forecastMap),
  };
}
