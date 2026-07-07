import SongList from "../components/SongList/SongList";

function Explore({ currentSong, isPlaying, onPlay }) {
  return (
    <div className="page">
      <h2 className="section-title">New Releases</h2>
      <SongList query="new music 2026" currentSong={currentSong} isPlaying={isPlaying} onPlay={onPlay} />
    </div>
  );
}

export default Explore;