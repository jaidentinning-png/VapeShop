export const index = 2;
let component_cache;
export const component = async () =>
	(component_cache ??= (await import('../entries/pages/_page.svelte.js')).default);
export const imports = [
	'_app/immutable/nodes/2.CiIirklm.js',
	'_app/immutable/chunks/V40hQAEr.js',
	'_app/immutable/chunks/iiuY990n.js',
	'_app/immutable/chunks/cxljPgkp.js'
];
export const stylesheets = ['_app/immutable/assets/2.BjI6qAmM.css'];
export const fonts = [];
