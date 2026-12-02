<script lang="ts">
	import NavItem from './NavItem.svelte';
	import { cartItems, cartOpen, products } from '$lib/shop';

	let menuOpen = false;
	$: itemCount = $cartItems
		.filter((item) => products.some((product) => product.id === item.productId && product.visible))
		.reduce((total, item) => total + item.quantity, 0);
</script>

<div class="py-6">
	<div
		class="absolute inset-0 z-10 bg-gradient-to-b from-my-blueberry via-transparent to-transparent opacity-60 h-48"
	></div>
	<div class="z-20 relative flex items-center justify-between">
		<a href="/" class="logo flex items-center gap-3 text-lg" aria-label="Jai's Vape Shop home">
			<img src="/assets/logo.png" alt="" class="h-10 w-10 object-contain" />
			<span>Jai's Vape Shop<span class="text-my-lightblue">.</span></span>
		</a>
		<nav
			id="main-navigation"
			class:menu-open={menuOpen}
			class="navigation"
			aria-label="Main navigation"
		>
			<ul>
				<NavItem href="/" onNavigate={() => (menuOpen = false)}>Home</NavItem>
				<NavItem href="/#shop" onNavigate={() => (menuOpen = false)}>Shop</NavItem>
				<NavItem href="/about" onNavigate={() => (menuOpen = false)}>About</NavItem>
				<NavItem href="/faq" onNavigate={() => (menuOpen = false)}>FAQ</NavItem>
				<NavItem href="/shipping-returns" onNavigate={() => (menuOpen = false)}>
					Shipping & Returns
				</NavItem>
			</ul>
		</nav>
		<div class="nav-actions">
			<button
				class="mobile-menu-button"
				aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
				aria-expanded={menuOpen}
				aria-controls="main-navigation"
				on:click={() => (menuOpen = !menuOpen)}
			>
				<svg
					class="h-5 w-5"
					aria-hidden="true"
					fill="none"
					stroke="currentColor"
					stroke-width="1.5"
					viewBox="0 0 24 24"
				>
					<path d="M4 6h16M4 12h16M4 18h16" stroke-linecap="round" />
				</svg>
			</button>
			<button
				class="cart-button flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 hover:border-my-lightblue"
				aria-label="Open shopping cart, {itemCount} items"
				on:click={() => cartOpen.set(true)}
			>
				<svg
					class="h-5 w-5"
					aria-hidden="true"
					fill="none"
					stroke="currentColor"
					stroke-width="1.5"
					viewBox="0 0 24 24"
				>
					<path
						d="M3 3h2l2.2 11.2a2 2 0 002 1.6h8.7a2 2 0 002-1.6L21 8H6"
						stroke-linecap="round"
						stroke-linejoin="round"
					/>
					<circle cx="10" cy="20" r="1" />
					<circle cx="18" cy="20" r="1" />
				</svg>
				<span class="hidden sm:inline">Cart</span>
				<span class="cart-count">{itemCount}</span>
			</button>
		</div>
	</div>
</div>

<style>
	.logo {
		font-family: 'Comfortaa', cursive;
	}

	.navigation {
		display: none;
	}

	.navigation ul {
		display: flex;
		gap: 1.2rem;
		align-items: center;
	}

	.nav-actions {
		display: flex;
		align-items: center;
		gap: 0.6rem;
	}

	.mobile-menu-button {
		display: grid;
		width: 2.5rem;
		height: 2.5rem;
		place-items: center;
		border: 1px solid rgb(255 255 255 / 15%);
		border-radius: 9999px;
		background: transparent;
		color: #f5f9f7;
	}

	.cart-button {
		color: #f5f9f7;
		transition: border-color 150ms ease;
	}

	.cart-count {
		display: grid;
		width: 1.35rem;
		height: 1.35rem;
		place-items: center;
		border-radius: 9999px;
		background: #37a1ec;
		font-size: 0.75rem;
		font-weight: 700;
	}

	@media (max-width: 1023px) {
		.navigation.menu-open {
			position: absolute;
			z-index: 40;
			top: calc(100% + 0.5rem);
			right: 0;
			left: 0;
			display: block;
			padding: 0.75rem;
			border: 1px solid rgb(255 255 255 / 12%);
			border-radius: 0.75rem;
			background: #080f14;
			box-shadow: 0 1rem 2rem rgb(0 0 0 / 35%);
		}

		.navigation ul {
			align-items: stretch;
			flex-direction: column;
			gap: 0;
		}

		.navigation :global(li a) {
			display: block;
			padding: 0.7rem 0.5rem;
		}
	}

	@media (min-width: 1024px) {
		.navigation {
			display: block;
		}

		.mobile-menu-button {
			display: none;
		}
	}
</style>
