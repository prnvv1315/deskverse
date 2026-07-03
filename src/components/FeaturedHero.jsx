import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Bookmark, Info, ChevronLeft, ChevronRight } from "lucide-react";
import { useApp } from "../context/AppContext";
import "./FeaturedHero.css";

export default function FeaturedHero() {
  const { 
    workspaces, 
    savedWorkspaces, 
    toggleSaveWorkspace, 
    openBundleDrawer,
    calculateBundlePricing
  } = useApp();
  const navigate = useNavigate();
  
  // Show featured workspaces in a sliding carousel. 
  // Let's filter workspaces that are marked or just use the first 3 for sliding.
  const featuredSetups = workspaces.slice(0, 3);
  const [activeIndex, setActiveIndex] = useState(0);

  const activeSetup = featuredSetups[activeIndex];
  if (!activeSetup) return null;

  const isSaved = savedWorkspaces.includes(activeSetup.id);
  const pricing = calculateBundlePricing(activeSetup.id);

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % featuredSetups.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + featuredSetups.length) % featuredSetups.length);
  };

  const handleShopSetup = (e) => {
    e.stopPropagation();
    openBundleDrawer(activeSetup.id);
  };

  const handleToggleSave = (e) => {
    e.stopPropagation();
    toggleSaveWorkspace(activeSetup.id);
  };

  return (
    <section className="featured-hero-container">
      {/* Background slide image */}
      <div className="hero-slide-image-wrapper">
        <img 
          src={activeSetup.image} 
          alt={activeSetup.title} 
          className="hero-slide-image" 
        />
        <div className="hero-dark-overlay"></div>
      </div>

      {/* Floating Carousel Arrows */}
      <button className="carousel-arrow left" onClick={handlePrev} aria-label="Previous setup">
        <ChevronLeft size={20} />
      </button>
      <button className="carousel-arrow right" onClick={handleNext} aria-label="Next setup">
        <ChevronRight size={20} />
      </button>

      {/* Content overlay */}
      <div className="hero-content-overlay">
        <span className="featured-tag">Featured Setup</span>
        
        <h2 className="hero-title" onClick={() => navigate(`/setup/${activeSetup.id}`)}>
          {activeSetup.title}
        </h2>
        
        <div className="hero-creator-row">
          <img 
            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=50&q=80" 
            alt={activeSetup.creator} 
            className="hero-creator-avatar" 
          />
          <span className="hero-creator-name">by {activeSetup.creator}</span>
          <span className="hero-creator-verified">✓</span>
        </div>

        <p className="hero-description">{activeSetup.description}</p>

        {/* Action CTAs */}
        <div className="hero-actions-row">
          <button className="btn btn-primary hero-shop-cta" onClick={handleShopSetup}>
            <span>Shop This Setup</span>
            <ArrowRight size={18} />
          </button>
          
          <button className="hero-action-text-btn" onClick={() => navigate(`/setup/${activeSetup.id}`)}>
            <Info size={16} />
            <span>View Details</span>
          </button>
          
          <button 
            className={`hero-action-text-btn ${isSaved ? 'saved' : ''}`} 
            onClick={handleToggleSave}
          >
            <Bookmark size={16} fill={isSaved ? "currentColor" : "none"} />
            <span>{isSaved ? "Saved Setup" : "Save Setup"}</span>
          </button>
        </div>

        {/* Info panel grid overlay at the bottom */}
        <div className="hero-info-grid glass">
          <div className="hero-info-item">
            <span className="hero-info-val">${pricing.total.toLocaleString()}</span>
            <span className="hero-info-lbl">Total Price</span>
          </div>
          <div className="hero-info-item">
            <span className="hero-info-val">{pricing.itemCount}</span>
            <span className="hero-info-lbl">Items</span>
          </div>
          <div className="hero-info-item">
            <span className="hero-info-val">{activeSetup.roomStyle}</span>
            <span className="hero-info-lbl">Room Style</span>
          </div>
          <div className="hero-info-item for-tags">
            <div className="best-for-tags-container">
              {activeSetup.bestFor.slice(0, 2).map((tag, idx) => (
                <span key={idx} className="best-for-badge">{tag}</span>
              ))}
            </div>
            <span className="hero-info-lbl">Best For</span>
          </div>
        </div>

        {/* Slide pagination dots */}
        <div className="carousel-dots">
          {featuredSetups.map((_, idx) => (
            <span 
              key={idx} 
              className={`carousel-dot ${idx === activeIndex ? 'active' : ''}`}
              onClick={() => setActiveIndex(idx)}
            ></span>
          ))}
        </div>
      </div>
    </section>
  );
}
