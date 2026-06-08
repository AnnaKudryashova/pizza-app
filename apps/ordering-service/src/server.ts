import dotenv from 'dotenv';
dotenv.config();

import Fastify from 'fastify';
import {
    validatorCompiler,
    serializerCompiler,
} from 'fastify-type-provider-zod';
import { buildFastifyRoute } from '@lokalise/fastify-api-contracts';
import { MARK_PIZZA_READY_CONTRACT } from 'pizza-schemas';

import { boss } from './jobs/boss';
import { registerStaleOrderJob } from './jobs/staleOrderJob';
import { db } from './db/db';
import { OrderRepository } from './repositories/orderRepository';

const app = Fastify({ logger: true });
app.setValidatorCompiler(validatorCompiler);
app.setSerializerCompiler(serializerCompiler);

const orderRepository = new OrderRepository(db);

const route = buildFastifyRoute(
    MARK_PIZZA_READY_CONTRACT,
    async (req, reply) => {
        app.log.info({ body: req.body }, 'Received /orders/mark-ready');

        const { pizzaType, amount } = req.body as {
            pizzaType: string;
            amount: number;
        };

        const order = await orderRepository.createOrder({
            status: 'new',
            customerId: 'debug-customer',
            country: 'US',
            totalCostInCents: amount * 1000,
            finalPriceInCents: amount * 1000,
            discountInPercent: 0,
        });

        await boss.send(
            'order-stale-check',
            { orderId: order.id },
            {
                // for a testing purpose use 20sec instead of 2 hours
                // startAfter: '20 seconds',
                startAfter: '2 hours',
            },
        );

        return reply.status(200).send({
            pizzas: [
                {
                    pizzaType,
                    amount,
                    ready: true,
                },
            ],
        });
    },
);

app.route(route);

async function start() {
    try {
        await boss.start();
        await registerStaleOrderJob(boss, orderRepository);

        await app.listen({ port: 3001, host: '0.0.0.0' });
        app.log.info('Ordering service running on http://localhost:3001');
    } catch (err) {
        app.log.error({ err }, 'Failed to start ordering service');
        process.exit(1);
    }
}

process.on('SIGINT', async () => {
    app.log.info('Received SIGINT, shutting down ordering service...');
    await boss.stop();
    process.exit(0);
});

process.on('SIGTERM', async () => {
    app.log.info('Received SIGTERM, shutting down ordering service...');
    await boss.stop();
    process.exit(0);
});

start();
