import Fastify from 'fastify';
import {
    validatorCompiler,
    serializerCompiler,
} from 'fastify-type-provider-zod';
import { buildFastifyRoute } from '@lokalise/fastify-api-contracts';
import { MARK_PIZZA_READY_CONTRACT } from 'pizza-schemas';

describe('ordering-service /orders/mark-ready', () => {
    it('returns pizzas that are ready', async () => {
        const app = Fastify();
        app.setValidatorCompiler(validatorCompiler);
        app.setSerializerCompiler(serializerCompiler);

        const route = buildFastifyRoute(
            MARK_PIZZA_READY_CONTRACT,
            async (req, reply) => {
                const { pizzaType, amount } = req.body as {
                    pizzaType: string;
                    amount: number;
                };
                return reply.status(200).send({
                    pizzas: [{ pizzaType, amount, ready: true }],
                });
            },
        );

        app.route(route);

        const response = await app.inject({
            method: 'POST',
            url: '/orders/mark-ready',
            payload: { pizzaType: 'Margherita', amount: 2 },
        });

        expect(response.statusCode).toBe(200);

        const body = response.json() as {
            pizzas: { pizzaType: string; amount: number; ready: boolean }[];
        };

        expect(body.pizzas[0]).toEqual({
            pizzaType: 'Margherita',
            amount: 2,
            ready: true,
        });
    });
});
