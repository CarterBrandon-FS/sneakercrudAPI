const express = require("express");
require("dotenv").config({
  path: require("path").resolve(__dirname, "../.env"),
});
const mongoose = require("mongoose");
const path = require("path");
const cors = require("cors");
const passport = require("passport");

const app = express();
app.use(cors());
app.use(express.json());
app.use(passport.initialize());

const PORT = process.env.PORT || 6000;

const sneakerRouter = require("./routes/sneakers");
const authRouter = require("./routes/auth");
const { requireAuth } = require("./services/passport");

const DATABASE_URL = process.env.DATABASE_URL;

mongoose.connect(DATABASE_URL);
const dc = mongoose.connection;
dc.on("error", console.error.bind(console, "Connection Error:"));
dc.once("open", () => console.log("Database Connection Has Been Established"));

// Auth routes (public)
app.use("/api/auth", authRouter);

// Protected sneaker routes
app.use("/api/sneakers", requireAuth, sneakerRouter);

// Serve React build
app.use(express.static(path.join(__dirname, "../reactjs/build")));

app.get("/*splat", (req, res) => {
  res.sendFile(path.join(__dirname, "../reactjs/build", "index.html"));
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
