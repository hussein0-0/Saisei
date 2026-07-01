<script lang="ts">
    import { PUBLIC_BACKEND_URL } from '$env/static/public';
    import { classifierState, resetClassifierState } from '$lib/stores/classifier.svelte';

    let fileInput: HTMLInputElement;
    let isDragging = $state(false);
    let uploadedFile = $state<File | null>(null);
    let previewUrl = $state<string | null>(null);

    function handleFiles(files: FileList | null) {
        if (!files || files.length === 0) return;
        const file = files[0];

        if (!file.type.startsWith('image/')) return;

        uploadedFile = file;
        resetClassifierState();

        if (previewUrl) URL.revokeObjectURL(previewUrl);
        previewUrl = URL.createObjectURL(file);
    }

    function handleInputChange(e: Event) {
        const target = e.target as HTMLInputElement;
        handleFiles(target.files);
    }

    function handleDragOver(e: DragEvent) {
        e.preventDefault();
        isDragging = true;
    }

    function handleDragLeave(e: DragEvent) {
        e.preventDefault();
        isDragging = false;
    }

    function handleDrop(e: DragEvent) {
        e.preventDefault();
        isDragging = false;
        handleFiles(e.dataTransfer?.files ?? null);
    }

    function removeFile(e: MouseEvent) {
        e.stopPropagation();
        if (previewUrl) URL.revokeObjectURL(previewUrl);
        uploadedFile = null;
        previewUrl = null;
        fileInput.value = '';
        resetClassifierState();
    }

    async function classifyImage() {
        if (!uploadedFile) return;

        classifierState.isLoading = true;
        classifierState.error = null;
        classifierState.results = null;

        const formData = new FormData();
        formData.append('file', uploadedFile);

        try {
            const response = await fetch(`${PUBLIC_BACKEND_URL}/predict_image`, {
                method: 'POST',
                body: formData,
            });

            const data = await response.json();

            if (!response.ok) {
                classifierState.error = data.detail ?? 'Classification failed';
                return;
            }

            classifierState.results = data;
            console.log(data)
        } catch {
            classifierState.error = 'Failed to reach server';
        } finally {
            classifierState.isLoading = false;
        }
    }
</script>

<section id="classifier" class="flex flex-col gap-6">

    <span class="font-anta font-normal text-2xl text-(--primary-color) uppercase tracking-wide">
        Classifier
    </span>

    <h2 class="font-unbounded font-semibold text-4xl text-(--text-color)">
        Try it yourself
    </h2>

    <p class="font-ubuntu font-normal text-(--text-color) text-2xl leading-relaxed">
        Upload a waste photo and see the models classify it in real time.
    </p>

    <div class="flex flex-col items-center gap-4 max-w-2xl mx-auto w-full mt-4">

        <!-- svelte-ignore a11y_click_events_have_key_events -->
        <!-- svelte-ignore a11y_no_static_element_interactions -->
        <div
            onclick={() => fileInput.click()}
            ondragover={handleDragOver}
            ondragleave={handleDragLeave}
            ondrop={handleDrop}
            class="relative flex items-center justify-center w-full h-100 border-3 border-dashed rounded-lg cursor-pointer transition-colors duration-200 overflow-hidden
                {isDragging ? 'border-(--primary-color) bg-(--secondary-color)' : 'border-(--secondary-color)'}"
        >
            {#if previewUrl}
                <img src={previewUrl} alt="Preview" class="w-full h-full object-contain" />

                <button
                    onclick={removeFile}
                    class="absolute top-3 right-3 flex items-center justify-center w-8 h-8 bg-(--background-color) border border-(--secondary-color) rounded-full hover:bg-(--secondary-color) transition-colors duration-200"
                    aria-label="Remove image"
                >
                    <span class="text-(--text-color) text-lg leading-none cursor-pointer">×</span>
                </button>
            {:else}
                <div class="flex flex-col items-center gap-4 text-center">
                    <img src="/icons/Upload.svg" alt="" class="w-15 h-15" />
                    <span class="font-unbuntu font-bold text-2xl text-(--text-color)">
                        Drop your image here
                    </span>
                    <span class="font-ubuntu font-normal text-xl text-(--secondary-text-color)">
                        or click to browse files
                    </span>
                    <span class="font-ubuntu font-normal text-xl text-(--secondary-text-color)">
                        JPG, PNG - max 20 Mb
                    </span>
                </div>
            {/if}

            <input
                bind:this={fileInput}
                type="file"
                accept="image/jpeg,image/png"
                onchange={handleInputChange}
                class="hidden"
            />
        </div>

        {#if uploadedFile}
            <div class="flex items-center justify-between w-full px-4 py-4 border-2 border-(--secondary-color) rounded-lg">
                <span class="font-ubuntu font-normal text-xl text-(--text-color)">
                    "{uploadedFile.name}" has been uploaded successfully.
                </span>
                <button onclick={removeFile} aria-label="Remove image">
                    <span class="text-(--text-color) text-xl leading-none cursor-pointer">×</span>
                </button>
            </div>
  
            {#if classifierState.error}
                <span class="font-ubuntu font-normal text-lg text-red-400">
                    {classifierState.error}
                </span>
            {/if}
        {/if}

        <button
            onclick={classifyImage}
            disabled={classifierState.isLoading || !uploadedFile}
            class="flex items-center gap-3 px-6 py-4 bg-(--secondary-color) font-ubuntu font-medium text-lg text-(--text-color) border-2 border-(--primary-color) rounded-lg cursor-pointer hover:opacity-90 transition-opacity duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
        >
            <img src="/icons/Ai_green.svg" alt="" class="w-6 h-6" />
            {classifierState.isLoading ? 'Classifying...' : 'Classify now'}
        </button>


    </div>

</section>