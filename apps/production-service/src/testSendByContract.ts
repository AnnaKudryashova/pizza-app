import { Client } from 'undici';
import { sendByContract } from '@lokalise/backend-http-client';
import { MARK_PIZZA_READY_CONTRACT } from 'pizza-schemas';

async function main() {
    const client = new Client('http://localhost:3001');

    try {
        console.log('Sending request via sendByContract...');

        const response = await sendByContract(
            client,
            MARK_PIZZA_READY_CONTRACT as any,
            {
                body: {
                    pizzaType: 'Margherita',
                    amount: 2,
                },
            },
            {
                requestLabel: 'Direct test: Mark pizza order ready',
            },
        );

        console.log('sendByContract SUCCESS, response body:');
        console.log(response);
    } catch (error) {
        console.error('sendByContract ERROR:');
        console.error(error);
    } finally {
        await client.close();
        console.log('Client closed');
    }
}

main().catch((err) => {
    console.error('Fatal error in testSendByContract:', err);
});
