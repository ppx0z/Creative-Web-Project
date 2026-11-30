<script>
    import { onMount } from "svelte";
    import { gsap } from "gsap";
    import { SplitText } from "gsap/SplitText";

    gsap.registerPlugin(SplitText);

    onMount(() => {
        let split = SplitText.create("#big-text", {
            type: "chars",
        });

        gsap.from(split.chars, {
            y: 100,
            autoAlpha: 0,
            duration: 1.5,
            stagger: .2,
            ease: "bounce.out",
        });
    });
</script>

<main>
    <header>
        <h1 id="big-text">Siopao</h1>
    </header>
</main>

<style>
    header {
        display: grid;
        place-content: center;
        height: 100vh;
    }

    h1 {
        font-size: 7rem;
        text-transform: uppercase;
        font-family: Arial, sans-serif;
    }
</style>
