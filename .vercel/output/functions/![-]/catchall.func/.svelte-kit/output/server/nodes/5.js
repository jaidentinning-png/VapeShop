export const index = 5;
let component_cache;
export const component = async () =>
	(component_cache ??= (await import('../entries/pages/shipping-returns/_page.svelte.js')).default);
export const imports = [
	'_app/immutable/nodes/5.0xoyqmAh.js',
	'_app/immutable/chunks/6IZ2WG9b.js',
	'_app/immutable/chunks/GSaUTAgY.js'
];
export const stylesheets = [];
export const fonts = [];
