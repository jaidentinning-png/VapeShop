export const index = 6;
let component_cache;
export const component = async () =>
	(component_cache ??= (await import('../entries/pages/test/_page.svelte.js')).default);
export const imports = [
	'_app/immutable/nodes/6.-UKl7UBK.js',
	'_app/immutable/chunks/6IZ2WG9b.js',
	'_app/immutable/chunks/GSaUTAgY.js'
];
export const stylesheets = [];
export const fonts = [];
