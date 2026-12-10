const express = require("express");

const router = express.Router();

router.use("/", require("./api/donation.api"));

module.exports = router;
