const __vite__mapDeps = (
	i,
	m = __vite__mapDeps,
	d = m.f ||
		(m.f = [
			'../nodes/0.IkMbfOJ3.js',
			'../chunks/V40hQAEr.js',
			'../chunks/iiuY990n.js',
			'../chunks/cxljPgkp.js',
			'../assets/0.DG7aFqon.css',
			'../nodes/1.wATYdTMv.js',
			'../chunks/BHbujwxq.js',
			'./payload.DSmR2FwN.js',
			'../nodes/2.CiIirklm.js',
			'../assets/2.BjI6qAmM.css',
			'../nodes/3.DFZyiC9t.js',
			'../nodes/4.CgFSGzGm.js',
			'../nodes/5.B0dIwKRg.js',
			'../nodes/6.CP-mp6HN.js'
		])
) => i.map((i) => d[i]);
import { t as e } from '../chunks/DUTjbZNf.js';
var t = {},
	n = [
		() =>
			e(() => import(`../nodes/0.IkMbfOJ3.js`), __vite__mapDeps([0, 1, 2, 3, 4]), import.meta.url),
		() => e(() => import(`../nodes/1.wATYdTMv.js`), __vite__mapDeps([5, 1, 6, 7]), import.meta.url),
		() =>
			e(() => import(`../nodes/2.CiIirklm.js`), __vite__mapDeps([8, 1, 2, 3, 9]), import.meta.url),
		() => e(() => import(`../nodes/3.DFZyiC9t.js`), __vite__mapDeps([10, 1, 2]), import.meta.url),
		() => e(() => import(`../nodes/4.CgFSGzGm.js`), __vite__mapDeps([11, 1, 2]), import.meta.url),
		() => e(() => import(`../nodes/5.B0dIwKRg.js`), __vite__mapDeps([12, 1, 2]), import.meta.url),
		() => e(() => import(`../nodes/6.CP-mp6HN.js`), __vite__mapDeps([13, 1, 2]), import.meta.url)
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
