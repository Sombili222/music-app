import { Link } from "react-router-dom";
import { NavLink } from "react-router-dom";
import "./Sidebar.css" 


export function Sidebar(){

    return(
        <aside className="sidebar">
            <ul >
                <li><NavLink to = "/"><i className="ri-home-2-line"></i> <span>Home</span></NavLink></li>
                <li> <NavLink to = "/explore"><i className="ri-compass-3-line"></i> <span>Explore</span></NavLink></li>

                <li> <NavLink to = "/library"><i className="ri-folder-music-line"></i> <span>Library</span></NavLink></li>
                
                <li> <NavLink to = "/update"><i className="ri-edit-circle-line"></i><span> Updates</span></NavLink></li>
            </ul>
        </aside>
    )
}
export default Sidebar;