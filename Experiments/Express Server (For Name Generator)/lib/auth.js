import { findUserByToken } from './userData.js';

export async function userFromToken(req) {
    const header = req.get('Authorization');
    //No header = nobody is logged in
    if (!header) {
        return null;
    }

    //We only understand the "Bearer" type
    if (!header.startsWith('Bearer ')) {
        return null;
    }

    //"Bearer " is 7 characters long, so the token is everything after them
    const token = header.slice(7);
    if (token === '') {
    return null;
    
    }

    //Looks up the token up in the users collection. No match = not a real token
    const user = await findUserByToken(token);
    return user;
}