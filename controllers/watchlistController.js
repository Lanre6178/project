const WatchItem = require("../models/watchItem");

exports.addToWatchlist = async (req, res) => {
  try {
    const item = await WatchItem.create({
      userId: req.user.id,
      ...req.body,
    });
    await item.save();
    res.json(item);
  } catch (error) {
    res.status(500).json({ error });
  }
};

exports.getMyWatchlist = async (req, res) => {
  try {
    const items = await WatchItem.find({ userId: req.user.id });
    res.json(items);
  } catch (error) {
    res.status(500).json({ error });
  }
};

exports.updateWatchItem = async (req, res) => {
  try {
    const item = await WatchItem.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });

    res.json(item);
  } catch (error) {
    res.status(500).json({ error });
  }
};

exports.deleteWatchItem = async (req, res) => {
  try {
    await WatchItem.findByIdAndDelete(req.params.id);
    res.json({ msg: "Deleted" });
  } catch (error) {
    res.status(500).json({ error });
  }
};


exports.rateMovie = async (req, res) => {
  try {
    const { rating } = req.body;

    if (rating < 1 || rating > 10) {
      return res.status(400).json({ msg: "Rating must be between 1 and 10" });
    }

    const item = await WatchItem.findOne({
      _id: req.params.id,
      userId: req.user.id,
    });

    if (!item) {
      return res.status(404).json({ msg: "Movie not found in your watchlist" });
    }

    item.rating = rating;
    await item.save();

    res.json({ msg: "Rating updated", item });
  } catch (error) {
    res.status(500).json({ error });
  }
};