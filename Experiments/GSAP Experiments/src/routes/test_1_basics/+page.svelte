<script>
    import { onMount } from "svelte";
    import { gsap } from "gsap";
    import { ScrollTrigger } from "gsap/ScrollTrigger";
    gsap.registerPlugin(ScrollTrigger);

    onMount(() => {
        //groups GSAP animations & scrolltrigger created inside so ctx.revert() cleans them up on unmount
        const ctx = gsap.context (() => {
            gsap.to (".box1", {
                scrollTrigger: {
                    trigger: ".box1",
                    start: "top center",
                    end: "bottom top",
                    scrub: 2.5,
                    markers: true
                },
                x: 400,
                rotation: 360,
               
                
            });

            gsap.to (".box2", {
                scrollTrigger: {
                    trigger: ".box2",
                     start: "top center",
                    end: "bottom top",
                    scrub: 2.5,
                    markers: true
                },
                x: 400,
                rotation: 360,
            
               
            });

            gsap.to (".box3", {
                scrollTrigger: {
                    trigger: ".box3",
                    start: "top center",
                    end: "bottom bottom",
                    scrub: 2.5,
                    markers: true
                },
                x: 400,
                rotation: 360,
       
                
            });
        });
        //cleans up all the GSAP animations & scrolltiggers created inside the context when the component unmounts
        //so animation doesn't keep running in the background after switching to another page
        return () => ctx.revert();
    });

</script>

<main>
    <h1>GSAP Basics</h1>
    <div class="box1">1</div>
    <div class="box2">2</div>
    <div class="box3">3</div>
</main>

<style>
    .box1 {
        background-color: #f96e46;
    }

    .box2 {
        background-color: #00e8fc;
    }

    .box3 {
        background-color: #f9c846;
    }

    .box1,
    .box2,
    .box3 {
        width: 100px;
        height: 100px;
        display: flex;
        justify-content: center;
        align-items: center;
        font-size: 2rem;
        margin: 50vh 0 25rem 5rem;
    }
</style>
