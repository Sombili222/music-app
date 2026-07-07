import Hero from "../components/Hero/Hero";
import SongList from "../components/SongList/SongList";
import "./Home.css"

function Home({ currentSong, isPlaying, onPlay, searchQuery="" }) {
  const isSearching = searchQuery.trim().length > 0;
  const activeQuery = isSearching ? searchQuery : "top hits";

  return (
    <div className="page">
      {!isSearching && <Hero />}
      <h2 className="section-title">
        {isSearching ? `Results for "${searchQuery}"` : "Popular Right Now"}
      </h2>
      <SongList query={activeQuery} currentSong={currentSong} isPlaying={isPlaying} onPlay={onPlay} />
    </div>
  );
}

export default Home;