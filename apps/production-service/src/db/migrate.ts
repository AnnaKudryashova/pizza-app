import 'dotenv/config';
import { migrate } from 'drizzle-orm/node-postgres/migrator';
import { db } from './db';
import path from 'path';

async function runMigrations() {
    await migrate(db, {
        migrationsFolder: path.join(__dirname, './migrations'),
    });
    console.log('Migrations applied');
    process.exit(0);
}

runMigrations().catch((err) => {
    console.error(err);
    process.exit(1);
});
