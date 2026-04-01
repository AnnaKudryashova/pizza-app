import { FastifyInstance } from 'fastify';

export function registerHealthcheckController(app: FastifyInstance) {
    app.get('/healthcheck', async (_req, res) => {
        await res.send('OK');
    });
}
