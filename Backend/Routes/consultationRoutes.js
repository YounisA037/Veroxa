const express = require("express");
const router = express.Router();

const Consultation = require("../models/Consultation");

router.post("/", async (req, res) => {
  try {

    const consultation =
      await Consultation.create(req.body);

    res.status(201).json({
      success: true,
      consultation,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
});

module.exports = router;