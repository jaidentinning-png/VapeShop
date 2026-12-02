# Jai's Vape Shop

A simple vape shop website built with SvelteKit. Inspired from [here](https://dribbble.com/shots/5260996-Concept-Vape-Shop/).

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

**IMPORTANT NOTE**: This project is made by cloning the design [here](https://dribbble.com/shots/5260996-Concept-Vape-Shop/). I do not own the design. This project is only for educational purposes.

## Developing

Once you've cloned the project and installed dependencies with `npm install` (or `pnpm install`), start a development server:

```bash
npm run dev

# or start the server and open the app in a new browser tab
npm run dev -- --open
```

## Building

To create a production version of this app:

```bash
npm run build
```

You can preview the production build with `npm run preview`.

> To deploy your app, you may need to install an [adapter](https://kit.svelte.dev/docs/adapters) for your target environment.

## Order requests

Checkout prepares an order message with the customer's contact details, cart items, and subtotal. The
customer chooses Discord, Snapchat, text message, or email, then copies the message or opens a draft
when the device supports it. The site does not send or store orders and does not collect payment; the
customer must send the message themselves.

Add the shop's public contact details in `src/lib/order-contacts.ts`. Leave a value blank until it is
ready; the checkout will show that contact option as not configured. Email and text-message choices
can open prefilled drafts, while Discord and Snapchat provide the shop handle and a copyable order
message.

The About, FAQ, and Shipping & Returns pages describe the current request-only checkout. Shipping
and return terms are marked as unpublished and should be confirmed by the shop owner before launch.

The storefront is labeled Canada-only and prices are displayed in CAD. Edit the product catalog in
`src/lib/products.ts` to update names, descriptions, categories, badges, prices, and optional image
paths. Set `visible: true` to show a product or `visible: false` to hide it. Put product images in
`static/assets/` and set `image` to a path such as `/assets/my-product.webp`; leave it blank to keep
the generated artwork. Catalog changes require restarting the dev server or rebuilding the deployed
site. The app does not process payments or store orders.
