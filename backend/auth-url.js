const clientId = "b6f60041a00b44cc86f5c0aa939f289b";
const redirectUri = "http://127.0.0.1:3000/callback";

const scopes = [
  "user-top-read",
  "user-read-playback-state",
  "user-modify-playback-state",
  "user-read-currently-playing",
  "streaming",
];

const url =
  "https://accounts.spotify.com/authorize" +
  `?client_id=${clientId}` +
  `&response_type=code` +
  `&redirect_uri=${encodeURIComponent(redirectUri)}` +
  `&scope=${encodeURIComponent(scopes.join(" "))}` +
  `&access_type=offline` +
  `&prompt=consent`;

console.log("\nOpen this URL:\n");
console.log(url);