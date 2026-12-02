export const index = 0;
let component_cache;
export const component = async () =>
	(component_cache ??= (await import('../entries/pages/_layout.svelte.js')).default);
export const imports = [
	'_app/immutable/nodes/0.Cf0a94z-.js',
	'_app/immutable/chunks/6IZ2WG9b.js',
	'_app/immutable/chunks/GSaUTAgY.js',
	'_app/immutable/chunks/DiY-Vy4w.js',
	'_app/immutable/chunks/DS8F9-8K.js',
	'_app/immutable/entry/payload.DSmR2FwN.js',
	'_app/immutable/chunks/D7UMmunR.js'
];
export const stylesheets = ['_app/immutable/assets/0.LAKzWS93.css'];
export const fonts = [];
