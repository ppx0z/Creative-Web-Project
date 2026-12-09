// where sveltekit and express communicate with each other.
import { NAMEGENERATOR_API_URL } from '$app/env/private';

//gives back a list of names from the Name Generator Express backend using a specific Species Type
export async function getNames(species) { 
    
const query = species ? `?species=${encodeURIComponent(species)}` : '';

const response = await fetch(`${NAMEGENERATOR_API_URL}/api/names/${query}`);


    const names = await response.json();

    return names;
}