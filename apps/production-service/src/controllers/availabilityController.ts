import { FastifyInstance } from 'fastify';
import { PizzaOrderingClient } from '../integrations/PizzaOrderingClient';

export function registerAvailabilityController(app: FastifyInstance) {
    const orderingClient = new PizzaOrderingClient('http://localhost:3001');

    app.post('/check-availability', async (req, reply) => {
        const { pizzaType, amount } = req.body as {
            pizzaType: string;
            amount: number;
        };

        try {
            const orderingResponse = await orderingClient.markOrderReady(
                pizzaType,
                amount,
            );

            return reply.send({
                success: true,
                orderingServiceResponse: orderingResponse,
            });
        } catch (error) {
            app.log.error(error);
            return reply.code(500).send({
                success: false,
                error: error instanceof Error ? error.message : 'Unknown error',
            });
        }
    });
}
