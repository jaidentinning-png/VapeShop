import {
	a as head,
	f as attr,
	h as escape_html,
	i as ensure_array_like,
	l as stringify,
	t as attr_class
} from '../../chunks/server.js';
import { a as products } from '../../chunks/shop.js';
// src/routes/+page.svelte
function _page($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let visibleProducts;
		let cartAlert = '';
		function formatPrice(price) {
			return new Intl.NumberFormat('en-CA', {
				style: 'currency',
				currency: 'CAD',
				currencyDisplay: 'code'
			}).format(price);
		}
		$: visibleProducts = products.filter((product) => product.visible);
		head('1uha8ag', $$renderer, ($$renderer) => {
			$$renderer.title(($$renderer) => {
				$$renderer.push(`<title>Shop | Jai's Vape Shop</title>`);
			});
		});
		$$renderer.push(
			`<main><section class="hero-section svelte-1uha8ag"><div class="hero-copy svelte-1uha8ag"><p class="eyebrow svelte-1uha8ag">CANADA ONLY <span class="svelte-1uha8ag"></span> JAI'S VAPE SHOP</p> <h1 class="svelte-1uha8ag">Find your<br/><span class="svelte-1uha8ag">next favorite.</span></h1> <p class="hero-description svelte-1uha8ag">Discover everyday devices and accessories, thoughtfully picked for your routine.</p> <a href="#shop" class="shop-link svelte-1uha8ag">Explore the shop <span aria-hidden="true" class="svelte-1uha8ag">↓</span></a> <p class="age-note svelte-1uha8ag">Adults only. Age verification required where required by law.</p></div></section> <section id="shop" class="shop-section svelte-1uha8ag"><div class="section-heading svelte-1uha8ag"><div><p class="eyebrow svelte-1uha8ag">THE GOOD STUFF</p> <h2 class="svelte-1uha8ag">Shop the collection<span class="svelte-1uha8ag">.</span></h2></div> <p class="collection-note svelte-1uha8ag">A few of our current favorites, all in one place.</p></div> <div class="product-grid svelte-1uha8ag"><!--[-->`
		);
		const each_array = ensure_array_like(visibleProducts);
		for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
			let product = each_array[$$index];
			$$renderer.push(
				`<article class="product-card svelte-1uha8ag"><div${attr_class(`product-art ${stringify(product.theme)}`, 'svelte-1uha8ag')}><span class="product-badge svelte-1uha8ag">${escape_html(product.badge)}</span> `
			);
			if (product.image)
				$$renderer.push(
					`<!--[0--><img class="product-image svelte-1uha8ag"${attr('src', product.image)}${attr('alt', product.name)} loading="lazy"/>`
				);
			else
				$$renderer.push(
					`<!--[-1--><div class="product-object svelte-1uha8ag" aria-hidden="true"><span class="object-cap svelte-1uha8ag"></span> <span class="object-mark svelte-1uha8ag">JAI'S</span> <span class="object-line svelte-1uha8ag"></span></div>`
				);
			$$renderer.push(
				`<!--]--> <span class="art-category svelte-1uha8ag">${escape_html(product.category)}</span></div> <div class="product-info svelte-1uha8ag"><div class="product-title-row svelte-1uha8ag"><div><p class="product-category svelte-1uha8ag">${escape_html(product.category)}</p> <h3 class="svelte-1uha8ag">${escape_html(product.name)}</h3></div> <span class="product-price svelte-1uha8ag">${escape_html(formatPrice(product.price))}</span></div> <p class="product-description svelte-1uha8ag">${escape_html(product.description)}</p> <button class="add-button svelte-1uha8ag">Add to cart <span aria-hidden="true" class="svelte-1uha8ag">+</span></button></div></article>`
			);
		}
		$$renderer.push(`<!--]--></div> <p class="fine-print svelte-1uha8ag">Product availability and pricing shown for demonstration. Sales require applicable age
			verification and compliance with local laws.</p></section></main> <div class="cart-alert svelte-1uha8ag" role="status" aria-live="polite" aria-atomic="true">${escape_html(cartAlert)}</div>`);
	});
}
export { _page as default };

//# sourceMappingURL=_page.svelte.js.map
