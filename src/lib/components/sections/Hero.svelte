<script lang="ts">
	import Badge from "../ui/Badge.svelte";

  const badges = [
    { icon: 'icons/Material_classification.svg', label: 'Material classification' },
    { icon: 'icons/Pytorch.svg', label: 'Built with Pytorch' },
    { icon: 'icons/Ai.svg', label: 'Soft voting Ensemble Prediction' },
  ];

</script>

<section id="home" class="flex items-center justify-between pb-section gap-12">
  
  <div class="flex flex-col gap-6 max-w-3.5xl">
    
    <h1 class="flex flex-col font-anta text-8xl leading-[1.15] tracking-wide">
      <span class="text-(--text-color)">Sort smarter.</span>
      <span class="text-(--primary-color)">Recycle better.</span>
      <span class="text-(--text-color)">Powered by AI.</span>
    </h1>

    <p class="font-ubuntu font-light text-(--secondary-text-color) text-2xl leading-relaxed max-w-3xl">
        Upload a photo of any waste item and our custom deep learning model identifies it instantly - helping you recycle correctly and understand the science behind it. 
    </p>

    <div class="flex flex-wrap items-center gap-3 mt-3">
      {#each badges as badge (badge.label)}
        <Badge icon={badge.icon} label={badge.label} />
      {/each}
    </div>

  </div>

  <div class="flex items-center justify-center w-full max-w-3xl h-full">
    <img src="Wast_Classification.png" alt="Recycle icon" class="w-125 h-137" />
  </div>

</section>

