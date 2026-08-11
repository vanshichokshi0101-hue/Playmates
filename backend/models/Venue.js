const mongoose = require("mongoose");

const VenueSchema = new mongoose.Schema({
  name: { type: String, required: true },
  sport: { type: String, required: true },
  area: { type: String, required: true },
  address: { type: String, required: true },
  pricePerHour: { type: Number, required: true },
  rating: { type: Number, default: 4.5 },
  reviewCount: { type: Number, default: 0 },
  image: { type: String },
  amenities: { type: [String], default: [] },
  openTime: { type: String, required: true },
  closeTime: { type: String, required: true },
  availableSlots: { type: [String], default: [] }
});

module.exports = mongoose.model("Venue", VenueSchema);
