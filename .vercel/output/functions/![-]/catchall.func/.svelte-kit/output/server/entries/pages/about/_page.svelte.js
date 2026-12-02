import { a as head } from '../../../chunks/server.js';
// src/routes/about/+page.svelte
function _page($$renderer) {
	head('cwls5q', $$renderer, ($$renderer) => {
		$$renderer.push(
			`<meta name="description" content="Learn about Jai's Vape Shop and how to browse the collection."/>`
		);
		$$renderer.title(($$renderer) => {
			$$renderer.push(`<title>About | Jai's Vape Shop</title>`);
		});
	});
	$$renderer.push(`<main class="mx-auto max-w-4xl py-14 sm:py-20"><p class="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-my-lightblue">OUR SHOP</p> <h1 class="text-4xl font-extrabold tracking-tight sm:text-6xl">About Jai's Vape Shop</h1> <p class="mt-6 max-w-2xl text-lg leading-8 text-white/70">Welcome to Jai's Vape Shop. Browse the collection, add items to your cart, and send an order
		request through the contact method that works best for you.</p> <div class="mt-12 grid gap-5 sm:grid-cols-2"><section class="rounded-xl border border-white/10 bg-black/30 p-6"><h2 class="text-xl font-bold">A simple way to browse</h2> <p class="mt-3 leading-7 text-white/65">Explore the products on the shop page and keep track of your picks in the cart. Product
				prices and availability are confirmed directly with the shop.</p></section> <section class="rounded-xl border border-white/10 bg-black/30 p-6"><h2 class="text-xl font-bold">Requests, not online payments</h2> <p class="mt-3 leading-7 text-white/65">Checkout prepares a message with your requested items. You send it to the shop yourself; no
				payment is collected and the request is not a confirmed sale.</p></section></div> <a href="/#shop" class="mt-9 inline-flex rounded-md bg-my-lightblue px-5 py-3 font-bold text-my-blueberry transition hover:brightness-110">Browse the shop</a></main>`);
}
export { _page as default };

//# sourceMappingURL=_page.svelte.js.map
