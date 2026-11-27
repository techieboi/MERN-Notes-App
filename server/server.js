require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const path = require("path");
const noteRoutes = require("./routes/notes");

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware to read JSON data sent in the request body
app.use(express.json());

// API routes
app.use("/api/notes", noteRoutes);

// Serve the React build (client/dist) from the same server
const buildPath = path.join(__dirname, "..", "client", "dist");
app.use(express.static(buildPath));
app.get("*", function (req, res) {
  res.sendFile(path.join(buildPath, "index.html"));
});

// Connect to MongoDB first, then start the server
mongoose.connect(process.env.MONGO_URI)
  .then(function () {
    console.log("MongoDB connected");
    app.listen(PORT, function () {
      console.log("Server is running on port " + PORT);
    });
  })
  .catch(function (error) {
    console.log("MongoDB connection error: " + error.message);
  });
