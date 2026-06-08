import PgBoss from 'pg-boss';

type StaleOrderJobData = {
    orderId: string;
};

export async function registerStaleOrderJob(
    boss: PgBoss,
    repository: { markOrderAsStale: (orderId: string) => Promise<boolean> },
) {
    await boss.work<StaleOrderJobData>('order-stale-check', async (jobs) => {
        const jobArray = Array.isArray(jobs) ? jobs : [jobs];

        for (const job of jobArray) {
            if (!job || !job.data) continue;

            const { orderId } = job.data;
            await repository.markOrderAsStale(orderId);
        }
    });
}
