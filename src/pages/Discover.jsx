import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { 
  SlidersHorizontal, 
  ArrowUpDown, 
  Grid, 
  List, 
  RefreshCw,
  Code, 
  Gamepad2, 
  BarChart3, 
  Monitor, 
  Palette, 
  GraduationCap, 
  Tag, 
  Wifi,
  ChevronDown
} from "lucide-react";
import { useApp } from "../context/AppContext";
import FeaturedHero from "../components/FeaturedHero";
import WorkspaceCard from "../components/WorkspaceCard";
import "./Discover.css";

export default function Discover({ defaultSort = "Most Popular", showSavedOnly = false, showFollowingOnly = false }) {
  const { workspaces, calculateBundlePricing, savedWorkspaces, followedCreators } = useApp();
  const [searchParams] = useSearchParams();
  
  const [selectedFilter, setSelectedFilter] = useState("All");
  const [sortBy, setSortBy] = useState(defaultSort);
  const [viewType, setViewType] = useState("grid"); // grid or list
  const [visibleCount, setVisibleCount] = useState(16);
  const [loading, setLoading] = useState(false);

  // Filter Sub-Dropdown States
  const [filterPrice, setFilterPrice] = useState("All");
  const [filterStyle, setFilterStyle] = useState("All");
  const [filterDesk, setFilterDesk] = useState("All");
  const [filterBrand, setFilterBrand] = useState("All");

  const intentFilters = [
    { name: "Coding Setups", icon: Code, filterVal: "Coding" },
    { name: "Gaming Setups", icon: Gamepad2, filterVal: "Gaming" },
    { name: "Productive Workspaces", icon: BarChart3, filterVal: "Productive" },
    { name: "Minimal Setups", icon: Monitor, filterVal: "Minimal" },
    { name: "Creative Studios", icon: Palette, filterVal: "Creative" },
    { name: "Student Setups", icon: GraduationCap, filterVal: "Student" },
    { name: "Budget Friendly", icon: Tag, filterVal: "Budget" },
    { name: "Remote Work", icon: Wifi, filterVal: "Remote" }
  ];

  // Sync defaultSort prop if it changes
  useEffect(() => {
    setSortBy(defaultSort);
  }, [defaultSort]);

  // Sync category selection from header dropdown / collection click
  useEffect(() => {
    const categoryParam = searchParams.get("category");
    if (categoryParam) {
      const matchedFilter = intentFilters.find(
        f => f.name.toLowerCase() === categoryParam.toLowerCase() || f.filterVal.toLowerCase() === categoryParam.toLowerCase()
      );
      if (matchedFilter) {
        setSelectedFilter(matchedFilter.filterVal);
      } else {
        // Fallback for specific intents (e.g. "Under $1000", "Dual Monitor")
        setSelectedFilter(categoryParam);
      }
    }
  }, [searchParams]);

  // Filter logic
  const getFilteredWorkspaces = () => {
    let list = [...workspaces];

    // 1. Saved-Only
    if (showSavedOnly) {
      list = list.filter((setup) => savedWorkspaces.includes(setup.id));
    } 
    // 2. Following-Only
    else if (showFollowingOnly) {
      list = list.filter((setup) => followedCreators.includes(setup.creator));
    }

    // 3. Carousel intent filters or parametric categories
    if (selectedFilter !== "All") {
      list = list.filter((setup) => {
        const pricing = calculateBundlePricing(setup.id);
        switch (selectedFilter) {
          case "Coding":
            return setup.id === "featured-minimal-developer" || setup.id === "minimal-coding-setup";
          case "Gaming":
            return setup.id === "gaming-battlestation";
          case "Productive":
            return setup.id === "featured-minimal-developer" || setup.id === "clean-productive" || setup.id === "warm-work-corner";
          case "Minimal":
            return setup.id === "featured-minimal-developer" || setup.id === "minimal-coding-setup" || setup.id === "clean-productive";
          case "Creative":
            return setup.id === "warm-work-corner" || setup.id === "gaming-battlestation";
          case "Student":
            return setup.id === "clean-productive" || setup.id === "minimal-coding-setup";
          case "Budget":
            return pricing.total <= 2000;
          case "Remote":
            return setup.id === "featured-minimal-developer" || setup.id === "clean-productive" || setup.id === "warm-work-corner";
          // param mappings
          case "Under $1000":
            return pricing.total <= 1500;
          case "Budget Friendly":
            return pricing.total <= 2000;
          case "Dual Monitor":
            return setup.id === "gaming-battlestation" || setup.id === "featured-minimal-developer";
          case "Mac Setup":
            return setup.id === "featured-minimal-developer" || setup.id === "clean-productive";
          case "Windows Setup":
            return setup.id === "gaming-battlestation";
          case "Standing Desk":
            return setup.id === "featured-minimal-developer" || setup.id === "gaming-battlestation";
          case "ADHD Friendly":
            return setup.id === "minimal-coding-setup";
          case "Cable Managed":
            return setup.id === "featured-minimal-developer" || setup.id === "warm-work-corner";
          case "Ergonomic":
            return setup.id === "featured-minimal-developer" || setup.id === "minimal-coding-setup";
          case "Small Apartment":
            return setup.id === "warm-work-corner";
          default:
            return true;
        }
      });
    }

    // 4. Sub-dropdown: Price filter
    if (filterPrice !== "All") {
      const limit = Number(filterPrice);
      list = list.filter((setup) => {
        const pricing = calculateBundlePricing(setup.id);
        return pricing.total <= limit;
      });
    }

    // 5. Sub-dropdown: Style filter
    if (filterStyle !== "All") {
      list = list.filter((setup) => {
        const style = setup.roomStyle.toLowerCase();
        if (filterStyle === "Minimal") return style.includes("minimal");
        if (filterStyle === "Gaming") return style.includes("gaming") || style.includes("rgb");
        if (filterStyle === "Cozy") return style.includes("cozy") || style.includes("wood");
        return true;
      });
    }

    // 6. Sub-dropdown: Desk type filter
    if (filterDesk !== "All") {
      list = list.filter((setup) => {
        const isStanding = setup.id === "featured-minimal-developer" || setup.id === "gaming-battlestation";
        return filterDesk === "Standing" ? isStanding : !isStanding;
      });
    }

    // 7. Sub-dropdown: Brand filter
    if (filterBrand !== "All") {
      list = list.filter((setup) => {
        const hasBrand = setup.productsList.some(item => {
          const prodId = item.id.toLowerCase();
          if (filterBrand === "Logitech") return prodId.includes("mx-") || prodId.includes("g-");
          if (filterBrand === "Keychron") return prodId.includes("keychron");
          if (filterBrand === "Apple") return prodId.includes("apple");
          if (filterBrand === "Grovemade") return prodId.includes("grovemade");
          return false;
        });
        return hasBrand;
      });
    }

    // Apply Sorting
    return list.sort((a, b) => {
      const aPricing = calculateBundlePricing(a.id);
      const bPricing = calculateBundlePricing(b.id);
      
      switch (sortBy) {
        case "Newest":
          return b.id.localeCompare(a.id);
        case "Most Purchased":
          return b.recreations - a.recreations;
        case "Highest Rated":
          return b.rating - a.rating;
        case "Price Low to High":
          return aPricing.total - bPricing.total;
        case "Price High to Low":
          return bPricing.total - aPricing.total;
        case "Most Popular":
        default:
          return b.likes - a.likes;
      }
    });
  };

  const filteredSetups = getFilteredWorkspaces();

  const handleLoadMore = () => {
    setLoading(true);
    setTimeout(() => {
      setVisibleCount((prev) => prev + 2);
      setLoading(false);
    }, 600);
  };

  const handleResetFilters = () => {
    setSelectedFilter("All");
    setFilterPrice("All");
    setFilterStyle("All");
    setFilterDesk("All");
    setFilterBrand("All");
    setVisibleCount(16);
  };

  return (
    <div className="discover-page-container">
      {/* Featured Hero Carousel Banner */}
      <FeaturedHero />

      {/* Horizontally scrolling Shop-by-Intent filters */}
      <div className="intent-filters-container">
        <h3 className="section-title">Shop by intent</h3>
        
        <div className="filters-carousel-wrapper">
          <div className="filters-carousel">
            {intentFilters.map((filter) => {
              const IconComponent = filter.icon;
              const isActive = selectedFilter === filter.filterVal;
              return (
                <button
                  key={filter.name}
                  className={`filter-pill-btn ${isActive ? 'active' : ''}`}
                  onClick={() => {
                    setSelectedFilter(isActive ? "All" : filter.filterVal);
                    setVisibleCount(16);
                  }}
                >
                  <IconComponent size={16} className="pill-icon" />
                  <span>{filter.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Sorting, filtering, layout control bar */}
      <div className="discovery-control-bar">
        <div className="control-bar-left">
          {/* Main Filter Dropdown */}
          <div className="control-dropdown-wrapper">
            <SlidersHorizontal size={15} className="control-icon" />
            <select 
              value={selectedFilter}
              onChange={(e) => { setSelectedFilter(e.target.value); setVisibleCount(16); }}
              className="control-select text-capitalize"
            >
              <option value="All">Filter</option>
              <option value="Under $1000">Under $1000</option>
              <option value="Dual Monitor">Dual Monitor</option>
              <option value="Standing Desk">Standing Desk</option>
              <option value="Cable Managed">Cable Managed</option>
              <option value="Ergonomic">Ergonomic</option>
            </select>
            <ChevronDown size={14} className="select-arrow" />
          </div>

          {/* Price dropdown */}
          <div className="control-dropdown-wrapper">
            <select 
              value={filterPrice}
              onChange={(e) => { setFilterPrice(e.target.value); setVisibleCount(16); }}
              className="control-select"
            >
              <option value="All">Price</option>
              <option value="1500">Under $1500</option>
              <option value="2000">Under $2000</option>
              <option value="3000">Under $3000</option>
            </select>
            <ChevronDown size={14} className="select-arrow" />
          </div>

          {/* Room Style dropdown */}
          <div className="control-dropdown-wrapper">
            <select 
              value={filterStyle}
              onChange={(e) => { setFilterStyle(e.target.value); setVisibleCount(16); }}
              className="control-select"
            >
              <option value="All">Room Style</option>
              <option value="Minimal">Minimalist</option>
              <option value="Gaming">Gaming / RGB</option>
              <option value="Cozy">Cozy Wood</option>
            </select>
            <ChevronDown size={14} className="select-arrow" />
          </div>

          {/* Desk Type dropdown */}
          <div className="control-dropdown-wrapper">
            <select 
              value={filterDesk}
              onChange={(e) => { setFilterDesk(e.target.value); setVisibleCount(16); }}
              className="control-select"
            >
              <option value="All">Desk Type</option>
              <option value="Standing">Standing Desk</option>
              <option value="Fixed">Fixed Height</option>
            </select>
            <ChevronDown size={14} className="select-arrow" />
          </div>

          {/* Brand dropdown */}
          <div className="control-dropdown-wrapper">
            <select 
              value={filterBrand}
              onChange={(e) => { setFilterBrand(e.target.value); setVisibleCount(16); }}
              className="control-select"
            >
              <option value="All">Brand</option>
              <option value="Logitech">Logitech</option>
              <option value="Keychron">Keychron</option>
              <option value="Apple">Apple</option>
              <option value="Grovemade">Grovemade</option>
            </select>
            <ChevronDown size={14} className="select-arrow" />
          </div>
        </div>

        <div className="control-bar-right">
          <div className="control-dropdown-wrapper sort-dropdown">
            <ArrowUpDown size={15} className="control-icon" />
            <select 
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="control-select"
            >
              <option value="Most Popular">Most Popular</option>
              <option value="Newest">Newest</option>
              <option value="Most Purchased">Most Purchased</option>
              <option value="Highest Rated">Highest Rated</option>
              <option value="Price Low to High">Price: Low to High</option>
              <option value="Price High to Low">Price: High to Low</option>
            </select>
            <ChevronDown size={14} className="select-arrow" />
          </div>

          <div className="layout-toggle-buttons">
            <button 
              className={`toggle-layout-btn ${viewType === 'grid' ? 'active' : ''}`}
              onClick={() => setViewType('grid')}
              aria-label="Grid view"
            >
              <Grid size={15} />
            </button>
            <button 
              className={`toggle-layout-btn ${viewType === 'list' ? 'active' : ''}`}
              onClick={() => setViewType('list')}
              aria-label="List view"
            >
              <List size={15} />
            </button>
          </div>
        </div>
      </div>

      {/* Setups Grid Feed */}
      {filteredSetups.length === 0 ? (
        <div className="no-setups-found-prompt glass">
          <h4>No workspaces found matching this filter</h4>
          <p>Try selecting another shopping intent filter or reset options.</p>
          <button className="btn btn-secondary" onClick={handleResetFilters}>
            Reset Filters
          </button>
        </div>
      ) : (
        <div className={`setups-feed-layout ${viewType}`}>
          {filteredSetups.slice(0, visibleCount).map((setup) => (
            <WorkspaceCard key={setup.id} setup={setup} />
          ))}
        </div>
      )}

      {/* Load More pagination button */}
      {visibleCount < filteredSetups.length && (
        <div className="load-more-section">
          <button 
            className="btn btn-secondary load-more-btn" 
            onClick={handleLoadMore}
            disabled={loading}
          >
            {loading ? (
              <>
                <RefreshCw size={15} className="spinner-icon" />
                <span>Loading setups...</span>
              </>
            ) : (
              <span>Load more setups</span>
            )}
          </button>
        </div>
      )}
    </div>
  );
}
