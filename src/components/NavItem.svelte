<script lang="ts">
	export let href: string;
	export let onNavigate: (() => void) | undefined;

	let clazz = '';

	export { clazz as class };
</script>

<li class="hover:text-opacity-50 text-my-white {clazz}">
	<a {href} on:click={() => onNavigate?.()}>
		<slot />
	</a>
</li>
