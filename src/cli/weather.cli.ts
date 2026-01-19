import { WeatherForecastResponseDto } from '../api/weather.dto.js';
import { formatTemperature } from '../utils/format.js';

async function main() {
  const query = process.argv[2];
  if (!query) {
    console.log('Usage: weather <city name or lat,lon>');
    process.exit(1);
  }

  let url = 'http://localhost:3000/api/v0/weather';
  if (/^\s*-?\d+(\.\d+)?\s*,\s*-?\d+(\.\d+)?\s*$/.test(query)) {
    const [lat, lon] = query.split(',').map(Number);
    url += `?lat=${lat}&lon=${lon}`;
  } else {
    url += `?q=${encodeURIComponent(query)}`;
  }

  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data: WeatherForecastResponseDto = await res.json();

    console.log(
      `Weather forecast for ${data.location?.name && data.location?.name + ' '}(${data.location?.lat}, ${data.location?.lon}) at ${data.targetHour} o'clock:`,
    );
    for (const day of data.forecast) {
      console.log(`${day.time}: ${formatTemperature(day.temperature)}`);
    }
  } catch (err: any) {
    console.error('Error fetching weather:', err.message);
  }
}

main();
