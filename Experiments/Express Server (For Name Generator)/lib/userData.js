import User from '../models/User.js';
import crypto from 'node:crypto';

// create a new  user.
//if the username is already taken, it will throw an error
export async function createUser(username, password) {
    const user = await User.create({ username, password });

    return user;
}

//finds a user by username and password, and returns the user object if found, otherwise returns null
export async function findUserByCredentials(username, password) {
    const user = await User.findOne({ username: username, password: password });
    return user;
}

// gives a user a new session token and saves it
// creates a new token at every login replacing the old one
// so only the most recent token is valid
export async function startSession(user) {
    const token = crypto.randomUUID();

    user.sessionToken = token;
    await user.save();

    return token;
}

// find the user who holds this token, or null if nobody does.
export async function findUserByToken(token) {
    const user = await User.findOne({ sessionToken: token });

    return user;
}

// log out: cross the token off the list, so it never works again
export async function endSession(user) {
    user.sessionToken = null;
    await user.save();
}