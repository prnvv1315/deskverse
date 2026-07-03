import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Trash2, ArrowRight, ShieldCheck, Truck, Percent, Info, RefreshCw, AlertCircle, ShoppingBag } from "lucide-react";
import { useApp } from "../context/AppContext";
import "./BundleCart.css";

export default function BundleCart() {
  const { cart, products, removeCartItem, updateBundleItem, triggerToast } = useApp();
  const navigate = useNavigate();

  // Local shipping rate & tax rate
  const TAX_RATE = 0.08; // 8% sales tax
  
  if (cart.length === 0) {
    return (
      <div className="empty-cart-container glass">
        <div className="empty-cart-icon-wrapper">
          <ShoppingBag size={48} />
        </div>
        <h2>Your Bundle Cart is Empty</h2>
        <p>Explore beautiful workspaces, choose your custom hardware selections, and build a bundle to buy them together with a discount.</p>
        <Link to="/" className="btn btn-primary explore-setups-cart-btn">
          Explore Workspace Setups
        </Link>
      </div>
    );
  }

  // Aggregate cart values
  const cartSubtotal = cart.reduce((sum, bundle) => sum + bundle.items.reduce((s, item) => s + item.price, 0), 0);
  const cartDiscount = cart.reduce((sum, bundle) => sum + bundle.discount, 0);
  const cartShipping = 0; // Free shipping
  const cartTax = Math.round((cartSubtotal - cartDiscount) * TAX_RATE);
  const cartTotal = cartSubtotal - cartDiscount + cartTax;

  const handleCheckout = () => {
    triggerToast("Thank you for your order! Checkout process initiated.", "success");
    // Clear cart or redirect in real app
  };

  const handleSwapItem = (bundleId, workspaceId, originalId, alternativeId) => {
    // Swap item in global context config
    updateBundleItem(workspaceId, originalId, { selectedId: alternativeId });
    triggerToast("Component swapped in cart setup. Re-add bundle to update cart configuration.", "info");
  };

  return (
    <div className="cart-page">
      <div className="page-header-row">
        <div className="page-header-title-block">
          <span className="page-subtitle">Your Cart</span>
          <h2 className="page-title">Workspace Checkout</h2>
        </div>
      </div>

      <div className="cart-grid-layout">
        {/* Left column: Bundles list */}
        <div className="cart-items-column">
          {cart.map((bundle) => {
            // Find total products in original workspace to calculate progress
            // (Just a visual simulation of setup completeness, e.g. 11 of 12)
            const totalWorkspaceItemsCount = bundle.items.length + 1; // simulation
            const availableItemsCount = bundle.items.length;

            return (
              <div key={bundle.cartId} className="cart-bundle-group-card glass">
                <div className="cart-bundle-header">
                  <div className="bundle-header-texts">
                    <span className="bundle-badge-label">Workspace Setup Bundle</span>
                    <h3 className="cart-bundle-title">{bundle.workspaceTitle}</h3>
                    <span className="cart-bundle-by">Curated by @{bundle.workspaceCreator}</span>
                  </div>
                  <button 
                    className="btn btn-secondary remove-bundle-btn"
                    onClick={() => removeCartItem(bundle.cartId)}
                    title="Remove complete bundle"
                  >
                    <Trash2 size={14} />
                    <span>Remove Setup</span>
                  </button>
                </div>

                {/* Progress bar visual completion indicator */}
                <div className="bundle-completion-status">
                  <div className="completion-bar-texts">
                    <span className="status-label">Bundle Complete</span>
                    <span className="status-percentage">{availableItemsCount} of {totalWorkspaceItemsCount} products selected</span>
                  </div>
                  <div className="completion-bar-track">
                    <div 
                      className="completion-bar-fill"
                      style={{ width: `${(availableItemsCount / totalWorkspaceItemsCount) * 100}%` }}
                    ></div>
                  </div>
                </div>

                {/* Itemized product list */}
                <div className="bundle-cart-products-list">
                  {bundle.items.map((item) => {
                    const hasAlternatives = item.alternatives && item.alternatives.length > 0;
                    return (
                      <div key={item.id} className="bundle-product-row">
                        <img src={item.image} alt={item.name} className="bundle-prod-img" />
                        
                        <div className="bundle-prod-info">
                          <div className="bundle-prod-category-line">
                            <span className="category">{item.category}</span>
                            {item.isAlternative ? (
                              <span className="tag alt">Alternative Choice</span>
                            ) : (
                              <span className="tag exact">Exact Match</span>
                            )}
                          </div>
                          <h4 className="bundle-prod-name">{item.name}</h4>
                          <span className="bundle-prod-stock">✓ Ready to Pack</span>
                        </div>

                        <div className="bundle-prod-actions-pricing">
                          <span className="bundle-prod-price">${item.price.toFixed(2)}</span>
                          
                          {hasAlternatives && (
                            <select 
                              className="cart-inline-swap-select"
                              value={item.id}
                              onChange={(e) => handleSwapItem(bundle.cartId, bundle.workspaceId, item.originalId || item.id, e.target.value)}
                            >
                              <option value={item.id}>Current Selection</option>
                              {item.alternatives.map((altId) => {
                                const altProd = products[altId];
                                return altProd ? (
                                  <option key={altId} value={altId}>Swap to {altProd.name} (+${(altProd.price - item.price).toFixed(2)})</option>
                                ) : null;
                              })}
                            </select>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Bundle Savings summary inside card */}
                {bundle.discount > 0 && (
                  <div className="bundle-savings-footer">
                    <Percent size={14} className="savings-icon" />
                    <span>Bundle Discount applied: You saved <strong>${bundle.discount.toFixed(2)}</strong> on this setup bundle.</span>
                  </div>
                )}
              </div>
            );
          })}

          {/* Cross-sell recommendations panel */}
          <div className="cart-recommendations glass">
            <h3 className="rec-title">Frequently Added Desk Accessories</h3>
            <div className="rec-grid">
              <div className="rec-card">
                <img src="https://images.unsplash.com/photo-1545241047-6083a3684587?auto=format&fit=crop&w=150&q=80" alt="Faux Succulent Plant" />
                <div className="rec-info">
                  <h4>Ceramic Desk Succulent</h4>
                  <span>$25.00</span>
                </div>
                <button className="btn btn-secondary add-rec-btn" onClick={() => triggerToast("Succulent added to cart", "success")}>Add</button>
              </div>
              <div className="rec-card">
                <img src="https://images.unsplash.com/photo-1585776245991-cf89dd7fc73a?auto=format&fit=crop&w=150&q=80" alt="Cable management tray" />
                <div className="rec-info">
                  <h4>Under Desk Cable Tray</h4>
                  <span>$40.00</span>
                </div>
                <button className="btn btn-secondary add-rec-btn" onClick={() => triggerToast("Cable Tray added to cart", "success")}>Add</button>
              </div>
            </div>
          </div>
        </div>

        {/* Right column: Checkout billing card */}
        <div className="cart-billing-column">
          <div className="billing-summary-card glass">
            <h3 className="billing-title">Order Summary</h3>

            <div className="billing-rows">
              <div className="billing-row">
                <span className="label">Items Subtotal</span>
                <span className="val">${cartSubtotal.toFixed(2)}</span>
              </div>
              
              {cartDiscount > 0 && (
                <div className="billing-row savings">
                  <span className="label">Bundle Savings</span>
                  <span className="val">-${cartDiscount.toFixed(2)}</span>
                </div>
              )}

              <div className="billing-row">
                <span className="label">Estimated Shipping</span>
                <span className="val free-shipping">FREE</span>
              </div>

              <div className="billing-row">
                <span className="label">Sales Tax (8%)</span>
                <span className="val">${cartTax.toFixed(2)}</span>
              </div>

              <div className="billing-divider"></div>

              <div className="billing-row total">
                <span className="label">Order Total</span>
                <span className="val">${cartTotal.toFixed(2)}</span>
              </div>
            </div>

            <button className="btn btn-primary checkout-action-btn" onClick={handleCheckout}>
              <span>Proceed to Payment</span>
              <ArrowRight size={18} />
            </button>

            {/* Trust Signals */}
            <div className="checkout-trust-badge">
              <ShieldCheck size={16} className="trust-icon" />
              <span>Secure 256-bit SSL Checkout</span>
            </div>

            <div className="checkout-guarantees-list">
              <div className="guar-item">
                <Truck size={14} className="icon" />
                <span>Estimated Delivery: 3-5 Business Days</span>
              </div>
              <div className="guar-item">
                <Info size={14} className="icon" />
                <span>Includes 30-Day Money-Back Warranty</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
