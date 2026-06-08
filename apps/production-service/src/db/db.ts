import { drizzle } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';
import * as schema from './schema';

const connectionString = process.env.SHIPMENT_DATABASE_URL;

if (!connectionString) {
    throw new Error(
        'SHIPMENT_DATABASE_URL is not set. Check your .env and process.env.',
    );
}

const pool = new Pool({
    connectionString,
});

export const db = drizzle(pool, { schema });
export type DbInstance = typeof db;
