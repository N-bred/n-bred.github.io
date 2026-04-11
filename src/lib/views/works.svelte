<script lang="ts">
	import Card from '$lib/components/card.svelte';

	let {
		projects,
		limit,
		showButton = true
	}: { projects: GithubResponse; limit: number; showButton?: boolean } = $props();

	let filteredProjects = $derived(projects.slice(0, limit));
	let style = $derived(
		showButton ? { n: 2, dist: 'block-1-2', type: '45%' } : { n: 3, dist: 'block-1-3', type: '30%' }
	);
</script>

<section id="works" class="s-works">
	<div
		class="intro-wrap"
		data-sal="slide-right"
		data-sal-delay="100"
		data-sal-duration="200"
		data-sal-easing="ease-in-out"
	>
		<div class="row section-header has-bottom-sep light-sep">
			<div class="col-full text-center">
				<h3 class="subhead">Recent Works</h3>
				<h1 class="display-2 display-2--light">The projects I'm most proud of.</h1>
			</div>
		</div>
	</div>
	<div class="row works-content {style.dist} block-tab-full" style="min-height:1vh">
		{#each filteredProjects as project, i (project.id)}
			<Card {project} type={style.type} direction={Math.ceil((i + 1) / style.n) % 2} />
		{/each}
	</div>
	{#if showButton}
		<div class="row">
			<div class="col-twelve text-center">
				<a class=" btn btn--stroke add-top text-center alt-btn-color" title="all projects" href="/projects"
					>All my Projects</a
				>
			</div>
		</div>
	{/if}
</section>
