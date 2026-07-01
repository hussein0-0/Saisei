<script lang="ts">
    import { classifierState } from '$lib/stores/classifier.svelte';
    import ConfidenceBar from '$lib/components/ui/ConfidenceBar.svelte';

    const categoryIcons: Record<string, string> = {
        Cardboard: '/icons/Cardboard.svg',
        Paper: '/icons/Paper.svg',
        Metal: '/icons/Metal.svg',
        Glass: '/icons/Glass.svg',
        Plastic: '/icons/Plastic.svg',
        Organics: '/icons/Organics.svg',
        Others: '/icons/Others.svg',
    };

    let result = $derived(classifierState.results)

    let topResult = $derived(result ? result[0] : null);
    let restResults = $derived(result ? result.slice(1) : []);
</script>

{#if topResult}
    <section id="results" class="flex flex-col gap-6 px-10 py-section">

        <span class="font-anta font-normal text-2xl text-(--primary-color) uppercase tracking-wide">
            Results
        </span>

        <h2 class="font-unbounded font-bold text-4xl text-(--text-color)">
            Classification Results
        </h2>

        <div class="flex flex-col gap-6 max-w-2xl mx-auto w-full mt-4 px-12 py-12 border-3 border-(--secondary-color) rounded-lg">

            <div class="flex items-center gap-6">
                <img src={categoryIcons[topResult.label]} alt={topResult.label} class="w-15 h-15" />
                <span class="font-unbounded font-semibold text-3xl text-(--text-color)">
                    {topResult.label}
                </span>
            </div>

            <div class="flex flex-col gap-2">
                <div class="flex items-center justify-between mb-2">
                    <span class="font-ubuntu font-normal text-sm text-(--text-color)">
                        Confidence Score
                    </span>
                    <span class="font-ubuntu font-medium text-sm text-(--primary-color)">
                        {topResult.confidence.toFixed(2)}%
                    </span>
                </div>
                <div class="h-1 bg-(--text-color) rounded-full overflow-hidden">
                    <div
                        class="h-full bg-(--primary-color) rounded-full"
                        style="width: {topResult.confidence}%"
                    ></div>
                </div>
            </div>

            <div class="flex flex-col gap-3">
                <span class="font-ubuntu font-bold text-sm text-(--text-color) mb-2">
                    All categories
                </span>

                <div class="flex flex-col gap-4">
                    {#each restResults as category(category.label)}
                        <ConfidenceBar label={category.label} percentage={Number(category.confidence.toFixed(1))} />
                    {/each}
                </div>
            </div>

        </div>

    </section>
{/if}