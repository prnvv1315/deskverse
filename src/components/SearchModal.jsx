import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Search, Compass, ShoppingBag, User, X } from "lucide-react";
import { useApp } from "../context/AppContext";
import "./SearchModal.css";

export default function SearchModal() {
  const { isSearchOpen, setIsSearchOpen, workspaces, products } = useApp();
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [results, setResults] = useState({ setups: [], items: [], creatorsList: [] });
  const [selectedIndex, setSelectedIndex] = useState(0);
  
  const modalRef = useRef(null);
  const inputRef = useRef(null);

  // Bind shortcut key (Ctrl+K or Cmd+K)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setIsSearchOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [setIsSearchOpen]);

  // Focus input when modal opens
  useEffect(() => {
    if (isSearchOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
      setQuery("");
      setSelectedIndex(0);
    }
  }, [isSearchOpen]);

  // Click outside to close
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (modalRef.current && !modalRef.current.contains(e.target)) {
        setIsSearchOpen(false);
      }
    };
    if (isSearchOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isSearchOpen, setIsSearchOpen]);

  // Handle Search Query Filter
  useEffect(() => {
    if (!query.trim()) {
      setResults({ setups: [], items: [], creatorsList: [] });
      return;
    }

    const q = query.toLowerCase();

    // 1. Workspaces
    const setupsFiltered = workspaces.filter(
      (w) =>
        w.title.toLowerCase().includes(q) ||
        w.description.toLowerCase().includes(q) ||
        w.bestFor.some((tag) => tag.toLowerCase().includes(q))
    );

    // 2. Products
    const itemsFiltered = Object.values(products).filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
    );

    // 3. Creators (extract unique from workspaces & database)
    const creatorNames = new Set();
    const uniqueCreators = [];
    workspaces.forEach((w) => {
      if (!creatorNames.has(w.creator)) {
        creatorNames.add(w.creator);
        uniqueCreators.push({
          username: w.creator,
          name: w.creator.charAt(0).toUpperCase() + w.creator.slice(1)
        });
      }
    });
    const creatorsFiltered = uniqueCreators.filter((c) =>
      c.name.toLowerCase().includes(q) || c.username.toLowerCase().includes(q)
    );

    setResults({
      setups: setupsFiltered.slice(0, 4),
      items: itemsFiltered.slice(0, 4),
      creatorsList: creatorsFiltered.slice(0, 3)
    });
    setSelectedIndex(0);
  }, [query, workspaces, products]);

  // Keyboard navigation through flat items list
  const getFlatResultsList = () => {
    const list = [];
    results.setups.forEach((s) => list.push({ type: "setup", id: s.id, name: s.title }));
    results.items.forEach((p) => list.push({ type: "product", id: p.id, name: p.name }));
    results.creatorsList.forEach((c) => list.push({ type: "creator", id: c.username, name: c.name }));
    return list;
  };

  const handleKeyDown = (e) => {
    const flatList = getFlatResultsList();
    if (flatList.length === 0) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % flatList.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + flatList.length) % flatList.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      navigateToResult(flatList[selectedIndex]);
    }
  };

  const navigateToResult = (item) => {
    setIsSearchOpen(false);
    if (item.type === "setup") {
      navigate(`/setup/${item.id}`);
    } else if (item.type === "product") {
      navigate(`/shop?product=${item.id}`);
    } else if (item.type === "creator") {
      navigate(`/profile/${item.id}`);
    }
  };

  if (!isSearchOpen) return null;

  const flatList = getFlatResultsList();

  return (
    <div className="modal-overlay search-modal-overlay">
      <div className="search-modal-container glass" ref={modalRef} onKeyDown={handleKeyDown}>
        <div className="search-modal-header">
          <Search size={20} className="search-modal-icon" />
          <input
            type="text"
            placeholder="Search workspaces, products, creators..."
            className="search-modal-input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            ref={inputRef}
          />
          <button className="search-modal-close" onClick={() => setIsSearchOpen(false)}>
            <X size={18} />
          </button>
        </div>

        <div className="search-modal-body">
          {query === "" ? (
            <div className="search-suggestions-prompt">
              <span className="prompt-label">Try searching for:</span>
              <div className="prompt-pills">
                <span className="prompt-pill" onClick={() => setQuery("Minimal")}>Minimal</span>
                <span className="prompt-pill" onClick={() => setQuery("Coding")}>Coding</span>
                <span className="prompt-pill" onClick={() => setQuery("Keyboard")}>Keyboard</span>
                <span className="prompt-pill" onClick={() => setQuery("Aeron")}>Aeron</span>
              </div>
            </div>
          ) : flatList.length === 0 ? (
            <div className="search-no-results">
              No results found for "{query}"
            </div>
          ) : (
            <div className="search-results-list">
              {/* Setups Section */}
              {results.setups.length > 0 && (
                <div className="results-group">
                  <span className="group-title">Workspace Setups</span>
                  {results.setups.map((setup) => {
                    const flatIdx = flatList.findIndex((item) => item.id === setup.id && item.type === "setup");
                    return (
                      <div
                        key={setup.id}
                        className={`result-item ${flatIdx === selectedIndex ? "selected" : ""}`}
                        onClick={() => navigateToResult({ type: "setup", id: setup.id })}
                      >
                        <Compass size={16} className="item-icon" />
                        <span className="item-text">{setup.title}</span>
                        <span className="item-meta">Setup by @{setup.creator}</span>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Products Section */}
              {results.items.length > 0 && (
                <div className="results-group">
                  <span className="group-title">Products</span>
                  {results.items.map((product) => {
                    const flatIdx = flatList.findIndex((item) => item.id === product.id && item.type === "product");
                    return (
                      <div
                        key={product.id}
                        className={`result-item ${flatIdx === selectedIndex ? "selected" : ""}`}
                        onClick={() => navigateToResult({ type: "product", id: product.id })}
                      >
                        <ShoppingBag size={16} className="item-icon" />
                        <span className="item-text">{product.name}</span>
                        <span className="item-meta">${product.price} ({product.category})</span>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Creators Section */}
              {results.creatorsList.length > 0 && (
                <div className="results-group">
                  <span className="group-title">Creators</span>
                  {results.creatorsList.map((creator) => {
                    const flatIdx = flatList.findIndex((item) => item.id === creator.username && item.type === "creator");
                    return (
                      <div
                        key={creator.username}
                        className={`result-item ${flatIdx === selectedIndex ? "selected" : ""}`}
                        onClick={() => navigateToResult({ type: "creator", id: creator.username })}
                      >
                        <User size={16} className="item-icon" />
                        <span className="item-text">{creator.name}</span>
                        <span className="item-meta">@{creator.username}</span>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>

        <div className="search-modal-footer">
          <span className="footer-tip">↑↓ to navigate</span>
          <span className="footer-tip">↵ to select</span>
          <span className="footer-tip">esc to close</span>
        </div>
      </div>
    </div>
  );
}
