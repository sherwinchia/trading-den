import data from '$lib/data/data.json';
import { writable } from 'svelte/store';
export const tickers = writable([]);

tickers.set(
	data.map((data) => {
		return data.code;
	})
);
