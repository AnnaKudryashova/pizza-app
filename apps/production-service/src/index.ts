console.log('Production service index.ts starting...');
import dotenv from 'dotenv';
dotenv.config();

import { createApp } from './app';

const app = createApp();

app.listen({ port: 3000 }, (err, address) => {
    if (err) {
        app.log.error(err);
        process.exit(1);
    }
    app.log.info(`Server listening at ${address}`);
});
