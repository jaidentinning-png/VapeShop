export const index = 4;
let component_cache;
export const component = async () =>
	(component_cache ??= (await import('../entries/pages/faq/_page.svelte.js')).default);
export const imports = [
	'_app/immutable/nodes/4.BaOWCvAt.js',
	'_app/immutable/chunks/6IZ2WG9b.js',
	'_app/immutable/chunks/GSaUTAgY.js'
];
export const stylesheets = [];
export const fonts = [];
