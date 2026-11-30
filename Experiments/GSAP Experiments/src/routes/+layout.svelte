<script>
	import favicon from "#lib/assets/favicon.svg";

	/** @type {{children: import('svelte').Snippet}} */
	let { children } = $props();
</script>

<nav>
	<a href="/">Home</a>
	<a href="/test_1_basics">Test 1 Basics</a>
	<a href="/test_2_text_animations">Test 2 Text Animations</a>
</nav>
<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>
<main>
	{@render children()}
</main>

<style>
	nav {
		background-color: #545863;
		overflow: hidden;
	}

	nav a {
		float: left;
		color: #f2f2f2;
		text-align: center;
		padding: 14px 16px;
		text-decoration: none;
		font-size: 17px;
		font-family: Arial, sans-serif;
	}
</style>
