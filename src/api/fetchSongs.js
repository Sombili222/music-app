const MOCK_SONGS = [
  { id: 1, title: "Blinding Lights", artist: "The Weeknd", artwork: "https://picsum.photos/300", preview: null },
  { id: 2, title: "Levitating", artist: "Dua Lipa", artwork: "https://picsum.photos/301", preview: null },
  { id: 3, title: "Save Your Tears", artist: "The Weeknd", artwork: "https://picsum.photos/302", preview: null },
  { id: 4, title: "Peaches", artist: "Justin Bieber", artwork: "https://picsum.photos/303", preview: null },
];

export async function fetchSongs(query = "top hits") {
  try {
    const res = await fetch(
      `https://itunes.apple.com/search?term=${encodeURIComponent(query)}&entity=song&limit=20`
    );
    if (!res.ok) throw new Error("Network response was not ok");

    const data = await res.json();
    if (!data.results || data.results.length === 0) return MOCK_SONGS;

    return data.results.map((track) => ({
      id: track.trackId,
      title: track.trackName,
      artist: track.artistName,
      artwork: track.artworkUrl100.replace("100x100", "300x300"),
      preview: track.previewUrl,
    }));
  } catch (err) {
    console.error("fetchSongs failed, falling back to mock data:", err);
    return MOCK_SONGS;
  }
}