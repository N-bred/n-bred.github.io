<script lang="ts">
	import Header from '$lib/views/header.svelte';
	import About from '$lib/views/about.svelte';
	import Services from '$lib/views/services.svelte';
	import Works from '$lib/views/works.svelte';
	import Contact from '$lib/views/contact.svelte';
	import type { PageData } from './$types';
	let { data }: { data: PageData } = $props();
	let { projects } = $derived(data);
</script>

<svelte:head>
	<title>Nicolas Caballero | Homepage</title>
</svelte:head>

<Header />
<About />
<Services />
{#if projects.length > 0}
	<Works {projects} limit={6}/>
{/if}
<Contact />