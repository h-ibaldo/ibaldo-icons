# @ibaldo/icons-svelte (Ibaldo Icons)

Svelte components for [Ibaldo Icons](https://icons.ibald.ooo) — A line-based icon library with variations, not conclusions.

## Installation

```bash
npm install @ibaldo/icons-svelte
# or
yarn add @ibaldo/icons-svelte
# or
pnpm add @ibaldo/icons-svelte
```

## Usage

### Import individual icons (recommended for tree-shaking)

```svelte
<script>
  import { User, Plus, Gear } from '@ibaldo/icons-svelte';
</script>

<User />
<Plus size={32} />
<Gear color="#333" strokeWidth={2} />
```

### Import from specific path

```svelte
<script>
  import User from '@ibaldo/icons-svelte/icons/User.svelte';
</script>

<User />
```

## Props

All icons accept the following props:

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `size` | `number \| string` | `24` | Width and height of the icon |
| `color` | `string` | `'currentColor'` | Stroke color of the icon |
| `strokeWidth` | `number \| string` | `1.5` | Stroke width of the icon |
| `class` | `string` | `''` | Additional CSS classes |

All other props are spread to the underlying `<svg>` element via `{...$$restProps}`.

## Examples

### Basic usage

```svelte
<User />
```

### Custom size

```svelte
<User size={48} />
```

### Custom color

```svelte
<User color="#6366f1" />
```

### Custom stroke width

```svelte
<User strokeWidth={2} />
```

### With Tailwind classes

```svelte
<User class="w-8 h-8 text-blue-500 hover:text-blue-700" />
```

## Svelte 5 Compatibility

This package is compatible with Svelte 3, 4, and 5.

## Philosophy

> Icons are opinions. Choose variations, not conclusions.

Ibaldo Icons offers multiple interpretations of the same concept rather than a single "correct" form. This is especially intentional in human-related symbols, where plurality, inclusion, and representation matter.

## License

MIT © Henrique Ibaldo
