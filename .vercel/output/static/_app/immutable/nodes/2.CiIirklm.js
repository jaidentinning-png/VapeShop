import {
	$ as e,
	A as t,
	E as n,
	F as r,
	G as i,
	I as a,
	J as o,
	K as s,
	N as c,
	O as l,
	P as u,
	Q as d,
	R as f,
	U as p,
	V as m,
	W as h,
	a as g,
	b as _,
	d as v,
	g as y,
	h as b,
	j as x,
	nt as S,
	q as C,
	rt as w,
	w as T,
	y as E
} from '../chunks/V40hQAEr.js';
import '../chunks/iiuY990n.js';
import { s as D, t as O } from '../chunks/cxljPgkp.js';
var k = l(`<img class="product-image svelte-1uha8ag" loading="lazy"/>`),
	A = l(
		`<div class="product-object svelte-1uha8ag" aria-hidden="true"><span class="object-cap svelte-1uha8ag"></span> <span class="object-mark svelte-1uha8ag">JAI'S</span> <span class="object-line svelte-1uha8ag"></span></div>`
	),
	j = l(
		`<article class="product-card svelte-1uha8ag"><div><span class="product-badge svelte-1uha8ag"> </span> <!> <span class="art-category svelte-1uha8ag"> </span></div> <div class="product-info svelte-1uha8ag"><div class="product-title-row svelte-1uha8ag"><div><p class="product-category svelte-1uha8ag"> </p> <h3 class="svelte-1uha8ag"> </h3></div> <span class="product-price svelte-1uha8ag"> </span></div> <p class="product-description svelte-1uha8ag"> </p> <button class="add-button svelte-1uha8ag">Add to cart <span aria-hidden="true" class="svelte-1uha8ag">+</span></button></div></article>`
	),
	M = l(
		`<main><section class="hero-section svelte-1uha8ag"><div class="hero-copy svelte-1uha8ag"><p class="eyebrow svelte-1uha8ag">CANADA ONLY <span class="svelte-1uha8ag"></span> JAI'S VAPE SHOP</p> <h1 class="svelte-1uha8ag">Find your<br/><span class="svelte-1uha8ag">next favorite.</span></h1> <p class="hero-description svelte-1uha8ag">Discover everyday devices and accessories, thoughtfully picked for your routine.</p> <a href="#shop" class="shop-link svelte-1uha8ag">Explore the shop <span aria-hidden="true" class="svelte-1uha8ag">↓</span></a> <p class="age-note svelte-1uha8ag">Adults only. Age verification required where required by law.</p></div></section> <section id="shop" class="shop-section svelte-1uha8ag"><div class="section-heading svelte-1uha8ag"><div><p class="eyebrow svelte-1uha8ag">THE GOOD STUFF</p> <h2 class="svelte-1uha8ag">Shop the collection<span class="svelte-1uha8ag">.</span></h2></div> <p class="collection-note svelte-1uha8ag">A few of our current favorites, all in one place.</p></div> <div class="product-grid svelte-1uha8ag"></div> <p class="fine-print svelte-1uha8ag">Product availability and pricing shown for demonstration. Sales require applicable age
			verification and compliance with local laws.</p></section></main> <div class="cart-alert svelte-1uha8ag" role="status" aria-live="polite" aria-atomic="true"> </div>`,
		1
	);
function N(l, N) {
	e(N, !1);
	let P = C(),
		F = C(``),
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
			o(F, `${e.name} added to your cart.`),
			clearTimeout(I),
			(I = setTimeout(() => o(F, ``), 3e3)));
	}
	(h(
		() => D,
		() => {
			o(
				P,
				D.filter((e) => e.visible)
			);
		}
	),
		i(),
		g());
	var z = M();
	y(`1uha8ag`, (e) => {
		p(() => {
			x.title = `Shop | Jai's Vape Shop`;
		});
	});
	var B = u(z),
		V = a(c(B), 2),
		H = a(c(V), 2);
	(E(
		H,
		5,
		() => f(P),
		(e) => e.id,
		(e, i) => {
			var o = j(),
				l = c(o),
				u = c(l),
				d = r(u, !0),
				p = a(u, 2),
				h = (e) => {
					var t = k();
					(s(() => {
						(v(t, `src`, (f(i), m(() => f(i).image))), v(t, `alt`, (f(i), m(() => f(i).name))));
					}),
						n(e, t));
				},
				g = (e) => {
					var t = A();
					n(e, t);
				};
			_(p, (e) => {
				(f(i), m(() => f(i).image) ? e(h) : e(g, -1));
			});
			var y = a(p, 2),
				x = r(y, !0);
			w(l);
			var S = a(l, 2),
				C = c(S),
				E = c(C),
				D = c(E),
				O = r(D, !0),
				M = a(D, 2),
				N = r(M, !0);
			w(E);
			var P = a(E, 2),
				F = r(P, !0);
			w(C);
			var I = a(C, 2),
				z = r(I, !0),
				B = a(I, 2);
			(w(S),
				w(o),
				s(
					(e) => {
						(b(l, 1, `product-art ${(f(i), m(() => f(i).theme) ?? ``)}`, `svelte-1uha8ag`),
							T(d, (f(i), m(() => f(i).badge))),
							T(x, (f(i), m(() => f(i).category))),
							T(O, (f(i), m(() => f(i).category))),
							T(N, (f(i), m(() => f(i).name))),
							T(F, e),
							T(z, (f(i), m(() => f(i).description))));
					},
					[() => (f(i), m(() => L(f(i).price)))]
				),
				t(`click`, B, () => R(f(i))),
				n(e, o));
		}
	),
		w(H),
		S(2),
		w(V),
		w(B));
	var U = a(B, 2),
		W = r(U, !0);
	(s(() => T(W, f(F))), n(l, z), d());
}
export { N as component };
