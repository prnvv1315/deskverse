import React from "react";
import { HashRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { AppProvider } from "./context/AppContext";
import Header from "./components/Header";
import Navigation from "./components/Navigation";
import FeaturedProducts from "./components/FeaturedProducts";
import SearchModal from "./components/SearchModal";
import Toast from "./components/Toast";
import ShopDrawer from "./components/ShopDrawer";
import Footer from "./components/Footer";

// Pages
import Discover from "./pages/Discover";
import WorkspaceDetail from "./pages/WorkspaceDetail";
import Collections from "./pages/Collections";
import Shop from "./pages/Shop";
import CreatorProfile from "./pages/CreatorProfile";
import UploadWorkspace from "./pages/UploadWorkspace";
import BundleCart from "./pages/BundleCart";

function AppContent() {
  const location = useLocation();
  const path = location.pathname;

  // Determine if right sidebar (Featured Products) should be hidden.
  // Hide on WorkspaceDetail (/setup/:id), UploadWorkspace (/upload), and BundleCart (/bundle).
  const hideRightSidebar = 
    path.startsWith("/setup/") || 
    path === "/upload" || 
    path === "/bundle";

  return (
    <div className="app-container">
      <Header />
      
      <div className={`main-layout ${hideRightSidebar ? "no-right-sidebar" : ""}`}>
        <Navigation />
        
        <main className="main-content-area">
          <Routes>
            <Route path="/" element={<Discover />} />
            <Route path="/trending" element={<Discover defaultSort="Most Popular" />} />
            <Route path="/collections" element={<Collections />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/saved" element={<Discover showSavedOnly={true} />} />
            <Route path="/following" element={<Discover showFollowingOnly={true} />} />
            <Route path="/setup/:id" element={<WorkspaceDetail />} />
            <Route path="/profile/:creator" element={<CreatorProfile />} />
            <Route path="/upload" element={<UploadWorkspace />} />
            <Route path="/bundle" element={<BundleCart />} />
            {/* Fallback settings route */}
            <Route 
              path="/settings" 
              element={
                <div className="glass" style={{ padding: "40px", borderRadius: "16px" }}>
                  <h2 style={{ fontFamily: "var(--font-display)", marginBottom: "12px" }}>Settings</h2>
                  <p style={{ color: "var(--text-muted)", fontSize: "14px" }}>Manage your account, notification alerts, and shopping preferences.</p>
                </div>
              } 
            />
          </Routes>
        </main>

        {!hideRightSidebar && <FeaturedProducts />}
      </div>

      <Footer />

      {/* Overlays & Alerts */}
      <SearchModal />
      <ShopDrawer />
      <Toast />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <Router>
        <AppContent />
      </Router>
    </AppProvider>
  );
}
