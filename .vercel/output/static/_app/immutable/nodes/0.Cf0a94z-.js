import {
	A as e,
	B as t,
	C as n,
	E as r,
	F as i,
	G as a,
	I as o,
	J as s,
	K as c,
	L as l,
	M as u,
	N as d,
	O as f,
	P as p,
	Q as m,
	R as h,
	S as g,
	U as _,
	W as v,
	X as y,
	Y as b,
	_ as x,
	a as S,
	at as C,
	b as w,
	c as T,
	d as E,
	et as D,
	f as O,
	g as k,
	h as A,
	it as j,
	j as M,
	k as N,
	l as P,
	m as F,
	n as I,
	o as ee,
	p as te,
	q as ne,
	r as re,
	t as L,
	tt as R,
	u as ie,
	x as z,
	y as B,
	z as V
} from '../chunks/6IZ2WG9b.js';
import '../chunks/GSaUTAgY.js';
import { a as H, i as U, n as ae, o as oe, r as se, s as W } from '../chunks/DiY-Vy4w.js';
import { t as ce } from '../chunks/DS8F9-8K.js';
import '../chunks/D7UMmunR.js';
var G = e(`<li><a><!></a></li>`);
function K(e, t) {
	R(t, !1);
	let n = L(t, `href`, 8),
		r = L(t, `onNavigate`, 8),
		a = L(t, `class`, 8, ``);
	S();
	var o = G(),
		c = i(o),
		l = i(c);
	(B(l, t, `default`, {}, null),
		C(c),
		C(o),
		s(() => {
			(A(o, 1, `hover:text-opacity-50 text-my-white ${a() ?? ``}`), E(c, `href`, n()));
		}),
		u(`click`, c, () => r()?.()),
		f(e, o),
		D());
}
var q = e(
	`<div class="py-6"><div class="absolute inset-0 z-10 bg-gradient-to-b from-my-blueberry via-transparent to-transparent opacity-60 h-48"></div> <div class="z-20 relative flex items-center justify-between"><a href="/" class="logo flex items-center gap-3 text-lg svelte-d8j1hi" aria-label="Jai's Vape Shop home"><img src="/assets/logo.png" alt="" class="h-10 w-10 object-contain"/> <span>Jai's Vape Shop<span class="text-my-lightblue">.</span></span></a> <nav id="main-navigation" aria-label="Main navigation"><ul class="svelte-d8j1hi"><!> <!> <!> <!> <!></ul></nav> <div class="nav-actions svelte-d8j1hi"><button class="mobile-menu-button svelte-d8j1hi" aria-controls="main-navigation"><svg class="h-5 w-5" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16" stroke-linecap="round"></path></svg></button> <button class="cart-button flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 hover:border-my-lightblue svelte-d8j1hi"><svg class="h-5 w-5" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24"><path d="M3 3h2l2.2 11.2a2 2 0 002 1.6h8.7a2 2 0 002-1.6L21 8H6" stroke-linecap="round" stroke-linejoin="round"></path><circle cx="10" cy="20" r="1"></circle><circle cx="18" cy="20" r="1"></circle></svg> <span class="hidden sm:inline">Cart</span> <span class="cart-count svelte-d8j1hi"> </span></button></div></div></div>`
);
function J(e, n) {
	R(n, !1);
	let a = () => re(ae, `$cartItems`, o),
		[o, d] = I(),
		p = b(),
		m = b(!1);
	(c(
		() => (a(), W),
		() => {
			y(
				p,
				a()
					.filter((e) => W.some((t) => t.id === e.productId && t.visible))
					.reduce((e, t) => e + t.quantity, 0)
			);
		}
	),
		ne(),
		S());
	var g = q(),
		_ = h(i(g), 2),
		v = h(i(_), 2);
	let x;
	var w = i(v),
		T = i(w);
	K(T, {
		href: `/`,
		onNavigate: () => y(m, !1),
		children: (e, t) => {
			j();
			var n = M(`Home`);
			f(e, n);
		},
		$$slots: { default: !0 }
	});
	var O = h(T, 2);
	K(O, {
		href: `/#shop`,
		onNavigate: () => y(m, !1),
		children: (e, t) => {
			j();
			var n = M(`Shop`);
			f(e, n);
		},
		$$slots: { default: !0 }
	});
	var k = h(O, 2);
	K(k, {
		href: `/about`,
		onNavigate: () => y(m, !1),
		children: (e, t) => {
			j();
			var n = M(`About`);
			f(e, n);
		},
		$$slots: { default: !0 }
	});
	var N = h(k, 2);
	(K(N, {
		href: `/faq`,
		onNavigate: () => y(m, !1),
		children: (e, t) => {
			j();
			var n = M(`FAQ`);
			f(e, n);
		},
		$$slots: { default: !0 }
	}),
		K(h(N, 2), {
			href: `/shipping-returns`,
			onNavigate: () => y(m, !1),
			children: (e, t) => {
				j();
				var n = M(`Shipping & Returns`);
				f(e, n);
			},
			$$slots: { default: !0 }
		}),
		C(w),
		C(v));
	var P = h(v, 2),
		F = i(P),
		ee = h(F, 2),
		te = h(i(ee), 4),
		L = l(te, !0);
	(C(ee),
		C(P),
		C(_),
		C(g),
		s(() => {
			((x = A(v, 1, `navigation svelte-d8j1hi`, null, x, { 'menu-open': t(m) })),
				E(F, `aria-label`, t(m) ? `Close navigation menu` : `Open navigation menu`),
				E(F, `aria-expanded`, t(m)),
				E(ee, `aria-label`, `Open shopping cart, ${t(p) ?? ``} items`),
				r(L, t(p)));
		}),
		u(`click`, F, () => y(m, !t(m))),
		u(`click`, ee, () => se.set(!0)),
		f(e, g),
		D(),
		d());
}
var le = {
		discord: `jai_y.b.s_t`,
		snapchat: `lilngacuh`,
		phone: `2265841774`,
		email: `jaidentinning@gmail.com`
	},
	ue = [
		{ id: `discord`, label: `Discord`, description: `Copy the shop username and order message.` },
		{
			id: `snapchat`,
			label: `Snapchat`,
			description: `Open the shop profile and paste your message.`
		},
		{
			id: `phone`,
			label: `Text message`,
			description: `Open a text draft or copy the order message.`
		},
		{
			id: `email`,
			label: `Email`,
			description: `Open a prefilled email draft or copy the message.`
		}
	],
	de = e(
		`<div class="empty-cart svelte-wdo9v9"><div class="empty-icon svelte-wdo9v9" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" class="svelte-wdo9v9"><path d="M3 3h2l2.2 11.2a2 2 0 002 1.6h8.7a2 2 0 002-1.6L21 8H6" stroke-linecap="round" stroke-linejoin="round"></path><circle cx="10" cy="20" r="1"></circle><circle cx="18" cy="20" r="1"></circle></svg></div> <h3 class="svelte-wdo9v9">Your cart is waiting</h3> <p class="svelte-wdo9v9">Browse the collection and add something you like.</p> <button class="continue-button svelte-wdo9v9">Continue shopping</button></div>`
	),
	fe = e(
		`<p class="contact-missing svelte-wdo9v9" role="status">The shop owner needs to add this contact in <code class="svelte-wdo9v9">src/lib/order-contacts.ts</code>.</p>`
	),
	pe = e(`<a class="checkout-button contact-action svelte-wdo9v9"> </a>`),
	me = e(`<button class="copy-button svelte-wdo9v9">Copy shop username</button>`),
	he = e(
		`<div class="checkout-intro svelte-wdo9v9"><p class="cart-eyebrow svelte-wdo9v9">ORDER MESSAGE</p> <h3 class="svelte-wdo9v9"> </h3> <p class="svelte-wdo9v9">Copy this message and send it to the shop to request your items.</p></div> <div class="seller-contact svelte-wdo9v9"><span class="svelte-wdo9v9"> </span> <strong class="svelte-wdo9v9"> </strong></div> <!> <!> <label class="message-label svelte-wdo9v9"><span>Order message</span> <textarea readonly="" rows="8" class="svelte-wdo9v9"></textarea></label> <!> <button class="checkout-button svelte-wdo9v9">Copy order message</button> <p class="copy-status svelte-wdo9v9" role="status" aria-live="polite"> </p>`,
		1
	),
	ge = e(
		`<button class="contact-option svelte-wdo9v9"><span class="svelte-wdo9v9"><strong class="svelte-wdo9v9"> </strong> <small class="svelte-wdo9v9"> </small></span> <span class="contact-handle svelte-wdo9v9"> </span></button>`
	),
	_e = e(
		`<div class="checkout-intro svelte-wdo9v9"><p class="cart-eyebrow svelte-wdo9v9">ORDER REQUEST</p> <h3 class="svelte-wdo9v9">Where would you like to message us?</h3> <p class="svelte-wdo9v9">Canada only. Choose a contact method and your cart details will be added to a
								message.</p></div> <div class="contact-options svelte-wdo9v9"></div> <p class="checkout-note">Nothing is sent or saved by the site. You will copy the message or open a draft and
							send it yourself.</p>`,
		1
	),
	ve = e(
		`<div class="contact-step svelte-wdo9v9"><button type="button" class="back-button svelte-wdo9v9"> </button> <!></div>`
	),
	ye =
		e(`<form class="checkout-form svelte-wdo9v9"><button type="button" class="back-button svelte-wdo9v9">← Back to cart</button> <div class="checkout-intro svelte-wdo9v9"><p class="cart-eyebrow svelte-wdo9v9">ORDER REQUEST</p> <h3 class="svelte-wdo9v9">Your contact details</h3> <p class="svelte-wdo9v9">We’ll include these details and your cart in the message you send to the shop.</p></div> <label class="svelte-wdo9v9"><span>Full name</span> <input name="name" autocomplete="name" maxlength="100" required="" class="svelte-wdo9v9"/></label> <label class="svelte-wdo9v9"><span>Email address</span> <input type="email" name="email" autocomplete="email" maxlength="254" required="" class="svelte-wdo9v9"/></label> <label class="svelte-wdo9v9"><span>Phone <small class="svelte-wdo9v9">(optional)</small></span> <input type="tel" name="phone" autocomplete="tel" maxlength="30" class="svelte-wdo9v9"/></label> <label class="checkout-field svelte-wdo9v9"><span>Province or territory</span> <select required="" class="svelte-wdo9v9"><option disabled="">Select your province or territory</option><option>Alberta</option><option>British Columbia</option><option>Manitoba</option><option>New Brunswick</option><option>Newfoundland and Labrador</option><option>Northwest Territories</option><option>Nova Scotia</option><option>Nunavut</option><option>Ontario</option><option>Prince Edward Island</option><option>Quebec</option><option>Saskatchewan</option><option>Yukon</option></select></label> <label class="age-confirmation svelte-wdo9v9"><input type="checkbox" required="" class="svelte-wdo9v9"/> <span>I confirm I meet the legal age requirement in my province or territory and understand
							age verification may be required.</span></label> <div class="checkout-summary svelte-wdo9v9"><span> </span> <strong> </strong></div> <button class="checkout-button svelte-wdo9v9" type="submit">Choose contact method</button> <p class="checkout-note">This is an order request only. No payment is collected and nothing is sent until you
						send the prepared message.</p></form>`),
	be = e(`<img alt="" loading="lazy" class="svelte-wdo9v9"/>`),
	xe = e(`<span class="svelte-wdo9v9">JAI'S</span>`),
	Se = e(
		`<article class="cart-item svelte-wdo9v9"><div aria-hidden="true"><!></div> <div class="item-details svelte-wdo9v9"><div class="item-heading svelte-wdo9v9"><div><p class="svelte-wdo9v9"> </p> <h3 class="svelte-wdo9v9"> </h3></div> <strong class="svelte-wdo9v9"> </strong></div> <div class="item-actions svelte-wdo9v9"><div class="quantity-control svelte-wdo9v9" aria-label="Quantity"><button class="svelte-wdo9v9">−</button> <span class="svelte-wdo9v9"> </span> <button class="svelte-wdo9v9">+</button></div> <button class="remove-button svelte-wdo9v9">Remove</button></div></div></article>`
	),
	Ce = e(
		`<div class="cart-items svelte-wdo9v9"></div> <div class="cart-footer svelte-wdo9v9"><div class="subtotal-row svelte-wdo9v9"><span>Subtotal</span> <strong class="svelte-wdo9v9"> </strong></div> <p class="svelte-wdo9v9">Shipping and any applicable taxes are calculated at checkout.</p> <button class="checkout-button svelte-wdo9v9">Continue to checkout</button> <p class="checkout-note svelte-wdo9v9">Canada-only order requests. No payment is taken; age verification and local requirements
						apply.</p></div>`,
		1
	),
	we = e(
		`<div class="cart-overlay svelte-wdo9v9"><button class="backdrop svelte-wdo9v9" aria-label="Close shopping cart"></button> <div class="cart-panel svelte-wdo9v9" role="dialog" aria-modal="true" aria-labelledby="cart-title"><div class="cart-header svelte-wdo9v9"><div><p class="cart-eyebrow svelte-wdo9v9">YOUR BAG</p> <h2 id="cart-title" class="svelte-wdo9v9">Shopping cart <span class="svelte-wdo9v9"> </span></h2></div> <button class="close-button svelte-wdo9v9" aria-label="Close shopping cart">×</button></div> <!></div></div>`
	);
function Y(e, n) {
	R(n, !1);
	let a = () => re(ae, `$cartItems`, x),
		d = () => re(se, `$cartOpen`, x),
		[x, k] = I(),
		M = b(),
		L = b(),
		z = b(),
		B = b(),
		H = b(),
		U = b(),
		ce = b(),
		G = new Intl.NumberFormat(`en-CA`, {
			style: `currency`,
			currency: `CAD`,
			currencyDisplay: `code`
		}),
		K = b(!1),
		q = b(!1),
		J = b(null),
		Y = b(``),
		X = b(``),
		Z = b(``),
		Q = b(``),
		Te = b(``),
		Ee = b(!1);
	function $() {
		(se.set(!1), y(K, !1), y(q, !1), y(J, null), y(Y, ``));
	}
	function De() {
		(y(q, !0), y(J, null));
	}
	async function Oe(e, t) {
		try {
			(await navigator.clipboard.writeText(e), y(Y, t));
		} catch (e) {
			(console.warn(`Unable to copy the order details.`, e),
				y(Y, `Copy was blocked. Select the text above and copy it manually.`));
		}
	}
	function ke(e) {
		e.key === `Escape` && $();
	}
	(c(
		() => (a(), W),
		() => {
			y(
				M,
				a().filter((e) => W.some((t) => t.id === e.productId && t.visible))
			);
		}
	),
		c(
			() => t(M),
			() => {
				y(
					L,
					t(M).reduce((e, t) => e + t.quantity, 0)
				);
			}
		),
		c(
			() => (t(M), W),
			() => {
				y(
					z,
					t(M).reduce((e, t) => {
						let n = W.find((e) => e.id === t.productId);
						return e + (n ? n.price * t.quantity : 0);
					}, 0)
				);
			}
		),
		c(
			() => (t(J), ue),
			() => {
				y(B, t(J) ? ue.find((e) => e.id === t(J)) : void 0);
			}
		),
		c(
			() => (t(J), le),
			() => {
				y(H, t(J) ? le[t(J)].trim() : ``);
			}
		),
		c(
			() => (t(X), t(Z), t(Q), t(Te), t(M), t(z)),
			() => {
				y(
					U,
					[
						`Hi! I'd like to ask about placing an order at Jai's Vape Shop.`,
						``,
						`Name: ${t(X)}`,
						`Email: ${t(Z)}`,
						`Phone: ${t(Q) || `Not provided`}`,
						`Province/territory: ${t(Te)}`,
						``,
						`Items:`,
						...t(M).map((e) => {
							let t = W.find((t) => t.id === e.productId);
							return t ? `- ${t.name} × ${e.quantity}: ${G.format(t.price * e.quantity)}` : ``;
						}),
						`Subtotal: ${G.format(t(z))}`,
						``,
						`I confirm I meet the legal age requirements in my province or territory.`,
						`This request is for a Canada-only shop. Please let me know the next steps; this is not a confirmed sale.`
					].join(`
`)
				);
			}
		),
		c(
			() => (t(J), t(H), t(U)),
			() => {
				y(
					ce,
					!t(J) || !t(H)
						? ``
						: t(J) === `email`
							? `mailto:${t(H)}?${new URLSearchParams({ subject: `Order request - Jai's Vape Shop`, body: t(U) }).toString()}`
							: t(J) === `phone`
								? `sms:${t(H).replace(/[^\d+]/g, ``)}?body=${encodeURIComponent(t(U))}`
								: t(J) === `snapchat`
									? `https://www.snapchat.com/add/${encodeURIComponent(t(H).replace(/^@/, ``))}`
									: ``
				);
			}
		),
		ne(),
		S());
	var Ae = N();
	u(`keydown`, p, ke);
	var je = o(Ae),
		Me = (e) => {
			var n = we(),
				a = i(n),
				c = h(a, 2),
				d = i(c),
				p = i(d),
				b = h(i(p), 2),
				x = h(i(b)),
				S = l(x);
			(C(b), C(p));
			var D = h(p, 2);
			C(d);
			var k = h(d, 2),
				I = (e) => {
					var t = de(),
						n = h(i(t), 6);
					(C(t), u(`click`, n, $), f(e, t));
				},
				ne = (e) => {
					var n = ve(),
						a = i(n),
						c = l(a, !0),
						d = h(a, 2),
						p = (e) => {
							var n = he(),
								a = o(n),
								c = h(i(a), 2),
								d = l(c);
							(j(2), C(a));
							var p = h(a, 2),
								m = i(p),
								y = l(m),
								b = h(m, 2),
								x = l(b, !0);
							C(p);
							var S = h(p, 2),
								w = (e) => {
									var t = fe();
									f(e, t);
								};
							g(S, (e) => {
								t(H) || e(w);
							});
							var T = h(S, 2),
								D = (e) => {
									var n = pe(),
										i = l(n, !0);
									(s(() => {
										(E(n, `href`, t(ce)),
											E(n, `target`, t(J) === `snapchat` ? `_blank` : void 0),
											E(n, `rel`, t(J) === `snapchat` ? `noreferrer` : void 0),
											r(
												i,
												t(J) === `email`
													? `Open email draft`
													: t(J) === `phone`
														? `Open text draft`
														: `Open Snapchat`
											));
									}),
										f(e, n));
								};
							g(T, (e) => {
								t(ce) && e(D);
							});
							var k = h(T, 2),
								A = h(i(k), 2);
							(v(A), C(k));
							var M = h(k, 2),
								N = (e) => {
									var n = me();
									(u(`click`, n, () => Oe(t(H), `Shop username copied.`)), f(e, n));
								};
							g(M, (e) => {
								t(J) === `discord` && t(H) && e(N);
							});
							var P = h(M, 2),
								F = h(P, 2),
								I = l(F, !0);
							(s(() => {
								(r(d, `Contact us on ${(t(B), _(() => t(B).label) ?? ``)}`),
									r(y, `Shop ${(t(B), _(() => t(B).label) ?? ``)}`),
									r(x, t(H) || `Not set up yet`),
									O(A, t(U)),
									r(I, t(Y) || `The website does not send this message automatically.`));
							}),
								u(`click`, P, () => Oe(t(U), `Order message copied. Paste it into your message.`)),
								f(e, n));
						},
						m = (e) => {
							var n = _e(),
								a = h(o(n), 2);
							(w(
								a,
								5,
								() => ue,
								(e) => e.id,
								(e, n) => {
									var a = ge(),
										o = i(a),
										c = i(o),
										d = l(c, !0),
										p = h(c, 2),
										m = l(p, !0);
									C(o);
									var g = h(o, 2),
										v = l(g, !0);
									(C(a),
										s(() => {
											(r(d, (t(n), _(() => t(n).label))),
												r(m, (t(n), _(() => t(n).description))),
												r(v, (V(le), t(n), _(() => le[t(n).id] || `Not configured`))));
										}),
										u(`click`, a, () => {
											(y(J, t(n).id), y(Y, ``));
										}),
										f(e, a));
								}
							),
								C(a),
								j(2),
								f(e, n));
						};
					(g(d, (e) => {
						t(J) && t(B) ? e(p) : e(m, -1);
					}),
						C(n),
						s(() => r(c, t(J) ? `← Contact options` : `← Your details`)),
						u(`click`, a, () => {
							t(J) ? (y(J, null), y(Y, ``)) : y(q, !1);
						}),
						f(e, n));
				},
				re = (e) => {
					var n = ye(),
						a = i(n),
						o = h(a, 4),
						c = h(i(o), 2);
					(ie(c), C(o));
					var d = h(o, 2),
						p = h(i(d), 2);
					(ie(p), C(d));
					var m = h(d, 2),
						g = h(i(m), 2);
					(ie(g), C(m));
					var v = h(m, 2),
						b = h(i(v), 2),
						x = i(b);
					((x.value = x.__value = ``), j(13), C(b), F(b), C(v));
					var S = h(v, 2),
						w = i(S);
					(ie(w), j(2), C(S));
					var E = h(S, 2),
						D = i(E),
						O = l(D),
						k = h(D, 2),
						A = l(k, !0);
					(C(E),
						j(4),
						C(n),
						s(
							(e) => {
								(r(O, `${t(L) ?? ``} ${t(L) === 1 ? `item` : `items`} · Subtotal`), r(A, e));
							},
							[() => (t(z), _(() => G.format(t(z))))]
						),
						u(`click`, a, () => y(K, !1)),
						P(
							c,
							() => t(X),
							(e) => y(X, e)
						),
						P(
							p,
							() => t(Z),
							(e) => y(Z, e)
						),
						P(
							g,
							() => t(Q),
							(e) => y(Q, e)
						),
						te(
							b,
							() => t(Te),
							(e) => y(Te, e)
						),
						T(
							w,
							() => t(Ee),
							(e) => y(Ee, e)
						),
						u(`submit`, n, ee(De)),
						f(e, n));
				},
				R = (e) => {
					var n = Ce(),
						a = o(n);
					(w(
						a,
						5,
						() => t(M),
						(e) => e.productId,
						(e, n) => {
							let a = m(() => (V(W), t(n), _(() => W.find((e) => e.id === t(n).productId))));
							var c = N(),
								d = o(c),
								p = (e) => {
									var o = Se(),
										c = i(o),
										d = i(c),
										p = (e) => {
											var n = be();
											(s(() => E(n, `src`, (V(t(a)), _(() => t(a).image)))), f(e, n));
										},
										m = (e) => {
											var t = xe();
											f(e, t);
										};
									(g(d, (e) => {
										(V(t(a)), _(() => t(a).image) ? e(p) : e(m, -1));
									}),
										C(c));
									var v = h(c, 2),
										y = i(v),
										b = i(y),
										x = i(b),
										S = l(x, !0),
										w = h(x, 2),
										T = l(w, !0);
									C(b);
									var D = h(b, 2),
										O = l(D, !0);
									C(y);
									var k = h(y, 2),
										j = i(k),
										M = i(j),
										N = h(M, 2),
										P = l(N, !0),
										F = h(N, 2);
									C(j);
									var I = h(j, 2);
									(C(k),
										C(v),
										C(o),
										s(
											(e) => {
												(A(
													c,
													1,
													`item-art ${(V(t(a)), _(() => t(a).theme) ?? ``)}`,
													`svelte-wdo9v9`
												),
													r(S, (V(t(a)), _(() => t(a).category))),
													r(T, (V(t(a)), _(() => t(a).name))),
													r(O, e),
													E(
														M,
														`aria-label`,
														`Decrease ${(V(t(a)), _(() => t(a).name) ?? ``)} quantity`
													),
													r(P, (t(n), _(() => t(n).quantity))),
													E(
														F,
														`aria-label`,
														`Increase ${(V(t(a)), _(() => t(a).name) ?? ``)} quantity`
													));
											},
											[() => (V(t(a)), t(n), _(() => G.format(t(a).price * t(n).quantity)))]
										),
										u(`click`, M, () => oe(t(n).productId, t(n).quantity - 1)),
										u(`click`, F, () => oe(t(n).productId, t(n).quantity + 1)),
										u(`click`, I, () => oe(t(n).productId, 0)),
										f(e, o));
								};
							(g(d, (e) => {
								t(a) && e(p);
							}),
								f(e, c));
						}
					),
						C(a));
					var c = h(a, 2),
						d = i(c),
						p = h(i(d), 2),
						v = l(p, !0);
					C(d);
					var b = h(d, 4);
					(j(2),
						C(c),
						s((e) => r(v, e), [() => (t(z), _(() => G.format(t(z))))]),
						u(`click`, b, () => y(K, !0)),
						f(e, n));
				};
			(g(k, (e) => {
				(t(M), _(() => t(M).length === 0) ? e(I) : t(q) ? e(ne, 1) : t(K) ? e(re, 2) : e(R, -1));
			}),
				C(c),
				C(n),
				s(() => r(S, `(${t(L) ?? ``})`)),
				u(`click`, a, $),
				u(`click`, D, $),
				f(e, n));
		};
	(g(je, (e) => {
		d() && e(Me);
	}),
		f(e, Ae),
		D(),
		k());
}
function X(e) {
	let t = e - 1;
	return t * t * t + 1;
}
function Z(e) {
	let t = typeof e == `string` && e.match(/^\s*(-?[\d.]+)([^\s]*)\s*$/);
	return t ? [parseFloat(t[1]), t[2] || `px`] : [e, `px`];
}
function Q(
	e,
	{ delay: t = 0, duration: n = 400, easing: r = X, x: i = 0, y: a = 0, opacity: o = 0 } = {}
) {
	let s = getComputedStyle(e),
		c = +s.opacity,
		l = s.transform === `none` ? `` : s.transform,
		u = c * (1 - o),
		[d, f] = Z(i),
		[p, m] = Z(a);
	return {
		delay: t,
		duration: n,
		easing: r,
		css: (e, t) => `
			transform: ${l} translate(${(1 - e) * d}${f}, ${(1 - e) * p}${m});
			opacity: ${c - u * t}`
	};
}
var Te = e(`<div class="overflow-hidden"><!></div>`);
function Ee(e, t) {
	var n = Te(),
		r = i(n);
	(B(r, t, `default`, {}, null),
		C(n),
		x(
			1,
			n,
			() => Q,
			() => ({ x: -50, delay: 250 })
		),
		x(
			2,
			n,
			() => Q,
			() => ({ x: -50, duration: 200 })
		),
		f(e, n));
}
var $ = e(`<meta name="description" content="Jai's Vape Shop"/>`),
	De = e(`<div class="z-30 relative"><!></div>`),
	Oe = e(
		`<div class="relative min-h-screen bg-my-blueberry"><img src="/assets/bg.jpg" class="bg fixed inset-0 h-screen w-full object-cover" alt=""/> <div class="fixed inset-0 z-10 bg-gradient-to-l from-my-blueberry via-transparent via-30% to-my-blueberry"></div> <div class="container mx-auto text-my-white z-20 relative"><p class="border-b border-white/10 py-2 text-center text-xs font-semibold tracking-wide text-white/70">Canada only · Age and provincial/territorial requirements apply</p> <!> <!></div> <!></div>`
	);
function ke(e, t) {
	(R(t, !1), n(() => (U(), ae.subscribe(H))), S());
	var r = Oe();
	k(`12qhfyh`, (e) => {
		var t = $();
		(a(() => {
			d.title = `Jai's Vape Shop`;
		}),
			f(e, t));
	});
	var o = h(i(r), 4),
		s = h(i(o), 2);
	J(s, {});
	var c = h(s, 2);
	(z(
		c,
		() => ce.route.id,
		(e) => {
			Ee(e, {
				children: (e, n) => {
					var r = De(),
						a = i(r);
					(B(a, t, `default`, {}, null), C(r), f(e, r));
				},
				$$slots: { default: !0 }
			});
		}
	),
		C(o),
		Y(h(o, 2), {}),
		C(r),
		f(e, r),
		D());
}
export { ke as component };
