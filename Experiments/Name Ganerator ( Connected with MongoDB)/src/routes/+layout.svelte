<script>
	import favicon from '#lib/assets/favicon.svg';

	/** @type {{children: import('svelte').Snippet}} */
	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<nav>
	<a href="/">Home</a>
	<a href="/name-generator">Name Generator</a>
	<a href="/register">Register</a>
	<a href="/login">Login</a>
	<a href="/character-customiser">Character Customiser</a>
</nav>

<main>
	{@render children()}
</main>

