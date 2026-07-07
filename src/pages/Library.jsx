import SongList from "../components/SongList/SongList";

function Library({ currentSong, isPlaying, onPlay }) {
  return (
    <div className="page">
      <h2 className="section-title">Your Library</h2>
      <SongList query="classic hits" currentSong={currentSong} isPlaying={isPlaying} onPlay={onPlay} />
    </div>
  );
}

export default Library;