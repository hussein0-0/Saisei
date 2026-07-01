<script lang="ts">
    let { name }: { name: string } = $props();
</script>

<div class="flex items-center justify-center py-10 bg-(--secondary-color) rounded-2xl">
    <span class="font-unbounded font-medium text-xl text-(--text-color)">
        {name}
    </span>
</div>