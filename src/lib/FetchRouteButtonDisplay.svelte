<script lang="ts">
    const { firstThreeTimeDifferences, line } = $props();

    let fullLineName = $state();

    switch (line) {
        case "N":
            fullLineName = "N";
            break;
        case "BL":
            fullLineName = "Blue";
            break;
        case "GR":
            fullLineName = "Green";
            break;
        default:
            fullLineName = "N";
            break;
    }
</script>

{#if firstThreeTimeDifferences.length === 0}
    <p>No {fullLineName} lines coming anytime soon</p>
{:else}
    <p>
        Next {firstThreeTimeDifferences.length} eastbound {fullLineName}
        {#if firstThreeTimeDifferences.length !== 1}
            <span>lines</span>
        {:else}
            <span>line</span>
        {/if}

        {#if firstThreeTimeDifferences.length > 1}
            arrivals are
        {:else}
            arrival is
        {/if}
        in
        {#each firstThreeTimeDifferences as minutes, i}
            <span>
                {#if i === firstThreeTimeDifferences.length - 1}
                    {#if i >= 2}
                        and {minutes}
                    {:else}
                        {minutes}
                    {/if}
                {:else}
                    {minutes + ", "}
                {/if}
            </span>
        {/each}
        {#if firstThreeTimeDifferences.length === 1 && firstThreeTimeDifferences[0] === 1}
            minute
        {:else}
            minutes
        {/if}
    </p>
{/if}
