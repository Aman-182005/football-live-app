const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());

const API_KEY = "YOUR_API_KEY";

app.get("/api/matches", async (req, res) => {
  try {
    // get today's date (YYYY-MM-DD)
    const today = new Date();
    const yesterday = new Date(today);
    const tomorrow = new Date(today);

    yesterday.setDate(today.getDate() - 1);
    tomorrow.setDate(today.getDate() + 1);

    const format = d => d.toISOString().split("T")[0];

    const response = await fetch(
      `https://api.football-data.org/v4/matches?dateFrom=${format(yesterday)}&dateTo=${format(tomorrow)}`,
      {
        headers: {
          "X-Auth-Token": "YOUR_API_KEY"
        }
      }
    );

    const data = await response.json();
    res.json(data);

  } catch (err) {
    console.error(err);
    res.status(500).send("Error fetching matches");
  }
});

app.listen(5000, () => console.log("Server running on port 5000"));