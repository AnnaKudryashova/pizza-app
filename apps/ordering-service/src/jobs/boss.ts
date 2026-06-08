import dotenv from 'dotenv';
import path from 'path';
import * as PgBossModule from 'pg-boss';
const envPath = path.join(__dirname, '../../../..', '.env');
dotenv.config({ path: envPath });

console.log(
    'Ordering service ORDERS_DATABASE_URL:',
    process.env.ORDERS_DATABASE_URL,
);

const { PgBoss } = PgBossModule as any;

const boss = new PgBoss(process.env.ORDERS_DATABASE_URL!);

export { boss };
