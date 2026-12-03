import Name from '../models/Names.js';

// READ — filter select and displays in on the page.
//e.g. - if '' is selected then it returns the names with low lights 
//if no filter is selected then all names are returned
export async function getAll(species) {
    if (species) {
        return await Name.find({ speciesType: species});
    }
    return await Name.find();
}

