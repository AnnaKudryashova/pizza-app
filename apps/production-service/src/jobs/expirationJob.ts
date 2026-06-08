import { boss } from './boss';
import { db } from '../db/db';
import { ShipmentRepository } from '../repositories/shipmentRepository';

const EXPIRATION_JOB_NAME = 'shipments-expiration';

export async function registerExpirationJob() {
    const repository = new ShipmentRepository(db);

    await boss.work(EXPIRATION_JOB_NAME, async (job) => {
        console.log('[ExpirationJob] handler STARTED, job:', job);

        const now = new Date();
        const oneWeekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);

        console.log(
            '[ExpirationJob] cutoff (oneWeekAgo):',
            oneWeekAgo.toISOString(),
        );

        const deletedCount =
            await repository.deleteExpiredShipments(oneWeekAgo);

        console.log('[ExpirationJob] deletedCount:', deletedCount);
        console.log('[ExpirationJob] handler FINISHED');
    });

    await boss.schedule(EXPIRATION_JOB_NAME, '0 3 * * *', null, {
        tz: 'UTC',
        singletonKey: 'shipments-expiration-daily',
    });
}
