import { app } from './app.js';
const port = Number(process.env.PORT ?? 8084);
app.listen(port, '0.0.0.0', () => console.log(`document-service listening on ${port}`));
