import { useState, useEffect } from "react";
import { fetchSongs } from "../../api/fetchSongs";
import SongCard from "../SongCard/SongCard";
import "./SongList.css";

export function SongList({ query = "top hits", currentSong, isPlaying, onPlay }) {
  const [songs, setSongs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    const debounceTimer = setTimeout(async () => {
      setLoading(true);
      const results = await fetchSongs(query || "top hits");
      if (isMounted) {
        setSongs(results);
        setLoading(false);
      }
    }, 400);

    return () => {
      isMounted = false;
      clearTimeout(debounceTimer);
    };
  }, [query]);

  if (loading) return <p className="song-list-status">Searching...</p>;
  if (songs.length === 0) return <p className="song-list-status">No songs found.</p>;

  return (
    <div className="song-list">
      {songs.map((song) => (
        <SongCard
          key={song.id}
          song={song}
          isPlaying={isPlaying && currentSong?.id === song.id}
          onPlay={onPlay}
        />
      ))}
    </div>
  );
}

export default SongList;