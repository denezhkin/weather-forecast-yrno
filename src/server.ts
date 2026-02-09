import settings from './settings.js';
import { createApp } from './app.js';

const app = createApp();

app.listen(settings.PORT, () => {
  console.log(`Server is running on port ${settings.PORT}`);
});
