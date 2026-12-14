// this js file is responsible for drawing the character onto the canvas
// by combining multiple layers together
import { characterOptions, layerOrder } from "./assets";
import { loadImage } from "./imageLoader";


export async function renderCharacter(ctx, character) {
    
    ctx.clearRect (0, 0, 600, 600);

    //draws each character assets in layer order
    for (const layer of layerOrder) {
        const index = character[layer];
        const src = characterOptions[layer]?.[index];

        //skips the layer if no image is found
        if (!src) continue;

        
        const image = await loadImage(src);

        ctx.drawImage(image, 0, 0, 600, 600);
    }
}