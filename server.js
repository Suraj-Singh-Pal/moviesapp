const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static("public"));

// MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/movieDB")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));


// Routes
const movieRoutes = require("./routes/movies");
app.use("/api/movies", movieRoutes);

// Server start
app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});