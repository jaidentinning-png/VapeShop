export type Product = {
	id: string;
	name: string;
	category: string;
	description: string;
	price: number;
	badge: string;
	theme: string;
	// true shows the product; false hides it from the catalog and excludes it from checkout requests.
	visible: boolean;
	// Optional path under static/, e.g. /assets/arc-mini.webp. Leave blank for the artwork fallback.
	image?: string;
};

// Edit this catalog to update the products and prices displayed by the shop.
export const products: Product[] = [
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
