import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { Heart, Bookmark, ShoppingBag, Eye, Star, MessageSquare } from "lucide-react";
import { useApp } from "../context/AppContext";
import { creators } from "../data/mockData";
import "./WorkspaceCard.css";

export default function WorkspaceCard({ setup }) {
  const { 
    savedWorkspaces, 
    toggleSaveWorkspace, 
    openBundleDrawer, 
    calculateBundlePricing 
  } = useApp();
  const navigate = useNavigate();

  const isSaved = savedWorkspaces.includes(setup.id);
  const pricing = calculateBundlePricing(setup.id);
  
  // Find creator details
  const creatorData = creators.find(c => c.username === setup.creator) || { name: setup.creator, avatar: "", verified: false };

  const handleQuickShop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    openBundleDrawer(setup.id);
  };

  const handleSave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleSaveWorkspace(setup.id);
  };

  const handleCardClick = () => {
    navigate(`/setup/${setup.id}`);
  };

  // Set comments count to match mockup exactly
  const commentsCount = 
    setup.id === "featured-minimal-developer" ? 64 :
    setup.id === "minimal-coding-setup" ? 64 :
    setup.id === "gaming-battlestation" ? 128 :
    setup.id === "clean-productive" ? 42 :
    setup.id === "warm-work-corner" ? 38 : 24;

  // Let's get mock description
  const description = 
    setup.id === "featured-minimal-developer" ? "A clean, functional, and deeply focused workstation built for developers." :
    setup.id === "minimal-coding-setup" ? "Clean, warm and comfortable coding setup for productivity." :
    setup.id === "gaming-battlestation" ? "Performance meets aesthetics. Built for long streaming sessions." :
    setup.id === "clean-productive" ? "Simple, clutter-free workspace for maximum coding clarity." :
    setup.id === "warm-work-corner" ? "Cozy and comfortable workspace with a warm ambient vibe." : setup.description;

  // Format likes (e.g. 1200 -> 1.2K)
  const formatLikes = (num) => {
    return num >= 1000 ? `${(num / 1000).toFixed(1)}K` : num;
  };

  return (
    <div className="workspace-card" onClick={handleCardClick}>
      <div className="card-image-wrapper">
        <img src={setup.image} alt={setup.title} className="card-image" loading="lazy" />
        
        {/* Popular badge */}
        {setup.id === "minimal-coding-setup" && (
          <span className="badge-popular">Popular</span>
        )}

        {/* Options button overlay */}
        <button className="card-options-btn" onClick={(e) => { e.preventDefault(); e.stopPropagation(); }} aria-label="Options">
          <span>•••</span>
        </button>

        {/* Hover action overlay */}
        <div className="card-hover-actions">
          <button 
            className="action-btn preview"
            onClick={(e) => { e.preventDefault(); e.stopPropagation(); navigate(`/setup/${setup.id}`); }}
            title="Quick Preview"
          >
            <Eye size={16} />
            <span>Preview</span>
          </button>
          
          <button 
            className="action-btn shop"
            onClick={handleQuickShop}
            title="Quick Shop Setup"
          >
            <ShoppingBag size={16} />
            <span>Quick Shop</span>
          </button>

          <button 
            className={`action-btn save ${isSaved ? 'active' : ''}`}
            onClick={handleSave}
            title={isSaved ? "Saved" : "Save Setup"}
          >
            <Bookmark size={16} fill={isSaved ? "currentColor" : "none"} />
            <span>{isSaved ? "Saved" : "Save"}</span>
          </button>
        </div>
      </div>

      <div className="card-content">
        <div className="card-header-row">
          <h3 className="card-title">{setup.title}</h3>
        </div>

        <div className="card-creator-row">
          <div className="creator-details">
            <img src={creatorData.avatar} alt={creatorData.name} className="creator-avatar-mini" />
            <span className="creator-name-mini">{creatorData.name}</span>
            {creatorData.verified && <span className="verified-check-mini">✓</span>}
          </div>
          
          <div className="card-rating-mini">
            <Star size={12} fill="#eab308" color="#eab308" />
            <span>{setup.rating}</span>
          </div>
        </div>

        {/* Short description snippet */}
        <p className="card-description-snippet">{description}</p>

        {/* Specs row horizontal - mockup style */}
        <div className="card-specs-line">
          <span className="spec-price">${pricing.total.toLocaleString()}</span>
          <span className="spec-items">{pricing.itemCount} items</span>
          <span className="spec-style">{setup.roomStyle}</span>
        </div>

        {/* Card Footer row - mockup style */}
        <div className="card-footer-row-mockup">
          <div className="social-stats-mockup">
            <button className="social-stat-btn" onClick={(e) => { e.preventDefault(); e.stopPropagation(); }} title="Like">
              <Heart size={15} className="stat-icon-mockup heart" />
              <span>{formatLikes(setup.likes)}</span>
            </button>
            <button className="social-stat-btn" onClick={(e) => { e.preventDefault(); e.stopPropagation(); }} title="Comments">
              <MessageSquare size={15} className="stat-icon-mockup comment" />
              <span>{commentsCount}</span>
            </button>
            <button className={`social-stat-btn bookmark-toggle-btn ${isSaved ? 'active' : ''}`} onClick={handleSave} title={isSaved ? "Remove Save" : "Save Setup"}>
              <Bookmark size={15} fill={isSaved ? "currentColor" : "none"} className="stat-icon-mockup bookmark" />
            </button>
          </div>

          <button 
            className="quick-shop-circle-btn"
            onClick={handleQuickShop}
            title="Quick Shop Setup"
          >
            <ShoppingBag size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}
