import express from "express";
import dotenv from "dotenv";
import { getAccessToken } from "./auth.js";
import { getTopTracks, getFeatures } from "./spotify.js";
import { getAccessTokenFromCode } from "./auth.js"; // if you use it

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.static("public"));

app.get("/api/top-tracks", async (req, res) => {
  const data = await getTopTracks();
  res.json(data.items);
});

app.get("/api/features/:id", async (req, res) => {
  const data = await getFeatures(req.params.id);
  res.json(data);
});

app.get("/api/random-track", async (req, res) => {
  const data = await getTopTracks();

  const tracks = data.items;
  const random = tracks[Math.floor(Math.random() * tracks.length)];

  res.json({
    id: random.id,
    name: random.name,
    artist: random.artists[0].name
  });
});

app.post("/api/play/:id", async (req, res) => {
  const token = await getAccessToken();

  const response = await fetch(
    "https://api.spotify.com/v1/me/player/play",
    {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        uris: [`spotify:track:${req.params.id}`],
      }),
    }
  );

  if (!response.ok) {
    const err = await response.json();
    console.log("SPOTIFY ERROR:", err);
    return res.status(response.status).json(err);
  }

  res.json({ success: true });
});

app.listen(PORT, () => {
  console.log("Server running on http://127.0.0.1:" + PORT);
});


app.get("/callback", async (req, res) => {
  const code = req.query.code;

  if (!code) {
    return res.status(400).send("Missing authorization code");
  }

  try {
    const data = await getAccessTokenFromCode(code);

    console.log("ACCESS TOKEN:", data.access_token);
    console.log("REFRESH TOKEN:", data.refresh_token);

    res.send("Auth successful. You can close this tab.");
  } catch (err) {
    console.error(err);
    res.status(500).send("Auth failed");
  }
});