<script lang="ts">
	import '../app.css';
	import favicon from '$lib/assets/website_icon.svg';

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<title>Saisei.ai</title>
</svelte:head>

<div class="flex flex-col gap-15 py-19.5 px-25">
    {@render children()}
</div>