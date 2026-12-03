import { NAMEGENERATOR_API_URL } from '$app/env/private';

//GETS a specific name using specific Species Type
export async function getNames(species) { 
    
const query = species ? `?species=${encodeURIComponent(species)}` : '';

const response = await fetch(`${NAMEGENERATOR_API_URL}/api/names/${query}`);


    const names = await response.json();

    return names;
}