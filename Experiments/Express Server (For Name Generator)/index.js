
import 'dotenv/config'; // reads the .env file into process.env
import express from 'express';
import nameDB from './config/nameDB.js';
import characterDB from './config/characterDB.js';
import * as nameData from './lib/nameData.js';
import User from './models/User.js';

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
async function start() {
    try {

        await nameDB.asPromise(); // Wait for the connection name generator database to be established
        await characterDB.asPromise(); // Wait for the connection character creation database to be established
        await User.createCollection(); // Ensure the User collection is created in the characterDB
        console.log('Connected to CharacterDB');
        console.log('Connected to MongoDB');
    } catch (err) {
        console.error('Could not connect to MongoDB. Check MONGODB_URI in .env:', err.message);
        process.exit(1);
    }

    app.listen(PORT, () => {
        console.log(` Name Generator API listening on http://localhost:${PORT}`);
         console.log(` CharacterDB API listening on http://localhost:${PORT}`);
    });
}

start();