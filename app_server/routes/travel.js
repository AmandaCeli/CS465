const express = require("express");
const router = express.Router();

const travelerController = require("../controllers/traveler");

// GET /travel
router.get("/", (req, res) => travelerController.travel(req, res));

module.exports = router;
