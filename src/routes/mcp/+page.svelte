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
    <title>MCP · Ibaldo Icons</title>
    <meta name="description" content="Connect Ibaldo Icons to Claude, Cursor or VS Code. Your AI agent searches 6,325 hand-drawn icons and gets the exact SVG or import code. Free, no key." />
</svelte:head>

<div class="pb-4 pt-12 px-4 sm:px-14 w-full max-w-4xl mx-auto leading-[1.8] text-2xl font-book">

    <h1 class="text-2xl font-semibold mb-4">Icons for AI agents</h1>

    <p class="mb-4">When AI builds an interface, it guesses icon names. It invents icons that don't exist, mixes styles, and picks the first generic shape.</p>
    <p class="mb-8">Ibaldo Icons gives your agent a map. Connect the MCP, ask in plain words, and it gets the right icon with working code.</p>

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

    <h2 class="font-semibold mb-2">Why agents choose Ibaldo Icons</h2>

    <p class="mb-4"><span class="font-semibold">Every icon is described.</span> 6,325 icons, each with a plain description, tags and a category. Written so an agent can search by meaning, not by luck.</p>
    <p class="mb-4"><span class="font-semibold">Names that don't break.</span> Clear names, and old names keep working. Code an agent writes never imports an icon that isn't there.</p>
    <p class="mb-4"><span class="font-semibold">One hand, one style.</span> Every icon is drawn by the same designer, so whatever the agent picks fits the rest of your interface.</p>
    <p class="mb-4"><span class="font-semibold">Options, not guesses.</span> Many ideas have several designs. Your agent can show you the variations instead of deciding for you.</p>
    <p class="mb-8"><span class="font-semibold">Ready for your stack.</span> SVG, or components for React, Svelte, Vue and React Native, with the exact import line.</p>

    <h2 class="font-semibold mb-2">What your agent can do</h2>

    <p class="mb-4"><code class={code}>search_icons</code> finds icons from plain words.</p>
    <p class="mb-4"><code class={code}>get_icon</code> returns the SVG, or the import and usage code for each package.</p>
    <p class="mb-4"><code class={code}>list_variants</code> lists every design of one idea, like all the bells.</p>
    <p class="mb-8"><code class={code}>list_categories</code> lists the categories and how many icons each has.</p>

    <h2 class="font-semibold mb-2">Try asking</h2>

    <p class="mb-4">“Add a notification bell with a clock to the header, using Ibaldo Icons.”</p>
    <p class="mb-4">“Show me three different settings icons from Ibaldo Icons and use the simplest.”</p>
    <p class="mb-8">“Replace the icons in this sidebar with Ibaldo Icons that match their labels.”</p>

    <p class="mb-8">Listed in the official MCP Registry as <code class={code}>io.github.h-ibaldo/ibaldo-icons</code>.</p>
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
