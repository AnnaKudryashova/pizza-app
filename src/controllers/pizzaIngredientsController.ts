import { FastifyInstance, FastifyRequest } from 'fastify';
import { z } from 'zod';

const INGREDIENTS_SCHEMA = z.object({
    customerName: z.string().min(1),
    ingredients: z
        .array(
            z.object({
                name: z.string().min(1),
                quantity: z.number().int().min(1),
                unit: z.enum(['kg', 'l', 'piece', 'carton']).optional(),
            }),
        )
        .min(1, 'at least one ingredient should be'),
});

export type IngredientsStock = z.infer<typeof INGREDIENTS_SCHEMA>;

export function registerPizzaIngredientsController(app: FastifyInstance) {
    app.post('/ingredients/stock', {
        handler: async (
            req: FastifyRequest<{
                Body: IngredientsStock;
            }>,
            res,
        ) => {
            const body = INGREDIENTS_SCHEMA.parse(req.body);
            console.log('Order received: ', body);
            await res.send('OK');
        },
    });
}
