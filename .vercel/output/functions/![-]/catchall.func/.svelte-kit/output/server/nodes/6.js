export const index = 6;
let component_cache;
export const component = async () =>
	(component_cache ??= (await import('../entries/pages/test/_page.svelte.js')).default);
export const imports = [
	'_app/immutable/nodes/6.CP-mp6HN.js',
	'_app/immutable/chunks/V40hQAEr.js',
	'_app/immutable/chunks/iiuY990n.js'
];
export const stylesheets = [];
export const fonts = [];
