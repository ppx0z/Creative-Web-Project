import Character from '../models/Character.js'

export async function create(data) {
    return Character.create(data);
}