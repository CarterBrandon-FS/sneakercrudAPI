const express = require("express");
const router = express.Router();

const Sneaker = require("../models/sneaker");

// rest endpoints for schema
// GET GET POST PATCH DELETE

// GET ALL SNEAKERS
router.get("/", async (req, res) => {
  try {
    const sneakers = await Sneaker.find();
    res.json(sneakers);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET SINGLE SNEAKER
router.get("/:id", async (req, res) => {
  try {
    const sneaker = await Sneaker.findById(req.params.id);
    if (!sneaker) {
      return res.status(404).json({ message: "Sneaker not found" });
    }
    res.json(sneaker);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST/CREATE NEW SNEAKER
router.post("/", async (req, res) => {
  const sneaker = new Sneaker({
    sneaker_id: req.body.sneaker_id,
    brand: req.body.brand,
    model: req.body.model,
    retail_price: req.body.retail_price,
  });
  try {
    const newSneaker = await sneaker.save();
    res.status(201).json(newSneaker);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// UPDATE/PATCH SNEAKER
router.patch("/:id", async (req, res) => {
  try {
    const sneaker = await Sneaker.findById(req.params.id);
    if (!sneaker) {
      return res.status(404).json({ message: "Sneaker not found" });
    }

    if (req.body.sneaker_id != null) {
      sneaker.sneaker_id = req.body.sneaker_id;
    }
    if (req.body.brand != null) {
      sneaker.brand = req.body.brand;
    }
    if (req.body.model != null) {
      sneaker.model = req.body.model;
    }
    if (req.body.retail_price != null) {
      sneaker.retail_price = req.body.retail_price;
    }

    const updatedSneaker = await sneaker.save();
    res.json(updatedSneaker);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// DELETE SNEAKER
router.delete("/:id", async (req, res) => {
  try {
    const sneaker = await Sneaker.findByIdAndDelete(req.params.id);
    if (!sneaker) {
      return res.status(404).json({ message: "Sneaker not found" });
    }
    res.json({ message: "Sneaker has been deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
