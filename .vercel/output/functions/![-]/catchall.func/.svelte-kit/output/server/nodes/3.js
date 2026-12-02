export const index = 3;
let component_cache;
export const component = async () =>
	(component_cache ??= (await import('../entries/pages/about/_page.svelte.js')).default);
export const imports = [
	'_app/immutable/nodes/3.DFZyiC9t.js',
	'_app/immutable/chunks/V40hQAEr.js',
	'_app/immutable/chunks/iiuY990n.js'
];
export const stylesheets = [];
export const fonts = [];
