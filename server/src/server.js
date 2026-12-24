import { createApp } from './app.js';
import { config } from './config.js';
import { connect, disconnect, seedOnce } from './db.js';

await connect();
await seedOnce();
const server = createApp().listen(config.port, () => console.log(`Portfolio API on port ${config.port}`));

process.on('SIGTERM', () => server.close(disconnect));
