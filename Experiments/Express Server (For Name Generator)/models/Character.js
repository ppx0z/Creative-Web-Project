import mongoose from "mongoose";
import nameDB from '../config/nameDB.js'
import characterDB from "../config/characterDB.js";

const characterSchema = new mongoose.Schema(
    {
        name: { type: String, required: true },
        speciesType: { type: String, required: false, enum: ['Human', 'Elf', 'Dwarf', 'Dragonborn'] },
        gender: { type: String, required: true, enum: ['Male', 'Female'] },
        backstory: { type: String, required: true },
        userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }, //links to user who logged in via objectID
    },
    {
        toJSON: { virtuals: true }
    }
);

const Character = characterDB.model('Character', characterSchema);

export default Character;