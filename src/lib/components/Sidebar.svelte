<script lang="ts">
	import { browser } from '$app/environment';
	import { onMount } from 'svelte';
	import Icon from '@iconify/svelte';
	import { isSidebarOpen } from '$lib/stores/sidebar';

	const navigations = [
		{
			name: 'Home',
			href: '/',
			icon: 'material-symbols:home'
		},
		{
			name: 'Sector',
			href: '/sector',
			icon: 'maki:industry'
		},
		{
			name: 'Screening',
			href: '/screening',
			icon: 'basil:binocular-solid'
		}
	];

	//detect screen width on resize, if it's less than 1024px, hide the navbar
	// onMount(() => {
	// 	const handleResize = () => {
	// 		if (!browser) return;
	// 		if (window.innerWidth < 768) {
	// 			showNavbar = false;
	// 		} else {
	// 			showNavbar = true;
	// 		}
	// 	};
	// 	handleResize();
	// 	window.addEventListener('resize', handleResize);

	// 	return () => {
	// 		window.removeEventListener('resize', handleResize);
	// 	};
	// });
</script>

<!-- <nav
	class="border-dark-border fixed inset-x-0 top-0 z-[99] h-fit border-b bg-neutral-900 p-3 md:hidden"
>
	<div class="flex items-center">
		<a href="/" class="flex items-center gap-2">
			<div>Trading Den</div>
		</a>
		<button
			type="button"
			on:click={() => {
				showNavbar = !showNavbar;
			}}
			class="flex items-center justify-center border rounded-lg border-dark-border size-7"
			><Icon icon="material-symbols:menu-rounded" class="text-md" />
		</button>
	</div>
</nav> -->

<nav
	class={`border-dark-border fixed inset-y-0 left-0 z-[100] flex  flex-col gap-3 overflow-hidden border-r bg-black p-3 ${$isSidebarOpen ? 'max-w-52 min-w-52' : 'max-w-14 min-w-14'}`}
>
	<div class="flex flex-1 flex-col">
		<a href="/" class="flex items-center gap-2 p-2">
			{#if $isSidebarOpen}
				<div>Trading Den</div>
			{:else}
				<div>TD</div>
			{/if}
		</a>

		<div class="flex flex-col">
			{#each navigations as nav}
				<a
					href={nav.href}
					class="flex items-center gap-2 p-2 text-sm text-neutral-400 hover:text-neutral-200"
				>
					<Icon icon={nav.icon} class="text-base"></Icon>
					{#if $isSidebarOpen}
						<span> {nav.name}</span>
					{/if}
				</a>
			{/each}
		</div>

		<button
			type="button"
			on:click={() => {
				// showNavbar = !showNavbar;
			}}
			class="border-dark-border mr-2 flex size-7 items-center justify-center rounded-lg border md:hidden"
			><Icon icon="iconoir:xmark" class="text-lg" />
		</button>
	</div>
</nav>

<style></style>
