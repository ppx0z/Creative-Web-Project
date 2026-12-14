import mongoose from "mongoose";

const nameDB = mongoose.createConnection(process.env.MONGODB_URI);

export default nameDB;