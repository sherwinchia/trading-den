<script lang="ts">
	import { browser } from '$app/environment';
	import { onMount } from 'svelte';
	export let options = {};
	const SCRIPT_ID = 'tradingview-widget-script';

	export let ticker = 'BBCA';
	export let key = '';
	export let type: 'widget' | 'chart' = 'widget';
	export let chartId: string = 'ojVKuzMN';

	let CONTAINER_ID = `svelte-tradingview-widget-${key}`;

	onMount(() => {
		const interval = setInterval(() => {
			console.log('interval running');
			if (document.getElementById(CONTAINER_ID)) {
				appendScript(initWidget);
				initWidget();

				clearInterval(interval);
			}
		}, 100);
	});

	function initWidget() {
		// @ts-ignore
		if (typeof TradingView !== 'undefined') {
			if (type === 'widget') {
				//@ts-ignore
				new window.TradingView.widget(
					Object.assign(
						{ container_id: CONTAINER_ID },
						{
							autosize: true,
							symbol: `IDX:${ticker}`,
							interval: 'D',
							timezone: 'Asia/Jakarta',
							theme: 'dark',
							style: '1',
							locale: 'en',
							backgroundColor: 'rgba(0, 0, 0, 1)',
							gridColor: 'rgba(101, 101, 101, 0.06)',
							hide_top_toolbar: false,
							hide_legend: true,
							withdateranges: true,
							hide_side_toolbar: false,
							allow_symbol_change: true,
							save_image: true,
							support_host: 'https://www.tradingview.com',
							enable_publishing: true,

							studies: [
								{
									id: 'MASimple@tv-basicstudies',
									inputs: {
										length: 5
									}
								},
								{
									id: 'MASimple@tv-basicstudies',
									inputs: {
										length: 20,
										color: '#2862FF'
									}
								},
								{
									id: 'MASimple@tv-basicstudies',
									inputs: {
										length: 50,
										color: '#4CAF50'
									}
								},

								{ id: 'MACD@tv-basicstudies' } // MACD indicator

								// {
								// 	id: 'IchimokuCloud@tv-basicstudies',
								// 	inputs: { period: 9 ,}
								// }
							],
							studies_overrides: {
								'moving average.ma.color': '#2862FF',
								'moving average.ma.linewidth': 2
							}
						}
					)
				);
			}

			if (type === 'chart') {
				var tradingview_embed_options = {
					autosize: true,
					chart: chartId
				};

				// @ts-ignore
				new window.TradingView.chart(
					Object.assign({ container_id: CONTAINER_ID }, tradingview_embed_options)
				);
			}
		}
	}

	// @ts-ignore
	function appendScript(onload) {
		if (document.getElementById(SCRIPT_ID) === null) {
			const script = document.createElement('script');
			script.id = SCRIPT_ID;
			script.type = 'text/javascript';
			script.async = true;
			script.src = 'https://s3.tradingview.com/tv.js';
			script.onload = onload;
			document.getElementsByTagName('head')[0].appendChild(script);
		} else {
			const script = document.getElementById(SCRIPT_ID);
			// @ts-ignore
			const oldOnload = script.onload;
			// @ts-ignore
			return (script.onload = () => {
				// @ts-ignore
				oldOnload();
				onload();
			});
		}
	}

	const handleTickerChange = () => {
		if (browser && document.getElementById(CONTAINER_ID) && ticker) {
			initWidget();
		}
	};

	$: ticker, handleTickerChange();
</script>

<div id={CONTAINER_ID} class="flex-1 w-full p-1"></div>
