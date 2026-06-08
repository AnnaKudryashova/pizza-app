import './load-env';

import { createApp } from './app';
import { boss } from './jobs/boss';
import { registerExpirationJob } from './jobs/expirationJob';
async function start() {
    const app = createApp();

    await boss.start();
    await registerExpirationJob();

    app.listen({ port: 3000 }, (err, address) => {
        if (err) {
            app.log.error(err);
            process.exit(1);
        }
        app.log.info(`Server listening at ${address}`);
    });
}

start().catch((err) => {
    console.error('Failed to start production service', err);
    process.exit(1);
});

process.on('SIGINT', async () => {
    console.log('Received SIGINT, shutting down...');
    await boss.stop();
    process.exit(0);
});

process.on('SIGTERM', async () => {
    console.log('Received SIGTERM, shutting down...');
    await boss.stop();
    process.exit(0);
});
