const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const movieRoutes = require("./routes/movieRoutes");

const app = express();

app.use(cors());
app.use(express.json());

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((error) => console.log("MongoDB Error:", error));

app.use("/movies", movieRoutes);

app.get("/", (req, res) => {
  res.send("Movie Ticket Booking API is running");
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
