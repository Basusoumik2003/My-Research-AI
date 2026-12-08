import 'dotenv/config';
import { app } from './app.js';
import { getConfig } from './config.js';

const { PORT } = getConfig();
app.listen(PORT, '0.0.0.0', () => console.log(`auth-service listening on ${PORT}`));
