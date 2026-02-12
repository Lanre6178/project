const mongoose = require("mongoose");

const watchItemSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  title: String,
  movieId: String,
  poster: String,
  type: String,
  status: { type: String, enum: ["want", "watched"], default: "want" },
  rating: { type: Number, default: null },
  notes: { type: String, default: "" },
  genre: String,
  dateAdded: { type: Date, default: Date.now }
});

module.exports = mongoose.model("WatchItem", watchItemSchema);
