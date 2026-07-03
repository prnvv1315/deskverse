import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Upload, Sliders, CheckCircle, Eye, ArrowRight, Check, ListChecks } from "lucide-react";
import { useApp } from "../context/AppContext";
import "./UploadWorkspace.css";

export default function UploadWorkspace() {
  const { products, addWorkspace } = useApp();
  const navigate = useNavigate();

  // Form Fields State
  const [title, setTitle] = useState("My Cozy Coding Studio");
  const [description, setDescription] = useState("A warm wood setup optimized for late night coding sessions, complete with ergonomic chair, sound dampers, and mechanical board.");
  const [imageUrl, setImageUrl] = useState("https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=600&q=80");
  const [roomStyle, setRoomStyle] = useState("Cozy Wood");
  const [difficulty, setDifficulty] = useState("Medium");
  const [bestForText, setBestForText] = useState("Coding, Focus");
  const [selectedProductIds, setSelectedProductIds] = useState(["keychron-k8", "wool-desk-pad", "oak-desk-shelf"]);

  // Computed fields
  const bestForArray = bestForText.split(",").map(t => t.trim()).filter(Boolean);

  const handleToggleProduct = (productId) => {
    setSelectedProductIds((prev) => {
      if (prev.includes(productId)) {
        return prev.filter(id => id !== productId);
      }
      return [...prev, productId];
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim() || !description.trim() || !imageUrl.trim()) {
      return;
    }

    // Build the new workspace object matching the schema in mockData.js
    const newWorkspace = {
      id: `custom-setup-${Date.now()}`,
      title: title.trim(),
      creator: "alexchen", // mock as logged-in user
      image: imageUrl.trim(),
      description: description.trim(),
      roomStyle: roomStyle.trim(),
      difficulty: difficulty,
      bestFor: bestForArray.length > 0 ? bestForArray : ["Coding"],
      rating: 5.0,
      recreations: 0,
      bundleSavings: selectedProductIds.length * 10, // dummy savings calc
      estDelivery: "3-5 Business Days",
      likes: 1,
      saves: 0,
      bundleAvailable: selectedProductIds.length > 0,
      exactMatch: true,
      productsList: selectedProductIds.map(id => ({ id, isRequired: true })),
      story: `Built and shared by a DeskVerse community member. ${description.trim()}`,
      reviews: [],
      discussion: []
    };

    // Add to global state
    addWorkspace(newWorkspace);
    
    // Redirect immediately to discover feed
    navigate("/");
  };

  return (
    <div className="upload-page">
      <div className="page-header-row">
        <div className="page-header-title-block">
          <span className="page-subtitle">Share Inspiration</span>
          <h2 className="page-title">Publish Workspace Setup</h2>
        </div>
      </div>

      <div className="upload-layout-grid">
        {/* Left pane: Form */}
        <form className="upload-form-card glass" onSubmit={handleSubmit}>
          <div className="form-section">
            <h3 className="form-section-title">Setup Details</h3>
            
            <div className="form-group">
              <label htmlFor="title">Workspace Title</label>
              <input 
                id="title"
                type="text" 
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Minimalist Dark Mode Cabin"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="desc">Short Description (for feed card)</label>
              <textarea 
                id="desc"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Briefly describe the theme, goals and layout of your desk..."
                required
              ></textarea>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="roomStyle">Room Style</label>
                <input 
                  id="roomStyle"
                  type="text" 
                  value={roomStyle}
                  onChange={(e) => setRoomStyle(e.target.value)}
                  placeholder="e.g. Walnut Wood / Scandinavian"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="difficulty">Recreation Difficulty</label>
                <select 
                  id="difficulty"
                  value={difficulty} 
                  onChange={(e) => setDifficulty(e.target.value)}
                >
                  <option value="Easy">Easy</option>
                  <option value="Medium">Medium</option>
                  <option value="Hard">Hard</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="imageUrl">Setup Photo Image URL</label>
              <input 
                id="imageUrl"
                type="url" 
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                placeholder="Unsplash / Imgur URL..."
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="tags">Best For Tags (comma separated)</label>
              <input 
                id="tags"
                type="text" 
                value={bestForText}
                onChange={(e) => setBestForText(e.target.value)}
                placeholder="Coding, Focus, Gaming"
              />
            </div>
          </div>

          <div className="form-section">
            <div className="section-header-row">
              <h3 className="form-section-title">Products in this Workspace</h3>
              <span className="selected-count">
                <ListChecks size={14} />
                <span>{selectedProductIds.length} items checked</span>
              </span>
            </div>
            <p className="section-explain">Check the hardware products you have on your desk. This will link your setup to buyable item bundles.</p>

            <div className="product-checklist-container">
              {Object.values(products).map((prod) => {
                const isChecked = selectedProductIds.includes(prod.id);
                return (
                  <div 
                    key={prod.id} 
                    className={`checklist-item ${isChecked ? 'checked' : ''}`}
                    onClick={() => handleToggleProduct(prod.id)}
                  >
                    <div className={`checkbox-box ${isChecked ? 'active' : ''}`}>
                      {isChecked && <Check size={12} />}
                    </div>
                    <img src={prod.image} alt={prod.name} className="checklist-img" />
                    <div className="checklist-info">
                      <span className="checklist-name">{prod.name}</span>
                      <span className="checklist-cat">{prod.category} • ${prod.price}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <button type="submit" className="btn btn-primary publish-submit-btn">
            <CheckCircle size={16} />
            <span>Publish Setup Live</span>
          </button>
        </form>

        {/* Right pane: Sticky Live Preview */}
        <div className="preview-sticky-pane">
          <div className="preview-header">
            <Eye size={16} className="preview-header-icon" />
            <h3>Live Discover Card Preview</h3>
          </div>

          <div className="mock-card-wrapper">
            {/* Replicated WorkspaceCard layout exactly */}
            <div className="workspace-card">
              <div className="card-image-wrapper">
                <img src={imageUrl || "https://images.unsplash.com/photo-1585776245991-cf89dd7fc73a?auto=format&fit=crop&w=600&q=80"} alt={title} className="card-image" />
                <span className="badge-exact-match">Exact Match</span>
                
                <div className="card-hover-actions-dummy">
                  <div className="dummy-action-pill">Hover to Reveal Actions</div>
                </div>
              </div>

              <div className="card-content">
                <h3 className="card-title">{title || "Untitled Workspace"}</h3>

                <div className="card-creator-row">
                  <div className="creator-details">
                    <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=80&q=80" alt="Alex Chen" className="creator-avatar-mini" />
                    <span className="creator-name-mini">Alex Chen (You)</span>
                    <span className="verified-check-mini">✓</span>
                  </div>
                  
                  <div className="card-rating-mini">
                    <span>★ 5.0</span>
                  </div>
                </div>

                <div className="card-specs-grid">
                  <div className="spec-item">
                    <span className="spec-label">Price</span>
                    <span className="spec-value price">
                      ${selectedProductIds.reduce((sum, id) => sum + (products[id]?.price || 0), 0).toLocaleString()}
                    </span>
                  </div>
                  <div className="spec-item">
                    <span className="spec-label">Items</span>
                    <span className="spec-value">{selectedProductIds.length} Items</span>
                  </div>
                  <div className="spec-item">
                    <span className="spec-label">Style</span>
                    <span className="spec-value truncate">{roomStyle || "Minimal"}</span>
                  </div>
                  <div className="spec-item">
                    <span className="spec-label">Difficulty</span>
                    <span className="spec-value difficulty-tag" data-level={difficulty}>
                      {difficulty}
                    </span>
                  </div>
                </div>

                <div className="card-footer-row">
                  <span className="bundle-badge">✓ Bundle Available</span>
                  
                  <div className="social-stats">
                    <span className="stat-item">
                      <span>Likes 1</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="cro-info-tip glass">
            <h4>Conversion-Ready Upload</h4>
            <p>Linking exact products in your setup builds direct shopping links. This helps our community buy correct parts and boosts setup trust scores.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
