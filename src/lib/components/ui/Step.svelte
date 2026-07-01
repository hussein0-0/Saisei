<script lang="ts">
    let { icon, title, subtitle }: { icon: string; title: string; subtitle: string } = $props();
</script>

<div class="flex flex-col items-center text-center gap-5 px-6 py-8 border-2 border-(--secondary-color) rounded-2xl max-w-125">
    <img src={icon} alt={title} class="w-15 h-15" />
    <div class="flex flex-col gap-1">
        <span class="font-unbounded font-medium text-[20px] text-(--text-color)">{title}</span>
        <span class="font-ubuntu font-normal text-[16px] text-(--secondary-text-color)">{subtitle}</span>
    </div>
</div>