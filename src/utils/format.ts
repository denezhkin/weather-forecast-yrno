export function formatTemperature(temp: number): string {
  temp = Math.sign(temp) * Math.round(Math.abs(temp));
  if (temp > 0) return `+${temp}°C`;
  if (temp < 0) return `${temp}°C`;
  return '0°C';
}

export function formatDate(date: string, timezone: string): string {
  return Intl.DateTimeFormat('en-US', {
    timeZone: timezone,
    month: 'long',
    day: 'numeric',
  }).format(new Date(date));
}