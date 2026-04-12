import { Shipment } from '../Shipment';
import { ShipmentStrategy } from './ShipmentStrategy';
import { WarehousePolicy } from '../policies/WarehousePolicy';
export class WorkingHoursValidationStrategy implements ShipmentStrategy {
    apply(shipment: Shipment, policy: WarehousePolicy): Shipment {
        if (shipment.status === 'rejected') {
            return shipment;
        }

        const now = new Date();
        const hour = now.getHours();

        const isWorkingHours =
            hour >= policy.workingHoursStart && hour < policy.workingHoursEnd;

        if (!isWorkingHours) {
            return {
                ...shipment,
                status: 'rejected',
                rejectionReason: `Shipment submitted outside working hours (${policy.workingHoursStart}:00 - ${policy.workingHoursEnd}:00)`,
            };
        }

        return shipment;
    }
}
