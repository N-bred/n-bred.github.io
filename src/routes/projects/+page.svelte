<script lang="ts">
	import Works from '$lib/views/works.svelte';
	import type { PageData } from './$types';
	let { data }: { data: PageData } = $props();
	let { projects } = $derived(data);
</script>

<svelte:head>
	<title>Nicolas Caballero | All Projects</title>
</svelte:head>


{#if projects.length > 0}
	<Works {projects} limit={10} showButton={false} />
{/if}
