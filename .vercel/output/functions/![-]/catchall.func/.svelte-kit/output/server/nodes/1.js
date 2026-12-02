export const index = 1;
let component_cache;
export const component = async () =>
	(component_cache ??= (await import('../entries/fallbacks/error.svelte.js')).default);
export const imports = [
	'_app/immutable/nodes/1.DYjzsQxC.js',
	'_app/immutable/chunks/6IZ2WG9b.js',
	'_app/immutable/chunks/DS8F9-8K.js',
	'_app/immutable/entry/payload.DSmR2FwN.js',
	'_app/immutable/chunks/D7UMmunR.js'
];
export const stylesheets = [];
export const fonts = [];
