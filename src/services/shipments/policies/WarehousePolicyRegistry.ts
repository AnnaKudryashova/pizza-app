import { WarehousePolicyNorth } from './WarehousePolicyNorth';
import { WarehousePolicyCenter } from './WarehousePolicyCenter';
import { WarehousePolicySouth } from './WarehousePolicySouth';
import { WarehousePolicy } from './WarehousePolicy';

export type SupportedWarehouse = 'CENTER' | 'NORTH' | 'SOUTH';

export const warehousePolicyRegistry: Record<
    SupportedWarehouse,
    WarehousePolicy
> = {
    CENTER: WarehousePolicyCenter,
    NORTH: WarehousePolicyNorth,
    SOUTH: WarehousePolicySouth,
};

export function getWarehousePolicy(warehouse: string): WarehousePolicy {
    const policy = warehousePolicyRegistry[warehouse as SupportedWarehouse];
    if (!policy) {
        throw new Error(`Unsupported warehouse: ${warehouse}`);
    }
    return policy;
}
