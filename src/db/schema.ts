import {
    pgTable,
    uuid,
    varchar,
    timestamp,
    integer,
} from 'drizzle-orm/pg-core';
import { randomUUID } from 'node:crypto';

export const shipments = pgTable('shipments', {
    id: uuid('id').primaryKey().$defaultFn(randomUUID),
    customerName: varchar('customer_name', { length: 100 }).notNull(),
    warehouse: varchar('warehouse', { length: 50 }).notNull(),
    ingredient: varchar('ingredient', { length: 100 }).notNull(),
    quantity: integer('quantity').notNull(),
    unit: varchar('unit', { length: 20 }),
    createdAt: timestamp('created_at').defaultNow().notNull(),
    modifiedAt: timestamp('modified_at').defaultNow().notNull(),
});

export type ShipmentRow = typeof shipments.$inferSelect;
export type NewShipmentRow = typeof shipments.$inferInsert;
