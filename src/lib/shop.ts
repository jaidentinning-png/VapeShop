import { writable } from 'svelte/store';
import { products } from './products';
export { products } from './products';
export type { Product } from './products';

export type CartItem = {
	productId: string;
	quantity: number;
};

export const cartItems = writable<CartItem[]>([]);
export const cartOpen = writable(false);

const storageKey = 'jais-vape-shop-cart';

export function addToCart(productId: string) {
	if (!products.some((product) => product.id === productId && product.visible)) {
		console.warn(`Cannot add hidden or unknown product "${productId}" to the cart.`);
		return;
	}

	cartItems.update((items) => {
		const existing = items.find((item) => item.productId === productId);
		if (existing) {
			return items.map((item) =>
				item.productId === productId ? { ...item, quantity: item.quantity + 1 } : item
			);
		}

		return [...items, { productId, quantity: 1 }];
	});
}

export function setCartQuantity(productId: string, quantity: number) {
	cartItems.update((items) =>
		quantity > 0
			? items.map((item) => (item.productId === productId ? { ...item, quantity } : item))
			: items.filter((item) => item.productId !== productId)
	);
}

export function restoreCart() {
	try {
		const savedCart = localStorage.getItem(storageKey);
		if (!savedCart) return;

		const parsed: unknown = JSON.parse(savedCart);
		if (!Array.isArray(parsed)) throw new Error('Saved cart must be a list.');

		const restored = parsed.filter(
			(item): item is CartItem =>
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

export function saveCart(items: CartItem[]) {
	try {
		localStorage.setItem(storageKey, JSON.stringify(items));
	} catch (error) {
		console.warn('Unable to save the cart in this browser.', error);
	}
}
