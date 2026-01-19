/**
 * DTO returned by GET /api/v0/weather
 * Contains raw temperature values (no formatting)
 */

export type WeatherLocationDto = {
  name: string;
  lat: number;
  lon: number;
  timezone: string;
};

export type WeatherForecastItemDto = {
  /**
   * Local time in format: YYYY-MM-DD HH:mm:ss
   */
  time: string;

  /**
   * Air temperature in Celsius (raw value from provider)
   */
  temperature: number;
};

export type WeatherForecastResponseDto = {
  location: WeatherLocationDto;
  targetHour: number;
  forecast: WeatherForecastItemDto[];
};
