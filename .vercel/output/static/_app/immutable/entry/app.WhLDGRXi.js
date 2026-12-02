const __vite__mapDeps = (
	i,
	m = __vite__mapDeps,
	d = m.f ||
		(m.f = [
			'../nodes/0.Cf0a94z-.js',
			'../chunks/6IZ2WG9b.js',
			'../chunks/GSaUTAgY.js',
			'../chunks/DiY-Vy4w.js',
			'../chunks/DS8F9-8K.js',
			'./payload.DSmR2FwN.js',
			'../chunks/D7UMmunR.js',
			'../assets/0.LAKzWS93.css',
			'../nodes/1.DYjzsQxC.js',
			'../nodes/2.QwnJBzgZ.js',
			'../assets/2.BjI6qAmM.css',
			'../nodes/3.D_S3iEZY.js',
			'../nodes/4.BaOWCvAt.js',
			'../nodes/5.0xoyqmAh.js',
			'../nodes/6.-UKl7UBK.js'
		])
) => i.map((i) => d[i]);
import { t as e } from '../chunks/DUTjbZNf.js';
var t = {},
	n = [
		() =>
			e(
				() => import(`../nodes/0.Cf0a94z-.js`),
				__vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7]),
				import.meta.url
			),
		() =>
			e(() => import(`../nodes/1.DYjzsQxC.js`), __vite__mapDeps([8, 1, 4, 5, 6]), import.meta.url),
		() =>
			e(() => import(`../nodes/2.QwnJBzgZ.js`), __vite__mapDeps([9, 1, 2, 3, 10]), import.meta.url),
		() => e(() => import(`../nodes/3.D_S3iEZY.js`), __vite__mapDeps([11, 1, 2]), import.meta.url),
		() => e(() => import(`../nodes/4.BaOWCvAt.js`), __vite__mapDeps([12, 1, 2]), import.meta.url),
		() => e(() => import(`../nodes/5.0xoyqmAh.js`), __vite__mapDeps([13, 1, 2]), import.meta.url),
		() => e(() => import(`../nodes/6.-UKl7UBK.js`), __vite__mapDeps([14, 1, 2]), import.meta.url)
	],
	r = [],
	i = { '/': [2], '/about': [3], '/faq': [4], '/shipping-returns': [5], '/test': [6] },
	a = {
		handleError: ({ kind: e, error: t }) => {
			e === `unknown` && console.error(t);
		},
		reroute: () => {},
		transport: {}
	},
	o = Object.fromEntries(Object.entries(a.transport).map(([e, t]) => [e, t.decode])),
	s = Object.fromEntries(Object.entries(a.transport).map(([e, t]) => [e, t.encode])),
	c = !1,
	l = (e, t) => o[e](t),
	u = () => e(() => import(`../chunks/Beqi9dRN.js`).then((e) => e.default), [], import.meta.url);
export {
	l as decode,
	o as decoders,
	i as dictionary,
	s as encoders,
	u as get_error_template,
	c as hash,
	a as hooks,
	t as matchers,
	n as nodes,
	r as server_loads
};
