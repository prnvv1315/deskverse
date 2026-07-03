import React, { createContext, useContext, useState, useEffect } from "react";
import { initialWorkspaces, productsDatabase, creators } from "../data/mockData";

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [workspaces, setWorkspaces] = useState(initialWorkspaces);
  const [savedWorkspaces, setSavedWorkspaces] = useState([]);
  const [followedCreators, setFollowedCreators] = useState([]);
  
  // Shop Bundle Drawer State
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeBundleWorkspaceId, setActiveBundleWorkspaceId] = useState(null);
  
  // Each workspace's custom bundle configuration: { [workspaceId]: [ { originalId, selectedId, isRemoved } ] }
  const [bundleConfigs, setBundleConfigs] = useState({});
  
  // Dedicated Cart state for finalized bundles added to cart: [ { workspaceId, items: [ { productId, price } ], total, savings } ]
  const [cart, setCart] = useState([]);
  
  // Search Modal state
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  
  // Toasts
  const [toasts, setToasts] = useState([]);

  // Trigger a toast notification
  const triggerToast = (message, type = "success") => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3000);
  };

  // Toggle Save Workspace
  const toggleSaveWorkspace = (workspaceId) => {
    setSavedWorkspaces((prev) => {
      const isSaved = prev.includes(workspaceId);
      if (isSaved) {
        triggerToast("Removed setup from saved items", "info");
        return prev.filter((id) => id !== workspaceId);
      } else {
        triggerToast("Setup saved successfully!", "success");
        return [...prev, workspaceId];
      }
    });
  };

  // Toggle Follow Creator
  const toggleFollowCreator = (username) => {
    setFollowedCreators((prev) => {
      const isFollowing = prev.includes(username);
      const creatorName = creators.find(c => c.username === username)?.name || username;
      if (isFollowing) {
        triggerToast(`Unfollowed ${creatorName}`, "info");
        return prev.filter((name) => name !== username);
      } else {
        triggerToast(`Following ${creatorName}`, "success");
        return [...prev, username];
      }
    });
  };

  // Initialize a bundle config for a workspace if it doesn't exist
  const getBundleConfig = (workspaceId) => {
    const ws = workspaces.find((w) => w.id === workspaceId);
    if (!ws) return [];

    // If config already exists for this workspace, return it
    if (bundleConfigs[workspaceId]) {
      return bundleConfigs[workspaceId];
    }

    // Otherwise, create default config based on workspace's products list
    const defaultConfig = ws.productsList.map((item) => ({
      originalId: item.id,
      selectedId: item.id,
      isRemoved: false,
    }));
    return defaultConfig;
  };

  // Update product selection in a workspace bundle (replace with alternative or toggle remove)
  const updateBundleItem = (workspaceId, originalId, updates) => {
    setBundleConfigs((prev) => {
      const currentConfig = getBundleConfig(workspaceId);
      const updatedConfig = currentConfig.map((item) => {
        if (item.originalId === originalId) {
          return { ...item, ...updates };
        }
        return item;
      });
      return {
        ...prev,
        [workspaceId]: updatedConfig,
      };
    });
  };

  // Add a new custom workspace (Upload Workspace form flow)
  const addWorkspace = (newWorkspace) => {
    setWorkspaces((prev) => [newWorkspace, ...prev]);
    triggerToast("Your workspace setup is now live on the feed!", "success");
  };

  // Calculate pricing for a workspace's current bundle configuration
  const calculateBundlePricing = (workspaceId) => {
    const ws = workspaces.find((w) => w.id === workspaceId);
    if (!ws) return { subtotal: 0, discount: 0, total: 0, itemCount: 0, items: [] };

    const config = getBundleConfig(workspaceId);
    let subtotal = 0;
    let originalSubtotal = 0; // if buying individual items without bundle discount
    let itemCount = 0;
    const items = [];

    config.forEach((item) => {
      if (item.isRemoved) return;
      
      const product = productsDatabase[item.selectedId];
      if (product) {
        subtotal += product.price;
        itemCount += 1;
        items.push({
          ...product,
          isAlternative: item.originalId !== item.selectedId,
          originalId: item.originalId
        });
      }
    });

    // Bundle savings is typically 5-10%. Let's offer a flat 5% off if 3 or more items are bought.
    const discountRate = itemCount >= 3 ? 0.05 : 0;
    const discount = Math.round(subtotal * discountRate);
    const total = subtotal - discount;

    return {
      subtotal,
      discount,
      total,
      itemCount,
      items
    };
  };

  // Open Bundle Drawer for a workspace
  const openBundleDrawer = (workspaceId) => {
    setActiveWorkspaceForBundle(workspaceId);
    setDrawerOpen(true);
  };

  const setActiveWorkspaceForBundle = (workspaceId) => {
    setActiveBundleWorkspaceId(workspaceId);
    // Initialize its config in state if needed
    if (workspaceId && !bundleConfigs[workspaceId]) {
      const config = getBundleConfig(workspaceId);
      setBundleConfigs((prev) => ({ ...prev, [workspaceId]: config }));
    }
  };

  // Add the current workspace bundle to the dedicated bundle cart
  const addBundleToCart = (workspaceId) => {
    const ws = workspaces.find((w) => w.id === workspaceId);
    if (!ws) return;

    const pricing = calculateBundlePricing(workspaceId);
    if (pricing.itemCount === 0) {
      triggerToast("Cannot add empty bundle to cart", "error");
      return;
    }

    const newCartItem = {
      cartId: Date.now(),
      workspaceId,
      workspaceTitle: ws.title,
      workspaceCreator: ws.creator,
      items: pricing.items,
      subtotal: pricing.subtotal,
      discount: pricing.discount,
      total: pricing.total
    };

    setCart((prev) => [...prev, newCartItem]);
    triggerToast("Workspace bundle added to your Cart!", "success");
    setDrawerOpen(false);
  };

  const removeCartItem = (cartId) => {
    setCart((prev) => prev.filter((item) => item.cartId !== cartId));
    triggerToast("Bundle removed from cart", "info");
  };

  return (
    <AppContext.Provider
      value={{
        workspaces,
        products: productsDatabase,
        savedWorkspaces,
        followedCreators,
        drawerOpen,
        setDrawerOpen,
        activeBundleWorkspaceId,
        setActiveWorkspaceForBundle,
        openBundleDrawer,
        getBundleConfig,
        updateBundleItem,
        calculateBundlePricing,
        cart,
        addBundleToCart,
        removeCartItem,
        isSearchOpen,
        setIsSearchOpen,
        toasts,
        triggerToast,
        toggleSaveWorkspace,
        toggleFollowCreator,
        addWorkspace
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
