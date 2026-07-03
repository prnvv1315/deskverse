import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Star, CheckCircle, ArrowLeft, Users, CreditCard, Sparkles, Heart } from "lucide-react";
import { useApp } from "../context/AppContext";
import { creators } from "../data/mockData";
import WorkspaceCard from "../components/WorkspaceCard";
import "./CreatorProfile.css";

export default function CreatorProfile() {
  const { creator: username } = useParams();
  const navigate = useNavigate();
  const { workspaces, followedCreators, toggleFollowCreator } = useApp();

  // Find creator details
  const creatorData = creators.find(c => c.username === username) || {
    username: username || "anonymous",
    name: (username || "Anonymous").split(/(?=[A-Z])|[-_]/).map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" "),
    verified: false,
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80",
    bio: "Workspace enthusiast showcasing creative setups and beautiful gear layouts.",
    followers: "1.2K",
    rating: 4.5,
    avgSetupCost: "$1,850",
    mostSavedSetup: "My Custom Workstation",
    style: "Minimalist",
    setupsCount: 1
  };

  const isFollowing = followedCreators.includes(creatorData.username);

  // Filter setups by this creator
  const creatorSetups = workspaces.filter(w => w.creator === creatorData.username);

  return (
    <div className="creator-profile-page">
      {/* Navigation header */}
      <div className="profile-nav-row">
        <button className="btn btn-secondary back-btn" onClick={() => navigate(-1)}>
          <ArrowLeft size={16} />
          <span>Back</span>
        </button>
      </div>

      {/* Creator Profile Header */}
      <div className="profile-hero-card glass">
        <div className="profile-header-top">
          <div className="profile-avatar-wrapper">
            <img src={creatorData.avatar} alt={creatorData.name} className="profile-avatar-img" />
            <span className="profile-status-dot"></span>
          </div>

          <div className="profile-meta-info">
            <div className="profile-name-row">
              <h2 className="profile-display-name">{creatorData.name}</h2>
              {creatorData.verified && <CheckCircle size={18} fill="var(--accent)" color="#ffffff" className="verified-badge-profile" />}
            </div>
            <span className="profile-handle">@{creatorData.username}</span>
            <p className="profile-bio-text">{creatorData.bio}</p>
          </div>

          <div className="profile-action-wrapper">
            <button 
              className={`btn follow-profile-btn ${isFollowing ? 'btn-secondary' : 'btn-primary'}`}
              onClick={() => toggleFollowCreator(creatorData.username)}
            >
              {isFollowing ? "Following" : "Follow Creator"}
            </button>
          </div>
        </div>

        {/* Dynamic Stats Row */}
        <div className="profile-stats-dashboard">
          <div className="stat-card">
            <div className="stat-icon-wrapper red">
              <Users size={18} />
            </div>
            <div className="stat-details">
              <span className="stat-num">{creatorData.followers}</span>
              <span className="stat-lbl">Followers</span>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon-wrapper green">
              <CreditCard size={18} />
            </div>
            <div className="stat-details">
              <span className="stat-num">{creatorData.avgSetupCost}</span>
              <span className="stat-lbl">Avg Setup Cost</span>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon-wrapper yellow">
              <Star size={18} />
            </div>
            <div className="stat-details">
              <span className="stat-num">★ {creatorData.rating}</span>
              <span className="stat-lbl">Creator Rating</span>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon-wrapper blue">
              <Sparkles size={18} />
            </div>
            <div className="stat-details">
              <span className="stat-num truncate-stat" title={creatorData.style}>{creatorData.style}</span>
              <span className="stat-lbl">Workspace Style</span>
            </div>
          </div>
        </div>

        {/* Highlighting creator's top achievements */}
        <div className="creator-highlight-bar">
          <span className="highlight-pill">
            <strong>Most Saved Workspace:</strong> {creatorData.mostSavedSetup || "N/A"}
          </span>
        </div>
      </div>

      {/* Setups section title */}
      <div className="creator-feed-header">
        <h3 className="feed-section-title">Published Workspace Setups ({creatorSetups.length})</h3>
      </div>

      {/* Published Setups Feed */}
      {creatorSetups.length === 0 ? (
        <div className="no-setups-prompt glass">
          <h4>No setups published yet</h4>
          <p>Check back later or follow this creator to stay updated on new designs.</p>
        </div>
      ) : (
        <div className="setups-feed-layout grid">
          {creatorSetups.map((setup) => (
            <WorkspaceCard key={setup.id} setup={setup} />
          ))}
        </div>
      )}
    </div>
  );
}
