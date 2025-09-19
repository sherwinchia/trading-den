<script lang="ts">
	import { handleToggleSidebar } from '../stores/sidebar';

	import Icon from '@iconify/svelte';
	import Button from '$lib/components/ui/Button.svelte';
</script>

<div
	class="border-dark-border hidden h-14 items-center justify-between border-b bg-black px-3 md:flex"
>
	<Button onclick={handleToggleSidebar} variant="ghost" isIcon={true}>
		<Icon icon="material-symbols:menu-rounded" class="text-md" />
	</Button>

	<div class="flex items-center"></div>
</div>

<style></style>
