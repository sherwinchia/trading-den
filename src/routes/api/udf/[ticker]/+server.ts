import { json } from '@sveltejs/kit';
import type { RequestHandler } from '../../stocks/[ticker]/$types';
import yahooFinance from 'yahoo-finance2';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function formatDataToUDF(data: any) {
	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	return data.map((item: any) => {
		return {
			time: new Date(item.date).getTime(), //Milliseconds
			open: item.open,
			high: item.high,
			low: item.low,
			close: item.close,
			volume: item.volume
		};
	});
}

export const GET: RequestHandler = async ({ url, params }) => {
	const { ticker } = params;
	const searchParams = url.searchParams;

	const resolution = (searchParams.get('resolution') as '1d' | '1wk' | '1mo' | undefined) || '1d'; // Default to daily if no resolution is provided
	const from = parseInt(searchParams.get('from') || '0'); // From timestamp
	const to = parseInt(searchParams.get('to') || String(Date.now() / 1000));

	try {
		// Fetch historical data from Yahoo Finance
		const historicalData = await yahooFinance.historical(`${ticker}.JK`, {
			period1: from,
			period2: to,
			interval: resolution
		});

		// Format data into TradingView UDF format
		const formattedData = formatDataToUDF(historicalData);

		return json(formattedData, { status: 200 });
		// eslint-disable-next-line @typescript-eslint/no-explicit-any
	} catch (error: any) {
		console.error('Error fetching historical data:', error);
		return json([], { status: 200 });
		// return json({ error: 'Failed to fetch historical data' }, { status: 500 });
	}
};
