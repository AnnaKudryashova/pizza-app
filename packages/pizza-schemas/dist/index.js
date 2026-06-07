import { z } from 'zod';
import { buildRestContract } from '@lokalise/api-contracts';
const pizzaOrderSchema = z.object({
    pizzaType: z.string().min(1, 'Pizza type is required'),
    amount: z.number().int().positive('Amount must be a positive integer'),
});
const checkAvailabilityResponseSchema = z.object({
    ready: z.boolean(),
    message: z.string().optional(),
});
export const MARK_READY_CONTRACT = buildRestContract({
    method: 'post',
    pathResolver: () => '/mark-ready',
    requestBodySchema: pizzaOrderSchema,
    successResponseBodySchema: checkAvailabilityResponseSchema,
});
