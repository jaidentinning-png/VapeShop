import { i as e } from './V40hQAEr.js';
var t = [
		{
			id: `STLTH Eco Mini`,
			name: `STLTH Eco Mini`,
			category: `Dispo`,
			description: `A compact everyday device with a clean, simple finish.`,
			price: 11.99,
			badge: ``,
			theme: ``,
			visible: !0,
			image: `/stlth.jpg`
		},
		{
			id: `cloud-pods`,
			name: `Cloud Pod Pack`,
			category: `Replacement pods`,
			description: `Two easy-swap pods made for your daily rotation.`,
			price: 12,
			badge: `2-pack`,
			theme: `blue`,
			visible: !1,
			image: ``
		},
		{
			id: `citrus-e-liquid`,
			name: `Citrus Grove`,
			category: `E-liquid`,
			description: `A bright citrus blend with a crisp finish.`,
			price: 18,
			badge: `Fan favorite`,
			theme: `citrus`,
			visible: !1,
			image: ``
		},
		{
			id: `drift-max`,
			name: `Drift Max`,
			category: `Device`,
			description: `A pocket-friendly device with a smooth draw.`,
			price: 28,
			badge: `New`,
			theme: `lavender`,
			visible: !1,
			image: ``
		},
		{
			id: `berry-mist`,
			name: `Berry Mist`,
			category: `E-liquid`,
			description: `A mellow mixed-berry profile for an easygoing day.`,
			price: 18,
			badge: `Smooth blend`,
			theme: `berry`,
			visible: !1,
			image: ``
		},
		{
			id: `arc-pods`,
			name: `Arc Replacement Pods`,
			category: `Replacement pods`,
			description: `Keep your Arc device ready with a fresh pod pair.`,
			price: 10,
			badge: `2-pack`,
			theme: `slate`,
			visible: !1,
			image: ``
		}
	],
	n = e([]),
	r = e(!1),
	i = `jais-vape-shop-cart`;
function a(e) {
	t.some((t) => t.id === e && t.visible)
		? n.update((t) =>
				t.find((t) => t.productId === e)
					? t.map((t) => (t.productId === e ? { ...t, quantity: t.quantity + 1 } : t))
					: [...t, { productId: e, quantity: 1 }]
			)
		: console.warn(`Cannot add hidden or unknown product "${e}" to the cart.`);
}
function o(e, t) {
	n.update((n) =>
		t > 0
			? n.map((n) => (n.productId === e ? { ...n, quantity: t } : n))
			: n.filter((t) => t.productId !== e)
	);
}
function s() {
	try {
		let e = localStorage.getItem(i);
		if (!e) return;
		let r = JSON.parse(e);
		if (!Array.isArray(r)) throw Error(`Saved cart must be a list.`);
		let a = r.filter(
			(e) =>
				typeof e == `object` &&
				!!e &&
				typeof e.productId == `string` &&
				t.some((t) => t.id === e.productId && t.visible) &&
				Number.isInteger(e.quantity) &&
				e.quantity > 0
		);
		n.set(a);
	} catch (e) {
		console.warn(`Unable to restore the saved cart.`, e);
	}
}
function c(e) {
	try {
		localStorage.setItem(i, JSON.stringify(e));
	} catch (e) {
		console.warn(`Unable to save the cart in this browser.`, e);
	}
}
export { c as a, s as i, n, o, r, t as s, a as t };
