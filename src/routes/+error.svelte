<script>
    import { page } from '$app/stores';
</script>

<svelte:head>
    <title>{$page.status === 404 ? 'Not found' : 'Error'} · Ibaldo Icons</title>
</svelte:head>

<div class="pb-4 pt-12 px-4 sm:px-14 w-full max-w-4xl mx-auto leading-[1.8] text-2xl font-book">
    {#if $page.status === 404}
        <h1 class="text-2xl font-semibold mb-4">This page doesn't exist.</h1>
        <p class="mb-4">Your AI would have linked to it anyway.</p>
        <p class="mb-4">
            <a class="hover:text-indigo-500 underline" href="/">Browse the icons</a>,
            <a class="hover:text-indigo-500 underline" href="/mcp">connect the MCP</a>,
            or <a class="hover:text-indigo-500 underline" href="/request-icon">request an icon</a> that's missing.
        </p>
    {:else}
        <h1 class="text-2xl font-semibold mb-4">Something broke.</h1>
        <p class="mb-4">That's on us, not you. Try again in a moment, or <a class="hover:text-indigo-500 underline" href="/">go back to the icons</a>.</p>
    {/if}
</div>
