<script lang="ts">
	import { v4 as uuidv4 } from 'uuid';

	import TvChartContainer from '$lib/components/chart/TVChartContainer.svelte';
	import { monitorTickers } from '$lib/stores/monitorTickers.svelte';
</script>

<div class="flex flex-col flex-1 p-2 overflow-y-auto">
	<div
		class="grid flex-1 h-full grid-cols-3 gap-2"
		style={`grid-template-columns: repeat(${4}, minmax(0, 1fr));`}
	>
		{#if monitorTickers.tickers.length > 0}
			{#each monitorTickers.tickers as data}
				<div class="relative flex flex-col h-full overflow-hidden border-dark-border">
					<TvChartContainer ticker={data.ticker} key={`${data.id}`} id={data.id} />
				</div>
			{/each}
		{/if}

		<button
			type="button"
			class="h-full px-2 py-1 bg-black border rounded-lg cursor-pointer border-dark-border"
			onclick={() => {
				monitorTickers.addTicker('BBCA');
			}}
		>
			Add Chart
		</button>
	</div>
</div>

<style></style>
