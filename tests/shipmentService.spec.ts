import {
    beforeAll,
    afterAll,
    beforeEach,
    describe,
    expect,
    it,
    vi,
} from 'vitest';
import {
    ShipmentService,
    ShipmentStatus,
} from '../src/services/shipmentService';
import { ShipmentRepository } from '../src/repositories/shipmentRepository';
import { ShipmentFixture } from './fixture/ShipmentFixture';
import { getWarehousePolicy } from '../src/services/shipments/policies/WarehousePolicyRegistry';
import { NewShipmentRow } from '../src/db/schema';
import { ShipmentStrategy } from '../src/services/shipments/strategies/ShipmentStrategy';
import { WorkingHoursValidationStrategy } from '../src/services/shipments/strategies/WorkingHoursValidationStrategy';
import { MinimumUnitsValidationStrategy } from '../src/services/shipments/strategies/MinimumUnitsValidationStrategy';

const strategies: ShipmentStrategy[] = [
    new WorkingHoursValidationStrategy(),
    new MinimumUnitsValidationStrategy(),
];

describe('ShipmentService', () => {
    let repository: ShipmentRepository;
    let service: ShipmentService;

    beforeAll(() => {
        vi.useFakeTimers();
        vi.setSystemTime(new Date('2026-01-01T10:00:00Z'));
    });

    afterAll(() => {
        vi.useRealTimers();
    });

    beforeEach(() => {
        repository = {
            createShipment: vi.fn(),
            getShipmentById: vi.fn(),
            getAllShipments: vi.fn(),
            deleteShipment: vi.fn(),
        } as unknown as ShipmentRepository;

        service = new ShipmentService(repository, strategies);
    });

    it('splits ingredient above max and saves accepted shipments', async () => {
        const policy = getWarehousePolicy('CENTER');

        const quantity =
            policy.maxUnitsPerShipment * 2 + policy.minUnitsPerShipment;

        const input = ShipmentFixture.makeInput({
            warehouse: 'CENTER',
            ingredients: [{ ingredientName: 'tomato', quantity, unit: 'kg' }],
        });

        (repository.createShipment as any).mockImplementation(
            async (row: NewShipmentRow) => ({
                id: 'some-id-' + row.quantity,
                customerName: row.customerName,
                warehouse: row.warehouse,
                ingredient: row.ingredient,
                quantity: row.quantity,
                unit: row.unit ?? null,
                createdAt: new Date(),
                modifiedAt: new Date(),
            }),
        );

        const shipments = await service.registerShipment(input);

        expect(repository.createShipment).toHaveBeenCalled();
        expect(shipments.length).toBeGreaterThan(0);

        const first = shipments[0];
        expect(first.customerName).toBe('Dodo');
        expect(first.warehouse).toBe('CENTER');
        expect(first.ingredients[0].ingredientName).toBe('tomato');
        expect(first.status).toBe(ShipmentStatus.Accepted);
    });

    it('rejects ingredients below minUnitsPerShipment and does not save them', async () => {
        const policy = getWarehousePolicy('CENTER');

        const input = ShipmentFixture.makeInput({
            warehouse: 'CENTER',
            ingredients: [
                {
                    ingredientName: 'tomato',
                    quantity: policy.minUnitsPerShipment - 1,
                    unit: 'kg',
                },
            ],
        });

        const shipments = await service.registerShipment(input);

        expect(repository.createShipment).not.toHaveBeenCalled();

        expect(shipments.length).toBeGreaterThan(0);
        const first = shipments[0];

        expect(first.status).toBe(ShipmentStatus.Rejected);
        expect(first.rejectionReason).toContain(
            String(policy.minUnitsPerShipment),
        );
    });
});
