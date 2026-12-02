export const index = 1;
let component_cache;
export const component = async () =>
	(component_cache ??= (await import('../entries/fallbacks/error.svelte.js')).default);
export const imports = [
	'_app/immutable/nodes/1.wATYdTMv.js',
	'_app/immutable/chunks/V40hQAEr.js',
	'_app/immutable/chunks/BHbujwxq.js',
	'_app/immutable/entry/payload.DSmR2FwN.js'
];
export const stylesheets = [];
export const fonts = [];
