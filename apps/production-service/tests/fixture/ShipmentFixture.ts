import {
    ShipmentInput,
    ShipmentItem,
} from '../../src/services/shipments/Shipment';

export class ShipmentFixture {
    static makeItem(overrides?: Partial<ShipmentItem>): ShipmentItem {
        return {
            ingredientName: 'tomato',
            quantity: 1000,
            unit: 'kg',
            ...overrides,
        };
    }

    static makeInput(overrides?: Partial<ShipmentInput>): ShipmentInput {
        return {
            customerName: 'Dodo',
            warehouse: 'CENTER',
            ingredients: [this.makeItem()],
            ...overrides,
        };
    }
}
