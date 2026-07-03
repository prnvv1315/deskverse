import React, { useState } from "react";
import { X, Trash2, ArrowRight, Info, Check, RefreshCw, AlertCircle } from "lucide-react";
import { useApp } from "../context/AppContext";
import "./ShopDrawer.css";

export default function ShopDrawer() {
  const { 
    drawerOpen, 
    setDrawerOpen, 
    activeBundleWorkspaceId, 
    workspaces, 
    products, 
    getBundleConfig, 
    updateBundleItem, 
    calculateBundlePricing,
    addBundleToCart
  } = useApp();

  const [activeSwapItemId, setActiveSwapItemId] = useState(null); // originalId currently showing swap dropdown

  if (!drawerOpen || !activeBundleWorkspaceId) return null;

  const workspace = workspaces.find(w => w.id === activeBundleWorkspaceId);
  if (!workspace) return null;

  const pricing = calculateBundlePricing(activeBundleWorkspaceId);
  const bundleConfig = getBundleConfig(activeBundleWorkspaceId);

  // Get original sum for CRO visual comparison
  const originalSum = pricing.items.reduce((sum, item) => sum + item.price, 0) + (pricing.discount || 0);

  const handleToggleRemove = (originalId, isRemoved) => {
    updateBundleItem(activeBundleWorkspaceId, originalId, { isRemoved: !isRemoved });
  };

  const handleSwapProduct = (originalId, selectedId) => {
    updateBundleItem(activeBundleWorkspaceId, originalId, { selectedId });
    setActiveSwapItemId(null);
  };

  return (
    <div className="drawer-overlay" onClick={() => setDrawerOpen(false)}>
      <div className="drawer-container glass" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header">
          <div className="drawer-header-title-block">
            <span className="drawer-subtitle">Shopping Setup Bundle</span>
            <h2 className="drawer-title">{workspace.title}</h2>
          </div>
          <button className="drawer-close-btn btn-icon" onClick={() => setDrawerOpen(false)}>
            <X size={20} />
          </button>
        </div>

        <div className="drawer-body">
          {/* Bundle Savings Callout for Conversion Optimization */}
          {pricing.itemCount >= 3 ? (
            <div className="bundle-savings-alert">
              <Check size={18} className="savings-alert-icon" />
              <div className="savings-alert-text">
                <strong>5% Bundle Discount Applied!</strong> You are saving <strong>${pricing.discount.toFixed(2)}</strong> compared to individual retail purchases.
              </div>
            </div>
          ) : (
            <div className="bundle-savings-alert warning">
              <AlertCircle size={18} className="savings-alert-icon" />
              <div className="savings-alert-text">
                Add at least 3 items to qualify for the <strong>5% Bundle Discount</strong>. (Currently {pricing.itemCount} items)
              </div>
            </div>
          )}

          {/* Complete Itemized List */}
          <div className="drawer-item-list">
            <h3 className="list-section-title">Setup Components ({pricing.itemCount} / {bundleConfig.length})</h3>
            
            {bundleConfig.map((itemConfig) => {
              const originalProduct = products[itemConfig.originalId];
              const selectedProduct = products[itemConfig.selectedId];
              if (!originalProduct || !selectedProduct) return null;

              const isAlternative = itemConfig.originalId !== itemConfig.selectedId;
              const hasAlternatives = originalProduct.alternatives && originalProduct.alternatives.length > 0;

              return (
                <div 
                  key={itemConfig.originalId} 
                  className={`drawer-product-card ${itemConfig.isRemoved ? 'removed' : ''}`}
                >
                  <div className="product-card-top-row">
                    {/* Checkbox inclusion */}
                    <div 
                      className={`product-include-checkbox ${!itemConfig.isRemoved ? 'checked' : ''}`}
                      onClick={() => handleToggleRemove(itemConfig.originalId, itemConfig.isRemoved)}
                    >
                      {!itemConfig.isRemoved && <Check size={12} />}
                    </div>

                    <div className="product-card-img-wrapper">
                      <img src={selectedProduct.image} alt={selectedProduct.name} className="product-card-img" />
                    </div>

                    <div className="product-card-info">
                      <div className="product-card-header-line">
                        <span className="product-card-category">{selectedProduct.category}</span>
                        {/* Exact match badge */}
                        {!isAlternative ? (
                          <span className="match-badge exact">Exact Match</span>
                        ) : (
                          <span className="match-badge alt">Alternative</span>
                        )}
                      </div>
                      
                      <h4 className="product-card-name">{selectedProduct.name}</h4>
                      
                      <div className="product-card-meta">
                        <span className="product-card-price">${selectedProduct.price.toFixed(2)}</span>
                        <span className="product-card-availability">In Stock</span>
                      </div>
                    </div>
                  </div>

                  {/* Actions Drawer Bar */}
                  {!itemConfig.isRemoved && (
                    <div className="product-card-actions-row">
                      {hasAlternatives && (
                        <div className="swap-dropdown-container">
                          <button 
                            className="btn-action-drawer swap-btn"
                            onClick={() => setActiveSwapItemId(activeSwapItemId === itemConfig.originalId ? null : itemConfig.originalId)}
                          >
                            <RefreshCw size={12} />
                            <span>{isAlternative ? "View Original" : "Compare Alternatives"}</span>
                          </button>

                          {activeSwapItemId === itemConfig.originalId && (
                            <div className="swap-dropdown-list glass">
                              <span className="dropdown-title">Choose Alternative:</span>
                              
                              {/* Option 1: Original Product */}
                              {isAlternative && (
                                <div 
                                  className="swap-option"
                                  onClick={() => handleSwapProduct(itemConfig.originalId, itemConfig.originalId)}
                                >
                                  <div className="swap-option-text">
                                    <span className="swap-option-name">{originalProduct.name} (Original)</span>
                                    <span className="swap-option-price">${originalProduct.price.toFixed(2)}</span>
                                  </div>
                                  <Check size={14} className="swap-option-check-icon" style={{ opacity: 0 }} />
                                </div>
                              )}

                              {/* Option 2+: Alternative Products */}
                              {originalProduct.alternatives.map((altId) => {
                                const altProduct = products[altId];
                                if (!altProduct) return null;
                                return (
                                  <div 
                                    key={altId}
                                    className={`swap-option ${itemConfig.selectedId === altId ? 'active' : ''}`}
                                    onClick={() => handleSwapProduct(itemConfig.originalId, altId)}
                                  >
                                    <div className="swap-option-text">
                                      <span className="swap-option-name">{altProduct.name}</span>
                                      <span className="swap-option-price">${altProduct.price.toFixed(2)}</span>
                                    </div>
                                    {itemConfig.selectedId === altId && <Check size={14} className="swap-option-check-icon" />}
                                  </div>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      )}
                      
                      <button 
                        className="btn-action-drawer remove-btn"
                        onClick={() => handleToggleRemove(itemConfig.originalId, false)}
                      >
                        <Trash2 size={12} />
                        <span>Remove</span>
                      </button>
                    </div>
                  )}

                  {/* Re-add button if removed */}
                  {itemConfig.isRemoved && (
                    <div className="product-card-removed-cover">
                      <span className="removed-label">Item Excluded</span>
                      <button 
                        className="btn-action-drawer add-back-btn"
                        onClick={() => handleToggleRemove(itemConfig.originalId, true)}
                      >
                        Add Back
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Pricing Summary & CRO CTAs */}
        <div className="drawer-footer">
          <div className="pricing-summary-block">
            <div className="summary-row">
              <span className="summary-label">Items Subtotal</span>
              <span className="summary-val">${pricing.subtotal.toFixed(2)}</span>
            </div>
            
            {pricing.discount > 0 && (
              <div className="summary-row savings">
                <span className="summary-label">Bundle Savings (5% Off)</span>
                <span className="summary-val">-${pricing.discount.toFixed(2)}</span>
              </div>
            )}

            <div className="summary-row divider"></div>
            
            <div className="summary-row total">
              <div className="total-label-wrapper">
                <span className="total-label">Bundle Price</span>
                {pricing.discount > 0 && (
                  <span className="strike-price">${originalSum.toFixed(2)}</span>
                )}
              </div>
              <span className="total-val">${pricing.total.toFixed(2)}</span>
            </div>
          </div>

          <button 
            className="btn btn-primary buy-bundle-btn"
            onClick={() => addBundleToCart(activeBundleWorkspaceId)}
          >
            <span>Add Setup to Cart</span>
            <ArrowRight size={18} />
          </button>

          <span className="checkout-badge-prompt">
            <Info size={12} />
            <span>Includes 1-Year Warranty & Free Support</span>
          </span>
        </div>
      </div>
    </div>
  );
}
