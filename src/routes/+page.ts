export async function load({ fetch }) {
	const req = await fetch('https://api.github.com/users/N-bred/repos?sort=pushed?direction=asc');
	if (!req.ok) return { projects: [] };
	const projects: GithubResponse = await req.json();
	const filteredProjects = projects.filter((project) => project.homepage !== null && project.homepage !== '');
	return { projects: filteredProjects };
}
