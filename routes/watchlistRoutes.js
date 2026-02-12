const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");
const {
  addToWatchlist,
  getMyWatchlist,
  updateWatchItem,
  deleteWatchItem,
} = require("../controllers/watchlistController");

router.post("/", auth, addToWatchlist);
router.get("/my-watchlist", auth, getMyWatchlist);
router.put("/:id", auth, updateWatchItem);
router.delete("/:id", auth, deleteWatchItem);

module.exports = router;
