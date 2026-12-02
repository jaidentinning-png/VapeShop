import {
	a as head,
	c as store_get,
	f as attr,
	h as escape_html,
	i as ensure_array_like,
	l as stringify,
	n as bind_props,
	p as fallback,
	s as slot,
	t as attr_class,
	u as unsubscribe_stores
} from '../../chunks/server.js';
import '../../chunks/state.js';
import { a as products, n as cartOpen, t as cartItems } from '../../chunks/shop.js';
// src/components/NavItem.svelte
function NavItem($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let href = $$props['href'];
		let onNavigate = $$props['onNavigate'];
		let clazz = fallback($$props['class'], '');
		$$renderer.push(
			`<li${attr_class(`hover:text-opacity-50 text-my-white ${stringify(clazz)}`)}><a${attr('href', href)}><!--[-->`
		);
		slot($$renderer, $$props, 'default', {}, null);
		$$renderer.push(`<!--]--></a></li>`);
		bind_props($$props, {
			href,
			onNavigate,
			class: clazz
		});
	});
}
// src/components/Navbar.svelte
function Navbar($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		var $$store_subs;
		let itemCount;
		let menuOpen = false;
		$: itemCount = store_get(($$store_subs ??= {}), '$cartItems', cartItems)
			.filter((item) =>
				products.some((product) => product.id === item.productId && product.visible)
			)
			.reduce((total, item) => total + item.quantity, 0);
		$$renderer.push(
			`<div class="py-6"><div class="absolute inset-0 z-10 bg-gradient-to-b from-my-blueberry via-transparent to-transparent opacity-60 h-48"></div> <div class="z-20 relative flex items-center justify-between"><a href="/" class="logo flex items-center gap-3 text-lg svelte-d8j1hi" aria-label="Jai's Vape Shop home"><img src="/assets/logo.png" alt="" class="h-10 w-10 object-contain"/> <span>Jai's Vape Shop<span class="text-my-lightblue">.</span></span></a> <nav id="main-navigation"${attr_class('navigation svelte-d8j1hi', void 0, { 'menu-open': menuOpen })} aria-label="Main navigation"><ul class="svelte-d8j1hi">`
		);
		NavItem($$renderer, {
			href: '/',
			onNavigate: () => (menuOpen = false),
			children: ($$renderer) => {
				$$renderer.push(`<!---->Home`);
			},
			$$slots: { default: true }
		});
		$$renderer.push(`<!----> `);
		NavItem($$renderer, {
			href: '/#shop',
			onNavigate: () => (menuOpen = false),
			children: ($$renderer) => {
				$$renderer.push(`<!---->Shop`);
			},
			$$slots: { default: true }
		});
		$$renderer.push(`<!----> `);
		NavItem($$renderer, {
			href: '/about',
			onNavigate: () => (menuOpen = false),
			children: ($$renderer) => {
				$$renderer.push(`<!---->About`);
			},
			$$slots: { default: true }
		});
		$$renderer.push(`<!----> `);
		NavItem($$renderer, {
			href: '/faq',
			onNavigate: () => (menuOpen = false),
			children: ($$renderer) => {
				$$renderer.push(`<!---->FAQ`);
			},
			$$slots: { default: true }
		});
		$$renderer.push(`<!----> `);
		NavItem($$renderer, {
			href: '/shipping-returns',
			onNavigate: () => (menuOpen = false),
			children: ($$renderer) => {
				$$renderer.push(`<!---->Shipping &amp; Returns`);
			},
			$$slots: { default: true }
		});
		$$renderer.push(
			`<!----></ul></nav> <div class="nav-actions svelte-d8j1hi"><button class="mobile-menu-button svelte-d8j1hi"${attr('aria-label', menuOpen ? 'Close navigation menu' : 'Open navigation menu')}${attr('aria-expanded', menuOpen)} aria-controls="main-navigation"><svg class="h-5 w-5" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16" stroke-linecap="round"></path></svg></button> <button class="cart-button flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 hover:border-my-lightblue svelte-d8j1hi"${attr('aria-label', `Open shopping cart, ${stringify(itemCount)} items`)}><svg class="h-5 w-5" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24"><path d="M3 3h2l2.2 11.2a2 2 0 002 1.6h8.7a2 2 0 002-1.6L21 8H6" stroke-linecap="round" stroke-linejoin="round"></path><circle cx="10" cy="20" r="1"></circle><circle cx="18" cy="20" r="1"></circle></svg> <span class="hidden sm:inline">Cart</span> <span class="cart-count svelte-d8j1hi">${escape_html(itemCount)}</span></button></div></div></div>`
		);
		if ($$store_subs) unsubscribe_stores($$store_subs);
	});
}
// src/components/CartDrawer.svelte
function CartDrawer($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		var $$store_subs;
		let visibleCartItems, itemCount, subtotal;
		const currency = new Intl.NumberFormat('en-CA', {
			style: 'currency',
			currency: 'CAD',
			currencyDisplay: 'code'
		});
		let customerName = '';
		let customerEmail = '';
		let province = '';
		$: visibleCartItems = store_get(($$store_subs ??= {}), '$cartItems', cartItems).filter((item) =>
			products.some((product) => product.id === item.productId && product.visible)
		);
		$: itemCount = visibleCartItems.reduce((total, item) => total + item.quantity, 0);
		$: subtotal = visibleCartItems.reduce((total, item) => {
			const product = products.find((entry) => entry.id === item.productId);
			return total + (product ? product.price * item.quantity : 0);
		}, 0);
		$: [
			"Hi! I'd like to ask about placing an order at Jai's Vape Shop.",
			'',
			`Name: ${customerName}`,
			`Email: ${customerEmail}`,
			`Phone: Not provided`,
			`Province/territory: ${province}`,
			'',
			'Items:',
			...visibleCartItems.map((item) => {
				const product = products.find((entry) => entry.id === item.productId);
				return product
					? `- ${product.name} × ${item.quantity}: ${currency.format(product.price * item.quantity)}`
					: '';
			}),
			`Subtotal: ${currency.format(subtotal)}`,
			'',
			'I confirm I meet the legal age requirements in my province or territory.',
			'This request is for a Canada-only shop. Please let me know the next steps; this is not a confirmed sale.'
		].join('\n');
		if (store_get(($$store_subs ??= {}), '$cartOpen', cartOpen)) {
			$$renderer.push(
				`<!--[0--><div class="cart-overlay svelte-wdo9v9"><button class="backdrop svelte-wdo9v9" aria-label="Close shopping cart"></button> <div class="cart-panel svelte-wdo9v9" role="dialog" aria-modal="true" aria-labelledby="cart-title"><div class="cart-header svelte-wdo9v9"><div><p class="cart-eyebrow svelte-wdo9v9">YOUR BAG</p> <h2 id="cart-title" class="svelte-wdo9v9">Shopping cart <span class="svelte-wdo9v9">(${escape_html(itemCount)})</span></h2></div> <button class="close-button svelte-wdo9v9" aria-label="Close shopping cart">×</button></div> `
			);
			if (visibleCartItems.length === 0)
				$$renderer.push(
					`<!--[0--><div class="empty-cart svelte-wdo9v9"><div class="empty-icon svelte-wdo9v9" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" class="svelte-wdo9v9"><path d="M3 3h2l2.2 11.2a2 2 0 002 1.6h8.7a2 2 0 002-1.6L21 8H6" stroke-linecap="round" stroke-linejoin="round"></path><circle cx="10" cy="20" r="1"></circle><circle cx="18" cy="20" r="1"></circle></svg></div> <h3 class="svelte-wdo9v9">Your cart is waiting</h3> <p class="svelte-wdo9v9">Browse the collection and add something you like.</p> <button class="continue-button svelte-wdo9v9">Continue shopping</button></div>`
				);
			else {
				$$renderer.push(`<!--[-1--><div class="cart-items svelte-wdo9v9"><!--[-->`);
				const each_array_1 = ensure_array_like(visibleCartItems);
				for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
					let item = each_array_1[$$index_1];
					const product = products.find((entry) => entry.id === item.productId);
					if (product) {
						$$renderer.push(
							`<!--[0--><article class="cart-item svelte-wdo9v9"><div${attr_class(`item-art ${stringify(product.theme)}`, 'svelte-wdo9v9')} aria-hidden="true">`
						);
						if (product.image)
							$$renderer.push(
								`<!--[0--><img${attr('src', product.image)} alt="" loading="lazy" class="svelte-wdo9v9"/>`
							);
						else $$renderer.push(`<!--[-1--><span class="svelte-wdo9v9">JAI'S</span>`);
						$$renderer.push(
							`<!--]--></div> <div class="item-details svelte-wdo9v9"><div class="item-heading svelte-wdo9v9"><div><p class="svelte-wdo9v9">${escape_html(product.category)}</p> <h3 class="svelte-wdo9v9">${escape_html(product.name)}</h3></div> <strong class="svelte-wdo9v9">${escape_html(currency.format(product.price * item.quantity))}</strong></div> <div class="item-actions svelte-wdo9v9"><div class="quantity-control svelte-wdo9v9" aria-label="Quantity"><button${attr('aria-label', `Decrease ${stringify(product.name)} quantity`)} class="svelte-wdo9v9">−</button> <span class="svelte-wdo9v9">${escape_html(item.quantity)}</span> <button${attr('aria-label', `Increase ${stringify(product.name)} quantity`)} class="svelte-wdo9v9">+</button></div> <button class="remove-button svelte-wdo9v9">Remove</button></div></div></article>`
						);
					} else $$renderer.push('<!--[-1-->');
					$$renderer.push(`<!--]-->`);
				}
				$$renderer.push(`<!--]--></div> <div class="cart-footer svelte-wdo9v9"><div class="subtotal-row svelte-wdo9v9"><span>Subtotal</span> <strong class="svelte-wdo9v9">${escape_html(currency.format(subtotal))}</strong></div> <p class="svelte-wdo9v9">Shipping and any applicable taxes are calculated at checkout.</p> <button class="checkout-button svelte-wdo9v9">Continue to checkout</button> <p class="checkout-note svelte-wdo9v9">Canada-only order requests. No payment is taken; age verification and local requirements
						apply.</p></div>`);
			}
			$$renderer.push(`<!--]--></div></div>`);
		} else $$renderer.push('<!--[-1-->');
		$$renderer.push(`<!--]-->`);
		if ($$store_subs) unsubscribe_stores($$store_subs);
	});
}
// src/components/PageTransition.svelte
function PageTransition($$renderer, $$props) {
	$$renderer.push(`<div class="overflow-hidden"><!--[-->`);
	slot($$renderer, $$props, 'default', {}, null);
	$$renderer.push(`<!--]--></div>`);
}
// src/routes/+layout.svelte
function _layout($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		head('12qhfyh', $$renderer, ($$renderer) => {
			$$renderer.push(`<meta name="description" content="Jai's Vape Shop"/>`);
			$$renderer.title(($$renderer) => {
				$$renderer.push(`<title>Jai's Vape Shop</title>`);
			});
		});
		$$renderer.push(
			`<div class="relative min-h-screen bg-my-blueberry"><img src="/assets/bg.jpg" class="bg fixed inset-0 h-screen w-full object-cover" alt=""/> <div class="fixed inset-0 z-10 bg-gradient-to-l from-my-blueberry via-transparent via-30% to-my-blueberry"></div> <div class="container mx-auto text-my-white z-20 relative"><p class="border-b border-white/10 py-2 text-center text-xs font-semibold tracking-wide text-white/70">Canada only · Age and provincial/territorial requirements apply</p> `
		);
		Navbar($$renderer, {});
		$$renderer.push(`<!----> <!---->`);
		PageTransition($$renderer, {
			children: ($$renderer) => {
				$$renderer.push(`<div class="z-30 relative"><!--[-->`);
				slot($$renderer, $$props, 'default', {}, null);
				$$renderer.push(`<!--]--></div>`);
			},
			$$slots: { default: true }
		});
		$$renderer.push(`<!----></div> `);
		CartDrawer($$renderer, {});
		$$renderer.push(`<!----></div>`);
	});
}
export { _layout as default };

//# sourceMappingURL=_layout.svelte.js.map
