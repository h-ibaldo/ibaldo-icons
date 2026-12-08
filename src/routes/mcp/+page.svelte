<script>
    // Browsers get this page; MCP clients (POST, JSON/SSE accept) still reach +server.js
    const MCP_NAME = 'ibaldo-icons';
    const MCP_URL = 'https://icons.ibald.ooo/mcp';
    const b64 = (s) => (typeof btoa === 'function' ? btoa(s) : Buffer.from(s).toString('base64'));
    const cursorInstall = `cursor://anysphere.cursor-deeplink/mcp/install?name=${MCP_NAME}&config=${encodeURIComponent(b64(JSON.stringify({ url: MCP_URL })))}`;
    const vscodeLink = `vscode:mcp/install?${encodeURIComponent(JSON.stringify({ name: MCP_NAME, type: 'http', url: MCP_URL }))}`;
    const vscodeInstall = `https://vscode.dev/redirect?url=${encodeURIComponent(vscodeLink)}`;

    const code = 'text-lg bg-gray-100 px-1.5 py-0.5 rounded';
</script>

<svelte:head>
    <title>Let your agent show you the options · Ibaldo Icons</title>
    <meta name="description" content="Connect Ibaldo Icons to Claude, Cursor or VS Code. Your agent searches over 6,000 hand-drawn icons, shows you every drawing of an idea, and returns working code. Free, no key." />
</svelte:head>

<div class="pb-4 pt-12 px-4 sm:px-14 w-full max-w-4xl mx-auto leading-[1.8] text-2xl font-book">

    <h1 class="text-2xl font-semibold mb-4">Let your agent show you the options</h1>

    <p class="mb-4">Left alone, AI takes the first icon it finds. The same few shapes, in every app it builds. Sometimes it invents a name that doesn't exist, and the build breaks.</p>
    <p class="mb-8">Connect Ibaldo Icons and your agent searches over 6,000 hand-drawn icons by meaning, lists every drawing of an idea, and hands you the choice. It does the searching. You pick.</p>

    <h2 class="font-semibold mb-2">Connect</h2>

    <pre class="text-base bg-gray-100 p-4 overflow-x-auto mb-4 leading-relaxed"><code>{MCP_URL}</code></pre>

    <div class="install-buttons mb-8">
        <a class="install-button" href={cursorInstall}>Add to Cursor</a>
        <a class="install-button" href={vscodeInstall} target="_blank" rel="noopener">Add to VS Code</a>
    </div>

    <p class="mb-4">Claude Code:</p>
    <pre class="text-base bg-gray-100 p-4 overflow-x-auto mb-4 leading-relaxed"><code>claude mcp add --transport http ibaldo-icons {MCP_URL}</code></pre>

    <p class="mb-4">Claude.ai and Claude Desktop: Settings → Connectors → Add custom connector, then paste the URL.</p>

    <p class="mb-4">Other apps (Windsurf, Zed and more): add the URL as a remote MCP server in their MCP settings.</p>

    <p class="mb-8">Free. No account, no key, nothing to install.</p>

    <h2 class="font-semibold mb-2">What your agent gets</h2>

    <p class="mb-4"><span class="font-semibold">Options, not defaults.</span> Many ideas exist in several designs. Your agent shows you the options instead of settling for the first one.</p>
    <p class="mb-4"><span class="font-semibold">One hand.</span> Every icon is drawn by the same designer. Whatever your agent picks, it fits the rest.</p>
    <p class="mb-4"><span class="font-semibold">Words it understands.</span> Every icon has a plain description and tags. Your agent searches by meaning, not by guessing file names.</p>
    <p class="mb-4"><span class="font-semibold">Names that hold.</span> Real names, and old names keep working. No imports of icons that don't exist.</p>
    <p class="mb-8"><span class="font-semibold">Code it can paste.</span> SVG, or the exact import for React, Svelte, Vue and React Native.</p>

    <h2 class="font-semibold mb-2">Under the hood</h2>

    <p class="mb-4"><code class={code}>search_icons</code> finds icons from plain words.</p>
    <p class="mb-4"><code class={code}>get_icon</code> returns the SVG, or the import and usage code for each package.</p>
    <p class="mb-4"><code class={code}>list_variants</code> lists every design of one idea, like all the bells.</p>
    <p class="mb-8"><code class={code}>list_categories</code> lists the categories and how many icons each has.</p>

    <h2 class="font-semibold mb-2">Try asking</h2>

    <p class="mb-4">“Our sidebar icons look generic. Replace them with Ibaldo Icons that match the labels.”</p>
    <p class="mb-4">“Show me every bell in Ibaldo Icons and pick the one that fits a calm app.”</p>
    <p class="mb-8">“Add a settings icon from Ibaldo Icons. Not the usual gear. Show me what else there is.”</p>

    <p class="mb-8">Listed in the official MCP Registry as <code class={code}>io.github.h-ibaldo/ibaldo-icons</code>, and on <a href="https://glama.ai/mcp/connectors/io.github.h-ibaldo/ibaldo-icons" class="underline hover:text-indigo-500" target="_blank" rel="noopener">Glama</a>, where you can browse its tools.</p>
</div>

<style>
    /* Same code style as the Packages page */
    code { font-family: 'Geist Mono', 'Fira Code', monospace; }
    pre code { background: none; padding: 0; border-radius: 0; }

    .install-buttons { display: flex; flex-wrap: wrap; gap: 0.5rem; }
    .install-button {
        display: inline-flex;
        align-items: center;
        height: 48px;
        padding: 0 1.25rem;
        font-size: 16px;
        color: white;
        background: #0900FF;
        border-radius: var(--r-sm);
        text-decoration: none;
        transition: background-color 0.15s ease;
    }
    .install-button:hover { background: #0700CC; color: white; }
</style>
