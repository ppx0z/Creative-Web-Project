import mongoose from "mongoose";

const characterDB = mongoose.createConnection(process.env.CHARACTER_DB_URI);

export default characterDB;