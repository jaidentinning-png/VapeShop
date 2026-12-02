export const index = 3;
let component_cache;
export const component = async () =>
	(component_cache ??= (await import('../entries/pages/about/_page.svelte.js')).default);
export const imports = [
	'_app/immutable/nodes/3.D_S3iEZY.js',
	'_app/immutable/chunks/6IZ2WG9b.js',
	'_app/immutable/chunks/GSaUTAgY.js'
];
export const stylesheets = [];
export const fonts = [];
