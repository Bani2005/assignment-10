import React from "react";
import { Film, Heart, Clapperboard } from "lucide-react";

function Navbar({ activeTab, setActiveTab }) {
  return (
    <nav className="navbar">
      <div className="nav-logo">
        <Clapperboard size={30} />
        <h2>Movie<span>Verse</span></h2>
      </div>

      <div className="nav-links">
        <button
          className={activeTab === "home" ? "active" : ""}
          onClick={() => setActiveTab("home")}
        >
          <Film size={18} />
          Home
        </button>

        <button
          className={activeTab === "favorites" ? "active" : ""}
          onClick={() => setActiveTab("favorites")}
        >
          <Heart size={18} />
          Favorites
        </button>
      </div>
    </nav>
  );
}

export default Navbar;