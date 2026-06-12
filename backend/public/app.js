// app.js (frontend only - NO Spotify logic here)

const output = document.getElementById("output");

// -------------------------
// Backend health check
// -------------------------
async function testServer() {
  const res = await fetch("/api/top-tracks");
  const data = await res.json();

  console.log(data);

  output.innerText = data
    .map(
      (t) =>
        `${t.name} — ${t.artists.map((a) => a.name).join(", ")}`
    )
    .join("\n");
}

// -------------------------
// Get top tracks (via backend)
// -------------------------
async function getTopTracks() {
  const res = await fetch("/api/top-tracks");
  const data = await res.json();

  output.innerText = data
    .map(
      (t) =>
        `${t.name} — ${t.artists.map((a) => a.name).join(", ")}`
    )
    .join("\n");
}

// -------------------------
// Get audio features (KEY detection)
// -------------------------
async function getKey(trackId) {
  console.log("TRACK ID SENT:", trackId);
  const res = await fetch(`/api/features/${trackId}`);
  console.log(res);
  const data = await res.json();

  const keys = ["C","C#","D","Eb","E","F","F#","G","Ab","A","Bb","B"];
  console.log(data);
  const key = keys[data.key];
  const mode = data.mode === 1 ? "Major" : "Minor";

  output.innerText = `Key: ${key} ${mode}`;
}

// -------------------------
// Example playback trigger (backend will handle later)
// -------------------------
async function playTrack(trackId) {
  output.innerText = `Playing track: ${trackId} (backend needed next)`;
  // later: fetch(`/api/play/${trackId}`, { method: "POST" })
}

// -------------------------
// Play random top track
// -------------------------

async function playRandom() {
  const res = await fetch("/api/random-track");
  const track = await res.json();

  await fetch(`/api/play/${track.id}`, { method: "POST" });

  output.innerText = `Playing: ${track.name} — ${track.artist}`;
}