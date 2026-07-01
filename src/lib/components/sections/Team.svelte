<script lang="ts">
    import TeamCard from '$lib/components/ui/TeamCard.svelte';

    const members = [
        { name: 'Hussein Mahfoud' },
        { name: 'Lojen Issa' },
        { name: 'Ghena Dobbo' },
        { name: 'Hiba Karima' },
    ];
</script>

<section id="team" class="flex flex-col gap-6">

    <span class="font-anta font-normal text-2xl text-(--primary-color) uppercase tracking-wide">
        Team
    </span>

    <h1 class="font-unbounded font-semibold text-3xl text-(--text-color)">
        University of Homs, AI Department
    </h1>

    <div class="grid grid-cols-2 gap-6 mt-4">
        {#each members as member(member.name)}
            <TeamCard name={member.name} />
        {/each}
    </div>

</section>