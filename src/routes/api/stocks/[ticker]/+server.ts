import { json } from '@sveltejs/kit';
import type { RequestHandler } from '../../stocks/[ticker]/$types';
import yahooFinance from 'yahoo-finance2';

export const GET: RequestHandler = async ({ params }) => {
	const { ticker } = params;

	if (!ticker) {
		return json({ message: 'Ticker is required' }, { status: 400 });
	}

	try {
		const results = await yahooFinance.quote(`${ticker}.JK`);

		console.log(results);

		return json(results, { status: 200 });
		// eslint-disable-next-line @typescript-eslint/no-explicit-any
	} catch (error: any) {
		return json(error.response, { status: 500 });
	}
};
