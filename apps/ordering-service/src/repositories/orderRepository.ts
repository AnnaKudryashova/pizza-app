import { orders, OrderRow, NewOrderRow } from '../db/schema';
import { eq } from 'drizzle-orm';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import * as schema from '../db/schema';

export type { OrderRow, NewOrderRow };

export class OrderRepository {
    private readonly db: NodePgDatabase<typeof schema>;

    constructor(db: NodePgDatabase<typeof schema>) {
        this.db = db;
    }

    async createOrder(order: NewOrderRow): Promise<OrderRow> {
        const [created] = await this.db
            .insert(orders)
            .values(order)
            .returning();
        return created;
    }

    async getOrderById(id: OrderRow['id']): Promise<OrderRow | undefined> {
        const [row] = await this.db
            .select()
            .from(orders)
            .where(eq(orders.id, id));

        return row;
    }

    async markOrderAsStale(id: OrderRow['id']): Promise<boolean> {
        const existing = await this.getOrderById(id);

        if (!existing) return false;
        if (existing.status === 'finished' || existing.status === 'stale') {
            return false;
        }

        await this.db
            .update(orders)
            .set({ status: 'stale' })
            .where(eq(orders.id, id));

        return true;
    }
}
