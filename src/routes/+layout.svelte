<script>
	import '../app.css';
	import { base } from '$app/paths';
	import HeaderNavigation from '$lib/components/HeaderNavigation.svelte';
	import { dev } from '$app/environment';
	import { injectAnalytics } from '@vercel/analytics/sveltekit';

	// Cookie-free page views (Vercel Analytics); off in local dev
	injectAnalytics({ mode: dev ? 'development' : 'production' });
	let { children } = $props();
</script>

<svelte:head>
	<link rel="stylesheet" href="https://use.typekit.net/kmw8mks.css">
	<!-- Share preview (links on X, LinkedIn, Slack...) -->
	<meta property="og:site_name" content="Ibaldo Icons" />
	<meta property="og:type" content="website" />
	<meta property="og:image" content="https://icons.ibald.ooo/og.png" />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta property="og:image:alt" content="Your AI has no taste in icons. Lend it yours. Six different hand-drawn bells." />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:image" content="https://icons.ibald.ooo/og.png" />
</svelte:head>
<div class="min-h-screen flex flex-col justify-between">
<div>
    <!-- Skip to main content link for keyboard users -->
    <a href="#main-content" class="skip-link">Skip to main content</a>
    
    <HeaderNavigation />
    {@render children()}
</div>

<footer class="site-footer mt-12 pb-4 px-4 flex flex-col items-center text-center">
	<p class="text-black">Designed by <a href="https://www.ibald.ooo" class="underline hover:text-indigo-500">Henrique Ibaldo</a></p>
	<nav class="footer-links mt-12 flex gap-6 text-gray-500" aria-label="Footer">
		<a href="https://github.com/h-ibaldo/ibaldo-icons" class="hover:text-gray-900" target="_blank" rel="noopener">GitHub</a>
		<a href="https://www.npmjs.com/org/ibaldo" class="hover:text-gray-900" target="_blank" rel="noopener">npm</a>
		<a href="{base}/license" class="hover:text-gray-900">License</a>
		<a href="{base}/privacy" class="hover:text-gray-900">Privacy</a>
		<a href="{base}/terms" class="hover:text-gray-900">Terms</a>
	</nav>
</footer>
</div>

<style>
	.skip-link {
		position: absolute;
		top: -40px;
		left: 0;
		background: #0900FF;
		color: white;
		padding: 8px;
		text-decoration: none;
		z-index: 100;
	}

	.site-footer {
		font-size: 0.8rem;
		line-height: 1.6;
	}
	.footer-links {
		font-size: 0.7rem;
	}

	.skip-link:focus {
		top: 0;
	}
</style>
