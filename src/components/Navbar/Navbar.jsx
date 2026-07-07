import "./Navbar.css";

export function Navbar({ isLight, handleToggle, searchQuery, setSearchQuery }) {
  return (
    <nav>
      <div className="left">
        <img src="./music-logo.jpg" alt="" className="logo" />
        <h2>Spoti-fly</h2>
      </div>
      <div className="center">
        <div><i className="ri-search-line"></i></div>
        <input
          type="text"
          placeholder="Search Song"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        {searchQuery && (
          <button className="clear-search" onClick={() => setSearchQuery("")}>
            <i className="ri-close-line"></i>
          </button>
        )}
      </div>
      <div className="right">
        <button onClick={handleToggle} className="text"><i className="ri-moon-clear-line"></i></button>
        <button><i className="ri-notification-3-line"></i></button>
        <img src="./music-profile.jpg" alt="" className="profile" />
      </div>
    </nav>
  );
}

export default Navbar;