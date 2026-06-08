import {
    pgTable,
    uuid,
    varchar,
    timestamp,
    integer,
    text,
} from 'drizzle-orm/pg-core';
import { randomUUID } from 'node:crypto';

export const orders = pgTable('orders', {
    id: uuid('id').primaryKey().$defaultFn(randomUUID),

    customerId: text('customerId').notNull(),
    country: varchar('country', { length: 100 }).notNull(),
    totalCostInCents: integer('totalCostInCents').notNull(),
    finalPriceInCents: integer('finalPriceInCents').notNull(),
    discountInPercent: integer('discountInPercent').notNull(),

    createdAt: timestamp('createdAt').defaultNow().notNull(),

    status: varchar('status', { length: 20 }).notNull(),
});

export type OrderRow = typeof orders.$inferSelect;
export type NewOrderRow = typeof orders.$inferInsert;
