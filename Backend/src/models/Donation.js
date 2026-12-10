const mongoose = require("mongoose");

const donationSchema = new mongoose.Schema(
  {
    donorName: {
      type: String,
      required: [true, "Donor name is required"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      trim: true,
      lowercase: true,
    },
    phone: {
      type: String,
      trim: true,
      default: "",
    },
    amount: {
      type: Number,
      required: [true, "Donation amount is required"],
      min: [1, "Donation amount must be greater than zero"],
    },
    currency: {
      type: String,
      enum: ["USD", "BDT"],
      required: [true, "Currency is required"],
      uppercase: true,
    },
    paymentMethod: {
      type: String,
      enum: ["bKash", "Nagad", "Bank Transfer"],
      required: [true, "Payment method is required"],
      trim: true,
    },
    transactionId: {
      type: String,
      trim: true,
      default: "",
    },
    message: {
      type: String,
      trim: true,
      default: "",
    },
    status: {
      type: String,
      enum: ["pending", "confirmed", "failed"],
      default: "pending",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Donation", donationSchema);
