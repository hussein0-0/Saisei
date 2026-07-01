<script lang="ts">
    const navLinks = [
    {label: 'Home', href: '#home' },
    {label: 'Dataset', href: '#dataset' },
    {label: 'Model Architecture', href: '#model-architecture' },
    {label: 'Team', href: '#team' },
  ]
</script>

<nav class="flex items-center justify-between">
    <p class="font-anta text-(--text-color) text-xl tracking-wide">
        Saisei.ai
    </p>

    <ul class="flex items-center gap-18">
        {#each navLinks as link (link.href)}
            <li>
                <a href={link.href} class="font-unbounded font-normal text-(--text-color) text-sm hover:text-(--secondary-text-color) transition-colors duration-200">
                    {link.label}
                </a>
            </li>
        {/each}
        <li>
            <a href="#classifier" class="flex items-center justify-center gap-2 px-5 py-4 font-unbounded font-normal text-(--text-color) text-sm bg-(--secondary-color) rounded-sm hover:bg-(--secondary-text-color) transition-all duration-200">
                Try Model
                <img src="icons/arrow-right.svg" alt="Arrow Right Icon" />
            </a>
        </li>
    </ul>
</nav>
