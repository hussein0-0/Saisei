<script lang="ts">
    import CategoryCard from '$lib/components/ui/CategoryCard.svelte';

    const categories = [
        { icon: '/icons/Cardboard.svg', name: 'Cardboard', subtitle: 'Boxes, packaging' },
        { icon: '/icons/Paper.svg', name: 'Paper', subtitle: 'Newspapers, notes' },
        { icon: '/icons/Metal.svg', name: 'Metal', subtitle: 'Food, gardin' },
        { icon: '/icons/Glass.svg', name: 'Glass', subtitle: 'Bottles, jars' },
        { icon: '/icons/Plastic.svg', name: 'Plastic', subtitle: 'Cans, tins' },
        { icon: '/icons/Organics.svg', name: 'Organics', subtitle: 'Food, Plants' },
        { icon: '/icons/Others.svg', name: 'others', subtitle: 'Mixed items' },
    ];
</script>

<section id="dataset" class="flex flex-col gap-6">

    <span class="font-anta font-normal text-2xl text-(--primary-color) uppercase tracking-wide">
        Dataset
    </span>

    <h2 class="font-unbounded font-semibold text-4xl text-(--text-color)">
        7 Waste Categories
    </h2>

    <div class="flex flex-col gap-3">
        <p class="font-ubuntu font-normal text-(--text-color) text-2xl leading-relaxed">
            The model classifies waste into seven categories covering the most common
            recyclable and non-recyclable materials. and The dataset resources are:
        </p>

        <ul class="flex flex-col gap-1 pl-5 list-disc">
            <li class="font-ubuntu font-normal text-(--text-color) text-2xl">RealWaste dataset</li>
            <li class="font-ubuntu font-normal text-(--text-color) text-2xl">TrashNet dataset</li>
        </ul>
    </div>

    <div class="grid grid-cols-7 gap-4">
        {#each categories as category (category.name)}
            <CategoryCard icon={category.icon} name={category.name} subtitle={category.subtitle} />
        {/each}
    </div>

</section>