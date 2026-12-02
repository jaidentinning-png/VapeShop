import { m as noop } from './server.js';
// node_modules/svelte/src/internal/client/reactivity/equality.js
/**
 * @param {unknown} a
 * @param {unknown} b
 * @returns {boolean}
 */
function safe_not_equal(a, b) {
	return a != a
		? b == b
		: a !== b || (a !== null && typeof a === 'object') || typeof a === 'function';
}
// node_modules/svelte/src/store/shared/index.js
/** @import { Readable, StartStopNotifier, Subscriber, Unsubscriber, Updater, Writable } from '../public.js' */
/** @import { Stores, StoresValues, SubscribeInvalidateTuple } from '../private.js' */
/**
 * @type {Array<SubscribeInvalidateTuple<any> | any>}
 */
var subscriber_queue = [];
/**
 * Create a `Writable` store that allows both updating and reading by subscription.
 *
 * @template T
 * @param {T} [value] initial value
 * @param {StartStopNotifier<T>} [start]
 * @returns {Writable<T>}
 */
function writable(value, start = noop) {
	/** @type {Unsubscriber | null} */
	let stop = null;
	/** @type {Set<SubscribeInvalidateTuple<T>>} */
	const subscribers = /* @__PURE__ */ new Set();
	/**
	 * @param {T} new_value
	 * @returns {void}
	 */
	function set(new_value) {
		if (safe_not_equal(value, new_value)) {
			value = new_value;
			if (stop) {
				const run_queue = !subscriber_queue.length;
				for (const subscriber of subscribers) {
					subscriber[1]();
					subscriber_queue.push(subscriber, value);
				}
				if (run_queue) {
					for (let i = 0; i < subscriber_queue.length; i += 2)
						subscriber_queue[i][0](subscriber_queue[i + 1]);
					subscriber_queue.length = 0;
				}
			}
		}
	}
	/**
	 * @param {Updater<T>} fn
	 * @returns {void}
	 */
	function update(fn) {
		set(fn(value));
	}
	/**
	 * @param {Subscriber<T>} run
	 * @param {() => void} [invalidate]
	 * @returns {Unsubscriber}
	 */
	function subscribe(run, invalidate = noop) {
		/** @type {SubscribeInvalidateTuple<T>} */
		const subscriber = [run, invalidate];
		subscribers.add(subscriber);
		if (subscribers.size === 1) stop = start(set, update) || noop;
		run(value);
		return () => {
			subscribers.delete(subscriber);
			if (subscribers.size === 0 && stop) {
				stop();
				stop = null;
			}
		};
	}
	return {
		set,
		update,
		subscribe
	};
}
// src/lib/products.ts
var products = [
	{
		id: 'STLTH Eco Mini',
		name: 'STLTH Eco Mini',
		category: 'Dispo',
		description: 'A compact everyday device with a clean, simple finish.',
		price: 11.99,
		badge: '',
		theme: '',
		visible: true,
		image: '/stlth.jpg'
	},
	{
		id: 'cloud-pods',
		name: 'Cloud Pod Pack',
		category: 'Replacement pods',
		description: 'Two easy-swap pods made for your daily rotation.',
		price: 12,
		badge: '2-pack',
		theme: 'blue',
		visible: false,
		image: ''
	},
	{
		id: 'citrus-e-liquid',
		name: 'Citrus Grove',
		category: 'E-liquid',
		description: 'A bright citrus blend with a crisp finish.',
		price: 18,
		badge: 'Fan favorite',
		theme: 'citrus',
		visible: false,
		image: ''
	},
	{
		id: 'drift-max',
		name: 'Drift Max',
		category: 'Device',
		description: 'A pocket-friendly device with a smooth draw.',
		price: 28,
		badge: 'New',
		theme: 'lavender',
		visible: false,
		image: ''
	},
	{
		id: 'berry-mist',
		name: 'Berry Mist',
		category: 'E-liquid',
		description: 'A mellow mixed-berry profile for an easygoing day.',
		price: 18,
		badge: 'Smooth blend',
		theme: 'berry',
		visible: false,
		image: ''
	},
	{
		id: 'arc-pods',
		name: 'Arc Replacement Pods',
		category: 'Replacement pods',
		description: 'Keep your Arc device ready with a fresh pod pair.',
		price: 10,
		badge: '2-pack',
		theme: 'slate',
		visible: false,
		image: ''
	}
];
// src/lib/shop.ts
var cartItems = writable([]);
var cartOpen = writable(false);
var storageKey = 'jais-vape-shop-cart';
function restoreCart() {
	try {
		const savedCart = localStorage.getItem(storageKey);
		if (!savedCart) return;
		const parsed = JSON.parse(savedCart);
		if (!Array.isArray(parsed)) throw new Error('Saved cart must be a list.');
		const restored = parsed.filter(
			(item) =>
				typeof item === 'object' &&
				item !== null &&
				typeof item.productId === 'string' &&
				products.some((product) => product.id === item.productId && product.visible) &&
				Number.isInteger(item.quantity) &&
				item.quantity > 0
		);
		cartItems.set(restored);
	} catch (error) {
		console.warn('Unable to restore the saved cart.', error);
	}
}
function saveCart(items) {
	try {
		localStorage.setItem(storageKey, JSON.stringify(items));
	} catch (error) {
		console.warn('Unable to save the cart in this browser.', error);
	}
}
export { products as a, saveCart as i, cartOpen as n, restoreCart as r, cartItems as t };

//# sourceMappingURL=shop.js.map
