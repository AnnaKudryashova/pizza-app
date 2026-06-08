import * as PgBossModule from 'pg-boss';
const { PgBoss } = PgBossModule as any;

const boss = new PgBoss(process.env.SHIPMENT_DATABASE_URL!);

export { boss };
