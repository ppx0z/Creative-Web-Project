
import 'dotenv/config'; // reads the .env file into process.env
import express from 'express';
import nameDB from './config/nameDB.js';
import characterDB from './config/characterDB.js';
import * as nameData from './lib/nameData.js';
import User from './models/User.js';
import { createUser, findUserByCredentials, startSession } from './lib/userData.js';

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

//POST - register a new user
app.post('/register', async (req, res) => {
    const username = req.body.username;
    const password = req.body.password;

    if (!username || !password) {
        return res.status(400).json({ error: 'Username and password are required' });
    }

    try {
        const user = await createUser(username, password);
        // 201 -  Created: a new user document now exists
        res.status(201).json({ message: 'User registered successfully', userId: user._id });
    } catch (err) {
        // 11000 is MongoDB's "duplicate key" code: the unique index on username refused a second user with the same name
        if (err.code === 11000) {
            return res.status(409).json({ error: 'Username already taken' });
        }
        // Anything else is a different error, not the caller's. 500 = Server Error
        console.log(err);
        return res.status(500).json({ error: 'Could not register user' });
    }
});

//POST - login a user
app.post('/login', async (req, res) => {
    const username = req.body.username;
    const password = req.body.password;

    try {
        const user = await findUserByCredentials(username, password);
        if (!user || user.password !== password) {
            console.log('Invalid username or password');
            return res.status(401).json({ error: 'Invalid username or password' });

        }

        const token = await startSession(user);

        res.json({ message: 'Login successful' });

    } catch (err) {
        console.error('Login Error: ', err);
        res.status(500).json({
            error: 'Could not log in.'
        });
    }

});

// ----- Character API routes ---------------------------------------------------
app.post('api/characters', async (req, res) =>{
  try {
      if (!req.body) {
        return rest.status(400).json({ error: 'name, species, gender, backstory are all required' });
    }

    const { name, speciesType, gender, backstory} = req.body;

    if (!name || !speciesType || !gender || !backstory) {
        return res.status(400).json({ error: 'name, species, gender, backstory are all required' });
    }

        const newChar = await characterData.create({name, speciesType, gender, backstory}); 

        res.status(201).json(newChar); 
  } catch (err) {
    console.error('Failed to create character', err.message);
    res.status(500).json({ error: 'Could not create character'});
  }
});

// ----- Name Generator API routes ---------------------------------------------------

// GET - return all names, optionally filtered by species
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