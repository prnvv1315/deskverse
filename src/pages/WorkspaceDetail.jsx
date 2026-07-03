import React, { useState, useEffect, useRef } from "react";
import { useParams, useSearchParams, useNavigate, Link } from "react-router-dom";
import { 
  Star, 
  CheckCircle, 
  Check, 
  MessageSquare, 
  Bookmark, 
  ShoppingBag, 
  ArrowLeft,
  Info,
  RefreshCw,
  Plus,
  Send,
  AlertCircle
} from "lucide-react";
import { useApp } from "../context/AppContext";
import { creators } from "../data/mockData";
import "./WorkspaceDetail.css";

export default function WorkspaceDetail() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  
  const { 
    workspaces, 
    products, 
    savedWorkspaces, 
    toggleSaveWorkspace, 
    followedCreators, 
    toggleFollowCreator,
    getBundleConfig, 
    updateBundleItem, 
    calculateBundlePricing,
    addBundleToCart,
    triggerToast
  } = useApp();

  // Find setup
  const setup = workspaces.find((w) => w.id === id) || workspaces[0];
  const config = getBundleConfig(setup.id);
  const pricing = calculateBundlePricing(setup.id);
  const isSaved = savedWorkspaces.includes(setup.id);
  
  const totalItemsCount = config.filter(item => !item.isRemoved).length;
  const exactMatchCount = config.filter(item => !item.isRemoved && item.originalId === item.selectedId).length;
  const exactMatchPercent = totalItemsCount > 0 ? Math.round((exactMatchCount / totalItemsCount) * 100) : 100;

  // Find creator details
  const creatorData = creators.find(c => c.username === setup.creator) || { 
    name: setup.creator, avatar: "", bio: "", followers: "0", rating: 4.5, avgSetupCost: "$0", style: "Minimal"
  };
  const isFollowing = followedCreators.includes(setup.creator);

  // State management
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [compareProductId, setCompareProductId] = useState(null); // id of product showing compare specs
  const [reviewAuthor, setReviewAuthor] = useState("");
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewContent, setReviewContent] = useState("");
  const [localReviews, setLocalReviews] = useState(setup.reviews || []);
  const [discussionText, setDiscussionText] = useState("");
  const [localDiscussion, setLocalDiscussion] = useState(setup.discussion || []);

  // Set active compare product from URL params if present (e.g. from right sidebar)
  useEffect(() => {
    const compareParam = searchParams.get("compare");
    if (compareParam && products[compareParam]) {
      setCompareProductId(compareParam);
      // Scroll to comparison section
      setTimeout(() => {
        document.getElementById("comparison-section")?.scrollIntoView({ behavior: "smooth" });
      }, 500);
    }
  }, [searchParams, products]);

  // Gallery images list (mocked using main image and related landscape spaces)
  const galleryImages = [
    setup.image,
    "https://images.unsplash.com/photo-1547082299-de196ea013d6?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1505797149-43b0069ec26b?auto=format&fit=crop&w=600&q=80"
  ];

  const handleToggleSave = (e) => {
    e.preventDefault();
    toggleSaveWorkspace(setup.id);
  };

  const handleToggleInclude = (originalId, isRemoved) => {
    updateBundleItem(setup.id, originalId, { isRemoved: !isRemoved });
  };

  const handleSwapProduct = (originalId, selectedId) => {
    updateBundleItem(setup.id, originalId, { selectedId });
    triggerToast("Swapped component in bundle!", "info");
  };

  // Submit Review Form
  const handleSubmitReview = (e) => {
    e.preventDefault();
    if (!reviewAuthor || !reviewContent) {
      triggerToast("Please fill in all review fields", "error");
      return;
    }

    const newReview = {
      id: Date.now(),
      author: reviewAuthor,
      rating: Number(reviewRating),
      date: "Just Now",
      content: reviewContent
    };

    setLocalReviews((prev) => [newReview, ...prev]);
    triggerToast("Thank you for your rating!", "success");
    setReviewAuthor("");
    setReviewRating(5);
    setReviewContent("");
  };

  // Submit Comment Form
  const handleSubmitComment = (e) => {
    e.preventDefault();
    if (!discussionText.trim()) return;

    const newComment = {
      id: Date.now(),
      author: "You",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=80&q=80",
      date: "Just Now",
      text: discussionText,
      replies: []
    };

    setLocalDiscussion((prev) => [newComment, ...prev]);
    setDiscussionText("");
    triggerToast("Comment posted!", "success");
  };

  return (
    <div className="setup-detail-page-container">
      {/* Back navigation header */}
      <div className="detail-navigation-bar">
        <button className="btn btn-secondary back-btn" onClick={() => navigate(-1)}>
          <ArrowLeft size={16} />
          <span>Back to Feed</span>
        </button>
        <span className="detail-breadcrumbs">
          <Link to="/">Discover</Link> / <span className="active">{setup.title}</span>
        </span>
      </div>

      <div className="detail-layout-grid">
        {/* Main Details content */}
        <div className="detail-main-col">
          {/* Gallery Module */}
          <div className="gallery-section">
            <div className="gallery-main-image-wrapper">
              <img 
                src={galleryImages[activeImageIndex]} 
                alt={`${setup.title} main`} 
                className="gallery-main-image" 
              />
            </div>
            
            <div className="gallery-thumbnails-row">
              {galleryImages.map((img, idx) => (
                <div 
                  key={idx}
                  className={`gallery-thumb-wrapper ${idx === activeImageIndex ? 'active' : ''}`}
                  onClick={() => setActiveImageIndex(idx)}
                >
                  <img src={img} alt={`Setup angle ${idx + 1}`} className="gallery-thumb-img" />
                </div>
              ))}
            </div>
          </div>

          {/* Setup Design Story */}
          <div className="story-card-section glass">
            <h3 className="section-subtitle-line">The Design Concept</h3>
            <h2 className="story-title">Design Story</h2>
            <p className="story-desc">{setup.story}</p>
          </div>

          {/* Interactive Products breakdown checklist */}
          <div className="product-breakdown-section">
            <h2 className="story-title">Setup Product Breakdown</h2>
            <p className="breakdown-subtitle">Pick-and-choose items or swap them out with alternatives to customize your desk. The bundle price updates dynamically.</p>

            <div className="breakdown-table">
              {config.map((itemConfig) => {
                const originalProduct = products[itemConfig.originalId];
                const selectedProduct = products[itemConfig.selectedId];
                if (!originalProduct || !selectedProduct) return null;

                const isAlternative = itemConfig.originalId !== itemConfig.selectedId;
                const hasAlternatives = originalProduct.alternatives && originalProduct.alternatives.length > 0;

                return (
                  <div key={itemConfig.originalId} className={`breakdown-row ${itemConfig.isRemoved ? 'removed' : ''}`}>
                    
                    {/* Include Checkbox */}
                    <div 
                      className={`breakdown-check ${!itemConfig.isRemoved ? 'checked' : ''}`}
                      onClick={() => handleToggleInclude(itemConfig.originalId, itemConfig.isRemoved)}
                      title={itemConfig.isRemoved ? "Include in bundle" : "Exclude from bundle"}
                    >
                      {!itemConfig.isRemoved && <Check size={14} />}
                    </div>

                    {/* Image */}
                    <img src={selectedProduct.image} alt={selectedProduct.name} className="breakdown-product-img" />

                    {/* Text Details */}
                    <div className="breakdown-product-info">
                      <div className="breakdown-title-line">
                        <span className="product-card-category">{selectedProduct.category}</span>
                        
                        {!isAlternative ? (
                          <span className="match-badge exact">Exact Match</span>
                        ) : (
                          <span className="match-badge alt">Alternative</span>
                        )}
                      </div>
                      <h4 className="breakdown-product-name">{selectedProduct.name}</h4>
                      
                      <div className="breakdown-rating-row">
                        <Star size={11} fill="#eab308" color="#eab308" />
                        <span className="rating-lbl">{selectedProduct.rating} ({selectedProduct.reviewsCount} reviews)</span>
                      </div>
                    </div>

                    {/* Swaps & Compares actions */}
                    <div className="breakdown-actions-block">
                      <span className="breakdown-price">${selectedProduct.price.toFixed(2)}</span>
                      
                      {!itemConfig.isRemoved && (
                        <div className="breakdown-buttons-row">
                          {hasAlternatives && (
                            <>
                              <button 
                                className={`btn-action-detail swap-btn ${compareProductId === itemConfig.originalId ? 'active' : ''}`}
                                onClick={() => {
                                  setCompareProductId(itemConfig.originalId);
                                  document.getElementById("comparison-section")?.scrollIntoView({ behavior: "smooth" });
                                }}
                              >
                                <RefreshCw size={12} />
                                <span>Compare</span>
                              </button>

                              <select
                                value={itemConfig.selectedId}
                                onChange={(e) => handleSwapProduct(itemConfig.originalId, e.target.value)}
                                className="swap-inline-select"
                              >
                                <option value={itemConfig.originalId}>{originalProduct.name} (Original)</option>
                                {originalProduct.alternatives.map((altId) => (
                                  <option key={altId} value={altId}>{products[altId].name}</option>
                                ))}
                              </select>
                            </>
                          )}
                          
                          <button 
                            className="btn-action-detail remove-btn"
                            onClick={() => handleToggleInclude(itemConfig.originalId, false)}
                          >
                            Remove
                          </button>
                        </div>
                      )}

                      {itemConfig.isRemoved && (
                        <button 
                          className="btn btn-secondary re-add-btn-breakdown"
                          onClick={() => handleToggleInclude(itemConfig.originalId, true)}
                        >
                          Add back
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Product Comparison Section (evaluate alternatives) */}
          {compareProductId && (
            <div id="comparison-section" className="comparison-section-card glass">
              <div className="comparison-header">
                <h3 className="story-title">Product Comparison</h3>
                <button className="btn-icon" onClick={() => setCompareProductId(null)}>
                  <X size={16} />
                </button>
              </div>

              {(() => {
                const currentConfig = config.find(c => c.originalId === compareProductId);
                const originalProduct = products[compareProductId];
                const altProductId = originalProduct.alternatives[0];
                const altProduct = products[altProductId];

                if (!originalProduct || !altProduct) return null;

                return (
                  <div className="comparison-table-wrapper">
                    <table className="comparison-table">
                      <thead>
                        <tr>
                          <th>Specifications</th>
                          <th className={currentConfig.selectedId === originalProduct.id ? 'active-selection' : ''}>
                            {originalProduct.name} {currentConfig.selectedId === originalProduct.id && "(Selected)"}
                          </th>
                          <th className={currentConfig.selectedId === altProduct.id ? 'active-selection' : ''}>
                            {altProduct.name} {currentConfig.selectedId === altProduct.id && "(Selected)"}
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td><strong>Price</strong></td>
                          <td className="price-comp">${originalProduct.price.toFixed(2)}</td>
                          <td className="price-comp">${altProduct.price.toFixed(2)}</td>
                        </tr>
                        <tr>
                          <td><strong>Rating</strong></td>
                          <td>★ {originalProduct.rating} ({originalProduct.reviewsCount} reviews)</td>
                          <td>★ {altProduct.rating} ({altProduct.reviewsCount} reviews)</td>
                        </tr>
                        {/* Render specs mapping dynamically */}
                        {Object.entries(originalProduct.specs).map(([key, val]) => (
                          <tr key={key}>
                            <td><strong>{key.charAt(0).toUpperCase() + key.slice(1)}</strong></td>
                            <td>{val}</td>
                            <td>{altProduct.specs[key] || "N/A"}</td>
                          </tr>
                        ))}
                        <tr className="pros-cons-row">
                          <td><strong>Key Pros</strong></td>
                          <td>
                            <ul className="comp-pros-cons-list pros">
                              {originalProduct.pros.map((p, i) => <li key={i}>{p}</li>)}
                            </ul>
                          </td>
                          <td>
                            <ul className="comp-pros-cons-list pros">
                              {altProduct.pros.map((p, i) => <li key={i}>{p}</li>)}
                            </ul>
                          </td>
                        </tr>
                        <tr className="pros-cons-row">
                          <td><strong>Key Cons</strong></td>
                          <td>
                            <ul className="comp-pros-cons-list cons">
                              {originalProduct.cons.map((c, i) => <li key={i}>{c}</li>)}
                            </ul>
                          </td>
                          <td>
                            <ul className="comp-pros-cons-list cons">
                              {altProduct.cons.map((c, i) => <li key={i}>{c}</li>)}
                            </ul>
                          </td>
                        </tr>
                        <tr>
                          <td><strong>Actions</strong></td>
                          <td>
                            <button 
                              className={`btn btn-secondary comp-action-btn ${currentConfig.selectedId === originalProduct.id ? 'active' : ''}`}
                              onClick={() => handleSwapProduct(compareProductId, originalProduct.id)}
                              disabled={currentConfig.selectedId === originalProduct.id}
                            >
                              {currentConfig.selectedId === originalProduct.id ? "Already Selected" : "Swap to Original"}
                            </button>
                          </td>
                          <td>
                            <button 
                              className={`btn btn-primary comp-action-btn ${currentConfig.selectedId === altProduct.id ? 'active' : ''}`}
                              onClick={() => handleSwapProduct(compareProductId, altProduct.id)}
                              disabled={currentConfig.selectedId === altProduct.id}
                            >
                              {currentConfig.selectedId === altProduct.id ? "Already Selected" : "Swap to Alternative"}
                            </button>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                );
              })()}
            </div>
          )}

          {/* Creator card info */}
          <div className="creator-profile-card glass">
            <div className="creator-profile-header-row">
              <div className="creator-profile-identity">
                <img src={creatorData.avatar} alt={creatorData.name} className="creator-card-avatar" />
                <div className="creator-card-texts">
                  <div className="creator-card-name-line">
                    <h3>{creatorData.name}</h3>
                    {creatorData.verified && <span className="verified-badge-nav">✓</span>}
                  </div>
                  <span className="creator-card-username">@{creatorData.username}</span>
                </div>
              </div>

              <button 
                className={`btn ${isFollowing ? 'btn-secondary' : 'btn-primary'} follow-btn-creator`}
                onClick={() => toggleFollowCreator(creatorData.username)}
              >
                {isFollowing ? "Following" : "Follow Creator"}
              </button>
            </div>
            
            <p className="creator-card-bio">{creatorData.bio}</p>

            <div className="creator-stats-row">
              <div className="creator-stat-item">
                <span className="val">{creatorData.followers}</span>
                <span className="lbl">Followers</span>
              </div>
              <div className="creator-stat-item">
                <span className="val">{creatorData.avgSetupCost}</span>
                <span className="lbl">Avg Setup Cost</span>
              </div>
              <div className="creator-stat-item">
                <span className="val">★ {creatorData.rating}</span>
                <span className="lbl">Creator Rating</span>
              </div>
              <div className="creator-stat-item">
                <span className="val">{creatorData.style}</span>
                <span className="lbl">Workspace Style</span>
              </div>
            </div>
          </div>

          {/* User Reviews Module */}
          <div className="reviews-section-card">
            <h3 className="story-title">Reviews ({localReviews.length})</h3>

            {/* Submit a review form */}
            <form className="add-review-form glass" onSubmit={handleSubmitReview}>
              <h4 className="form-title">Have you recreated this setup? Add your review</h4>
              
              <div className="form-inputs-row">
                <input 
                  type="text" 
                  placeholder="Your Name" 
                  className="review-name-input"
                  value={reviewAuthor}
                  onChange={(e) => setReviewAuthor(e.target.value)}
                  required
                />
                
                <div className="rating-select-wrapper">
                  <span>Rating:</span>
                  <select 
                    value={reviewRating} 
                    onChange={(e) => setReviewRating(Number(e.target.value))}
                    className="review-rating-select"
                  >
                    <option value={5}>★★★★★ (5 Stars)</option>
                    <option value={4}>★★★★☆ (4 Stars)</option>
                    <option value={3}>★★★☆☆ (3 Stars)</option>
                    <option value={2}>★★☆☆☆ (2 Stars)</option>
                    <option value={1}>★☆☆☆☆ (1 Star)</option>
                  </select>
                </div>
              </div>

              <textarea 
                placeholder="Share your experience (posture improvements, quality, alternatives used)..." 
                className="review-text-area"
                value={reviewContent}
                onChange={(e) => setReviewContent(e.target.value)}
                required
              ></textarea>

              <button type="submit" className="btn btn-primary submit-review-btn">
                Submit Review
              </button>
            </form>

            <div className="reviews-list-block">
              {localReviews.length === 0 ? (
                <p className="no-reviews-prompt">No reviews posted yet. Be the first to add your rating!</p>
              ) : (
                localReviews.map((rev) => (
                  <div key={rev.id} className="review-item">
                    <div className="review-header-line">
                      <span className="review-author">{rev.author}</span>
                      <div className="review-stars-row">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star 
                            key={i} 
                            size={12} 
                            fill={i < rev.rating ? "#eab308" : "none"} 
                            color={i < rev.rating ? "#eab308" : "#cbd5e1"} 
                          />
                        ))}
                      </div>
                      <span className="review-date">{rev.date}</span>
                    </div>
                    <p className="review-content-text">{rev.content}</p>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Discussion comments section */}
          <div className="discussion-section-card">
            <h3 className="story-title">Discussion ({localDiscussion.length})</h3>

            <form className="add-comment-form" onSubmit={handleSubmitComment}>
              <textarea 
                placeholder="Ask creators about depths, cable trays, monitor arms..." 
                className="comment-text-area"
                value={discussionText}
                onChange={(e) => setDiscussionText(e.target.value)}
                required
              ></textarea>
              <button type="submit" className="btn btn-primary post-comment-btn">
                <Send size={14} />
                <span>Post Comment</span>
              </button>
            </form>

            <div className="comments-list">
              {localDiscussion.map((comment) => (
                <div key={comment.id} className="comment-item-block">
                  <div className="comment-header">
                    <img src={comment.avatar} alt={comment.author} className="comment-avatar" />
                    <div className="comment-author-info">
                      <span className="comment-author-name">{comment.author}</span>
                      {comment.isCreator && <span className="comment-creator-badge">Creator</span>}
                      <span className="comment-date">{comment.date}</span>
                    </div>
                  </div>
                  
                  <p className="comment-text-body">{comment.text}</p>
                  
                  {/* Reply threads */}
                  {comment.replies && comment.replies.map((reply) => (
                    <div key={reply.id} className="comment-reply-block">
                      <div className="comment-header">
                        <img src={reply.avatar} alt={reply.author} className="comment-avatar" />
                        <div className="comment-author-info">
                          <span className="comment-author-name">{reply.author}</span>
                          {reply.isCreator && <span className="comment-creator-badge">Creator</span>}
                          <span className="comment-date">{reply.date}</span>
                        </div>
                      </div>
                      <p className="comment-text-body">{reply.text}</p>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right column: Sticky Checkout purchase panel */}
        <div className="detail-sticky-col">
          <div className="sticky-purchase-panel glass">
            <div className="sticky-panel-header">
              <span className="panel-title-lbl">Complete Bundle Setup</span>
              
              <button 
                className={`save-circle-btn ${isSaved ? 'active' : ''}`}
                onClick={handleToggleSave}
                title={isSaved ? "Saved" : "Save Setup"}
              >
                <Bookmark size={18} fill={isSaved ? "currentColor" : "none"} />
              </button>
            </div>

            <h2 className="sticky-setup-title">{setup.title}</h2>
            <span className="sticky-creator-by">by @{setup.creator}</span>

            <div className="sticky-pricing-block">
              {pricing.discount > 0 && (
                <div className="savings-row">
                  <span className="lbl">Original individual retail:</span>
                  <span className="strike-val">${(pricing.total + pricing.discount).toFixed(2)}</span>
                </div>
              )}
              
              <div className="main-price-row">
                <span className="val">${pricing.total.toFixed(2)}</span>
                {pricing.discount > 0 && (
                  <span className="discount-tag">Save 5%</span>
                )}
              </div>

              <div className="pricing-items-breakdown">
                <div className="pricing-breakdown-row">
                  <span>Selected Components:</span>
                  <strong>{pricing.itemCount} / {config.length} items</strong>
                </div>

                <div className="pricing-breakdown-row">
                  <span>Exact Match Rate:</span>
                  <strong style={{ color: exactMatchPercent === 100 ? '#10b981' : 'var(--accent)' }}>{exactMatchPercent}%</strong>
                </div>
                
                {pricing.discount > 0 && (
                  <div className="pricing-breakdown-row savings">
                    <span>Bundle Savings:</span>
                    <strong>-${pricing.discount.toFixed(2)}</strong>
                  </div>
                )}

                <div className="pricing-breakdown-row">
                  <span>Estimated Delivery:</span>
                  <span>{setup.estDelivery}</span>
                </div>

                <div className="pricing-breakdown-row">
                  <span>Shipping:</span>
                  <span className="free-shipping-tag">FREE</span>
                </div>

                <div className="pricing-breakdown-row">
                  <span>Availability:</span>
                  <span className="avail-in-stock">✓ Ready to Ship</span>
                </div>
              </div>
            </div>

            <button 
              className="btn btn-primary buy-setup-btn-sticky"
              onClick={() => addBundleToCart(setup.id)}
              disabled={pricing.itemCount === 0}
            >
              <ShoppingBag size={18} />
              <span>Buy Complete Setup</span>
            </button>

            <div className="sticky-guarantees">
              <div className="guar-item">
                <CheckCircle size={14} className="guar-icon" />
                <span>Single-Click Bundle Checkout</span>
              </div>
              <div className="guar-item">
                <CheckCircle size={14} className="guar-icon" />
                <span>Free Returns for 30 Days</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
