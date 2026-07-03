import React from "react";
import { Link } from "react-router-dom";
import { Layers, ArrowRight, Star } from "lucide-react";
import { useApp } from "../context/AppContext";
import "./Collections.css";

export default function Collections() {
  const { workspaces } = useApp();

  const curatedCollections = [
    {
      id: "under-1000",
      title: "Under $1000",
      desc: "Budget-friendly workspace bundles that prioritize value and functionality without compromising on style.",
      count: 2,
      rating: 4.8,
      image: "https://images.unsplash.com/photo-1547082299-de196ea013d6?auto=format&fit=crop&w=400&q=80",
      setups: ["clean-productive", "minimal-coding-setup"]
    },
    {
      id: "dual-monitor",
      title: "Dual Monitor",
      desc: "High-productivity configurations with multiple screen displays, screen light bars, and modular arms.",
      count: 2,
      rating: 4.9,
      image: "https://images.unsplash.com/photo-1585776245991-cf89dd7fc73a?auto=format&fit=crop&w=400&q=80",
      setups: ["featured-minimal-developer", "gaming-battlestation"]
    },
    {
      id: "minimal",
      title: "Minimal",
      desc: "Clutter-free setups focusing on Scandinavian style, neutral leather pads, and clean hidden cables.",
      count: 3,
      rating: 4.9,
      image: "https://images.unsplash.com/photo-1505797149-43b0069ec26b?auto=format&fit=crop&w=400&q=80",
      setups: ["featured-minimal-developer", "minimal-coding-setup", "clean-productive"]
    },
    {
      id: "ergonomic",
      title: "Ergonomic",
      desc: "Ergonomic configurations designed for health, lumbar support, and adjustable standing heights.",
      count: 2,
      rating: 4.8,
      image: "https://images.unsplash.com/photo-1580481072645-022f9a6dbf27?auto=format&fit=crop&w=400&q=80",
      setups: ["featured-minimal-developer", "minimal-coding-setup"]
    },
    {
      id: "remote-work",
      title: "Remote Work",
      desc: "Curated office setups optimized for remote engineers, video conferencing, and long-session typing comfort.",
      count: 3,
      rating: 4.7,
      image: "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=400&q=80",
      setups: ["featured-minimal-developer", "clean-productive", "warm-work-corner"]
    },
    {
      id: "small-apartment",
      title: "Small Apartment",
      desc: "Compact setups utilizing vertical desk organizers, oak stands, and cozy corner spaces.",
      count: 1,
      rating: 4.6,
      image: "https://images.unsplash.com/photo-1600132806370-bf17e65e942f?auto=format&fit=crop&w=400&q=80",
      setups: ["warm-work-corner"]
    }
  ];

  return (
    <div className="collections-page">
      <div className="page-header-row">
        <div className="page-header-title-block">
          <span className="page-subtitle">Curated Inspiration</span>
          <h2 className="page-title">Workspace Collections</h2>
        </div>
      </div>

      <div className="collections-grid">
        {curatedCollections.map((col) => (
          <div key={col.id} className="collection-card">
            <div className="collection-card-img-wrapper">
              <img src={col.image} alt={col.title} className="collection-card-img" />
              <div className="collection-card-overlay">
                <span className="collection-card-badge">
                  <Layers size={12} />
                  <span>{col.count} setups</span>
                </span>
              </div>
            </div>

            <div className="collection-card-content">
              <div className="collection-card-header">
                <h3 className="collection-card-title">{col.title}</h3>
                <div className="collection-card-rating">
                  <Star size={14} fill="#eab308" color="#eab308" />
                  <span>{col.rating}</span>
                </div>
              </div>

              <p className="collection-card-desc">{col.desc}</p>

              <div className="collection-card-footer">
                <div className="collection-card-previews">
                  {col.setups.map((wsId) => {
                    const ws = workspaces.find(w => w.id === wsId);
                    if (!ws) return null;
                    return (
                      <img 
                        key={wsId} 
                        src={ws.image} 
                        alt={ws.title} 
                        className="collection-avatar-preview" 
                        title={ws.title}
                      />
                    );
                  })}
                </div>

                <Link 
                  to={`/?category=${encodeURIComponent(col.title)}`} 
                  className="btn btn-secondary view-col-btn"
                >
                  <span>Explore Setups</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
