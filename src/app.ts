import fastify from 'fastify';
import { registerHealthcheckController } from './controllers/healthcheckController';
import { registerPizzaIngredientsController } from './controllers/pizzaIngredientsController';
import { errorHandler } from './infrastructure/errorHandler';

export function createApp() {
    const app = fastify();

    registerHealthcheckController(app);
    registerPizzaIngredientsController(app);
    app.setErrorHandler(errorHandler);

    return app;
}
