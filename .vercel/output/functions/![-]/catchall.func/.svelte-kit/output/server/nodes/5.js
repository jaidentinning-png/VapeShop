export const index = 5;
let component_cache;
export const component = async () =>
	(component_cache ??= (await import('../entries/pages/shipping-returns/_page.svelte.js')).default);
export const imports = [
	'_app/immutable/nodes/5.B0dIwKRg.js',
	'_app/immutable/chunks/V40hQAEr.js',
	'_app/immutable/chunks/iiuY990n.js'
];
export const stylesheets = [];
export const fonts = [];
