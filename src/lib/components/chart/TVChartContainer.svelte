<script>
	import { browser } from '$app/environment';
	import { widget } from '$lib/charting_library';
	import { onDestroy, onMount } from 'svelte';
	import { tickers } from '$lib/stores/tickers';
	import Icon from '@iconify/svelte';
	import { monitorTickers } from '$lib/stores/monitorTickers.svelte';
	// @ts-ignore
	// @ts-ignore
	import { StudyPlotType } from '$lib/charting_library';
	import Button from '../ui/Button.svelte';

	let { ticker, key = 'tv-chart-container', id, disableInput = false } = $props();
	// @ts-ignore
	let tvWidget;
	function getLanguageFromURL() {
		const regex = new RegExp('[\\?&]lang=([^&#]*)');
		const results = regex.exec(window.location.search);
		return results === null ? null : decodeURIComponent(results[1].replace(/\+/g, ' '));
	}

	const getSavedData = () => {
		try {
			// @ts-ignore
			return JSON.parse(localStorage.getItem('tradingViewLastState'));
		} catch (e) {
			console.log('Error parsing saved data');
			return undefined;
		}
	};

	// @ts-ignore
	const handleInitChart = (newTicker) => {
		if (!browser) return;

		const widgetOptions = {
			symbol: newTicker,
			saved_data: getSavedData(),
			interval: '1D',
			container: key,
			library_path: '/charting_library/',
			locale: getLanguageFromURL() || 'en',
			timezone: 'Asia/Jakarta',
			charts_storage_api_version: '1.1',
			client_id: 'tradingview.com',
			user_id: 'public_user_id',
			fullscreen: false,
			autosize: true,
			toolbar_bg: '#000000',
			theme: 'dark',
			loading_screen: {
				backgroundColor: '#000000',
				foregroundColor: '#2F2F2F'
			},
			overrides: {
				// Set the default chart type to 'Line' with markers
				'mainSeriesProperties.style': 1,
				'mainSeriesProperties.lineStyle.color': '#2862FF', // Line color
				'mainSeriesProperties.lineStyle.linewidth': 2, // Line width
				'mainSeriesProperties.priceLineVisible': true,
				'paneProperties.legendProperties.showStudyTitles': true,
				'paneProperties.legendProperties.showStudyValues': false,
				'paneProperties.legendProperties.showSeriesTitle': false, //ticker and interval
				'paneProperties.legendProperties.showSeriesOHLC': false,
				'paneProperties.background': '#000000',
				'paneProperties.separatorColor': '#2F2F2F',
				'paneProperties.vertGridProperties.color': '#141414',
				'paneProperties.horzGridProperties.color': '#141414',
				'paneProperties.legendProperties.showVolume': true,
				'mainSeriesProperties.statusViewStyle.showExchange': false,
				'paneProperties.crossHairProperties.color': '#2F2F2F',
				'scalesProperties.lineColor': '#2F2F2F',
				'scalesProperties.textColor': '#dddddd',
				'mainSeriesProperties.candleStyle.upColor': '#80FF6C',
				'mainSeriesProperties.barStyle.upColor': '#80FF6C',
				'mainSeriesProperties.candleStyle.downColor': '#FF1850',
				'mainSeriesProperties.barStyle.downColor': '#FF1850',
				'mainSeriesProperties.candleStyle.borderUpColor': '#80FF6C',
				'mainSeriesProperties.candleStyle.borderDownColor': '#FF1850',
				'mainSeriesProperties.candleStyle.wickUpColor': '#80FF6C',
				'mainSeriesProperties.candleStyle.wickDownColor': '#FF1850',
				'mainSeriesProperties.areaStyle.color1': '#80FF6C',
				'mainSeriesProperties.areaStyle.color2': '#FF1850',
				'mainSeriesProperties.areaStyle.linecolor': '#80FF6C',
				'mainSeriesProperties.areaStyle.linewidth': 2,
				'mainSeriesProperties.hollowCandleStyle.upColor': '#80FF6C',
				'mainSeriesProperties.hollowCandleStyle.downColor': '#FF1850',
				'mainSeriesProperties.hollowCandleStyle.borderUpColor': '#80FF6C',
				'mainSeriesProperties.hollowCandleStyle.borderDownColor': '#FF1850',
				'mainSeriesProperties.hollowCandleStyle.wickUpColor': '#80FF6C',
				'mainSeriesProperties.hollowCandleStyle.wickDownColor': '#FF1850',
				'mainSeriesProperties.baselineStyle.topLineColor': '#80FF6C',
				'mainSeriesProperties.baselineStyle.bottomLineColor': '#FF1850',
				'mainSeriesProperties.baselineStyle.topFillColor1': '#80FF6C',
				'mainSeriesProperties.baselineStyle.bottomFillColor1': '#FF1850',
				'timeScale.rightOffset': 5,
				'timeScale.barSpacing': 6,
				'timeScale.minBarSpacing': 4,
				'timeScale.countdown': true,
				'countdown.minutes.color': '#dddddd',
				'countdown.seconds.color': '#dddddd',
				'countdown.day.color': '#dddddd',
				'countdown.hour.color': '#dddddd',
				'countdown.minute.color': '#dddddd',
				'countdown.second.color': '#dddddd'
			},
			studies_overrides: {
				'volume.volumePanePlacement': 'NEW_PANE',
				'volume.color.0': '#26A69A', // Color for bullish volume
				'volume.color.1': '#EF5350' // Color for bearish volume
			},
			disabled_features: [
				'legend_widget',
				'symbol_search_hot_key',
				'header_quick_search',
				'header_symbol_search',
				'compare_symbol_search_spread_operators',
				// 'studies_symbol_search_spread_operators',
				'allow_arbitrary_symbol_search_input',
				'header_compare',
				// 'popup_hints',
				'header_symbol_search',
				'header_quick_search',
				'header_fullscreen_button',
				// 'header_saveload',
				// // 'header_settings',
				// 'header_undo_redo',
				// 'header_screenshot',
				// 'border_around_the_chart',
				'control_bar',
				// 'display_legend_on_all_charts',
				// 'display_market_status',
				// 'property_pages',
				// 'show_chart_property_page',
				// 'snapshot_trading_drawings',
				// 'source_selection_markers',
				// 'study_symbol_ticker_description',
				// 'auto_enable_symbol_labels',
				// 'symbol_info',
				'timeframes_toolbar', // Disables the timeframe buttons
				'timezone_menu' // Disables the timezone dropdown
				// 'legend_context_menu', // Disables right-click context menus for legends
				// 'go_to_date', // Disables "go to date" option
				// 'context_menus', // Disables context menus
				// 'control_bar'
				// 'header_indicators',
				// 'header_resolutions',
				// 'header_chart_type',
				// 'use_localstorage_for_settings'
			],
			enabled_features: [
				'format_button_in_legend',
				'hide_left_toolbar_by_default',
				'save_chart_properties_to_local_storage',
				// 'countdown',
				'study_dialog_button'
				// 'use_localstorage_for_settings',
				// 'timeframes_toolbar',
			],
			datafeed: {
				// @ts-ignore
				onReady: (callback) => {
					callback({
						supports_search: false,
						supports_group_request: false,
						supports_marks: false,
						supports_timescale_marks: false,
						supports_time: true,
						supports_symbol_search: false,
						supports_resolution: true
					});
				},
				// @ts-ignore
				resolveSymbol: (symbolName, onSymbolResolvedCallback) => {
					onSymbolResolvedCallback({
						name: symbolName,
						full_name: symbolName,
						ticker: symbolName,
						has_intraday: true,
						has_no_volume: false,
						supported_resolutions: ['D', 'W', 'M'],
						minmov: 1, // here
						pricescale: 1, //here

						has_weekly_and_monthly: false,
						visible_plots_set: 'ohlcv',
						volume_precision: 2
					});
				},
				// @ts-ignore
				getBars: (symbolInfo, resolution, periodParams, onHistoryCallback, onErrorCallback) => {
					// @ts-ignore
					// @ts-ignore
					// @ts-ignore
					// @ts-ignore
					const { from, to, firstDataRequest } = periodParams;

					const url = `/api/udf/${symbolInfo.ticker}?resolution=${resolution.toLowerCase()}&from=${from}&to=${to}`;

					fetch(url)
						.then((response) => {
							return response.json();
						})
						.then((data) => {
							onHistoryCallback(data, { noData: false });
						})
						.catch((error) => {
							onErrorCallback(error, { noData: false });
						});
				}
			},
			custom_css_url: '/css/tradingview.css'
		};

		// @ts-ignore
		tvWidget = new widget(widgetOptions);

		tvWidget.onChartReady(() => {
			// @ts-ignore
			tvWidget.subscribe('onAutoSaveNeeded', () => {
				try {
					// @ts-ignore
					tvWidget.save((event) => {
						// eslint-disable-next-line prefer-const
						// @ts-ignore
						let chartEvent = event;

						// @ts-ignore
						chartEvent.charts.forEach((chart) => {
							// Iterate through each pane in the current chart
							// @ts-ignore
							chart.panes.forEach((pane) => {
								// Filter out sources where type is 'Study'
								pane.sources = pane.sources.filter(
									// @ts-ignore
									(source) =>
										!(
											(source.type === 'Study' &&
												source.metaInfo?.description === 'Holders Over Time') ||
											(source.type === 'Study' &&
												source.metaInfo?.description === 'Social Mentions')
										)
								);
							});
						});

						localStorage.setItem('tradingViewLastState', JSON.stringify(chartEvent));
					});
				} catch (e) {
					console.log('Error saving chart state');
				}
			});
		});
	};

	// @ts-ignore
	const handleDeleteTicker = (id) => {
		monitorTickers.removeTicker(id);
	};

	onMount(() => {
		const interval = setInterval(() => {
			if (document.getElementById(key)) {
				handleInitChart(ticker);
				clearInterval(interval);
			}
		}, 100);
	});

	onDestroy(() => {
		// @ts-ignore
		if (tvWidget) {
			tvWidget.remove();
		}
	});

	// @ts-ignore
	const handleSelectTicker = (newTicker) => {
		monitorTickers.updateTicker({
			id: id,
			ticker: newTicker
		});
	};

	// @ts-ignore
	let relatedTickers = $state([]);
	let tickerInput = $state();

	const handleInputChange = () => {
		relatedTickers = $tickers.filter((ticker) => ticker.includes(tickerInput.toUpperCase()));
		console.log({ relatedTickers });
	};

	// @ts-ignore
	const handleFormSubmit = (event) => {
		event.preventDefault();

		let ticker = $tickers.find((ticker) => {
			return ticker.toUpperCase() === tickerInput.toUpperCase();
		});

		if (!ticker) {
			return;
		}

		handleSelectTicker(tickerInput);
		showList = false;
	};

	let showList = $state(false);

	$effect(() => {
		handleInitChart(ticker);
		tickerInput = ticker;
	});
</script>

<div class="border-dark-border relative flex flex-1 flex-col overflow-hidden rounded-md border">
	<div class="border-dark-border relative border-b bg-black p-2">
		<div class="relative">
			{#if disableInput}
				<div class="w-full px-2 py-1">
					{ticker}
				</div>
			{:else}
				<form onsubmit={handleFormSubmit} class="flex">
					<input
						type="text"
						bind:value={tickerInput}
						class="w-full px-2 py-1 uppercase"
						oninput={handleInputChange}
						onclick={() => {
							showList = !showList;
						}}
					/>
					{#if id}
						<Button
							variant={'ghost'}
							isIcon={true}
							iconSize="xs"
							onclick={() => {
								handleDeleteTicker(id);
							}}
						>
							<Icon icon="tabler:trash"></Icon>
						</Button>
					{/if}
				</form>
			{/if}
		</div>
	</div>
	<div id={key} class="h-full w-full flex-1 bg-black"></div>
	{#if showList}
		<div
			class="border-dark-border absolute inset-[1px] top-12 z-10 flex flex-col gap-1 overflow-hidden overflow-y-auto rounded-lg bg-black p-1"
		>
			{#if relatedTickers.length > 0}
				{#each relatedTickers as ticker}
					<Button
						variant="ghost"
						type="button"
						class=""
						onclick={() => {
							handleSelectTicker(ticker);
							showList = !showList;
						}}
					>
						{ticker}
					</Button>
				{/each}
			{:else}
				{#each $tickers as ticker}
					<Button
						variant="ghost"
						class=""
						onclick={() => {
							handleSelectTicker(ticker);
							showList = !showList;
						}}
					>
						{ticker}
					</Button>
				{/each}
			{/if}
		</div>
	{/if}
</div>

<style>
</style>
