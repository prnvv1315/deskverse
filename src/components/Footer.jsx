import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Instagram, Twitter, Youtube, Play } from "lucide-react";
import { useApp } from "../context/AppContext";
import "./Footer.css";

export default function Footer() {
  const { triggerToast } = useApp();
  const [email, setEmail] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) {
      triggerToast("Please enter a valid email address", "error");
      return;
    }
    triggerToast("Successfully subscribed to our newsletter!", "success");
    setEmail("");
  };

  return (
    <footer className="app-footer-bar">
      <div className="footer-top">
        <div className="footer-brand-col">
          <Link to="/" className="logo-container">
            <span className="logo-badge">D</span>
            <span className="logo-text">DeskVerse</span>
          </Link>
          <p className="footer-brand-desc">
            Discover. Share. Shop your dream workspace setup.
          </p>
        </div>

        <div className="footer-links-grid">
          <div className="footer-links-col">
            <span className="footer-links-title">Product</span>
            <Link to="/" className="footer-link">Discover</Link>
            <Link to="/shop" className="footer-link">Shop</Link>
            <Link to="/collections" className="footer-link">Collections</Link>
          </div>

          <div className="footer-links-col">
            <span className="footer-links-title">Community</span>
            <Link to="/" className="footer-link">Creators</Link>
            <Link to="/" className="footer-link">Discussions</Link>
            <Link to="/" className="footer-link">Guidelines</Link>
          </div>

          <div className="footer-links-col">
            <span className="footer-links-title">Company</span>
            <Link to="/" className="footer-link">About Us</Link>
            <Link to="/" className="footer-link">Careers</Link>
            <Link to="/" className="footer-link">Contact</Link>
          </div>
        </div>

        <div className="footer-newsletter-col">
          <span className="footer-links-title">Stay inspired</span>
          <p className="newsletter-desc">
            New setups, guides and product drops straight to your inbox.
          </p>
          <form className="newsletter-form" onSubmit={handleSubscribe}>
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="newsletter-input" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button type="submit" className="btn btn-primary newsletter-btn">
              Subscribe
            </button>
          </form>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-bottom-left">
          <span className="copyright-text">© 2026 DeskVerse. All rights reserved.</span>
          <div className="footer-policies">
            <Link to="/" className="policy-link">Privacy</Link>
            <Link to="/" className="policy-link">Terms</Link>
            <Link to="/" className="policy-link">Cookies</Link>
          </div>
        </div>

        <div className="footer-socials">
          <span className="socials-label">Follow us</span>
          <div className="socials-icons">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="social-icon-link">
              <Instagram size={18} />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="social-icon-link">
              <Twitter size={18} />
            </a>
            <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="social-icon-link">
              <Youtube size={18} />
            </a>
            <a href="https://pinterest.com" target="_blank" rel="noopener noreferrer" className="social-icon-link">
              <Play size={18} className="pinterest-icon-rotate" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
