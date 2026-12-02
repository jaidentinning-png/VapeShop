export const index = 0;
let component_cache;
export const component = async () =>
	(component_cache ??= (await import('../entries/pages/_layout.svelte.js')).default);
export const imports = [
	'_app/immutable/nodes/0.IkMbfOJ3.js',
	'_app/immutable/chunks/V40hQAEr.js',
	'_app/immutable/chunks/iiuY990n.js',
	'_app/immutable/chunks/cxljPgkp.js'
];
export const stylesheets = ['_app/immutable/assets/0.DG7aFqon.css'];
export const fonts = [];
