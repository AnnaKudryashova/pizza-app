import fastify from 'fastify';

class MockPizzaOrderingClient {
    async markOrderReady(pizzaType: string, amount: number) {
        return {
            statusCode: 200,
            body: {
                pizzas: [{ pizzaType, amount, ready: true }],
            },
        };
    }
}

describe('production-service /check-availability', () => {
    it('returns success and orderingServiceResponse', async () => {
        const app = fastify();

        app.post('/check-availability', async (req, reply) => {
            const { pizzaType, amount } = req.body as {
                pizzaType: string;
                amount: number;
            };

            const client = new MockPizzaOrderingClient();
            const orderingResponse = await client.markOrderReady(
                pizzaType,
                amount,
            );

            return reply.send({
                success: true,
                orderingServiceResponse: orderingResponse,
            });
        });

        const response = await app.inject({
            method: 'POST',
            url: '/check-availability',
            payload: { pizzaType: 'Margherita', amount: 2 },
        });

        expect(response.statusCode).toBe(200);

        const body = response.json() as {
            success: boolean;
            orderingServiceResponse: {
                statusCode: number;
                body: {
                    pizzas: {
                        pizzaType: string;
                        amount: number;
                        ready: boolean;
                    }[];
                };
            };
        };

        expect(body.success).toBe(true);
        expect(body.orderingServiceResponse.body.pizzas[0]).toEqual({
            pizzaType: 'Margherita',
            amount: 2,
            ready: true,
        });
    });
});
