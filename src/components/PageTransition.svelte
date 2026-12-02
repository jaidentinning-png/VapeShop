<script>
	import { fly } from 'svelte/transition';
</script>

<div class="overflow-hidden" in:fly={{ x: -50, delay: 250 }} out:fly={{ x: -50, duration: 200 }}>
	<slot />
</div>
