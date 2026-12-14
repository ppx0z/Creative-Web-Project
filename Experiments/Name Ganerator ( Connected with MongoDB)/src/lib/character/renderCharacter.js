import { characterOptions, layerOrder } from "./assets";
import { loadImage } from "./imageLoader";

export async function renderCharacter(ctx, character) {
    ctx.clearRect (0, 0, 600, 600);

    for (const layer of layerOrder) {
        const index = character[layer];
        const src = characterOptions[layer]?.[index];

        if (!src) continue;

        const image = await loadImage(src);

        ctx.drawImage(image, 0, 0, 600, 600);
    }
}