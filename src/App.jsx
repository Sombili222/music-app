import { useState } from "react";
import Navbar from "./components/Navbar/Navbar";
import Sidebar from "./components/sidebar/Sidebar";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Explore from "./pages/Explore";
import Library from "./pages/Library";
import Update from "./pages/Update";
import "./App.css"
import Player from "./components/Player/Player";





export function App(){
  const[isLight, setIsLight] = useState(true);
  const [currentSong, setCurrentSong] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  
      function handleToggle(){
          setIsLight(!isLight)
      }

      function handlePlay(song) {
    if (currentSong?.id === song.id) {
      setIsPlaying(!isPlaying);
    } else {
      setCurrentSong(song);
      setIsPlaying(true);
    }
  }

  return(
    <div className = { `app ${isLight ? "light" : "dark"}`}>
      
      <Navbar isLight = {isLight} handleToggle = {handleToggle}
      searchQuery={searchQuery}
      setSearchQuery={setSearchQuery}
      />

      <div className="layout">
        <Sidebar />
        <main>
          <Routes>
            <Route path="/" element = {< Home 
            searchQuery={searchQuery}
            currentSong={currentSong}
            isPlaying={isPlaying}
            onPlay={handlePlay}
            />}/>
            <Route path="/explore" element = {<Explore/>}/>
            <Route path="/library" element = {<Library/>}/>
            <Route path="/update" element = {<Update/>}/>
          </Routes>
        </main>
      </div>
    
      <Player currentSong={currentSong} isPlaying={isPlaying} setIsPlaying={setIsPlaying} />
    </div>
  );
}
export default App;


  

  