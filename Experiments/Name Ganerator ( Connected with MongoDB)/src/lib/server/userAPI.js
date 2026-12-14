// where sveltekit and express communicate with each other.
import { CHARACTER_DB_URI } from '$app/env/private';

//responsible for sending and receiving requests to the CharacterDB Express backend, including user authentication and data retrieval.
export async function callUser(method, path, body, token) {
    const headers = {
        'Content-Type': 'application/json',
    };

    // if there is a token, send t in the standard Authorization header.
    //Express's userFromToken() reads it from there.
    if (token) {
        headers.Authorization = `Bearer ${token}`;
    }

    const options = { method: method, headers: headers };


    // only POST requests carry a body. JSON.stringify turns the object into text/
    if (body) {
        options.body = JSON.stringify(body);
    }

    console.log ('UserAPI is calling Express...', method, path);
    console.log ('Express URL:', CHARACTER_DB_URI);

    try {

    const response = await fetch(`${CHARACTER_DB_URI}${path}`, options);

    console.log('Express response status: ', response.status);

    const data = await response.json();

     return{ status: response.status, data: data };
    } catch (error) {

        console.error('Express connection failed:' , error);
        throw error;

    }
} 

//sends user's character data onto CharacterDB Express backend
export async function createChar(data){
    const res = await fetch(`${CHARACTER_DB_URI}/api/characters`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify(data)
    });

    if (!res.ok) {
        throw new Error(`UserAPI responded with ${res.status}`);
    }

    return res.json();
}