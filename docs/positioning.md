# Positioning: Icons are opinions. Pick yours.

Decided 2026-12-06. Replaces "Your AI has no taste in icons. Lend it yours."

## Why

Henrique made the library because, as a designer, he wanted choice. Most icon libraries make one arbitrary decision per idea (one bell, one user) and hand it to you as the answer. Ibaldo Icons draws many ideas several ways, so the designer chooses.

That was the original thesis (About page: "variations, not conclusions"; npm: "variations, not conclusions"). The AI angle later took over the headline. It moves back to being a channel.

## Audience

1. **Designers and design engineers** who care how icons look and are tired of the default set. They come first.
2. Developers building with AI agents. They reach the same library through the MCP server, and the agent can show them the options.

## Message hierarchy

1. **Choice** (headline): Icons are opinions. Pick yours.
2. **Proof**: over 6,000 icons and growing; several drawings per idea (a bell drawn seven ways), 36 faces instead of one default person, precise states (BellSnooze, BellOff).
3. **Craft**: drawn by hand by one designer, as one consistent system.
4. **Access**: free, MIT, React / Svelte / Vue / React Native packages, and an MCP server so your agent can browse the options too.

## Words

- **Use:** Icons are opinions. Pick yours. · Options, not defaults. · Variations, not conclusions. · No default person. · drawn by hand
- **Retire:** "Your AI has no taste" · "Lend it yours" · "Give your agent taste" · "opinionated, readable by agents"
- **Don't claim:** that the set looks better than others at small sizes; that the agent picks well on its own (it picks arbitrarily unless asked for options).

## Numbers (checked against the library 2026-12-06)

- Icon count in copy: **over 6,000, and growing**. Never the exact number in static copy, so the library can grow without touching every page. Exact count (6,325 today, `src/lib/icon-count.js`) only where code reads it live.
- Bell: 93 icons, 7 base drawings (Bell, Dash, Flat, Knob, Rim, Tilted, Wide) plus states and containers
- Heart: 20 icons
- 36 avatar faces (`AvatarFace*`)
- Say "a bell drawn seven ways" or "93 bell icons". Never "93 bells" as if they were 93 designs.

## Core copy

- **Headline:** Icons are opinions. Pick yours.
- **Support:** Most icon sets decide what a bell looks like. Ibaldo Icons draws it seven ways, by hand.
- **Short description (≈160 chars):** Over 6,000 hand-drawn line icons with several drawings per idea, so the choice stays yours. Free, MIT. React, Svelte, Vue, React Native and an MCP server.
- **AI line:** Your AI agent can browse the options too.

## Touchpoints

| # | Where | Change | Needs publish |
|---|---|---|---|
| 1 | Home hero text (`src/routes/+page.svelte`) | "Icons are opinions. Pick yours." + "Hand-drawn line icons with options, not defaults." Link stays to /about (was /mcp) | deploy |
| 2 | Home `<title>`, meta and OG tags | Title: "Ibaldo Icons · Icons are opinions. Pick yours." Description: short description | deploy |
| 3 | Share image `static/og.png` + alt text (`+layout.svelte`) | New headline, seven bells | deploy |
| 4 | About (`src/routes/about/+page.svelte`) | Lead with the opinions thesis; move the AI paragraph to the end as a channel; end with "Icons are opinions. Pick yours." | deploy |
| 5 | MCP page (`src/routes/mcp/+page.svelte`) | Title "Let your agent show you the options". Intro: left alone, AI takes the first icon it finds; connected, it can search by meaning, list every drawing of an idea and hand you the choice | deploy |
| 6 | MCP server instructions (`src/lib/server/mcp/`) | Add: when the look matters, show the user a few variants with list_variants instead of picking one | deploy |
| 7 | `static/llms.txt` | New summary line; keep the technical part | deploy |
| 8 | `README.md` | New headline and opening paragraph; MCP section unchanged | push |
| 9 | Product Hunt draft + `launch/product-hunt/` | Tagline "Hand-drawn line icons with options, not defaults" (48), new description, new maker comment, ph-1 with new headline | PH draft (private) |
| 10 | `server.json` (MCP Registry) | "Hand-drawn line icons with several drawings per idea. Search, compare, get SVG or code. Free." Bump to 1.0.2 | registry publish |
| 11 | npm package descriptions (4) | "<Framework> components for Ibaldo Icons: hand-drawn line icons with options, not defaults" | npm publish (patch) |
| 12 | GitHub repo description | "Icons are opinions. Pick yours. Over 6,000 hand-drawn line icons, with packages and an MCP server." | gh repo edit |

## Order

Site first (1–7, one commit each, verified in the browser), then README (8), then Product Hunt (9). Publishing steps (10–12) last, each with Henrique's OK.

## Open

- Exact final wording of each page is written and shown one touchpoint at a time.
- Carousel slides 2–6 stay; only ph-1 changes.
