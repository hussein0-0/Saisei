<script lang="ts">
  let { icon, label }: { icon: string; label: string } = $props();
</script>

<div class="flex items-center gap-4 p-4 border-2 border-(--secondary-color) rounded-lg">
  <img src={icon} alt="" class="w-6 h-6" />
  <span class="font-ubuntu font-normal text-l text-(--text-color)">{label}</span>
</div>