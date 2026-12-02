import {
	$ as e,
	A as t,
	D as n,
	E as r,
	F as i,
	G as a,
	H as o,
	I as s,
	J as c,
	K as l,
	L as u,
	M as d,
	N as f,
	O as p,
	P as m,
	Q as h,
	R as g,
	U as _,
	V as v,
	W as y,
	X as b,
	a as x,
	b as S,
	c as C,
	d as w,
	f as T,
	g as E,
	h as D,
	j as O,
	k,
	l as A,
	m as j,
	n as M,
	nt as N,
	o as P,
	p as F,
	q as I,
	r as ee,
	rt as L,
	t as R,
	u as z,
	v as B,
	w as V,
	x as H,
	y as te
} from '../chunks/V40hQAEr.js';
import '../chunks/iiuY990n.js';
import { a as U, i as W, n as ne, o as re, r as ie, s as G } from '../chunks/cxljPgkp.js';
var K = p(`<li><a><!></a></li>`);
function q(n, i) {
	e(i, !1);
	let a = R(i, `href`, 8),
		o = R(i, `onNavigate`, 8),
		s = R(i, `class`, 8, ``);
	x();
	var c = K(),
		u = f(c),
		d = f(u);
	(B(d, i, `default`, {}, null),
		L(u),
		L(c),
		l(() => {
			(D(c, 1, `hover:text-opacity-50 text-my-white ${s() ?? ``}`), w(u, `href`, a()));
		}),
		t(`click`, u, () => o()?.()),
		r(n, c),
		h());
}
var ae = p(
	`<div class="py-6"><div class="absolute inset-0 z-10 bg-gradient-to-b from-my-blueberry via-transparent to-transparent opacity-60 h-48"></div> <div class="z-20 relative flex items-center justify-between"><a href="/" class="logo flex items-center gap-3 text-lg svelte-d8j1hi" aria-label="Jai's Vape Shop home"><img src="/assets/logo.png" alt="" class="h-10 w-10 object-contain"/> <span>Jai's Vape Shop<span class="text-my-lightblue">.</span></span></a> <nav id="main-navigation" aria-label="Main navigation"><ul class="svelte-d8j1hi"><!> <!> <!> <!> <!></ul></nav> <div class="nav-actions svelte-d8j1hi"><button class="mobile-menu-button svelte-d8j1hi" aria-controls="main-navigation"><svg class="h-5 w-5" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16" stroke-linecap="round"></path></svg></button> <button class="cart-button flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 hover:border-my-lightblue svelte-d8j1hi"><svg class="h-5 w-5" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24"><path d="M3 3h2l2.2 11.2a2 2 0 002 1.6h8.7a2 2 0 002-1.6L21 8H6" stroke-linecap="round" stroke-linejoin="round"></path><circle cx="10" cy="20" r="1"></circle><circle cx="18" cy="20" r="1"></circle></svg> <span class="hidden sm:inline">Cart</span> <span class="cart-count svelte-d8j1hi"> </span></button></div></div></div>`
);
function J(n, o) {
	e(o, !1);
	let u = () => ee(ne, `$cartItems`, d),
		[d, p] = M(),
		m = I(),
		_ = I(!1);
	(y(
		() => (u(), G),
		() => {
			c(
				m,
				u()
					.filter((e) => G.some((t) => t.id === e.productId && t.visible))
					.reduce((e, t) => e + t.quantity, 0)
			);
		}
	),
		a(),
		x());
	var v = ae(),
		b = s(f(v), 2),
		S = s(f(b), 2);
	let C;
	var T = f(S),
		E = f(T);
	q(E, {
		href: `/`,
		onNavigate: () => c(_, !1),
		children: (e, t) => {
			N();
			var n = k(`Home`);
			r(e, n);
		},
		$$slots: { default: !0 }
	});
	var O = s(E, 2);
	q(O, {
		href: `/#shop`,
		onNavigate: () => c(_, !1),
		children: (e, t) => {
			N();
			var n = k(`Shop`);
			r(e, n);
		},
		$$slots: { default: !0 }
	});
	var A = s(O, 2);
	q(A, {
		href: `/about`,
		onNavigate: () => c(_, !1),
		children: (e, t) => {
			N();
			var n = k(`About`);
			r(e, n);
		},
		$$slots: { default: !0 }
	});
	var j = s(A, 2);
	(q(j, {
		href: `/faq`,
		onNavigate: () => c(_, !1),
		children: (e, t) => {
			N();
			var n = k(`FAQ`);
			r(e, n);
		},
		$$slots: { default: !0 }
	}),
		q(s(j, 2), {
			href: `/shipping-returns`,
			onNavigate: () => c(_, !1),
			children: (e, t) => {
				N();
				var n = k(`Shipping & Returns`);
				r(e, n);
			},
			$$slots: { default: !0 }
		}),
		L(T),
		L(S));
	var P = s(S, 2),
		F = f(P),
		R = s(F, 2),
		z = s(f(R), 4),
		B = i(z, !0);
	(L(R),
		L(P),
		L(b),
		L(v),
		l(() => {
			((C = D(S, 1, `navigation svelte-d8j1hi`, null, C, { 'menu-open': g(_) })),
				w(F, `aria-label`, g(_) ? `Close navigation menu` : `Open navigation menu`),
				w(F, `aria-expanded`, g(_)),
				w(R, `aria-label`, `Open shopping cart, ${g(m) ?? ``} items`),
				V(B, g(m)));
		}),
		t(`click`, F, () => c(_, !g(_))),
		t(`click`, R, () => ie.set(!0)),
		r(n, v),
		h(),
		p());
}
var oe = {
		discord: `jai_y.b.s_t`,
		snapchat: `lilngacuh`,
		phone: `2265841774`,
		email: `jaidentinning@gmail.com`
	},
	se = [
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
	ce = p(
		`<div class="empty-cart svelte-wdo9v9"><div class="empty-icon svelte-wdo9v9" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" class="svelte-wdo9v9"><path d="M3 3h2l2.2 11.2a2 2 0 002 1.6h8.7a2 2 0 002-1.6L21 8H6" stroke-linecap="round" stroke-linejoin="round"></path><circle cx="10" cy="20" r="1"></circle><circle cx="18" cy="20" r="1"></circle></svg></div> <h3 class="svelte-wdo9v9">Your cart is waiting</h3> <p class="svelte-wdo9v9">Browse the collection and add something you like.</p> <button class="continue-button svelte-wdo9v9">Continue shopping</button></div>`
	),
	le = p(
		`<p class="contact-missing svelte-wdo9v9" role="status">The shop owner needs to add this contact in <code class="svelte-wdo9v9">src/lib/order-contacts.ts</code>.</p>`
	),
	ue = p(`<a class="checkout-button contact-action svelte-wdo9v9"> </a>`),
	de = p(`<button class="copy-button svelte-wdo9v9">Copy shop username</button>`),
	fe = p(
		`<div class="checkout-intro svelte-wdo9v9"><p class="cart-eyebrow svelte-wdo9v9">ORDER MESSAGE</p> <h3 class="svelte-wdo9v9"> </h3> <p class="svelte-wdo9v9">Copy this message and send it to the shop to request your items.</p></div> <div class="seller-contact svelte-wdo9v9"><span class="svelte-wdo9v9"> </span> <strong class="svelte-wdo9v9"> </strong></div> <!> <!> <label class="message-label svelte-wdo9v9"><span>Order message</span> <textarea readonly="" rows="8" class="svelte-wdo9v9"></textarea></label> <!> <button class="checkout-button svelte-wdo9v9">Copy order message</button> <p class="copy-status svelte-wdo9v9" role="status" aria-live="polite"> </p>`,
		1
	),
	pe = p(
		`<button class="contact-option svelte-wdo9v9"><span class="svelte-wdo9v9"><strong class="svelte-wdo9v9"> </strong> <small class="svelte-wdo9v9"> </small></span> <span class="contact-handle svelte-wdo9v9"> </span></button>`
	),
	me = p(
		`<div class="checkout-intro svelte-wdo9v9"><p class="cart-eyebrow svelte-wdo9v9">ORDER REQUEST</p> <h3 class="svelte-wdo9v9">Where would you like to message us?</h3> <p class="svelte-wdo9v9">Canada only. Choose a contact method and your cart details will be added to a
								message.</p></div> <div class="contact-options svelte-wdo9v9"></div> <p class="checkout-note">Nothing is sent or saved by the site. You will copy the message or open a draft and
							send it yourself.</p>`,
		1
	),
	he = p(
		`<div class="contact-step svelte-wdo9v9"><button type="button" class="back-button svelte-wdo9v9"> </button> <!></div>`
	),
	ge =
		p(`<form class="checkout-form svelte-wdo9v9"><button type="button" class="back-button svelte-wdo9v9">← Back to cart</button> <div class="checkout-intro svelte-wdo9v9"><p class="cart-eyebrow svelte-wdo9v9">ORDER REQUEST</p> <h3 class="svelte-wdo9v9">Your contact details</h3> <p class="svelte-wdo9v9">We’ll include these details and your cart in the message you send to the shop.</p></div> <label class="svelte-wdo9v9"><span>Full name</span> <input name="name" autocomplete="name" maxlength="100" required="" class="svelte-wdo9v9"/></label> <label class="svelte-wdo9v9"><span>Email address</span> <input type="email" name="email" autocomplete="email" maxlength="254" required="" class="svelte-wdo9v9"/></label> <label class="svelte-wdo9v9"><span>Phone <small class="svelte-wdo9v9">(optional)</small></span> <input type="tel" name="phone" autocomplete="tel" maxlength="30" class="svelte-wdo9v9"/></label> <label class="checkout-field svelte-wdo9v9"><span>Province or territory</span> <select required="" class="svelte-wdo9v9"><option disabled="">Select your province or territory</option><option>Alberta</option><option>British Columbia</option><option>Manitoba</option><option>New Brunswick</option><option>Newfoundland and Labrador</option><option>Northwest Territories</option><option>Nova Scotia</option><option>Nunavut</option><option>Ontario</option><option>Prince Edward Island</option><option>Quebec</option><option>Saskatchewan</option><option>Yukon</option></select></label> <label class="age-confirmation svelte-wdo9v9"><input type="checkbox" required="" class="svelte-wdo9v9"/> <span>I confirm I meet the legal age requirement in my province or territory and understand
							age verification may be required.</span></label> <div class="checkout-summary svelte-wdo9v9"><span> </span> <strong> </strong></div> <button class="checkout-button svelte-wdo9v9" type="submit">Choose contact method</button> <p class="checkout-note">This is an order request only. No payment is collected and nothing is sent until you
						send the prepared message.</p></form>`),
	_e = p(`<img alt="" loading="lazy" class="svelte-wdo9v9"/>`),
	ve = p(`<span class="svelte-wdo9v9">JAI'S</span>`),
	ye = p(
		`<article class="cart-item svelte-wdo9v9"><div aria-hidden="true"><!></div> <div class="item-details svelte-wdo9v9"><div class="item-heading svelte-wdo9v9"><div><p class="svelte-wdo9v9"> </p> <h3 class="svelte-wdo9v9"> </h3></div> <strong class="svelte-wdo9v9"> </strong></div> <div class="item-actions svelte-wdo9v9"><div class="quantity-control svelte-wdo9v9" aria-label="Quantity"><button class="svelte-wdo9v9">−</button> <span class="svelte-wdo9v9"> </span> <button class="svelte-wdo9v9">+</button></div> <button class="remove-button svelte-wdo9v9">Remove</button></div></div></article>`
	),
	be = p(
		`<div class="cart-items svelte-wdo9v9"></div> <div class="cart-footer svelte-wdo9v9"><div class="subtotal-row svelte-wdo9v9"><span>Subtotal</span> <strong class="svelte-wdo9v9"> </strong></div> <p class="svelte-wdo9v9">Shipping and any applicable taxes are calculated at checkout.</p> <button class="checkout-button svelte-wdo9v9">Continue to checkout</button> <p class="checkout-note svelte-wdo9v9">Canada-only order requests. No payment is taken; age verification and local requirements
						apply.</p></div>`,
		1
	),
	xe = p(
		`<div class="cart-overlay svelte-wdo9v9"><button class="backdrop svelte-wdo9v9" aria-label="Close shopping cart"></button> <div class="cart-panel svelte-wdo9v9" role="dialog" aria-modal="true" aria-labelledby="cart-title"><div class="cart-header svelte-wdo9v9"><div><p class="cart-eyebrow svelte-wdo9v9">YOUR BAG</p> <h2 id="cart-title" class="svelte-wdo9v9">Shopping cart <span class="svelte-wdo9v9"> </span></h2></div> <button class="close-button svelte-wdo9v9" aria-label="Close shopping cart">×</button></div> <!></div></div>`
	);
function Y(p, _) {
	e(_, !1);
	let E = () => ee(ne, `$cartItems`, k),
		O = () => ee(ie, `$cartOpen`, k),
		[k, R] = M(),
		B = I(),
		H = I(),
		U = I(),
		W = I(),
		K = I(),
		q = I(),
		ae = I(),
		J = new Intl.NumberFormat(`en-CA`, {
			style: `currency`,
			currency: `CAD`,
			currencyDisplay: `code`
		}),
		Y = I(!1),
		X = I(!1),
		Z = I(null),
		Q = I(``),
		Se = I(``),
		Ce = I(``),
		$ = I(``),
		we = I(``),
		Te = I(!1);
	function Ee() {
		(ie.set(!1), c(Y, !1), c(X, !1), c(Z, null), c(Q, ``));
	}
	function De() {
		(c(X, !0), c(Z, null));
	}
	async function Oe(e, t) {
		try {
			(await navigator.clipboard.writeText(e), c(Q, t));
		} catch (e) {
			(console.warn(`Unable to copy the order details.`, e),
				c(Q, `Copy was blocked. Select the text above and copy it manually.`));
		}
	}
	function ke(e) {
		e.key === `Escape` && Ee();
	}
	(y(
		() => (E(), G),
		() => {
			c(
				B,
				E().filter((e) => G.some((t) => t.id === e.productId && t.visible))
			);
		}
	),
		y(
			() => g(B),
			() => {
				c(
					H,
					g(B).reduce((e, t) => e + t.quantity, 0)
				);
			}
		),
		y(
			() => (g(B), G),
			() => {
				c(
					U,
					g(B).reduce((e, t) => {
						let n = G.find((e) => e.id === t.productId);
						return e + (n ? n.price * t.quantity : 0);
					}, 0)
				);
			}
		),
		y(
			() => (g(Z), se),
			() => {
				c(W, g(Z) ? se.find((e) => e.id === g(Z)) : void 0);
			}
		),
		y(
			() => (g(Z), oe),
			() => {
				c(K, g(Z) ? oe[g(Z)].trim() : ``);
			}
		),
		y(
			() => (g(Se), g(Ce), g($), g(we), g(B), g(U)),
			() => {
				c(
					q,
					[
						`Hi! I'd like to ask about placing an order at Jai's Vape Shop.`,
						``,
						`Name: ${g(Se)}`,
						`Email: ${g(Ce)}`,
						`Phone: ${g($) || `Not provided`}`,
						`Province/territory: ${g(we)}`,
						``,
						`Items:`,
						...g(B).map((e) => {
							let t = G.find((t) => t.id === e.productId);
							return t ? `- ${t.name} × ${e.quantity}: ${J.format(t.price * e.quantity)}` : ``;
						}),
						`Subtotal: ${J.format(g(U))}`,
						``,
						`I confirm I meet the legal age requirements in my province or territory.`,
						`This request is for a Canada-only shop. Please let me know the next steps; this is not a confirmed sale.`
					].join(`
`)
				);
			}
		),
		y(
			() => (g(Z), g(K), g(q)),
			() => {
				c(
					ae,
					!g(Z) || !g(K)
						? ``
						: g(Z) === `email`
							? `mailto:${g(K)}?${new URLSearchParams({ subject: `Order request - Jai's Vape Shop`, body: g(q) }).toString()}`
							: g(Z) === `phone`
								? `sms:${g(K).replace(/[^\d+]/g, ``)}?body=${encodeURIComponent(g(q))}`
								: g(Z) === `snapchat`
									? `https://www.snapchat.com/add/${encodeURIComponent(g(K).replace(/^@/, ``))}`
									: ``
				);
			}
		),
		a(),
		x());
	var Ae = n();
	t(`keydown`, d, ke);
	var je = m(Ae),
		Me = (e) => {
			var a = xe(),
				d = f(a),
				p = s(d, 2),
				h = f(p),
				_ = f(h),
				y = s(f(_), 2),
				x = s(f(y)),
				E = i(x);
			(L(y), L(_));
			var O = s(_, 2);
			L(h);
			var k = s(h, 2),
				M = (e) => {
					var n = ce(),
						i = s(f(n), 6);
					(L(n), t(`click`, i, Ee), r(e, n));
				},
				I = (e) => {
					var n = he(),
						a = f(n),
						d = i(a, !0),
						p = s(a, 2),
						h = (e) => {
							var n = fe(),
								a = m(n),
								c = s(f(a), 2),
								u = i(c);
							(N(2), L(a));
							var d = s(a, 2),
								p = f(d),
								h = i(p),
								_ = s(p, 2),
								y = i(_, !0);
							L(d);
							var b = s(d, 2),
								x = (e) => {
									var t = le();
									r(e, t);
								};
							S(b, (e) => {
								g(K) || e(x);
							});
							var C = s(b, 2),
								E = (e) => {
									var t = ue(),
										n = i(t, !0);
									(l(() => {
										(w(t, `href`, g(ae)),
											w(t, `target`, g(Z) === `snapchat` ? `_blank` : void 0),
											w(t, `rel`, g(Z) === `snapchat` ? `noreferrer` : void 0),
											V(
												n,
												g(Z) === `email`
													? `Open email draft`
													: g(Z) === `phone`
														? `Open text draft`
														: `Open Snapchat`
											));
									}),
										r(e, t));
								};
							S(C, (e) => {
								g(ae) && e(E);
							});
							var D = s(C, 2),
								O = s(f(D), 2);
							(o(O), L(D));
							var k = s(D, 2),
								A = (e) => {
									var n = de();
									(t(`click`, n, () => Oe(g(K), `Shop username copied.`)), r(e, n));
								};
							S(k, (e) => {
								g(Z) === `discord` && g(K) && e(A);
							});
							var j = s(k, 2),
								M = s(j, 2),
								P = i(M, !0);
							(l(() => {
								(V(u, `Contact us on ${(g(W), v(() => g(W).label) ?? ``)}`),
									V(h, `Shop ${(g(W), v(() => g(W).label) ?? ``)}`),
									V(y, g(K) || `Not set up yet`),
									T(O, g(q)),
									V(P, g(Q) || `The website does not send this message automatically.`));
							}),
								t(`click`, j, () => Oe(g(q), `Order message copied. Paste it into your message.`)),
								r(e, n));
						},
						_ = (e) => {
							var n = me(),
								a = s(m(n), 2);
							(te(
								a,
								5,
								() => se,
								(e) => e.id,
								(e, n) => {
									var a = pe(),
										o = f(a),
										d = f(o),
										p = i(d, !0),
										m = s(d, 2),
										h = i(m, !0);
									L(o);
									var _ = s(o, 2),
										y = i(_, !0);
									(L(a),
										l(() => {
											(V(p, (g(n), v(() => g(n).label))),
												V(h, (g(n), v(() => g(n).description))),
												V(y, (u(oe), g(n), v(() => oe[g(n).id] || `Not configured`))));
										}),
										t(`click`, a, () => {
											(c(Z, g(n).id), c(Q, ``));
										}),
										r(e, a));
								}
							),
								L(a),
								N(2),
								r(e, n));
						};
					(S(p, (e) => {
						g(Z) && g(W) ? e(h) : e(_, -1);
					}),
						L(n),
						l(() => V(d, g(Z) ? `← Contact options` : `← Your details`)),
						t(`click`, a, () => {
							g(Z) ? (c(Z, null), c(Q, ``)) : c(X, !1);
						}),
						r(e, n));
				},
				ee = (e) => {
					var n = ge(),
						a = f(n),
						o = s(a, 4),
						u = s(f(o), 2);
					(z(u), L(o));
					var d = s(o, 2),
						p = s(f(d), 2);
					(z(p), L(d));
					var m = s(d, 2),
						h = s(f(m), 2);
					(z(h), L(m));
					var _ = s(m, 2),
						y = s(f(_), 2),
						b = f(y);
					((b.value = b.__value = ``), N(13), L(y), j(y), L(_));
					var x = s(_, 2),
						S = f(x);
					(z(S), N(2), L(x));
					var w = s(x, 2),
						T = f(w),
						E = i(T),
						D = s(T, 2),
						O = i(D, !0);
					(L(w),
						N(4),
						L(n),
						l(
							(e) => {
								(V(E, `${g(H) ?? ``} ${g(H) === 1 ? `item` : `items`} · Subtotal`), V(O, e));
							},
							[() => (g(U), v(() => J.format(g(U))))]
						),
						t(`click`, a, () => c(Y, !1)),
						A(
							u,
							() => g(Se),
							(e) => c(Se, e)
						),
						A(
							p,
							() => g(Ce),
							(e) => c(Ce, e)
						),
						A(
							h,
							() => g($),
							(e) => c($, e)
						),
						F(
							y,
							() => g(we),
							(e) => c(we, e)
						),
						C(
							S,
							() => g(Te),
							(e) => c(Te, e)
						),
						t(`submit`, n, P(De)),
						r(e, n));
				},
				R = (e) => {
					var a = be(),
						o = m(a);
					(te(
						o,
						5,
						() => g(B),
						(e) => e.productId,
						(e, a) => {
							let o = b(() => (u(G), g(a), v(() => G.find((e) => e.id === g(a).productId))));
							var c = n(),
								d = m(c),
								p = (e) => {
									var n = ye(),
										c = f(n),
										d = f(c),
										p = (e) => {
											var t = _e();
											(l(() => w(t, `src`, (u(g(o)), v(() => g(o).image)))), r(e, t));
										},
										m = (e) => {
											var t = ve();
											r(e, t);
										};
									(S(d, (e) => {
										(u(g(o)), v(() => g(o).image) ? e(p) : e(m, -1));
									}),
										L(c));
									var h = s(c, 2),
										_ = f(h),
										y = f(_),
										b = f(y),
										x = i(b, !0),
										C = s(b, 2),
										T = i(C, !0);
									L(y);
									var E = s(y, 2),
										O = i(E, !0);
									L(_);
									var k = s(_, 2),
										A = f(k),
										j = f(A),
										M = s(j, 2),
										N = i(M, !0),
										P = s(M, 2);
									L(A);
									var F = s(A, 2);
									(L(k),
										L(h),
										L(n),
										l(
											(e) => {
												(D(
													c,
													1,
													`item-art ${(u(g(o)), v(() => g(o).theme) ?? ``)}`,
													`svelte-wdo9v9`
												),
													V(x, (u(g(o)), v(() => g(o).category))),
													V(T, (u(g(o)), v(() => g(o).name))),
													V(O, e),
													w(
														j,
														`aria-label`,
														`Decrease ${(u(g(o)), v(() => g(o).name) ?? ``)} quantity`
													),
													V(N, (g(a), v(() => g(a).quantity))),
													w(
														P,
														`aria-label`,
														`Increase ${(u(g(o)), v(() => g(o).name) ?? ``)} quantity`
													));
											},
											[() => (u(g(o)), g(a), v(() => J.format(g(o).price * g(a).quantity)))]
										),
										t(`click`, j, () => re(g(a).productId, g(a).quantity - 1)),
										t(`click`, P, () => re(g(a).productId, g(a).quantity + 1)),
										t(`click`, F, () => re(g(a).productId, 0)),
										r(e, n));
								};
							(S(d, (e) => {
								g(o) && e(p);
							}),
								r(e, c));
						}
					),
						L(o));
					var d = s(o, 2),
						p = f(d),
						h = s(f(p), 2),
						_ = i(h, !0);
					L(p);
					var y = s(p, 4);
					(N(2),
						L(d),
						l((e) => V(_, e), [() => (g(U), v(() => J.format(g(U))))]),
						t(`click`, y, () => c(Y, !0)),
						r(e, a));
				};
			(S(k, (e) => {
				(g(B), v(() => g(B).length === 0) ? e(M) : g(X) ? e(I, 1) : g(Y) ? e(ee, 2) : e(R, -1));
			}),
				L(p),
				L(a),
				l(() => V(E, `(${g(H) ?? ``})`)),
				t(`click`, d, Ee),
				t(`click`, O, Ee),
				r(e, a));
		};
	(S(je, (e) => {
		O() && e(Me);
	}),
		r(p, Ae),
		h(),
		R());
}
var X = p(`<meta name="description" content="Jai's Vape Shop"/>`),
	Z = p(
		`<div class="relative min-h-screen bg-my-blueberry"><img src="/assets/bg.jpg" class="bg fixed inset-0 h-screen w-full object-cover" alt=""/> <div class="fixed inset-0 z-10 bg-gradient-to-l from-my-blueberry via-transparent via-30% to-my-blueberry"></div> <div class="container mx-auto text-my-white z-20 relative"><p class="border-b border-white/10 py-2 text-center text-xs font-semibold tracking-wide text-white/70">Canada only · Age and provincial/territorial requirements apply</p> <!> <div class="z-30 relative"><!></div></div> <!></div>`
	);
function Q(t, n) {
	(e(n, !1), H(() => (W(), ne.subscribe(U))), x());
	var i = Z();
	E(`12qhfyh`, (e) => {
		var t = X();
		(_(() => {
			O.title = `Jai's Vape Shop`;
		}),
			r(e, t));
	});
	var a = s(f(i), 4),
		o = s(f(a), 2);
	J(o, {});
	var c = s(o, 2),
		l = f(c);
	(B(l, n, `default`, {}, null), L(c), L(a), Y(s(a, 2), {}), L(i), r(t, i), h());
}
export { Q as component };
