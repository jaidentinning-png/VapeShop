export const index = 2;
let component_cache;
export const component = async () =>
	(component_cache ??= (await import('../entries/pages/_page.svelte.js')).default);
export const imports = [
	'_app/immutable/nodes/2.QwnJBzgZ.js',
	'_app/immutable/chunks/6IZ2WG9b.js',
	'_app/immutable/chunks/GSaUTAgY.js',
	'_app/immutable/chunks/DiY-Vy4w.js'
];
export const stylesheets = ['_app/immutable/assets/2.BjI6qAmM.css'];
export const fonts = [];
