const mongoose = require("mongoose");

const contactSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
    },
    company: String,
    email: {
      type: String,
      required: true,
    },
    phone: String,
    service: {
      type: String,
      required: true,
    },
    budget: String,
    details: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Contact", contactSchema);