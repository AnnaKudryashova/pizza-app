import Fastify from 'fastify';
import {
    validatorCompiler,
    serializerCompiler,
} from 'fastify-type-provider-zod';
import { buildFastifyRoute } from '@lokalise/fastify-api-contracts';
import { MARK_PIZZA_READY_CONTRACT } from 'pizza-schemas';

const app = Fastify({ logger: true });

app.setValidatorCompiler(validatorCompiler);
app.setSerializerCompiler(serializerCompiler);

const route = buildFastifyRoute(
    MARK_PIZZA_READY_CONTRACT,
    async (req, reply) => {
        app.log.info({ body: req.body }, 'Received /orders/mark-ready');

        const { pizzaType, amount } = req.body as {
            pizzaType: string;
            amount: number;
        };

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

const start = async () => {
    await app.listen({ port: 3001, host: '0.0.0.0' });
    app.log.info('Ordering service running on http://localhost:3001');
};

start();
