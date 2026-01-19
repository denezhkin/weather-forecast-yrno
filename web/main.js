const queryInput = document.getElementById('query');
const searchBtn = document.getElementById('search');
const resultDiv = document.getElementById('result');

function formatDate(date) {
  return Intl.DateTimeFormat('en-US', {
    month: 'long',
    day: 'numeric',
  }).format(new Date(date));
}

function formatTemperature(temp) {
  temp = Math.sign(temp) * Math.round(Math.abs(temp));
  if (temp > 0) return `+${temp}°C`;
  if (temp < 0) return `${temp}°C`;
  return '0°C';
}

async function searchHandler() {
  const query = queryInput.value.trim();

  let url = '/api/v0/weather';

  if (query === '') {
    url += '';
  } else if (query.includes(',')) {
    const [lat, lon] = query.split(',').map((s) => Number(s.trim()));
    if (isNaN(lat) || isNaN(lon)) {
      resultDiv && (resultDiv.textContent = 'Invalid coordinates.');
      return;
    }
    url += `?lat=${lat}&lon=${lon}`;
  } else if (query.length > 2) {
    url += `?q=${encodeURIComponent(query)}`;
  } else {
    resultDiv && (resultDiv.textContent = 'Please enter a valid query.');
    return;
  }

  resultDiv && (resultDiv.textContent = 'Loading...');

  try {
    const res = await fetch(url);
    // TODO: improve error handling
    if (!res.ok) throw new Error(`HTTP ${res.status}`);

    const data = await res.json();

    if (data.length === 0) {
      resultDiv && (resultDiv.textContent = 'No data found');
      return;
    }

    let output = `<h2>${data.location.name && data.location.name + ' '}(${data.location.lat}, ${data.location.lon}) at ${data.targetHour % 12}:00 ${(data.targetHour <= 12 && 'AM') || 'PM'}</h2>`;
    for (const day of data.forecast) {
      output += `<div>${formatDate(day.time)} <span class="temperature">${formatTemperature(day.temperature)}</span></div>\n`;
    }

    resultDiv && (resultDiv.innerHTML = output);
  } catch (err) {
    resultDiv &&
      err instanceof Error &&
      (resultDiv.textContent = 'Error fetching weather.');
  }
}

searchBtn?.addEventListener('click', searchHandler);
queryInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    searchHandler();
  }
});
searchHandler(); // Initial forecast load
