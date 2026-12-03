
import 'dotenv/config'; // reads the .env file into process.env
import express from 'express';
import mongoose from 'mongoose';

const app = express();
const PORT = process.env.PORT || 3001;

