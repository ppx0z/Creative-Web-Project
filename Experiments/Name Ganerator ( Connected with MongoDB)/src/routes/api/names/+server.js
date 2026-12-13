import { json } from '@sveltejs/kit';
import { getNames } from '#lib/server/nameGeneratorAPI.js';


export async function GET({ url }) {
    const species = url.searchParams.get('species');

    try {
        const names = await getNames(species);
        return json({ names });
    } catch (err) {
        // This will print the exact error in your VS Code terminal!
        console.error("API FAILED:", err.message); 
        
        // This will send the error to the browser
        return json({ error: err.message }, { status: 500 });
    }
}
