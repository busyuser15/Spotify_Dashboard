const output = document.getElementById('output');


const accessToken =  "BQDM2kVcoZnlsxfNYj1srMVv_DgSIw8TuIypAfpMNamnogLpOez9jIauTJ9q_ngohehLECEksS8VvUPMnMhmQWsN4tHguW0wg4NoaZsm8n2dn0GcWIlEXsAoWrd0ATucZ13suBBFJ4lVZ9W74VngKNqn67qr7hyR6DIpboqmeE1yuuy-hY3BH3XQVHid8WhQMx88boxWqF4zhgu326hvAqe3Mf6hiXWFz0kMUEbdW3hIoYkTMA";

fetch("https://api.spotify.com/v1/me", {
  headers: {
    Authorization: `Bearer ${accessToken}`
  }
})
  .then(r => r.json())
  .then(console.log);


// test backend connection
async function testServer() {
  const res = await fetch('/api/test');
  const data = await res.json();
  output.innerText = data.message;
}

async function checkAuth() {
  const res = await fetch("https://api.spotify.com/v1/me", {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });

  console.log(res.status);
  console.log(await res.json());
}

// placeholder for Spotify playback
function playTrack() {
  output.innerText = "Play track clicked (not wired yet)";
}

// placeholder for key detection
async function getKey(trackId) {
  const res = await fetch(
    `https://api.spotify.com/v1/audio-features/${trackId}`,
    {
      headers: {
        Authorization: `Bearer ${accessToken}`
      }
    }
  );

  const data = await res.json();

  const keys = ["C","C#","D","Eb","E","F","F#","G","Ab","A","Bb","B"];

  return `${keys[data.key]} ${data.mode === 1 ? "Major" : "Minor"}`;
}

