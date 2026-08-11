const mongoose = require("mongoose");

const ConnectSchema = new mongoose.Schema(
  {
    playerName: { type: String, required: true },
    playerAvatar: { type: String },
    sport: { type: String, required: true },
    area: { type: String, required: true },
    status: { type: String, enum: ["pending", "accepted", "rejected"], default: "pending" },
    username: { type: String, required: true },
    senderName: { type: String },
    senderAvatar: { type: String },
    notified: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Connect", ConnectSchema);
