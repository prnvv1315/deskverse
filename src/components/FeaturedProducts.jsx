import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { ShoppingCart, RefreshCw, Star, ArrowRight } from "lucide-react";
import { useApp } from "../context/AppContext";
import "./FeaturedProducts.css";

export default function FeaturedProducts() {
  const { products, openBundleDrawer, activeBundleWorkspaceId, updateBundleItem, triggerToast } = useApp();
  const navigate = useNavigate();

  // Select key products to display in the sidebar
  const featuredProductIds = ["mx-keys", "aeron", "screenbar-halo", "lg-4k-monitor", "elgato-wave3"];
  const displayProducts = featuredProductIds.map(id => products[id]).filter(Boolean);

  const handleAddToBundle = (productId) => {
    // If there is an active bundle open in drawer, add it (or re-enable it if it was removed)
    const activeWorkspaceId = activeBundleWorkspaceId || "featured-minimal-developer";
    
    // Add to config or open drawer
    updateBundleItem(activeWorkspaceId, productId, { isRemoved: false });
    openBundleDrawer(activeWorkspaceId);
    triggerToast(`Added ${products[productId].name} to your setup bundle!`, "success");
  };

  const handleCompare = (productId) => {
    const product = products[productId];
    if (product && product.alternatives && product.alternatives.length > 0) {
      // Navigate to setup detail page or show comparison on shop page. Let's direct to the shop comparison section or setup details
      navigate(`/setup/featured-minimal-developer?compare=${productId}`);
      triggerToast(`Comparing ${product.name} with alternatives`, "info");
    } else {
      triggerToast(`No alternatives available for ${product.name}`, "info");
    }
  };

  return (
    <aside className="right-sidebar">
      <div className="sidebar-header-row">
        <h3 className="sidebar-title">Today's Featured Products</h3>
        <Link to="/shop" className="view-all-link">View all</Link>
      </div>

      <div className="products-list-sidebar">
        {displayProducts.map((product) => (
          <div key={product.id} className="product-card-sidebar">
            <div className="product-image-sidebar-wrapper">
              <img 
                src={product.image} 
                alt={product.name} 
                className="product-image-sidebar" 
              />
            </div>
            
            <div className="product-details-sidebar">
              <span className="product-category-sidebar">{product.category}</span>
              <h4 className="product-name-sidebar" onClick={() => navigate(`/shop?product=${product.id}`)}>
                {product.name}
              </h4>
              
              <div className="product-meta-sidebar">
                <span className="product-price-sidebar">${product.price.toFixed(2)}</span>
                <div className="product-rating-sidebar">
                  <Star size={12} fill="#eab308" color="#eab308" />
                  <span>{product.rating}</span>
                </div>
              </div>

              {/* Quick action buttons revealed on hover/focus */}
              <div className="product-actions-sidebar">
                <button 
                  className="product-action-btn add-btn"
                  onClick={() => handleAddToBundle(product.id)}
                  title="Add to active bundle"
                >
                  <ShoppingCart size={13} />
                  <span>Add to Bundle</span>
                </button>
                <button 
                  className="product-action-btn compare-btn"
                  onClick={() => handleCompare(product.id)}
                  title="Compare with alternatives"
                >
                  <RefreshCw size={13} />
                  <span>Compare</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Build your dream setup card */}
      <div className="build-dream-setup-card">
        <div className="build-card-content">
          <h4 className="build-card-title">Build your dream setup</h4>
          <p className="build-card-desc">Shop complete setups or pick individual items that fit your style.</p>
          <button className="btn btn-primary explore-shop-btn" onClick={() => navigate("/shop")}>
            Explore Shop
          </button>
        </div>
        <div className="build-card-media">
          <img 
            src="https://images.unsplash.com/photo-1547119957-637f8679db1e?auto=format&fit=crop&w=250&q=80" 
            alt="Dream Desk illustration" 
            className="build-card-img"
          />
        </div>
      </div>
    </aside>
  );
}
