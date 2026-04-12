import { Shipment } from '../Shipment';
import { WarehousePolicy } from '../policies/WarehousePolicy';

export interface ShipmentStrategy {
    apply(shipment: Shipment, policy: WarehousePolicy): Shipment;
}
