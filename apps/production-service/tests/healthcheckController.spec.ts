import { FastifyInstance } from 'fastify';
import { createApp } from '../src/app';
import { beforeAll, afterAll, describe, it, expect } from 'vitest';

describe('healthcheck', () => {
    let app: FastifyInstance;

    beforeAll(() => {
        app = createApp();
    });

    afterAll(async () => {
        await app.close();
    });

    it('should return OK', async () => {
        const response = await app.inject({
            method: 'GET',
            url: '/healthcheck',
        });

        expect(response.body).toBe('OK');
        expect(response.statusCode).toBe(200);
    });
});
