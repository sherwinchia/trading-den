<script lang="ts">
	import '../app.css';
	import Sidebar from '$lib/components/Sidebar.svelte';
	import TopBar from '$lib/components/TopBar.svelte';
	import { isSidebarOpen } from '$lib/stores/sidebar';
	import Button from '$lib/components/ui/Button.svelte';
	import Icon from '@iconify/svelte';
	let { children } = $props();
</script>

<main
	class="font-poppins flex max-h-screen min-h-screen flex-col overflow-hidden overflow-y-auto border-inherit text-sm text-neutral-300 dark:bg-black"
	id="main"
>
	<Sidebar />

	<div
		class={`relative mx-auto flex h-screen w-full flex-col overflow-hidden ${$isSidebarOpen ? 'pl-52' : 'pl-14'}`}
	>
		<TopBar />
		<div class="flex max-h-full w-full flex-1 overflow-hidden">
			{@render children()}
			<div
				class="border-dark-border no-scrollbar flex max-h-full min-w-10 flex-col gap-2 overflow-y-auto border-l bg-black p-2"
			>
				<Button onclick={() => {}} variant="ghost" isIcon={true}>
					<Icon icon="material-symbols:star"></Icon>
				</Button>
				<Button onclick={() => {}} variant="ghost" isIcon={true}>
					<Icon icon="material-symbols:note"></Icon>
				</Button>
			</div>
		</div>
	</div>
</main>
