<script>
	import '../app.postcss';
	import { onMount } from 'svelte';
	import Navbar from '$components/Navbar.svelte';
	import CartDrawer from '$components/CartDrawer.svelte';
	import { cartItems, restoreCart, saveCart } from '$lib/shop';
	import { page } from '$app/state';
	import PageTransition from '../components/PageTransition.svelte';

	onMount(() => {
		restoreCart();
		const unsubscribe = cartItems.subscribe(saveCart);
		return unsubscribe;
	});
</script>

<svelte:head>
	<title>Jai's Vape Shop</title>
	<meta name="description" content="Jai's Vape Shop" />
</svelte:head>

<div class="relative min-h-screen bg-my-blueberry">
	<img src="/assets/bg.jpg" class="bg fixed inset-0 h-screen w-full object-cover" alt="" />
	<div
		class="fixed inset-0 z-10 bg-gradient-to-l from-my-blueberry via-transparent via-30% to-my-blueberry"
	></div>
	<div class="container mx-auto text-my-white z-20 relative">
		<p
			class="border-b border-white/10 py-2 text-center text-xs font-semibold tracking-wide text-white/70"
		>
			Canada only · Age and provincial/territorial requirements apply
		</p>
		<Navbar />
		{#key page.route.id}
			<PageTransition>
				<div class="z-30 relative">
					<slot />
				</div>
			</PageTransition>
		{/key}
	</div>
	<CartDrawer />
</div>
