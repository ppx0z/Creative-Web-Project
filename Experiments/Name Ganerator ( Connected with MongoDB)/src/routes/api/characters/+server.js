import { json } from '@sveltejs/kit';
import { createChar } from '#lib/server/userAPI.js';

export async function POST ({request}) {
    let data;
    try {
        data = await request.json();
    } catch (err) {
        return json({error: 'Send a JSON body'}, { status: 400});
    }

    try {
        const newChar = await createChar(data);

        return json(newPlant, {status: 201});
    } catch (err) {
        console.error('Failed to create new character via Express', err.message);

        return json({ error: ' Could not reach the Character API'}, {status: 502});
    }
}