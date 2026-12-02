<script lang="ts">
	import { addToCart, products, type Product } from '$lib/shop';

	let cartAlert = '';
	let alertTimeout: ReturnType<typeof setTimeout>;
	$: visibleProducts = products.filter((product) => product.visible);

	function formatPrice(price: number) {
		return new Intl.NumberFormat('en-CA', {
			style: 'currency',
			currency: 'CAD',
			currencyDisplay: 'code'
		}).format(price);
	}

	function addProduct(product: Product) {
		addToCart(product.id);
		cartAlert = `${product.name} added to your cart.`;
		clearTimeout(alertTimeout);
		alertTimeout = setTimeout(() => (cartAlert = ''), 3000);
	}
</script>

<svelte:head>
	<title>Shop | Jai's Vape Shop</title>
</svelte:head>

<main>
	<section class="hero-section">
		<div class="hero-copy">
			<p class="eyebrow">CANADA ONLY <span></span> JAI'S VAPE SHOP</p>
			<h1>Find your<br /><span>next favorite.</span></h1>
			<p class="hero-description">
				Discover everyday devices and accessories, thoughtfully picked for your routine.
			</p>
			<a href="#shop" class="shop-link">Explore the shop <span aria-hidden="true">↓</span></a>
			<p class="age-note">Adults only. Age verification required where required by law.</p>
		</div>
	</section>

	<section id="shop" class="shop-section">
		<div class="section-heading">
			<div>
				<p class="eyebrow">THE GOOD STUFF</p>
				<h2>Shop the collection<span>.</span></h2>
			</div>
			<p class="collection-note">A few of our current favorites, all in one place.</p>
		</div>

		<div class="product-grid">
			{#each visibleProducts as product (product.id)}
				<article class="product-card">
					<div class="product-art {product.theme}">
						<span class="product-badge">{product.badge}</span>
						{#if product.image}
							<img class="product-image" src={product.image} alt={product.name} loading="lazy" />
						{:else}
							<div class="product-object" aria-hidden="true">
								<span class="object-cap"></span>
								<span class="object-mark">JAI'S</span>
								<span class="object-line"></span>
							</div>
						{/if}
						<span class="art-category">{product.category}</span>
					</div>
					<div class="product-info">
						<div class="product-title-row">
							<div>
								<p class="product-category">{product.category}</p>
								<h3>{product.name}</h3>
							</div>
							<span class="product-price">{formatPrice(product.price)}</span>
						</div>
						<p class="product-description">{product.description}</p>
						<button class="add-button" on:click={() => addProduct(product)}>
							Add to cart <span aria-hidden="true">+</span>
						</button>
					</div>
				</article>
			{/each}
		</div>

		<p class="fine-print">
			Product availability and pricing shown for demonstration. Sales require applicable age
			verification and compliance with local laws.
		</p>
	</section>
</main>

<div class="cart-alert" role="status" aria-live="polite" aria-atomic="true">{cartAlert}</div>

<style>
	.hero-section {
		display: grid;
		min-height: 34rem;
		grid-template-columns: minmax(0, 1fr);
		align-items: center;
		padding: 2rem 0 5rem;
	}

	.hero-copy {
		position: relative;
		z-index: 1;
		max-width: 39rem;
	}

	.eyebrow {
		margin: 0 0 1.5rem;
		color: #8d9aa5;
		font-size: 0.7rem;
		font-weight: 700;
		letter-spacing: 0.2em;
	}

	.eyebrow span {
		display: inline-block;
		width: 1.5rem;
		height: 1px;
		margin: 0 0.5rem 0.2rem;
		background: #37a1ec;
	}

	h1 {
		margin: 0;
		font-size: clamp(3.5rem, 8vw, 6.8rem);
		font-weight: 900;
		letter-spacing: -0.075em;
		line-height: 0.98;
	}

	h1 span {
		color: #37a1ec;
	}

	.hero-description {
		max-width: 28rem;
		margin: 1.75rem 0;
		color: #b4bdc6;
		font-size: 1.05rem;
		line-height: 1.7;
	}

	.shop-link {
		display: inline-flex;
		align-items: center;
		gap: 1.5rem;
		padding: 0.9rem 1.2rem;
		border-radius: 0.5rem;
		background: #37a1ec;
		color: #06121a;
		font-weight: 800;
		text-decoration: none;
		transition:
			transform 150ms ease,
			background 150ms ease;
	}

	.shop-link:hover {
		transform: translateY(-2px);
		background: #69b8f2;
	}

	.shop-link span {
		font-size: 1.2rem;
	}

	.age-note {
		margin: 1.5rem 0 0;
		color: #77838d;
		font-size: 0.75rem;
	}

	.shop-section {
		padding: 2rem 0 5rem;
		border-top: 1px solid rgb(255 255 255 / 10%);
		scroll-margin-top: 2rem;
	}

	.section-heading {
		display: flex;
		align-items: end;
		justify-content: space-between;
		gap: 1.5rem;
		margin-bottom: 2rem;
	}

	.section-heading .eyebrow {
		margin-bottom: 0.6rem;
	}

	h2 {
		margin: 0;
		font-size: clamp(1.8rem, 4vw, 3rem);
		font-weight: 800;
		letter-spacing: -0.05em;
	}

	h2 span {
		color: #37a1ec;
	}

	.collection-note {
		margin: 0 0 0.4rem;
		color: #8d9aa5;
		font-size: 0.9rem;
	}

	.product-grid {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 1.25rem;
	}

	.product-card {
		overflow: hidden;
		border: 1px solid rgb(255 255 255 / 9%);
		border-radius: 0.9rem;
		background: rgb(9 17 23 / 85%);
		transition:
			transform 180ms ease,
			border-color 180ms ease;
	}

	.product-card:hover {
		transform: translateY(-4px);
		border-color: rgb(55 161 236 / 45%);
	}

	.product-art {
		position: relative;
		display: grid;
		height: 14rem;
		overflow: hidden;
		place-items: center;
		background:
			radial-gradient(ellipse at 50% 70%, rgb(255 255 255 / 20%), transparent 58%), #183b3a;
	}

	.product-image {
		position: absolute;
		z-index: 1;
		inset: 0;
		width: 100%;
		height: 100%;
		object-fit: cover;
		object-position: center;
	}

	.product-art::before,
	.product-art::after {
		position: absolute;
		width: 12rem;
		height: 12rem;
		border: 1px solid rgb(255 255 255 / 12%);
		border-radius: 50%;
		content: '';
	}

	.product-art::after {
		width: 9rem;
		height: 9rem;
	}

	.mint {
		background-color: #183b3a;
	}

	.blue {
		background-color: #1c3150;
	}

	.citrus {
		background-color: #51451e;
	}

	.lavender {
		background-color: #3b2e4e;
	}

	.berry {
		background-color: #4a2d42;
	}

	.slate {
		background-color: #303b43;
	}

	.product-badge,
	.art-category {
		position: absolute;
		z-index: 2;
		color: rgb(255 255 255 / 80%);
		font-size: 0.65rem;
		font-weight: 700;
		letter-spacing: 0.12em;
		text-transform: uppercase;
	}

	.product-badge {
		top: 1rem;
		left: 1rem;
		padding: 0.45rem 0.6rem;
		border: 1px solid rgb(255 255 255 / 18%);
		border-radius: 99px;
		background: rgb(0 0 0 / 15%);
	}

	.art-category {
		right: 1rem;
		bottom: 1rem;
		color: rgb(255 255 255 / 55%);
	}

	.product-object {
		position: relative;
		z-index: 1;
		display: flex;
		width: 4.7rem;
		height: 8.5rem;
		align-items: center;
		justify-content: center;
		border: 1px solid rgb(255 255 255 / 35%);
		border-radius: 1.4rem;
		background: linear-gradient(
			140deg,
			rgb(255 255 255 / 70%),
			rgb(255 255 255 / 15%) 45%,
			rgb(0 0 0 / 45%)
		);
		box-shadow:
			0 1rem 2rem rgb(0 0 0 / 35%),
			inset 0 0 1rem rgb(255 255 255 / 15%);
		transform: rotate(7deg);
	}

	.object-cap {
		position: absolute;
		top: -0.75rem;
		width: 2rem;
		height: 1rem;
		border-radius: 0.4rem 0.4rem 0.1rem 0.1rem;
		background: linear-gradient(90deg, #99a8a6, #e6eeeb, #899c99);
	}

	.object-mark {
		color: rgb(255 255 255 / 82%);
		font-family: 'Comfortaa', cursive;
		font-size: 0.5rem;
		letter-spacing: 0.13em;
	}

	.object-line {
		position: absolute;
		bottom: 1.3rem;
		width: 1.1rem;
		height: 1px;
		background: rgb(255 255 255 / 55%);
	}

	.product-info {
		padding: 1.15rem;
	}

	.product-title-row {
		display: flex;
		align-items: start;
		justify-content: space-between;
		gap: 0.5rem;
	}

	.product-category {
		margin: 0 0 0.35rem;
		color: #8d9aa5;
		font-size: 0.7rem;
	}

	h3 {
		margin: 0;
		font-size: 1.05rem;
		font-weight: 700;
	}

	.product-price {
		padding-top: 0.2rem;
		color: #a7d8fb;
		font-size: 0.9rem;
		font-weight: 700;
		white-space: nowrap;
	}

	.product-description {
		min-height: 2.8rem;
		margin: 0.7rem 0 1rem;
		color: #9da8b0;
		font-size: 0.8rem;
		line-height: 1.6;
	}

	.add-button {
		display: flex;
		width: 100%;
		align-items: center;
		justify-content: space-between;
		padding: 0.75rem 0.9rem;
		border: 1px solid rgb(255 255 255 / 13%);
		border-radius: 0.45rem;
		background: rgb(255 255 255 / 5%);
		color: #f5f9f7;
		font-size: 0.85rem;
		font-weight: 700;
		transition:
			background 150ms ease,
			border-color 150ms ease;
	}

	.add-button:hover {
		border-color: #37a1ec;
		background: rgb(55 161 236 / 16%);
	}

	.add-button span {
		color: #69b8f2;
		font-size: 1.25rem;
		line-height: 1;
	}

	.fine-print {
		margin: 1.5rem 0 0;
		color: #77838d;
		font-size: 0.72rem;
		line-height: 1.6;
	}

	.cart-alert {
		position: fixed;
		z-index: 40;
		right: 1.5rem;
		bottom: 1.5rem;
		max-width: calc(100vw - 3rem);
		padding: 0.9rem 1.1rem;
		border: 1px solid rgb(105 184 242 / 45%);
		border-radius: 0.5rem;
		background: #0c202c;
		box-shadow: 0 0.75rem 2rem rgb(0 0 0 / 30%);
		color: #f5f9f7;
		font-size: 0.85rem;
		opacity: 0;
		pointer-events: none;
		transform: translateY(0.5rem);
		transition:
			opacity 150ms ease,
			transform 150ms ease;
	}

	.cart-alert:not(:empty) {
		opacity: 1;
		transform: translateY(0);
	}

	@media (max-width: 800px) {
		.hero-section {
			min-height: 29rem;
		}

		.product-grid {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}

	@media (max-width: 600px) {
		.hero-section {
			min-height: auto;
			grid-template-columns: 1fr;
			padding: 3rem 0 3.5rem;
		}

		.section-heading {
			align-items: start;
			flex-direction: column;
			gap: 0.5rem;
		}

		.product-grid {
			grid-template-columns: 1fr;
		}

		.product-art {
			height: 12rem;
		}
	}
</style>
