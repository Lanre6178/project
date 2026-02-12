const express = require("express");
const router = express.Router();
const { searchMovie } = require("../controllers/movieController");

router.get("/search", searchMovie);

module.exports = router;
