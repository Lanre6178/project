const axios = require("axios");

exports.searchMovie = async (req, res) => {
  try {
    const { query } = req.query;

    const response = await axios.get(
      `http://www.omdbapi.com/?apikey=${process.env.OMDB_KEY}&s=${query}`
    );

    res.json(response.data);
  } catch (error) {
    res.status(500).json({ error });
  }
};
