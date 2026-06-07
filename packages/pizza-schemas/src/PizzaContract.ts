import { buildRestContract } from '@lokalise/api-contracts';
import z from 'zod';

export const PIZZA_ORDER_SCHEMA = z.object({
    pizzaType: z.string().min(1, 'Pizza type is required'),
    amount: z.number().int().positive('Amount must be a positive integer'),
});

export const PIZZA_READY_RESPONSE_SCHEMA = z.object({
    pizzas: z.array(
        z.object({
            pizzaType: z.string(),
            amount: z.number().int().positive(),
            ready: z.boolean(),
        }),
    ),
});

export const MARK_PIZZA_READY_CONTRACT = buildRestContract({
    method: 'post',
    description: 'Mark received pizza orders as ready and return made pizzas',
    requestBodySchema: PIZZA_ORDER_SCHEMA,
    successResponseBodySchema: PIZZA_READY_RESPONSE_SCHEMA,
    pathResolver: () => '/orders/mark-ready',
});
