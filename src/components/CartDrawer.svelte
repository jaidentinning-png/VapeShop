<script lang="ts">
	import { cartItems, cartOpen, products, setCartQuantity } from '$lib/shop';
	import { contactMethods, shopContacts, type OrderContactMethod } from '$lib/order-contacts';

	const currency = new Intl.NumberFormat('en-CA', {
		style: 'currency',
		currency: 'CAD',
		currencyDisplay: 'code'
	});

	let checkoutOpen = false;
	let contactStep = false;
	let selectedContact: OrderContactMethod | null = null;
	let copyStatus = '';
	let customerName = '';
	let customerEmail = '';
	let customerPhone = '';
	let province = '';
	let ageConfirmed = false;

	$: visibleCartItems = $cartItems.filter((item) =>
		products.some((product) => product.id === item.productId && product.visible)
	);
	$: itemCount = visibleCartItems.reduce((total, item) => total + item.quantity, 0);
	$: subtotal = visibleCartItems.reduce((total, item) => {
		const product = products.find((entry) => entry.id === item.productId);
		return total + (product ? product.price * item.quantity : 0);
	}, 0);

	$: selectedContactDetails = selectedContact
		? contactMethods.find((method) => method.id === selectedContact)
		: undefined;
	$: contactValue = selectedContact ? shopContacts[selectedContact].trim() : '';
	$: orderMessage = [
		"Hi! I'd like to ask about placing an order at Jai's Vape Shop.",
		'',
		`Name: ${customerName}`,
		`Email: ${customerEmail}`,
		`Phone: ${customerPhone || 'Not provided'}`,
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
	$: actionUrl =
		!selectedContact || !contactValue
			? ''
			: selectedContact === 'email'
				? `mailto:${contactValue}?${new URLSearchParams({
						subject: "Order request - Jai's Vape Shop",
						body: orderMessage
					}).toString()}`
				: selectedContact === 'phone'
					? `sms:${contactValue.replace(/[^\d+]/g, '')}?body=${encodeURIComponent(orderMessage)}`
					: selectedContact === 'snapchat'
						? `https://www.snapchat.com/add/${encodeURIComponent(contactValue.replace(/^@/, ''))}`
						: '';

	function closeCart() {
		cartOpen.set(false);
		checkoutOpen = false;
		contactStep = false;
		selectedContact = null;
		copyStatus = '';
	}

	function showContactOptions() {
		contactStep = true;
		selectedContact = null;
	}

	async function copyToClipboard(text: string, successMessage: string) {
		try {
			await navigator.clipboard.writeText(text);
			copyStatus = successMessage;
		} catch (error) {
			console.warn('Unable to copy the order details.', error);
			copyStatus = 'Copy was blocked. Select the text above and copy it manually.';
		}
	}

	function handleKeydown(event: KeyboardEvent) {
		if (event.key === 'Escape') closeCart();
	}
</script>

<svelte:window on:keydown={handleKeydown} />

{#if $cartOpen}
	<div class="cart-overlay">
		<button class="backdrop" aria-label="Close shopping cart" on:click={closeCart}></button>
		<div class="cart-panel" role="dialog" aria-modal="true" aria-labelledby="cart-title">
			<div class="cart-header">
				<div>
					<p class="cart-eyebrow">YOUR BAG</p>
					<h2 id="cart-title">Shopping cart <span>({itemCount})</span></h2>
				</div>
				<button class="close-button" aria-label="Close shopping cart" on:click={closeCart}>
					×
				</button>
			</div>

			{#if visibleCartItems.length === 0}
				<div class="empty-cart">
					<div class="empty-icon" aria-hidden="true">
						<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4">
							<path
								d="M3 3h2l2.2 11.2a2 2 0 002 1.6h8.7a2 2 0 002-1.6L21 8H6"
								stroke-linecap="round"
								stroke-linejoin="round"
							/>
							<circle cx="10" cy="20" r="1" />
							<circle cx="18" cy="20" r="1" />
						</svg>
					</div>
					<h3>Your cart is waiting</h3>
					<p>Browse the collection and add something you like.</p>
					<button class="continue-button" on:click={closeCart}>Continue shopping</button>
				</div>
			{:else if contactStep}
				<div class="contact-step">
					<button
						type="button"
						class="back-button"
						on:click={() => {
							if (selectedContact) {
								selectedContact = null;
								copyStatus = '';
							} else {
								contactStep = false;
							}
						}}
					>
						{selectedContact ? '← Contact options' : '← Your details'}
					</button>
					{#if selectedContact && selectedContactDetails}
						<div class="checkout-intro">
							<p class="cart-eyebrow">ORDER MESSAGE</p>
							<h3>Contact us on {selectedContactDetails.label}</h3>
							<p>Copy this message and send it to the shop to request your items.</p>
						</div>
						<div class="seller-contact">
							<span>Shop {selectedContactDetails.label}</span>
							<strong>{contactValue || 'Not set up yet'}</strong>
						</div>
						{#if !contactValue}
							<p class="contact-missing" role="status">
								The shop owner needs to add this contact in <code>src/lib/order-contacts.ts</code>.
							</p>
						{/if}
						{#if actionUrl}
							<a
								class="checkout-button contact-action"
								href={actionUrl}
								target={selectedContact === 'snapchat' ? '_blank' : undefined}
								rel={selectedContact === 'snapchat' ? 'noreferrer' : undefined}
							>
								{selectedContact === 'email'
									? 'Open email draft'
									: selectedContact === 'phone'
										? 'Open text draft'
										: 'Open Snapchat'}
							</a>
						{/if}
						<label class="message-label">
							<span>Order message</span>
							<textarea readonly rows="8" value={orderMessage}></textarea>
						</label>
						{#if selectedContact === 'discord' && contactValue}
							<button
								class="copy-button"
								on:click={() => copyToClipboard(contactValue, 'Shop username copied.')}
							>
								Copy shop username
							</button>
						{/if}
						<button
							class="checkout-button"
							on:click={() =>
								copyToClipboard(orderMessage, 'Order message copied. Paste it into your message.')}
						>
							Copy order message
						</button>
						<p class="copy-status" role="status" aria-live="polite">
							{copyStatus || 'The website does not send this message automatically.'}
						</p>
					{:else}
						<div class="checkout-intro">
							<p class="cart-eyebrow">ORDER REQUEST</p>
							<h3>Where would you like to message us?</h3>
							<p>
								Canada only. Choose a contact method and your cart details will be added to a
								message.
							</p>
						</div>
						<div class="contact-options">
							{#each contactMethods as method (method.id)}
								<button
									class="contact-option"
									on:click={() => {
										selectedContact = method.id;
										copyStatus = '';
									}}
								>
									<span>
										<strong>{method.label}</strong>
										<small>{method.description}</small>
									</span>
									<span class="contact-handle">
										{shopContacts[method.id] || 'Not configured'}
									</span>
								</button>
							{/each}
						</div>
						<p class="checkout-note">
							Nothing is sent or saved by the site. You will copy the message or open a draft and
							send it yourself.
						</p>
					{/if}
				</div>
			{:else if checkoutOpen}
				<form class="checkout-form" on:submit|preventDefault={showContactOptions}>
					<button type="button" class="back-button" on:click={() => (checkoutOpen = false)}>
						← Back to cart
					</button>
					<div class="checkout-intro">
						<p class="cart-eyebrow">ORDER REQUEST</p>
						<h3>Your contact details</h3>
						<p>We’ll include these details and your cart in the message you send to the shop.</p>
					</div>
					<label>
						<span>Full name</span>
						<input
							bind:value={customerName}
							name="name"
							autocomplete="name"
							maxlength="100"
							required
						/>
					</label>
					<label>
						<span>Email address</span>
						<input
							bind:value={customerEmail}
							type="email"
							name="email"
							autocomplete="email"
							maxlength="254"
							required
						/>
					</label>
					<label>
						<span>Phone <small>(optional)</small></span>
						<input
							bind:value={customerPhone}
							type="tel"
							name="phone"
							autocomplete="tel"
							maxlength="30"
						/>
					</label>
					<label class="checkout-field">
						<span>Province or territory</span>
						<select bind:value={province} required>
							<option value="" disabled>Select your province or territory</option>
							<option>Alberta</option>
							<option>British Columbia</option>
							<option>Manitoba</option>
							<option>New Brunswick</option>
							<option>Newfoundland and Labrador</option>
							<option>Northwest Territories</option>
							<option>Nova Scotia</option>
							<option>Nunavut</option>
							<option>Ontario</option>
							<option>Prince Edward Island</option>
							<option>Quebec</option>
							<option>Saskatchewan</option>
							<option>Yukon</option>
						</select>
					</label>
					<label class="age-confirmation">
						<input bind:checked={ageConfirmed} type="checkbox" required />
						<span>
							I confirm I meet the legal age requirement in my province or territory and understand
							age verification may be required.
						</span>
					</label>
					<div class="checkout-summary">
						<span>{itemCount} {itemCount === 1 ? 'item' : 'items'} · Subtotal</span>
						<strong>{currency.format(subtotal)}</strong>
					</div>
					<button class="checkout-button" type="submit">Choose contact method</button>
					<p class="checkout-note">
						This is an order request only. No payment is collected and nothing is sent until you
						send the prepared message.
					</p>
				</form>
			{:else}
				<div class="cart-items">
					{#each visibleCartItems as item (item.productId)}
						{@const product = products.find((entry) => entry.id === item.productId)}
						{#if product}
							<article class="cart-item">
								<div class="item-art {product.theme}" aria-hidden="true">
									{#if product.image}
										<img src={product.image} alt="" loading="lazy" />
									{:else}
										<span>JAI'S</span>
									{/if}
								</div>
								<div class="item-details">
									<div class="item-heading">
										<div>
											<p>{product.category}</p>
											<h3>{product.name}</h3>
										</div>
										<strong>{currency.format(product.price * item.quantity)}</strong>
									</div>
									<div class="item-actions">
										<div class="quantity-control" aria-label="Quantity">
											<button
												aria-label="Decrease {product.name} quantity"
												on:click={() => setCartQuantity(item.productId, item.quantity - 1)}
											>
												−
											</button>
											<span>{item.quantity}</span>
											<button
												aria-label="Increase {product.name} quantity"
												on:click={() => setCartQuantity(item.productId, item.quantity + 1)}
											>
												+
											</button>
										</div>
										<button
											class="remove-button"
											on:click={() => setCartQuantity(item.productId, 0)}
										>
											Remove
										</button>
									</div>
								</div>
							</article>
						{/if}
					{/each}
				</div>

				<div class="cart-footer">
					<div class="subtotal-row">
						<span>Subtotal</span>
						<strong>{currency.format(subtotal)}</strong>
					</div>
					<p>Shipping and any applicable taxes are calculated at checkout.</p>
					<button class="checkout-button" on:click={() => (checkoutOpen = true)}>
						Continue to checkout
					</button>
					<p class="checkout-note">
						Canada-only order requests. No payment is taken; age verification and local requirements
						apply.
					</p>
				</div>
			{/if}
		</div>
	</div>
{/if}

<style>
	.cart-overlay {
		position: fixed;
		z-index: 50;
		inset: 0;
		display: flex;
		justify-content: flex-end;
		background: rgb(0 0 0 / 55%);
	}

	.backdrop {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		border: 0;
		background: transparent;
	}

	.cart-panel {
		position: relative;
		z-index: 1;
		display: flex;
		width: min(100%, 30rem);
		height: 100%;
		flex-direction: column;
		padding: 1.5rem;
		border-left: 1px solid rgb(255 255 255 / 10%);
		background: #080f14;
		box-shadow: -1rem 0 3rem rgb(0 0 0 / 30%);
		color: #f5f9f7;
	}

	.checkout-form {
		display: flex;
		flex: 1;
		flex-direction: column;
		gap: 1rem;
		overflow-y: auto;
		padding-top: 1.25rem;
	}

	.contact-step {
		display: flex;
		flex: 1;
		flex-direction: column;
		gap: 1rem;
		overflow-y: auto;
		padding-top: 1.25rem;
	}

	.back-button {
		align-self: flex-start;
		background: transparent;
		color: #a7d8fb;
		font-size: 0.8rem;
	}

	.checkout-intro {
		margin: 0 0 0.25rem;
	}

	.checkout-intro .cart-eyebrow {
		margin-bottom: 0.5rem;
	}

	.checkout-intro h3 {
		margin: 0;
		font-size: 1.2rem;
	}

	.checkout-intro > p:last-child {
		margin: 0.5rem 0 0;
		color: #87949e;
		font-size: 0.8rem;
		line-height: 1.5;
	}

	.checkout-form > label:not(.age-confirmation) {
		display: grid;
		gap: 0.45rem;
		color: #e6ebef;
		font-size: 0.8rem;
		font-weight: 600;
	}

	.checkout-form select {
		width: 100%;
		padding: 0.75rem 0.8rem;
		border: 1px solid rgb(255 255 255 / 15%);
		border-radius: 0.4rem;
		outline: none;
		background: #101b22;
		color: #f5f9f7;
		font: inherit;
	}

	.checkout-form small {
		color: #87949e;
		font-weight: 400;
	}

	.checkout-form input:not([type='checkbox']) {
		width: 100%;
		padding: 0.75rem 0.8rem;
		border: 1px solid rgb(255 255 255 / 15%);
		border-radius: 0.4rem;
		outline: none;
		background: #101b22;
		color: #f5f9f7;
		font: inherit;
	}

	.checkout-form input:focus {
		border-color: #37a1ec;
		box-shadow: 0 0 0 2px rgb(55 161 236 / 15%);
	}

	.contact-options {
		display: grid;
		gap: 0.65rem;
	}

	.contact-option {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem;
		padding: 0.85rem;
		border: 1px solid rgb(255 255 255 / 12%);
		border-radius: 0.45rem;
		background: rgb(255 255 255 / 4%);
		color: #f5f9f7;
		text-align: left;
		transition:
			border-color 150ms ease,
			background 150ms ease;
	}

	.contact-option:hover {
		border-color: rgb(55 161 236 / 60%);
		background: rgb(55 161 236 / 8%);
	}

	.contact-option > span:first-child {
		display: grid;
		gap: 0.25rem;
	}

	.contact-option strong {
		font-size: 0.85rem;
	}

	.contact-option small,
	.contact-handle {
		color: #8d9aa5;
		font-size: 0.68rem;
	}

	.contact-handle {
		max-width: 8rem;
		overflow: hidden;
		text-align: right;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.seller-contact {
		display: grid;
		gap: 0.35rem;
		padding: 0.8rem;
		border: 1px solid rgb(255 255 255 / 12%);
		border-radius: 0.45rem;
		background: rgb(255 255 255 / 4%);
	}

	.seller-contact span {
		color: #8d9aa5;
		font-size: 0.7rem;
	}

	.seller-contact strong {
		overflow-wrap: anywhere;
		font-size: 0.9rem;
	}

	.contact-missing,
	.copy-status {
		margin: 0;
		color: #a7d8fb;
		font-size: 0.75rem;
		line-height: 1.5;
	}

	.contact-missing code {
		color: #f5f9f7;
	}

	.message-label {
		display: grid;
		gap: 0.45rem;
		color: #e6ebef;
		font-size: 0.8rem;
		font-weight: 600;
	}

	.message-label textarea {
		width: 100%;
		min-height: 10rem;
		padding: 0.75rem;
		border: 1px solid rgb(255 255 255 / 15%);
		border-radius: 0.4rem;
		background: #101b22;
		color: #d7e0e5;
		font: inherit;
		font-size: 0.75rem;
		line-height: 1.5;
		resize: vertical;
	}

	.contact-action {
		display: block;
		border: 0;
		text-align: center;
		text-decoration: none;
	}

	.copy-button {
		padding: 0.7rem 0.9rem;
		border: 1px solid rgb(255 255 255 / 15%);
		border-radius: 0.4rem;
		background: transparent;
		color: #f5f9f7;
		font-size: 0.8rem;
		font-weight: 700;
	}

	.copy-button:hover {
		border-color: #37a1ec;
	}

	.age-confirmation {
		display: flex;
		align-items: flex-start;
		gap: 0.65rem;
		color: #a8b2ba;
		font-size: 0.75rem;
		line-height: 1.5;
	}

	.age-confirmation input {
		width: 1rem;
		height: 1rem;
		flex: 0 0 1rem;
		margin-top: 0.1rem;
		accent-color: #37a1ec;
	}

	.checkout-summary {
		display: flex;
		justify-content: space-between;
		gap: 1rem;
		margin-top: auto;
		padding-top: 1rem;
		border-top: 1px solid rgb(255 255 255 / 10%);
		font-size: 0.85rem;
	}

	.checkout-form .checkout-button {
		border: 0;
	}

	.cart-header,
	.item-heading,
	.item-actions,
	.subtotal-row {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
	}

	.cart-header {
		padding-bottom: 1.4rem;
		border-bottom: 1px solid rgb(255 255 255 / 10%);
	}

	.cart-eyebrow {
		margin: 0 0 0.35rem;
		color: #7f8e98;
		font-size: 0.65rem;
		font-weight: 700;
		letter-spacing: 0.2em;
	}

	.cart-header h2 {
		margin: 0;
		font-size: 1.4rem;
		font-weight: 800;
		letter-spacing: -0.04em;
	}

	.cart-header h2 span {
		color: #82909a;
		font-size: 0.9rem;
		font-weight: 500;
	}

	.close-button {
		width: 2.5rem;
		height: 2.5rem;
		border: 1px solid rgb(255 255 255 / 15%);
		border-radius: 50%;
		background: transparent;
		color: #f5f9f7;
		font-size: 1.5rem;
		line-height: 1;
	}

	.cart-items {
		flex: 1;
		overflow-y: auto;
	}

	.cart-item {
		display: flex;
		gap: 1rem;
		padding: 1.25rem 0;
		border-bottom: 1px solid rgb(255 255 255 / 8%);
	}

	.item-art {
		display: grid;
		width: 5rem;
		height: 6rem;
		flex: 0 0 5rem;
		place-items: center;
		border-radius: 0.6rem;
		background: #183b3a;
		color: rgb(255 255 255 / 80%);
		font-family: 'Comfortaa', cursive;
		font-size: 0.6rem;
		letter-spacing: 0.12em;
	}

	.item-art img {
		width: 100%;
		height: 100%;
		padding: 0.35rem;
		border-radius: inherit;
		object-fit: contain;
	}

	.item-art.blue {
		background: #1c3150;
	}

	.item-art.citrus {
		background: #51451e;
	}

	.item-art.lavender {
		background: #3b2e4e;
	}

	.item-art.berry {
		background: #4a2d42;
	}

	.item-art.slate {
		background: #303b43;
	}

	.item-details {
		min-width: 0;
		flex: 1;
	}

	.item-heading {
		align-items: start;
	}

	.item-heading p {
		margin: 0 0 0.35rem;
		color: #84919b;
		font-size: 0.7rem;
	}

	.item-heading h3 {
		margin: 0;
		font-size: 0.9rem;
		font-weight: 700;
	}

	.item-heading strong {
		font-size: 0.85rem;
		white-space: nowrap;
	}

	.item-actions {
		margin-top: 1rem;
	}

	.quantity-control {
		display: flex;
		height: 2rem;
		align-items: center;
		border: 1px solid rgb(255 255 255 / 15%);
		border-radius: 0.35rem;
	}

	.quantity-control button {
		width: 2rem;
		height: 100%;
		background: transparent;
		color: #f5f9f7;
		font-size: 1rem;
	}

	.quantity-control span {
		min-width: 1.5rem;
		text-align: center;
		font-size: 0.8rem;
	}

	.remove-button {
		background: transparent;
		color: #9aa5ad;
		font-size: 0.75rem;
		text-decoration: underline;
		text-underline-offset: 3px;
	}

	.cart-footer {
		padding-top: 1.25rem;
		border-top: 1px solid rgb(255 255 255 / 10%);
	}

	.subtotal-row {
		font-size: 1rem;
	}

	.subtotal-row strong {
		font-size: 1.1rem;
	}

	.cart-footer > p {
		margin: 0.6rem 0 1rem;
		color: #87949e;
		font-size: 0.72rem;
		line-height: 1.5;
	}

	.checkout-button,
	.continue-button {
		width: 100%;
		padding: 0.9rem 1rem;
		border-radius: 0.45rem;
		background: #37a1ec;
		color: #06121a;
		font-size: 0.9rem;
		font-weight: 800;
	}

	.checkout-button:disabled {
		cursor: not-allowed;
		opacity: 0.55;
	}

	.cart-footer .checkout-note {
		margin: 0.9rem 0 0;
		font-size: 0.68rem;
	}

	.empty-cart {
		display: flex;
		flex: 1;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		text-align: center;
	}

	.empty-icon {
		display: grid;
		width: 4rem;
		height: 4rem;
		place-items: center;
		border: 1px solid rgb(55 161 236 / 25%);
		border-radius: 50%;
		color: #69b8f2;
	}

	.empty-icon svg {
		width: 1.8rem;
		height: 1.8rem;
	}

	.empty-cart h3 {
		margin: 1.3rem 0 0.5rem;
		font-size: 1.1rem;
	}

	.empty-cart p {
		max-width: 17rem;
		margin: 0 0 1.5rem;
		color: #87949e;
		font-size: 0.85rem;
		line-height: 1.6;
	}

	.continue-button {
		width: auto;
	}

	@media (max-width: 480px) {
		.cart-panel {
			padding: 1rem;
		}
	}
</style>
