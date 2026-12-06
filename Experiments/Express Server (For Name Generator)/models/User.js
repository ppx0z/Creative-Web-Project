import mongoose from 'mongoose';
import characterDB from '../config/characterDB.js';

const nameSchema = new mongoose.Schema(
    { 
        username: { type: String, required: true, unique: true, trim: true },
        password: { type: String, required: true },
        sessionToken: { type: String, required: false, default: null }

    },
    {
        toJSON: { virtuals: true }
    }
);

const User = characterDB.model('User', nameSchema);

export default User;