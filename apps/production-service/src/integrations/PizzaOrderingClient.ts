import { Client } from 'undici';

type PizzaOrder = {
    pizzaType: string;
    amount: number;
};

export class PizzaOrderingClient {
    private client: Client;

    constructor(baseUrl: string) {
        this.client = new Client(baseUrl);
    }

    async markOrderReady(pizzaType: string, amount: number) {
        const body: PizzaOrder = { pizzaType, amount };
        console.log('markOrderReady body:', body);

        const res = await this.client.request({
            method: 'POST',
            path: '/orders/mark-ready',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(body),
        });

        const json = await res.body.json();
        return {
            statusCode: res.statusCode,
            body: json,
        };
    }

    async close() {
        await this.client.close();
    }
}
