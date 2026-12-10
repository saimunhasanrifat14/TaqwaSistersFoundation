const express = require("express");
const { createDonation } = require("../../controllers/donation.controller");

const router = express.Router();

router.post("/donations", createDonation);

module.exports = router;
