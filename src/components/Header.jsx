import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Search, ChevronDown, Bell, CloudLightning, Plus, User } from "lucide-react";
import { useApp } from "../context/AppContext";
import "./Header.css";

export default function Header() {
  const { setIsSearchOpen, cart } = useApp();
  const navigate = useNavigate();
  const [showCategories, setShowCategories] = useState(false);

  const categories = [
    "Coding Setups",
    "Gaming Battlestations",
    "Minimalist Spaces",
    "Cozy Corners",
    "Standing Desks",
    "Ergonomic Gear"
  ];

  return (
    <header className="app-header">
      <div className="header-left">
        <Link to="/" className="logo-container">
          <span className="logo-badge">D</span>
          <span className="logo-text">DeskVerse</span>
        </Link>
      </div>

      <div className="header-center">
        <div className="search-bar-wrapper" onClick={() => setIsSearchOpen(true)}>
          <Search className="search-icon" size={18} />
          <span className="search-placeholder">Search setups, products or creators...</span>
          <span className="search-shortcut">Ctrl+K</span>
        </div>

        <div className="categories-dropdown-container">
          <button 
            className="categories-btn" 
            onClick={() => setShowCategories(!showCategories)}
            aria-expanded={showCategories}
          >
            <span>Categories</span>
            <ChevronDown size={16} />
          </button>
          
          {showCategories && (
            <div className="categories-dropdown glass">
              {categories.map((cat, i) => (
                <div 
                  key={i} 
                  className="category-item"
                  onClick={() => {
                    setShowCategories(false);
                    navigate("/?category=" + encodeURIComponent(cat));
                  }}
                >
                  {cat}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="header-right">
        <Link to="/upload" className="btn btn-primary upload-cta">
          <Plus size={16} />
          <span>Upload Workspace</span>
        </Link>

        <Link to="/bundle" className="cart-badge-btn btn-icon" title="View Bundle Cart">
          <CloudLightning size={20} />
          {cart.length > 0 && <span className="cart-badge-count">{cart.length}</span>}
        </Link>

        <button className="notification-btn btn-icon">
          <Bell size={20} />
          <span className="notification-badge">2</span>
        </button>

        <Link to="/profile/alexchen" className="avatar-btn">
          <img 
            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=80&q=80" 
            alt="User profile" 
            className="user-avatar"
          />
        </Link>
      </div>
    </header>
  );
}
