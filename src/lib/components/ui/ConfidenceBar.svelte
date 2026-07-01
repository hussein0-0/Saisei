<script lang="ts">
    let { label, percentage }: { label: string; percentage: number } = $props();
</script>

<div class="flex items-center justify-between gap-4">
    <span class="font-ubuntu font-normal text-sm text-(--text-color) w-24 shrink-0">
        {label}
    </span>

    <div class="flex-1 h-1 bg-(--text-color) rounded-full overflow-hidden">
        <div
            class="h-full bg-(--primary-color) rounded-full"
            style="width: {percentage}%"
        ></div>
    </div>

    <span class="font-ubuntu font-medium text-sm text-(--text-color) w-12 shrink-0 text-right">
        {percentage}%
    </span>
</div>