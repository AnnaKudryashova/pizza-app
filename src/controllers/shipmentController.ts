import { FastifyInstance, FastifyRequest } from 'fastify';
import { z } from 'zod';
import { ShipmentService } from '../services/shipmentService';
import { ShipmentInput } from '../services/shipments/Shipment';

const SHIPMENT_SCHEMA = z.object({
    customerName: z.string().min(1),
    warehouse: z.enum(['CENTER', 'NORTH', 'SOUTH']),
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

export type ShipmentRequestBody = z.infer<typeof SHIPMENT_SCHEMA>;

export function registerShipmentController(
    app: FastifyInstance,
    shipmentService: ShipmentService,
) {
    app.post('/shipments', {
        handler: async (
            req: FastifyRequest<{ Body: ShipmentRequestBody }>,
            res,
        ) => {
            const body = SHIPMENT_SCHEMA.parse(req.body);

            const input: ShipmentInput = {
                customerName: body.customerName,
                warehouse: body.warehouse,
                ingredients: body.ingredients.map((item) => ({
                    ingredientName: item.name,
                    quantity: item.quantity,
                    unit: item.unit,
                })),
            };

            const shipments = await shipmentService.registerShipment(input);

            return res.send(shipments);
        },
    });

    app.get('/shipments', {
        handler: async (_req, res) => {
            const shipments =
                await shipmentService['repository'].getAllShipments();
            return res.send(shipments);
        },
    });

    app.get('/shipments/:id', {
        handler: async (
            req: FastifyRequest<{ Params: { id: string } }>,
            res,
        ) => {
            const { id } = req.params;
            const shipment =
                await shipmentService['repository'].getShipmentById(id);

            if (!shipment) {
                return res.code(404).send({ message: 'Shipment not found' });
            }

            return res.send(shipment);
        },
    });

    app.delete('/shipments/:id', {
        handler: async (
            req: FastifyRequest<{ Params: { id: string } }>,
            res,
        ) => {
            const { id } = req.params;
            await shipmentService['repository'].deleteShipment(id);
            return res.code(204).send();
        },
    });
}
