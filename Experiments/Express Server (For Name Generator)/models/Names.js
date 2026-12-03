//This JS File defines what fields each name should have
//What the data types are
//It creates a mongoose model that lets the API interact with the MongooseDB collection 'names'
import mongoose from 'mongoose';

const nameSchema = new mongoose.Schema(
    {
        name: { type: String, required: true },
        speciesType: { type: String, required: false, enum: ['Human', 'Elf', 'Dwarf', 'Dragonborn', 'Halfling'] },
        gender: { type: String, required: false, enum: ['Male', 'Female'] }
    },
    {
        toJSON: { virtuals: true }
    }
);

const Name = mongoose.model('Name', nameSchema);

export default Name;