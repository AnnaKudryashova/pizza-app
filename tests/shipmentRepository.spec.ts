import { beforeAll, describe, expect, it } from 'vitest';
import dotenv from 'dotenv';
dotenv.config();

import { db } from '../src/db/db';
import { ShipmentRepository } from '../src/repositories/shipmentRepository';
import { randomUUID } from 'node:crypto';

describe('ShipmentRepository', () => {
    let repository: ShipmentRepository;

    beforeAll(() => {
        repository = new ShipmentRepository(db);
    });

    it('creates and fetches shipment by id', async () => {
        const id = randomUUID();

        const created = await repository.createShipment({
            id,
            customerName: 'Dodo',
            warehouse: 'CENTER',
            ingredient: 'tomato',
            quantity: 500,
            unit: 'kg',
        });

        expect(created).toBeDefined();
        expect(created.id).toBe(id);
        expect(created.customerName).toBe('Dodo');
        expect(created.quantity).toBe(500);

        const fetched = await repository.getShipmentById(id);
        expect(fetched).toBeDefined();
        expect(fetched?.id).toBe(id);
    });

    it('getAllShipments returns array', async () => {
        const all = await repository.getAllShipments();
        expect(Array.isArray(all)).toBe(true);
    });
});
