import "./SongCard.css";

export function SongCard({ song, isPlaying, onPlay }) {
  return (
    <div className={`song-card ${isPlaying ? "playing" : ""}`}>
      <div className="song-card-art">
        <img src={song.artwork} alt={song.title} />
        <button className="play-overlay" onClick={() => onPlay(song)}>
          <i className={isPlaying ? "ri-pause-fill" : "ri-play-fill"}></i>
        </button>
      </div>
      <h4 className="song-title">{song.title}</h4>
      <p className="song-artist">{song.artist}</p>
    </div>
  );
}

export default SongCard;