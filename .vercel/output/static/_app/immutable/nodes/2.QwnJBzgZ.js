import {
	A as e,
	B as t,
	E as n,
	F as r,
	G as i,
	I as a,
	J as o,
	K as s,
	L as c,
	M as l,
	N as u,
	O as d,
	R as f,
	S as p,
	U as m,
	X as h,
	Y as g,
	a as _,
	at as v,
	b as y,
	d as b,
	et as x,
	g as S,
	h as C,
	it as w,
	q as T,
	tt as E
} from '../chunks/6IZ2WG9b.js';
import '../chunks/GSaUTAgY.js';
import { s as D, t as O } from '../chunks/DiY-Vy4w.js';
var k = e(`<img class="product-image svelte-1uha8ag" loading="lazy"/>`),
	A = e(
		`<div class="product-object svelte-1uha8ag" aria-hidden="true"><span class="object-cap svelte-1uha8ag"></span> <span class="object-mark svelte-1uha8ag">JAI'S</span> <span class="object-line svelte-1uha8ag"></span></div>`
	),
	j = e(
		`<article class="product-card svelte-1uha8ag"><div><span class="product-badge svelte-1uha8ag"> </span> <!> <span class="art-category svelte-1uha8ag"> </span></div> <div class="product-info svelte-1uha8ag"><div class="product-title-row svelte-1uha8ag"><div><p class="product-category svelte-1uha8ag"> </p> <h3 class="svelte-1uha8ag"> </h3></div> <span class="product-price svelte-1uha8ag"> </span></div> <p class="product-description svelte-1uha8ag"> </p> <button class="add-button svelte-1uha8ag">Add to cart <span aria-hidden="true" class="svelte-1uha8ag">+</span></button></div></article>`
	),
	M = e(
		`<main><section class="hero-section svelte-1uha8ag"><div class="hero-copy svelte-1uha8ag"><p class="eyebrow svelte-1uha8ag">CANADA ONLY <span class="svelte-1uha8ag"></span> JAI'S VAPE SHOP</p> <h1 class="svelte-1uha8ag">Find your<br/><span class="svelte-1uha8ag">next favorite.</span></h1> <p class="hero-description svelte-1uha8ag">Discover everyday devices and accessories, thoughtfully picked for your routine.</p> <a href="#shop" class="shop-link svelte-1uha8ag">Explore the shop <span aria-hidden="true" class="svelte-1uha8ag">↓</span></a> <p class="age-note svelte-1uha8ag">Adults only. Age verification required where required by law.</p></div></section> <section id="shop" class="shop-section svelte-1uha8ag"><div class="section-heading svelte-1uha8ag"><div><p class="eyebrow svelte-1uha8ag">THE GOOD STUFF</p> <h2 class="svelte-1uha8ag">Shop the collection<span class="svelte-1uha8ag">.</span></h2></div> <p class="collection-note svelte-1uha8ag">A few of our current favorites, all in one place.</p></div> <div class="product-grid svelte-1uha8ag"></div> <p class="fine-print svelte-1uha8ag">Product availability and pricing shown for demonstration. Sales require applicable age
			verification and compliance with local laws.</p></section></main> <div class="cart-alert svelte-1uha8ag" role="status" aria-live="polite" aria-atomic="true"> </div>`,
		1
	);
function N(e, N) {
	E(N, !1);
	let P = g(),
		F = g(``),
		I;
	function L(e) {
		return new Intl.NumberFormat(`en-CA`, {
			style: `currency`,
			currency: `CAD`,
			currencyDisplay: `code`
		}).format(e);
	}
	function R(e) {
		(O(e.id),
			h(F, `${e.name} added to your cart.`),
			clearTimeout(I),
			(I = setTimeout(() => h(F, ``), 3e3)));
	}
	(s(
		() => D,
		() => {
			h(
				P,
				D.filter((e) => e.visible)
			);
		}
	),
		T(),
		_());
	var z = M();
	S(`1uha8ag`, (e) => {
		i(() => {
			u.title = `Shop | Jai's Vape Shop`;
		});
	});
	var B = a(z),
		V = f(r(B), 2),
		H = f(r(V), 2);
	(y(
		H,
		5,
		() => t(P),
		(e) => e.id,
		(e, i) => {
			var a = j(),
				s = r(a),
				u = r(s),
				h = c(u, !0),
				g = f(u, 2),
				_ = (e) => {
					var n = k();
					(o(() => {
						(b(n, `src`, (t(i), m(() => t(i).image))), b(n, `alt`, (t(i), m(() => t(i).name))));
					}),
						d(e, n));
				},
				y = (e) => {
					var t = A();
					d(e, t);
				};
			p(g, (e) => {
				(t(i), m(() => t(i).image) ? e(_) : e(y, -1));
			});
			var x = f(g, 2),
				S = c(x, !0);
			v(s);
			var w = f(s, 2),
				T = r(w),
				E = r(T),
				D = r(E),
				O = c(D, !0),
				M = f(D, 2),
				N = c(M, !0);
			v(E);
			var P = f(E, 2),
				F = c(P, !0);
			v(T);
			var I = f(T, 2),
				z = c(I, !0),
				B = f(I, 2);
			(v(w),
				v(a),
				o(
					(e) => {
						(C(s, 1, `product-art ${(t(i), m(() => t(i).theme) ?? ``)}`, `svelte-1uha8ag`),
							n(h, (t(i), m(() => t(i).badge))),
							n(S, (t(i), m(() => t(i).category))),
							n(O, (t(i), m(() => t(i).category))),
							n(N, (t(i), m(() => t(i).name))),
							n(F, e),
							n(z, (t(i), m(() => t(i).description))));
					},
					[() => (t(i), m(() => L(t(i).price)))]
				),
				l(`click`, B, () => R(t(i))),
				d(e, a));
		}
	),
		v(H),
		w(2),
		v(V),
		v(B));
	var U = f(B, 2),
		W = c(U, !0);
	(o(() => n(W, t(F))), d(e, z), x());
}
export { N as component };
