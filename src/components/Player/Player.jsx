import { useRef, useEffect } from "react";
import "./Player.css";

export function Player({ currentSong, isPlaying, setIsPlaying }) {
  const audioRef = useRef(null);

  useEffect(() => {
    if (!audioRef.current || !currentSong) return;
    if (currentSong.preview) {
      audioRef.current.src = currentSong.preview;
      if (isPlaying) audioRef.current.play().catch((err) => console.warn("Playback blocked:", err));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentSong]);

  useEffect(() => {
    if (!audioRef.current || !currentSong) return;
    if (isPlaying) audioRef.current.play().catch((err) => console.warn("Playback blocked:", err));
    else audioRef.current.pause();
  }, [isPlaying, currentSong]);

  function togglePlay() {
    if (!currentSong) return;
    setIsPlaying(!isPlaying);
  }

  if (!currentSong) {
    return (
      <div className="player player-empty">
        <p>Select a song to start playing</p>
        <audio ref={audioRef} onEnded={() => setIsPlaying(false)} />
      </div>
    );
  }

  return (
    <div className="player">
      <div className="player-info">
        <img src={currentSong.artwork} alt={currentSong.title} />
        <div>
          <p className="player-title">{currentSong.title}</p>
          <p className="player-artist">{currentSong.artist}</p>
        </div>
      </div>
      <div className="player-controls">
        <button onClick={togglePlay}>
          <i className={isPlaying ? "ri-pause-fill" : "ri-play-fill"}></i>
        </button>
      </div>
      <audio ref={audioRef} onEnded={() => setIsPlaying(false)} />
    </div>
  );
}

export default Player;