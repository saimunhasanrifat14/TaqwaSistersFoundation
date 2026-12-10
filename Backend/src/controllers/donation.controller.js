const Donation = require("../models/Donation");
const { AsyncHandler } = require("../utilities/AsyncHandler");
const { APIResponse } = require("../utilities/APIResponse");

const createDonation = AsyncHandler(async (req, res) => {
  const donation = await Donation.create(req.body);

  APIResponse.success(
    res,
    201,
    "Donation information received successfully",
    donation
  );
});

module.exports = { createDonation };
