require("dotenv").config();
const connectDB = require("./db");
const express = require("express");
const noteRoutes = require("./routes/notes");
const authRoutes = require('./routes/auth');

const app = express();

app.use(express.json());

connectDB();

app.use("/notes", noteRoutes);

app.use("/auth", authRoutes)

app.listen(process.env.PORT, () => {
  console.log("Server running on http://localhost:3000");
});
