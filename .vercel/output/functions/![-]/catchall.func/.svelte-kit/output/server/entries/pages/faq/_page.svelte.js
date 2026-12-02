import { a as head } from '../../../chunks/server.js';
// src/routes/faq/+page.svelte
function _page($$renderer) {
	head('1bex8oj', $$renderer, ($$renderer) => {
		$$renderer.push(
			`<meta name="description" content="Answers about ordering and checkout at Jai's Vape Shop."/>`
		);
		$$renderer.title(($$renderer) => {
			$$renderer.push(`<title>FAQ | Jai's Vape Shop</title>`);
		});
	});
	$$renderer.push(`<main class="mx-auto max-w-4xl py-14 sm:py-20"><p class="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-my-lightblue">NEED TO KNOW</p> <h1 class="text-4xl font-extrabold tracking-tight sm:text-6xl">Frequently asked questions</h1> <p class="mt-5 max-w-2xl leading-7 text-white/70">Here's how the current shop and order-request flow work.</p> <div class="mt-10 divide-y divide-white/10 rounded-xl border border-white/10 bg-black/30 px-6"><details class="group py-5" open=""><summary class="cursor-pointer list-none pr-6 text-lg font-bold">How do I place an order request?</summary> <p class="mt-3 leading-7 text-white/65">Add the items you want to your cart, continue to checkout, enter your contact details, then
				choose Discord, Snapchat, text message, or email. Copy the prepared message or open a draft
				and send it to the shop.</p></details> <details class="group py-5"><summary class="cursor-pointer list-none pr-6 text-lg font-bold">Does checkout take payment?</summary> <p class="mt-3 leading-7 text-white/65">No. Checkout only prepares an order inquiry. The shop must confirm availability and any next
				steps directly with you.</p></details> <details class="group py-5"><summary class="cursor-pointer list-none pr-6 text-lg font-bold">When is my order confirmed?</summary> <p class="mt-3 leading-7 text-white/65">An order request is not a confirmed sale. Wait for the shop to reply and confirm the details
				before treating it as an order.</p></details> <details class="group py-5"><summary class="cursor-pointer list-none pr-6 text-lg font-bold">Are there age requirements?</summary> <p class="mt-3 leading-7 text-white/65">This shop serves Canada only. Customers must meet the legal age requirement in their
				province or territory. Age verification may be required; the checkout acknowledgment is not
				age verification.</p></details> <details class="group py-5"><summary class="cursor-pointer list-none pr-6 text-lg font-bold">Where does the shop serve?</summary> <p class="mt-3 leading-7 text-white/65">The shop serves Canada only. Delivery availability within Canada must be confirmed directly
				with the shop before sending an order request.</p></details> <details class="group py-5"><summary class="cursor-pointer list-none pr-6 text-lg font-bold">How do shipping, returns, and refunds work?</summary> <p class="mt-3 leading-7 text-white/65">Those policies are not published yet. Please ask the shop before placing a request; see <a class="text-my-lightblue underline" href="/shipping-returns">Shipping &amp; Returns</a>.</p></details></div></main>`);
}
export { _page as default };

//# sourceMappingURL=_page.svelte.js.map
