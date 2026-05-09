import { z } from 'zod';
declare const pizzaOrderSchema: z.ZodObject<{
    pizzaType: z.ZodString;
    amount: z.ZodNumber;
}, z.core.$strip>;
declare const checkAvailabilityResponseSchema: z.ZodObject<{
    ready: z.ZodBoolean;
    message: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export declare const MARK_READY_CONTRACT: import("@lokalise/api-contracts").PayloadRouteDefinition<z.ZodObject<{
    pizzaType: z.ZodString;
    amount: z.ZodNumber;
}, z.core.$strip>, z.ZodObject<{
    ready: z.ZodBoolean;
    message: z.ZodOptional<z.ZodString>;
}, z.core.$strip>, undefined, undefined, undefined, undefined, false, false, undefined>;
export type PizzaOrder = z.infer<typeof pizzaOrderSchema>;
export type CheckAvailabilityResponse = z.infer<typeof checkAvailabilityResponseSchema>;
export {};
