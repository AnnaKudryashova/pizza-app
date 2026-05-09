import { beforeAll, describe, expect, it } from 'vitest';
import { FastifyInstance } from 'fastify';
import { createApp } from '../src/app';

describe('shipment controller', () => {
    let app: FastifyInstance;

    beforeAll(() => {
        app = createApp();
    });

    it('returns 400 for invalid request (no ingredients)', async () => {
        const response = await app.inject({
            method: 'POST',
            url: '/shipments',
            body: {
                customerName: 'Dodo',
                warehouse: 'CENTER',
                ingredients: [],
            },
        });

        expect(response.statusCode).toBe(400);
        expect(response.body).toContain('at least one ingredient');
    });

    it('returns 200 and shipments array for valid request', async () => {
        const response = await app.inject({
            method: 'POST',
            url: '/shipments',
            body: {
                customerName: 'Dodo',
                warehouse: 'CENTER',
                ingredients: [
                    { name: 'tomato', quantity: 1000, unit: 'kg' },
                    { name: 'flour', quantity: 800, unit: 'kg' },
                    { name: 'cheese', quantity: 500, unit: 'kg' },
                    { name: 'oil', quantity: 50, unit: 'l' },
                    { name: 'basil', quantity: 10, unit: 'carton' },
                ],
            },
        });

        expect(response.statusCode).toBe(200);

        const data = JSON.parse(response.body);
        expect(Array.isArray(data)).toBe(true);

        if (data.length > 0) {
            const first = data[0];
            expect(first).toHaveProperty('id');
            expect(first).toHaveProperty('customerName', 'Dodo');
            expect(first).toHaveProperty('warehouse', 'CENTER');
            expect(Array.isArray(first.ingredients)).toBe(true);
            expect(first.ingredients[0]).toHaveProperty('ingredientName');
            expect(first.ingredients[0]).toHaveProperty('quantity');
        }
    });
});
