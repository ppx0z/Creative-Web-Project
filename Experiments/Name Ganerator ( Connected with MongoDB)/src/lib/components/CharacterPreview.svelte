<script>
    import { onMount } from "svelte";
    import { renderCharacter } from "#lib/character/renderCharacter.js";

    let canvas;
    let ctx;

    let character = $state({
        body: 0,
        eyes: 0,
        hair: 0,
        ears: 0,
    });

    onMount(() => {
        ctx = canvas.getContext('2d');
    });

    $effect(() =>{
        const current = { ...character };

        if (ctx) {
            renderCharacter(ctx, current);
        }
    });

    function changeOption (category, index) {
        character[category] = index;
    }
</script>

<canvas
bind:this={canvas}
width="600"
height="600"
>
</canvas>

<button onclick={() => changeOption('body', 1)}>
Change Body 
</button>   

<button onclick={() => changeOption('hair', 1)}>
Change Hair 
</button>   

<button onclick={() => changeOption('ears', 1)}>
Change Ears
</button>

<button onclick={() => changeOption('eyes', 1)}>
Change Eyes 
</button>

