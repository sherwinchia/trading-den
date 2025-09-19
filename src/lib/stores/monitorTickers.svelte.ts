interface Ticker {
	id: string;
	ticker: string;
}

import { v4 as uuidv4 } from 'uuid';

class MonitorTickers {
	tickers = $state<Ticker[]>([]);
	isBrowser = typeof window !== 'undefined';

	constructor() {
		if (this.isBrowser) {
			const storedmonitorTickers = localStorage.getItem('monitorTickers');
			this.tickers = storedmonitorTickers ? JSON.parse(storedmonitorTickers) : [];
		}
	}

	addTicker(ticker: string) {
		this.tickers.push({
			id: uuidv4(),
			ticker: ticker
		});
		// this.tickers = [
		// 	...this.tickers,
		// 	{
		// 		id: uuidv4(),
		// 		ticker: ticker
		// 	}
		// ];
		localStorage.setItem('monitorTickers', JSON.stringify(this.tickers));
	}

	updateTicker(ticker: Ticker) {
		console.log('before', this.tickers);
		const index = this.tickers.findIndex((item) => item.id === ticker.id);

		if (!ticker) return;
		this.tickers[index].ticker = ticker.ticker;

		console.log('fater', this.tickers);
		localStorage.setItem('monitorTickers', JSON.stringify(this.tickers));
	}

	removeTicker(id: string) {
		this.tickers = this.tickers.filter((ticker) => ticker.id !== id);
		localStorage.setItem('monitorTickers', JSON.stringify(this.tickers));
	}
}

export const monitorTickers = new MonitorTickers();
