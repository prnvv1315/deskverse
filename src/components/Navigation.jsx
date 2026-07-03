import React from "react";
import { NavLink } from "react-router-dom";
import { 
  Home, 
  Flame, 
  Folder, 
  ShoppingBag, 
  Bookmark, 
  Users, 
  Play,
  ArrowRight
} from "lucide-react";
import { useApp } from "../context/AppContext";
import { creators } from "../data/mockData";
import "./Navigation.css";

export default function Navigation() {
  const { followedCreators } = useApp();

  // Get creators details that user is following, if none default to Alex and Sarah for visuals
  const displayCreators = creators.slice(0, 5);

  return (
    <aside className="left-sidebar">
      <nav className="nav-links">
        <NavLink 
          to="/" 
          className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
        >
          <Home size={20} />
          <span>Discover</span>
        </NavLink>

        <NavLink 
          to="/trending" 
          className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
        >
          <Flame size={20} />
          <span>Trending</span>
        </NavLink>

        <NavLink 
          to="/collections" 
          className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
        >
          <Folder size={20} />
          <span>Collections</span>
        </NavLink>

        <NavLink 
          to="/shop" 
          className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
        >
          <ShoppingBag size={20} />
          <span>Shop</span>
        </NavLink>

        <NavLink 
          to="/saved" 
          className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
        >
          <Bookmark size={20} />
          <span>Saved</span>
        </NavLink>

        <NavLink 
          to="/following" 
          className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
        >
          <Users size={20} />
          <span>Following</span>
        </NavLink>
      </nav>

      <div className="creators-section">
        <div className="creators-header">
          <span className="creators-title">Following Creators</span>
          <NavLink to="/following" className="view-all-link">View all</NavLink>
        </div>
        
        <div className="creators-list">
          {displayCreators.map((creator) => (
            <NavLink 
              key={creator.username} 
              to={`/profile/${creator.username}`} 
              className="creator-item-nav"
            >
              <div className="creator-avatar-nav-wrapper">
                <img src={creator.avatar} alt={creator.name} className="creator-avatar-nav" />
                <span className="creator-status-online"></span>
              </div>
              <div className="creator-info-nav">
                <div className="creator-name-nav-row">
                  <span className="creator-name-nav">{creator.name}</span>
                  {creator.verified && <span className="verified-badge-nav">✓</span>}
                </div>
                <span className="creator-followers-nav">{creator.followers} followers</span>
              </div>
            </NavLink>
          ))}
        </div>
      </div>

      <div className="cta-box glass">
        <h4 className="cta-box-title">Create. Share. Inspire.</h4>
        <p className="cta-box-desc">Showcase your workspace and inspire creators around the world.</p>
        <NavLink to="/upload" className="cta-box-link-button">
          <span className="play-icon-wrapper"><Play size={10} fill="currentColor" /></span>
          <span>Learn how it works</span>
        </NavLink>
      </div>
    </aside>
  );
}
