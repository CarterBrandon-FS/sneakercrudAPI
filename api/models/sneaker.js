const mongoose = require("mongoose");

const sneakerSchema = new mongoose.Schema({
  sneaker_id: {
    type: Number,
    required: true,
  },
  brand: {
    type: String,
    required: true,
  },
  model: {
    type: String,
    required: true,
  },
  retail_price: {
    type: Number,
    required: true,
  },
  created_at: {
    type: Date,
    required: true,
    default: Date.now,
  },
});

module.exports =
  mongoose.models.Sneaker || mongoose.model("Sneaker", sneakerSchema);
