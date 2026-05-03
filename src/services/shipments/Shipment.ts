export type ShipmentItem = {
    ingredientName: string;
    quantity: number;
    unit?: string;
};

export type Shipment = {
    id: string;
    customerName: string;
    warehouse: string;
    ingredients: ShipmentItem[];
    createdAt: Date;
    status: 'accepted' | 'rejected';
    rejectionReason?: string;
};

export type ShipmentInput = {
    customerName: string;
    warehouse: string;
    ingredients: ShipmentItem[];
};
