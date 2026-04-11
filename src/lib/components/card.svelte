<script lang="ts">
	let { project, type, direction }: { project: GithubProject; type: string; direction: number } = $props();
	let slideDirection = $derived(direction === 1 ? 'slide-right' : 'slide-left');
</script>

<div
	class="card col-block service-item add-top {type === '30%' && 'slim'}"
	style="width:{type};--background:url(https://raw.githubusercontent.com/N-bred/{project.name}/{project.default_branch}/frontCard.png);"
	data-sal={slideDirection}
	data-sal-easing="ease-in-out"
	data-sal-delay="100"
	data-sal-duration="300"
>
	<div class="front-card">
		<h2 class="card-name">{project.name.replaceAll('-', ' ').toUpperCase()}</h2>
	</div>
	<div class="back-card">
		<h3 class="card-description">{project.description}</h3>
		<div class="card-buttons">
			<a href={project.homepage} rel="external" target="_blank" class="btn btn--stroke card-alt-btn add-top add-bottom"
				>Live Preview</a
			><a href={project.html_url} rel="external" target="_blank" class="btn btn--stroke card-alt-btn add-top add-bottom"
				>See on Github</a
			>
		</div>
	</div>
</div>

<style>
</style>
