import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { getWeather } from './api/weather.controller.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export function createApp() {
  const app = express();

  // API endpoint
  app.get('/api/v0/weather', getWeather);

  // Web UI (static)
  app.use('/', express.static(path.join(__dirname, '../web')));

  return app;
}
