import fastify from 'fastify';
import { registerHealthcheckController } from './controllers/healthcheckController';
import { registerShipmentController } from './controllers/shipmentController';
import { registerAvailabilityController } from './controllers/availabilityController';
import { errorHandler } from './infrastructure/errorHandler';
import { ShipmentRepository } from './repositories/shipmentRepository';
import { ShipmentService } from './services/shipmentService';
import { WorkingHoursValidationStrategy } from './services/shipments/strategies/WorkingHoursValidationStrategy';
import { MinimumUnitsValidationStrategy } from './services/shipments/strategies/MinimumUnitsValidationStrategy';
import { db } from './db/db';

export function createApp() {
    const app = fastify({ logger: true });

    const shipmentRepository = new ShipmentRepository(db);
    const shipmentService = new ShipmentService(shipmentRepository, [
        new WorkingHoursValidationStrategy(),
        new MinimumUnitsValidationStrategy(),
    ]);
    registerHealthcheckController(app);
    registerShipmentController(app, shipmentService);
    registerAvailabilityController(app);
    app.setErrorHandler(errorHandler);

    return app;
}
