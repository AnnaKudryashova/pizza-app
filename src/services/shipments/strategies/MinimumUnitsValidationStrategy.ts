import { Shipment } from '../Shipment';
import { ShipmentStrategy } from './ShipmentStrategy';
import { WarehousePolicy } from '../policies/WarehousePolicy';
export class MinimumUnitsValidationStrategy implements ShipmentStrategy {
    apply(shipment: Shipment, policy: WarehousePolicy): Shipment {
        if (shipment.status === 'rejected') {
            return shipment;
        }

        const belowMin = shipment.ingredients.some(
            (item) => item.quantity < policy.minUnitsPerShipment,
        );

        if (belowMin) {
            return {
                ...shipment,
                status: 'rejected',
                rejectionReason: `One or more ingredients are below minimum ${policy.minUnitsPerShipment} units`,
            };
        }

        return shipment;
    }
}
