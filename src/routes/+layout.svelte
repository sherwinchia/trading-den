<script lang="ts">
	import Footer from '$lib/components/Footer.svelte';
	import Navbar from '$lib/components/Navbar.svelte';
	import '../app.css';
	let { children } = $props();
</script>

<Navbar />
<main
	class="font-poppins flex min-h-screen flex-col overflow-hidden border-inherit bg-white dark:bg-black"
	id="main"
>
	{@render children()}
</main>
<Footer />
