const express = require("express");
require("dotenv").config({
  path: require("path").resolve(__dirname, "../.env"),
});

const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");

const app = express();
app.use(cors());

const PORT = process.env.PORT || 6000;

const sneakerRouter = require("./routes/sneakers");

const DATABASE_URL = process.env.DATABASE_URL;

mongoose.connect(DATABASE_URL);
const dc = mongoose.connection;
dc.on("error", console.error.bind(console, "Connection Error:"));
dc.once("open", () => console.log("Database Connection Has Been Established"));

app.use(express.json());
app.use("/api/sneakers", sneakerRouter);

app.use(express.static(path.join(__dirname, "../reactjs/build")));

// app.get("/", (req, res) => {
//   res.sendFile(path.join(__dirname, "../reactjs/build", "/index.html"));
// });

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
