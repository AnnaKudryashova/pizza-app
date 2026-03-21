import { FastifyInstance } from 'fastify';
import { createApp } from '../src/app';

describe('ingredients stock', () => {
    let app: FastifyInstance;

    beforeAll(() => {
        app = createApp();
    });

    afterAll(async () => {
        await app.close();
    });

    it('should return 400 for invalid request', async () => {
        const response = await app.inject({
            method: 'POST',
            url: '/ingredients/stock',
            body: {
                customerName: 'Dodo',
                ingredients: [],
            },
        });

        expect(response.body).toMatchInlineSnapshot(
            `"[{"origin":"array","code":"too_small","minimum":1,"inclusive":true,"path":["ingredients"],"message":"at least one ingredient should be"}]"`,
        );
        expect(response.statusCode).toBe(400);
    });

    it('should return 200 for valid request', async () => {
        const response = await app.inject({
            method: 'POST',
            url: '/ingredients/stock',
            body: {
                customerName: 'Dodo',
                ingredients: [
                    { name: 'flour', quantity: 200, unit: 'kg' },
                    { name: 'cheese', quantity: 150, unit: 'kg' },
                    { name: 'tomato', quantity: 20, unit: 'kg' },
                    { name: 'olive oil', quantity: 20, unit: 'l' },
                    { name: 'basil', quantity: 10, unit: 'carton' },
                    { name: 'salt', quantity: 5, unit: 'kg' },
                ],
            },
        });

        expect(response.body).toBe('OK');
        expect(response.statusCode).toBe(200);
    });
});
