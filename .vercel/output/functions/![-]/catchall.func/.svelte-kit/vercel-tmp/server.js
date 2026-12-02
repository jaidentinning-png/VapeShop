import { create_server } from '../output/server/index.js';
const manifest = (() => {
	function __memo(fn) {
		let value;
		return () => (value ??= value = fn());
	}

	return {
		app_dir: '_app',
		app_path: '_app',
		assets: new Set(['assets/bg.jpg', 'assets/logo.png', 'stlth.jpg']),
		mime_types: { '.jpg': 'image/jpeg', '.png': 'image/png' },
		client: {
			start: '_app/immutable/entry/start.mV111IG1.js',
			app: '_app/immutable/entry/app.CmS-UUyO.js',
			imports: [
				'_app/immutable/entry/start.mV111IG1.js',
				'_app/immutable/entry/payload.DSmR2FwN.js',
				'_app/immutable/chunks/DUTjbZNf.js',
				'_app/immutable/chunks/-NCfpe2a.js',
				'_app/immutable/chunks/V40hQAEr.js',
				'_app/immutable/chunks/BHbujwxq.js',
				'_app/immutable/entry/app.CmS-UUyO.js'
			],
			stylesheets: [],
			fonts: [],
			uses_env_dynamic_public: false
		},

		nodes: [
			__memo(() => import('../output/server/nodes/0.js')),
			__memo(() => import('../output/server/nodes/1.js')),
			__memo(() => import('../output/server/nodes/2.js')),
			__memo(() => import('../output/server/nodes/3.js')),
			__memo(() => import('../output/server/nodes/4.js')),
			__memo(() => import('../output/server/nodes/5.js')),
			__memo(() => import('../output/server/nodes/6.js'))
		],
		remotes: {},
		routes: [
			{
				id: '/',
				pattern: /^\/$/,
				params: [],
				page: { layouts: [0], errors: [1], leaf: 2 },
				endpoint: null
			},
			{
				id: '/about',
				pattern: /^\/about\/?$/,
				params: [],
				page: { layouts: [0], errors: [1], leaf: 3 },
				endpoint: null
			},
			{
				id: '/faq',
				pattern: /^\/faq\/?$/,
				params: [],
				page: { layouts: [0], errors: [1], leaf: 4 },
				endpoint: null
			},
			{
				id: '/shipping-returns',
				pattern: /^\/shipping-returns\/?$/,
				params: [],
				page: { layouts: [0], errors: [1], leaf: 5 },
				endpoint: null
			},
			{
				id: '/test',
				pattern: /^\/test\/?$/,
				params: [],
				page: { layouts: [0], errors: [1], leaf: 6 },
				endpoint: null
			}
		],
		prerendered_routes: new Set([]),
		matchers: async () => {
			return {};
		},
		server_assets: {}
	};
})();
export const server = create_server(manifest);
