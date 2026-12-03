
import 'dotenv/config'; // reads the .env file into process.env
import express from 'express';
import mongoose from 'mongoose';
import * as nameData from './lib/nameData.js';

const app = express();
const PORT = process.env.PORT || 3001;

// Parse incoming JSOn request bodies into req.body.
app.use(express.json());

// A request logger, handy when two servers are running side by side.
app.use((req, res, next) => {
    console.log(`[name-generator-api] ${req.method} ${req.path}`);
    next();
});


// ----- UserLogin Data routes -------------------------------------------------------------
//to be added in the future


// ----- Name Generator API routes ---------------------------------------------------

app.get('/api/names', async (req, res) => {
    try {
        const species = req.query.species;

        // await means: pause here until the database answers, then carry on.
        const names = await nameData.getAll(species);

        res.json(names);
    } catch (err) {
        console.error('Failed to read names:', err.message);
        res.status(500).json({ error: 'Could not read names' });
    }
});



// ----- Connect to MongoDB, then start listening ---------------------------------
// The connection string (MONGODB_URI) comes from .env. The database name is
// part of that string. The collection comes from the model's name (see
// models/plant.js).
async function start() {
    try {
        // await means: pause here until Atlas answers, then carry on.
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Connected to MongoDB');
    } catch (err) {
        console.error('Could not connect to MongoDB. Check MONGODB_URI in .env:', err.message);
        process.exit(1);
    }

    app.listen(PORT, () => {
        console.log(` Name Generator API listening on http://localhost:${PORT}`);
    });
}

start();