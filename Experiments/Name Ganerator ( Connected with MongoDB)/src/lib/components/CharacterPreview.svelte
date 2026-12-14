<script>
    import { onMount } from "svelte";
    import { renderCharacter } from "#lib/character/renderCharacter.js";
    import { characterOptions } from "#lib/character/assets.js";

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

    function changeOption (category, direction) {
       const options = characterOptions[category];
       const index = (character[category] + direction + options.length) % options.length;
       character[category] = index;
    }
</script>

<canvas
bind:this={canvas}
width="600"
height="600"
>
</canvas>


<p> Body</p>
<button onclick={() => changeOption('body', -1)}>
 ←
</button>   


<button onclick={() => changeOption('body', +1)}>
 →
</button>   

<p> Hair</p>
<button onclick={() => changeOption('hair', -1)}>
 ←
</button>   

<button onclick={() => changeOption('hair', +1)}>
 →
</button>  

<p>Ears</p>
<button onclick={() => changeOption('ears', -1)}>
 ←
</button>   

<button onclick={() => changeOption('ears', +1)}>
 →
</button>  

<p>Eyes</p>
<button onclick={() => changeOption('eyes', -1)}>
 ←
</button>   

<button onclick={() => changeOption('eyes', +1)}>
 →
</button> 

