<script lang="ts">
	let { icon, name, subtitle }: { icon: string; name: string; subtitle: string } = $props();
</script>

<div class="flex flex-col items-center text-center gap-6 py-6 bg-(--secondary-color) rounded-2xl">
	<img src={icon} alt={name} class="w-15 h-15" />
	<div class="flex flex-col gap-2">
		<span class="font-unbounded font-medium text-xl text-(--text-color)">{name}</span>
		<span class="font-ubuntu font-normal text-l text-(--secondary-text-color)">{subtitle}</span>
	</div>
</div>
