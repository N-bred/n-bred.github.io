<script lang="ts">
	import '../styles.scss';
	import favicon from '$lib/assets/favicon-32x32.png';
	import Navigation from '$lib/components/navigation.svelte';
	import Footer from '$lib/views/footer.svelte';
	import Socials from '$lib/components/socials.svelte';
	import { page } from '$app/state';
	import sal from 'sal.js';

	let { children } = $props();

	$effect(() => {
		console.log(page.url.pathname);

		if (page.url.href.indexOf("#") === -1) {
			window.scrollTo({
				top: 0,
				left: 0,
				behavior: 'instant'
			});
		}

		sal();
	});
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<div style="overflow-x:hidden">
	<Navigation page={page.url.pathname} />
	<Socials />
	{@render children()}
	<Footer />
</div>
