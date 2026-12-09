import mongoose from 'mongoose';
import characterDB from '../config/characterDB.js';

const userSchema = new mongoose.Schema(
    { 
        username: { type: String, required: true, unique: true, trim: true },
        password: { type: String, required: true },

        // Session token for user authentication, can be null if the user is not logged in
        // Whoever is logged in will have a sessionToken, and it will be null if the user is not logged in
        sessionToken: { type: String, required: false, default: null }

    },
    {
        toJSON: { 
            virtuals: true, 
        
            transform: function (doc, ret) {
                // Remove sensitive fields from the returned object
                delete ret.password; // Remove the password field from the returned object
                delete ret.sessionToken; // Remove the sessionToken field from the returned object
                delete ret.__v; // Remove the __v field from the returned object
                delete ret._id; // Remove the _id field from the returned object
                return ret;
            }
        }
    }
);

const User = characterDB.model('User', userSchema);

export default User;