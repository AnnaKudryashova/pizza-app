import { ZodError } from 'zod';

export const errorHandler = (error: any, _req: any, res: any) => {
    if (error instanceof ZodError) {
        return res.status(400).send(error.issues);
    }

    return res.status(500).send('Internal Server Error');
};
