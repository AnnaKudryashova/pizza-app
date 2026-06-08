import { shipments, ShipmentRow, NewShipmentRow } from '../db/schema';
import { eq, lt, sql } from 'drizzle-orm';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import * as schema from '../db/schema';

export type { ShipmentRow, NewShipmentRow };

export class ShipmentRepository {
    private readonly db: NodePgDatabase<typeof schema>;

    constructor(db: NodePgDatabase<typeof schema>) {
        this.db = db;
    }
    async createShipment(shipment: NewShipmentRow): Promise<ShipmentRow> {
        const [created] = await this.db
            .insert(shipments)
            .values(shipment)
            .returning();
        return created;
    }

    async getShipmentById(
        id: ShipmentRow['id'],
    ): Promise<ShipmentRow | undefined> {
        const [row] = await this.db
            .select()
            .from(shipments)
            .where(eq(shipments.id, id));
        return row;
    }

    getAllShipments(): Promise<ShipmentRow[]> {
        return this.db.select().from(shipments);
    }

    deleteShipment(id: ShipmentRow['id']) {
        return this.db.delete(shipments).where(eq(shipments.id, id));
    }

    async deleteExpiredShipments(cutoffDate: Date): Promise<number> {
        console.log(
            '[deleteExpiredShipments] cutoffDate:',
            cutoffDate.toISOString(),
        );

        const result = await this.db
            .delete(shipments)
            .where(lt(shipments.createdAt, cutoffDate))
            .returning({ id: shipments.id });

        console.log(
            '[deleteExpiredShipments] deleted IDs:',
            result.map((r) => r.id),
        );

        return result.length;
    }
}
