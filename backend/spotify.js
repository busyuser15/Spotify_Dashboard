import { getAccessToken } from "./auth.js";

async function spotifyFetch(url) {
    
  const token = await getAccessToken();
  console.log("TOKEN USED:", token?.slice(0, 20));
  const res = await fetch(url, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return res.json();
}



export function getTopTracks() {
  return spotifyFetch(
    "https://api.spotify.com/v1/me/top/tracks?limit=10"
  );
}

export function getFeatures(id) {
  return spotifyFetch(
    `https://api.spotify.com/v1/audio-features/${id}`
  );
}