<script lang="ts">
	import { onMount } from 'svelte';
	import TvChartContainer from '$lib/components/chart/TVChartContainer.svelte';
	import { sortedTickers, groupedTickers } from '$lib/data/tickers';
	import axios from 'axios';
	import { userSettings } from '$lib/stores/userSettings.svelte';

	let activeIndex = $state(0);
	let visibleTickers = $state<string[]>([]);
	let selectedSector = $state<Sector>(userSettings.screenerSector);
	let filteredTickers = $state<string[]>([...sortedTickers]);

	onMount(() => {
		handleSelectSector();
	});

	const columsOptions = [
		{ value: 1, label: '1' },
		{ value: 4, label: '4' },
		{ value: 6, label: '6' },
		{ value: 8, label: '8' }
	];

	function handleKeyDown(event: KeyboardEvent) {
		const step = userSettings.screenertotalCharts;
		const tickersLength = sortedTickers.length;

		if (event.key.toLowerCase() === 'arrowright') {
			activeIndex = (activeIndex + step) % tickersLength;
		}

		if (event.key.toLowerCase() === 'arrowleft') {
			activeIndex = (activeIndex - step + tickersLength) % tickersLength;
		}

		updateVisibleTickers(userSettings.screenertotalCharts);
	}

	onMount(() => {
		window.addEventListener('keydown', handleKeyDown);

		return () => {
			window.removeEventListener('keydown', handleKeyDown);
		};
	});

	function updateVisibleTickers(columns: number) {
		const startIndex = activeIndex;
		const step = columns;
		const tickersLength = filteredTickers.length;

		visibleTickers = [];

		// Calculate endIndex correctly accounting for wrap-around using modulo
		let newTickers: string[] = [];
		for (let i = 0; i < step; i++) {
			newTickers.push(filteredTickers[(startIndex + i) % tickersLength]);
		}

		newTickers.forEach((element, index) => {
			visibleTickers[index] = element;
		});

		// getTickerData(newTickers);
	}

	// const getTickerData = async (currentTickers) => {
	// 	for (let ticker of currentTickers) {
	// 		const response = await axios.get(`/api/stocks/${ticker}`);
	// 		const data = response.data;
	// 		console.log(data); // Do something with the data if needed
	// 	}
	// };

	onMount(() => {
		updateVisibleTickers(userSettings.screenertotalCharts);
	});

	const getGridNumber = (totalCharts: number) => {
		console.log({ totalCharts });

		if (totalCharts === 1) {
			return '1';
		}
		if (totalCharts === 4) {
			return '2';
		}
		if (totalCharts === 6) {
			return '3';
		}
		if (totalCharts === 8) {
			return '4';
		}
	};

	const handleSelectSector = () => {
		userSettings.setScreenerSector(selectedSector as Sector);

		if (selectedSector === 'all') {
			filteredTickers = [...sortedTickers];
		} else {
			const targetSector = groupedTickers.find((group) => group.sector === selectedSector);

			if (targetSector) {
				filteredTickers = [...targetSector.tickers];
			}
		}

		activeIndex = 0;

		updateVisibleTickers(userSettings.screenertotalCharts);
	};
</script>

<section class="flex flex-1 flex-col bg-black">
	<div class="border-dark-border flex items-center gap-2 border-b p-2">
		<select
			name=""
			class="border-dark-border h-7 w-fit rounded-lg border px-1"
			bind:value={selectedSector}
			onchange={handleSelectSector}
		>
			<option label="All" value={'all'}> </option>
			{#each groupedTickers as group}
				<option label={group.sector} value={group.sector}> </option>
			{/each}
		</select>
		<div class="ml-auto flex items-center gap-2">
			{#each columsOptions as option}
				<button
					type="button"
					class="border-dark-border flex size-7 cursor-pointer items-center justify-center rounded-lg border"
					onclick={() => {
						userSettings.setScreenerTotalCharts(option.value);
						updateVisibleTickers(userSettings.screenertotalCharts);
					}}
				>
					{option.label}
				</button>
			{/each}
		</div>
	</div>
	<div
		class="border-dark-border relative grid h-full flex-1 flex-col gap-2 overflow-hidden bg-black p-2"
		style={`grid-template-columns: repeat(${getGridNumber(userSettings.screenertotalCharts)}, minmax(0, 1fr));`}
	>
		<!-- Loop based on $userSettings.column value -->
		{#each visibleTickers as ticker, index}
			<TvChartContainer disableInput={true} {ticker} key={`screening-${index}`} id={index} />
		{/each}
	</div>
</section>
