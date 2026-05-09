import { randomUUID } from 'node:crypto';
import { Shipment, ShipmentInput, ShipmentItem } from './shipments/Shipment';
import { ShipmentRepository } from '../repositories/shipmentRepository';
import { getWarehousePolicy } from './shipments/policies/WarehousePolicyRegistry';
import { ShipmentStrategy } from './shipments/strategies/ShipmentStrategy';
import { WarehousePolicy } from './shipments/policies/WarehousePolicy';
import { ShipmentRow } from '../repositories/shipmentRepository';

export enum ShipmentStatus {
    Accepted = 'accepted',
    Rejected = 'rejected',
}

export class ShipmentService {
    constructor(
        private repository: ShipmentRepository,
        private strategies: ShipmentStrategy[],
    ) {}

    async registerShipment(input: ShipmentInput): Promise<Shipment[]> {
        const policy = this.getPolicy(input);
        const candidates = this.splitIntoShipments(input, policy);

        if (candidates.length === 0) {
            return [];
        }

        const processed = this.applyStrategies(candidates, policy);
        const { accepted, rejected } = this.partitionShipments(processed);
        const saved = await this.saveAcceptedShipments(accepted);

        return [...saved, ...rejected];
    }

    private getPolicy(input: ShipmentInput): WarehousePolicy {
        return getWarehousePolicy(input.warehouse);
    }

    private splitIntoShipments(
        input: ShipmentInput,
        policy: WarehousePolicy,
    ): Shipment[] {
        const result: Shipment[] = [];

        for (const item of input.ingredients) {
            if (item.quantity < policy.minUnitsPerShipment) {
                result.push(this.createBaseShipment(input, item));
                continue;
            }

            if (item.quantity <= policy.maxUnitsPerShipment) {
                result.push(this.createBaseShipment(input, item));
                continue;
            }

            const full = Math.floor(item.quantity / policy.maxUnitsPerShipment);
            const rest = item.quantity % policy.maxUnitsPerShipment;

            for (let i = 0; i < full; i++) {
                result.push(
                    this.createBaseShipment(input, {
                        ...item,
                        quantity: policy.maxUnitsPerShipment,
                    }),
                );
            }

            if (rest >= policy.minUnitsPerShipment) {
                result.push(
                    this.createBaseShipment(input, {
                        ...item,
                        quantity: rest,
                    }),
                );
            }
        }

        return result;
    }

    private applyStrategies(
        shipments: Shipment[],
        policy: WarehousePolicy,
    ): Shipment[] {
        return shipments.map((shipment) => {
            return this.strategies.reduce(
                (current, strategy) => strategy.apply(current, policy),
                shipment,
            );
        });
    }

    private partitionShipments(shipments: Shipment[]): {
        accepted: Shipment[];
        rejected: Shipment[];
    } {
        return {
            accepted: shipments.filter(
                (s) => s.status === ShipmentStatus.Accepted,
            ),
            rejected: shipments.filter(
                (s) => s.status === ShipmentStatus.Rejected,
            ),
        };
    }

    private async saveAcceptedShipments(
        shipments: Shipment[],
    ): Promise<Shipment[]> {
        const results = await Promise.all(
            shipments.map((shipment) =>
                this.repository.createShipment(this.toDb(shipment)),
            ),
        );

        return results.map((row, index) => this.fromDb(row, shipments[index]));
    }

    private toDb(shipment: Shipment) {
        const item = shipment.ingredients[0];

        return {
            customerName: shipment.customerName,
            warehouse: shipment.warehouse,
            ingredient: item.ingredientName,
            quantity: item.quantity,
            unit: item.unit,
        };
    }

    private fromDb(savedRow: ShipmentRow, original: Shipment): Shipment {
        return {
            id: savedRow.id,
            customerName: savedRow.customerName,
            warehouse: savedRow.warehouse,
            ingredients: original.ingredients,
            createdAt: savedRow.createdAt,
            status: ShipmentStatus.Accepted,
        };
    }

    private createBaseShipment(
        input: ShipmentInput,
        item: ShipmentItem,
    ): Shipment {
        return {
            id: randomUUID(),
            customerName: input.customerName,
            warehouse: input.warehouse,
            ingredients: [item],
            createdAt: new Date(),
            status: ShipmentStatus.Accepted,
        };
    }
}
