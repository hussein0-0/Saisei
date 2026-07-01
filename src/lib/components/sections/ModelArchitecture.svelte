<script lang="ts">
    import Step from '$lib/components/ui/Step.svelte';

    const steps = [
        { icon: '/icons/Input.svg', title: '01. Input', subtitle: '265 x 265 RGB image' },
        { icon: '/icons/Normalize.svg', title: '02. Normalize', subtitle: 'ImageNet mean/std' },
        { icon: '/icons/Model.svg', title: '03. Convolutional backbone', subtitle: 'Different architectures based on the model' },
        { icon: '/icons/Pooling.svg', title: '04. Pooling', subtitle: 'Global Average' },
        { icon: '/icons/Head.svg', title: '05. Head', subtitle: 'dense layer with dropout' },
        { icon: '/icons/Output.svg', title: '06. Output', subtitle: 'seven classes Softmax' },
    ];
</script>

<section id="model-architecture" class="flex flex-col gap-6">

    <span class="font-anta font-normal text-2xl text-(--primary-color) uppercase tracking-wide">
        Model Architecture
    </span>

    <h2 class="font-unbounded font-semibold text-4xl text-(--text-color)">
        Applying Soft-Voting Ensemble on five models
    </h2>

    <p class="font-ubuntu font-normal text-(--text-color) text-2xl leading-relaxed">
        This system uses five CNN models: a custom CNN, EfficientNet-B0, EfficientNet-B2, ResNet18, and ResNet50.
        Every uploaded image runs through all five models. Each model produces a confidence score for all seven waste categories. Those scores are averaged equally across all five models. The final output is all seven categories ranked by their averaged confidence  - the top result is the system's prediction.
        All input images were resized to 256 × 256 pixels before being fed into each model, then normalized using ImageNet mean and std values.
        This figure illustrates the base architecture of each model used in this project.        
    </p>

    <div class="grid grid-cols-3 gap-10 mt-6">
        {#each steps as step(step.title)}
            <Step icon={step.icon} title={step.title} subtitle={step.subtitle} />
        {/each}
    </div>

</section>