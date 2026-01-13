// mongoose allows us to connect to our MongoDB + Define Schema & Models
require('dotenv').config() // Loads in the env variables to the process.env for this file
const mongoose = require("mongoose");

mongoose.connect(process.env.MONGODB_URI);

mongoose.connection.on("connected", () => {
  console.log("Connected to mongodb");
});

mongoose.connection.on("error", () => {
  console.log("Oh no, the mongo connection failed");
});
