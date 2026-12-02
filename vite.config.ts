import { sveltekit } from '@sveltejs/kit/vite';
import adapter from '@sveltejs/adapter-vercel';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [
		sveltekit({
			adapter: adapter(),
			preprocess: vitePreprocess()
		})
	],
	resolve: {
		alias: {
			$lib: '/src/lib',
			$components: '/src/components',
			$stores: '/src/stores',
			$utils: '/src/utils'
		}
	}
});
