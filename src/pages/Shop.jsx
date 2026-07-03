import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { Star, RefreshCw, ShoppingCart, Info, Check, X } from "lucide-react";
import { useApp } from "../context/AppContext";
import "./Shop.css";

export default function Shop() {
  const { products, openBundleDrawer, updateBundleItem, activeBundleWorkspaceId, triggerToast } = useApp();
  const [searchParams] = useSearchParams();

  const [activeCategory, setActiveCategory] = useState("All");
  const [compareList, setCompareList] = useState([]); // list of product IDs to compare (max 2)
  const [viewProductDetails, setViewProductDetails] = useState(null); // product ID showing details modal

  // Categories list based on database
  const categories = ["All", "Keyboard", "Mouse", "Chair", "Monitor", "Audio", "Lighting", "Furniture", "Accessories"];

  useEffect(() => {
    // Check if category or product is pre-selected in URL
    const catParam = searchParams.get("category");
    if (catParam) {
      setActiveCategory(catParam);
    }
    
    const prodParam = searchParams.get("product");
    if (prodParam && products[prodParam]) {
      setViewProductDetails(prodParam);
    }
  }, [searchParams, products]);

  const filteredProducts = Object.values(products).filter((prod) => {
    if (activeCategory === "All") return true;
    return prod.category === activeCategory;
  });

  const handleAddToBundle = (productId) => {
    const activeWorkspaceId = activeBundleWorkspaceId || "featured-minimal-developer";
    updateBundleItem(activeWorkspaceId, productId, { isRemoved: false });
    openBundleDrawer(activeWorkspaceId);
    triggerToast(`Added ${products[productId].name} to your setup bundle!`, "success");
  };

  const toggleCompare = (productId) => {
    setCompareList((prev) => {
      if (prev.includes(productId)) {
        return prev.filter(id => id !== productId);
      }
      if (prev.length >= 2) {
        triggerToast("You can compare up to 2 items at a time. Remove one first.", "info");
        return prev;
      }
      return [...prev, productId];
    });
  };

  return (
    <div className="shop-page">
      <div className="page-header-row">
        <div className="page-header-title-block">
          <span className="page-subtitle">Product Directory</span>
          <h2 className="page-title">Shop Workspace Hardware</h2>
        </div>
      </div>

      {/* Comparison Drawer/Widget on top if items are selected */}
      {compareList.length > 0 && (
        <div className="compare-bar glass">
          <div className="compare-bar-header">
            <h4>Comparing Hardware ({compareList.length}/2)</h4>
            <button className="btn-text clear-comp-btn" onClick={() => setCompareList([])}>Clear</button>
          </div>
          
          <div className="compare-bar-content">
            {compareList.map((id) => {
              const prod = products[id];
              return (
                <div key={id} className="compare-item-pills">
                  <img src={prod.image} alt={prod.name} className="mini-comp-img" />
                  <span className="mini-comp-name">{prod.name}</span>
                  <button className="mini-comp-remove" onClick={() => toggleCompare(id)}>
                    <X size={12} />
                  </button>
                </div>
              );
            })}

            {compareList.length === 2 && (
              <button 
                className="btn btn-primary start-comp-btn"
                onClick={() => {
                  // Direct comparison trigger (opens detailed spec comparisons)
                  // Let's redirect to workspace detail with search parameter or just handle in-page modal.
                  // Since we have comparison rendering inside setup details, we can also link there,
                  // or show toast, or trigger comparison view. Let's redirect to setup details compare.
                  const prodA = products[compareList[0]];
                  // Find setup that contains this product, default to featured
                  navigate(`/setup/featured-minimal-developer?compare=${prodA.id}`);
                }}
              >
                <span>Compare Specs</span>
                <RefreshCw size={14} />
              </button>
            )}

            {compareList.length === 1 && (
              <span className="comp-prompt-hint">Select 1 more item to compare specifications</span>
            )}
          </div>
        </div>
      )}

      {/* Category Navigation Bar */}
      <div className="shop-categories-nav">
        {categories.map((cat) => (
          <button
            key={cat}
            className={`shop-cat-btn ${activeCategory === cat ? 'active' : ''}`}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grouped lists definitions */}
      {(() => {
        const trendingIds = ["mx-keys", "aeron", "screenbar-halo", "lg-4k-monitor"];
        const recentIds = ["keychron-k8", "steelcase-gesture", "shure-mv7", "mx-master-3s"];
        const frequentlyTogetherIds = ["audioengine-a2", "g-pro-mouse", "gmmk-pro", "cable-tray"];
        const popularBundleIds = ["grovemade-wood-stand", "leather-desk-pad", "wool-desk-pad", "desk-plant", "caldigit-dock"];

        const renderProductCard = (product) => {
          const isComparing = compareList.includes(product.id);
          return (
            <div key={product.id} className="shop-product-card">
              <div className="shop-product-img-wrapper" onClick={() => setViewProductDetails(product.id)}>
                <img src={product.image} alt={product.name} className="shop-product-img" />
              </div>

              <div className="shop-product-content">
                <span className="shop-product-cat">{product.category}</span>
                
                <h3 className="shop-product-name" onClick={() => setViewProductDetails(product.id)}>
                  {product.name}
                </h3>

                <div className="shop-product-rating">
                  <Star size={13} fill="#eab308" color="#eab308" />
                  <span className="score">{product.rating}</span>
                  <span className="count">({product.reviewsCount} reviews)</span>
                </div>

                <div className="shop-product-footer">
                  <span className="shop-product-price">${product.price.toFixed(2)}</span>
                  <span className="stock-indicator">In stock</span>
                </div>

                {/* Actions row */}
                <div className="shop-product-actions">
                  <button 
                    className="btn btn-primary shop-add-bundle"
                    onClick={() => handleAddToBundle(product.id)}
                  >
                    <ShoppingCart size={14} />
                    <span>Add to Bundle</span>
                  </button>

                  <button 
                    className={`btn btn-secondary shop-compare-btn ${isComparing ? 'active' : ''}`}
                    onClick={() => toggleCompare(product.id)}
                  >
                    <RefreshCw size={14} />
                    <span>{isComparing ? "Selected" : "Compare"}</span>
                  </button>
                </div>
              </div>
            </div>
          );
        };

        return activeCategory === "All" ? (
          <div className="shop-grouped-sections">
            <div className="shop-section">
              <h3 className="shop-sub-section-title">🔥 Trending Products</h3>
              <div className="shop-products-grid">
                {trendingIds.map(id => products[id]).filter(Boolean).map(renderProductCard)}
              </div>
            </div>
            
            <div className="shop-section-divider"></div>

            <div className="shop-section">
              <h3 className="shop-sub-section-title">📦 Recently Purchased</h3>
              <div className="shop-products-grid">
                {recentIds.map(id => products[id]).filter(Boolean).map(renderProductCard)}
              </div>
            </div>

            <div className="shop-section-divider"></div>

            <div className="shop-section">
              <h3 className="shop-sub-section-title">🔗 Frequently Used Together</h3>
              <div className="shop-products-grid">
                {frequentlyTogetherIds.map(id => products[id]).filter(Boolean).map(renderProductCard)}
              </div>
            </div>

            <div className="shop-section-divider"></div>

            <div className="shop-section">
              <h3 className="shop-sub-section-title">⭐ Popular Bundle Items</h3>
              <div className="shop-products-grid">
                {popularBundleIds.map(id => products[id]).filter(Boolean).map(renderProductCard)}
              </div>
            </div>
          </div>
        ) : (
          <div className="shop-products-grid">
            {filteredProducts.map(renderProductCard)}
          </div>
        );
      })()}

      {/* Product Detail Modal */}
      {viewProductDetails && (() => {
        const prod = products[viewProductDetails];
        return (
          <div className="modal-overlay" onClick={() => setViewProductDetails(null)}>
            <div className="product-details-modal glass" onClick={(e) => e.stopPropagation()}>
              <div className="modal-details-header">
                <h2>Product Overview</h2>
                <button className="btn-icon" onClick={() => setViewProductDetails(null)}>
                  <X size={16} />
                </button>
              </div>

              <div className="modal-details-body">
                <div className="modal-details-image-wrapper">
                  <img src={prod.image} alt={prod.name} className="modal-details-image" />
                </div>
                
                <div className="modal-details-info">
                  <span className="product-card-category">{prod.category}</span>
                  <h3>{prod.name}</h3>
                  
                  <div className="modal-details-rating">
                    <Star size={14} fill="#eab308" color="#eab308" />
                    <strong>{prod.rating}</strong>
                    <span>({prod.reviewsCount} verified reviews)</span>
                  </div>

                  <span className="modal-details-price">${prod.price.toFixed(2)}</span>
                  
                  <div className="modal-details-specs">
                    <h4>Technical Specs</h4>
                    <ul>
                      {Object.entries(prod.specs).map(([k, v]) => (
                        <li key={k}>
                          <strong>{k.charAt(0).toUpperCase() + k.slice(1)}:</strong> {v}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="modal-details-buttons">
                    <button 
                      className="btn btn-primary"
                      onClick={() => {
                        handleAddToBundle(prod.id);
                        setViewProductDetails(null);
                      }}
                    >
                      <ShoppingCart size={16} />
                      <span>Add to Active Setup Bundle</span>
                    </button>
                    <button 
                      className="btn btn-secondary"
                      onClick={() => {
                        toggleCompare(prod.id);
                        setViewProductDetails(null);
                      }}
                    >
                      <RefreshCw size={16} />
                      <span>{compareList.includes(prod.id) ? "Remove from Compare" : "Compare Product"}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
}
