# Product Hunt launch: Ibaldo Icons

Everything needed to create the launch draft. Images are in this folder (ph-1.png to ph-6.png, 2540×1520, 1270×760 at 2x).

## Basics

- **Name:** Ibaldo Icons
- **Tagline (48/60):** Hand-drawn line icons with options, not defaults
- **Website:** https://icons.ibald.ooo
- **Other links:** https://github.com/h-ibaldo/ibaldo-icons · https://icons.ibald.ooo/mcp
- **Pricing:** Free
- **Open source:** yes (MIT)
- **Topics:** Design Tools, Developer Tools, Artificial Intelligence, GitHub
- **Categories:** Icon sets, Design resources, LLM Developer Tools
- **Thumbnail:** HeartDotted, white on brand blue (#0900FF), square (ph-thumbnail.png)

## Description

Most icon sets decide what a bell looks like. Ibaldo Icons draws it seven ways. Over 6,000 hand-drawn line icons, with several drawings for many ideas and 36 faces instead of one default person. Free and MIT, with React, Svelte, Vue and React Native packages, and an MCP server so your AI agent can show you the options.

## Gallery order

1. ph-1.png · Icons are opinions. Pick yours. (seven bells)
2. ph-2.png · No default person.
3. ph-3.png · Options, not defaults.
4. ph-4.png · Your agent finds the exact icon.
5. ph-5.png · Same names in every framework.
6. ph-6.png · Over 6,000 icons. Free. MIT.

## First comment (maker)

Hi Product Hunt, I'm Henrique, a designer from Brazil.

I made this library because I wanted to choose. Most icon libraries give you one bell and one "user", and someone else decided what they look like. Every product that uses the set inherits that decision.

So I drew over 6,000 line icons by hand, one by one, and many ideas several ways on purpose: a bell drawn seven ways, 36 faces with different hair. I don't think one "user" silhouette should stand for everyone.

Then I started building with AI, and I noticed it keeps picking the same few icons. So I made the library easy for agents too:

- A free MCP server: https://icons.ibald.ooo/mcp. No account, no key. Your agent searches by meaning, shows you the options, and gets the SVG or the import line.
- Packages for React, Svelte, Vue and React Native, with the same names everywhere.
- Every icon has a plain description and tags, so search works with normal words.

It's free and MIT. If an icon is missing, request it on the site. I draw new icons from requests.

I'd love your feedback, especially on what's missing.

## Claude Code one-liner (for replies)

claude mcp add --transport http ibaldo-icons https://icons.ibald.ooo/mcp
