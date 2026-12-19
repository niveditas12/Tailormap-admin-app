// src/components/Layout.jsx
import React, { useState, useEffect } from "react";
import { Outlet, NavLink } from "react-router-dom";
import "../components/layout.css";
import {
  Users,
  Store,
  ClipboardList,
  MessageSquare,
  Star,
  Settings,
  BarChart3,
  CheckCircle2,
  Menu,
  X,
  Search,
  Bell  
} from "lucide-react";

const Layout = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  // Check if mobile on window resize
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
      if (window.innerWidth > 768) {
        setSidebarOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Close sidebar when clicking outside on mobile
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isMobile && sidebarOpen) {
        const sidebar = document.querySelector('.sidebar-container-dash');
        const menuBtn = document.querySelector('.mobile-menu-btn');
        if (sidebar && !sidebar.contains(event.target) && !menuBtn?.contains(event.target)) {
          setSidebarOpen(false);
        }
      }
    };

    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [isMobile, sidebarOpen]);

  // Close sidebar when a link is clicked on mobile
  const handleLinkClick = () => {
    if (isMobile) {
      setSidebarOpen(false);
    }
  };

  return (
    <div className="dashboard-layout-dash">
      {/* Mobile Menu Button */}
      <button
        className="mobile-menu-btn"
        onClick={() => setSidebarOpen(!sidebarOpen)}
      >
        {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Overlay for mobile */}
      {isMobile && sidebarOpen && (
        <div className="sidebar-overlay" onClick={() => setSidebarOpen(false)}></div>
      )}

      {/* SIDEBAR */}
      <aside className={`sidebar-container-dash ${sidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-logo-dash">TailorMap Admin</div>

        <div className="sidebar-menu-section-dash">

          <NavLink
            to="/"
            className={({ isActive }) =>
              `sidebar-item-dash ${isActive ? "active-dash" : ""}`
            }
            onClick={handleLinkClick}
          >
            <BarChart3 size={18} />
            <span>Dashboard</span>
          </NavLink>

          <NavLink
            to="/customers"
            className={({ isActive }) =>
              `sidebar-item-dash ${isActive ? "active-dash" : ""}`
            }
            onClick={handleLinkClick}
          >
            <Users size={18} />
            <span>Customers</span>
          </NavLink>

          <NavLink
            to="/vendors"
            className={({ isActive }) =>
              `sidebar-item-dash ${isActive ? "active-dash" : ""}`
            }
            onClick={handleLinkClick}
          >
            <Store size={18} />
            <span>Vendors</span>
          </NavLink>

          <NavLink
            to="/pending-approvals"
            className={({ isActive }) =>
              `sidebar-item-dash ${isActive ? "active-dash" : ""}`
            }
            onClick={handleLinkClick}
          >
            <CheckCircle2 size={18} />
            <span>Pending Approvals</span>
          </NavLink>
        </div>

        <div className="sidebar-menu-section-dash">
          <p className="sidebar-title-dash">PLATFORM</p>

          <NavLink
            to="/enquiries"
            className={({ isActive }) =>
              `sidebar-item-dash ${isActive ? "active-dash" : ""}`
            }
            onClick={handleLinkClick}
          >
            <ClipboardList size={18} />
            <span>Enquiries</span>
          </NavLink>

          <NavLink
            to="/categories"
            className={({ isActive }) =>
              `sidebar-item-dash ${isActive ? "active-dash" : ""}`
            }
            onClick={handleLinkClick}
          >
            <MessageSquare size={18} />
            <span>Categories</span>
          </NavLink>

          <NavLink
            to="/reviews"
            className={({ isActive }) =>
              `sidebar-item-dash ${isActive ? "active-dash" : ""}`
            }
            onClick={handleLinkClick}
          >
            <Star size={18} />
            <span>Reviews</span>
          </NavLink>
        </div>

        <div className="sidebar-menu-section-dash">
          <p className="sidebar-title-dash">SYSTEM</p>

          <NavLink
            to="/analytics"
            className={({ isActive }) =>
              `sidebar-item-dash ${isActive ? "active-dash" : ""}`
            }
            onClick={handleLinkClick}
          >
            <BarChart3 size={18} />
            <span>Analytics</span>
          </NavLink>

          <NavLink
            to="/settings"
            className={({ isActive }) =>
              `sidebar-item-dash ${isActive ? "active-dash" : ""}`
            }
            onClick={handleLinkClick}
          >
            <Settings size={18} />
            <span>Settings</span>
          </NavLink>
        </div>
      </aside>

      {/* MAIN */}
      <div className="dashboard-main-dash">
        {/* HEADER */}
        <header className="dashboard-header-dash">
          <div className="search-container-dash">
            <Search size={18} className="search-icon-dash" />
            <input
              type="text"
              placeholder="Search vendors, customers, or enquiries..."
              className="dashboard-search-dash"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

        <div className="dashboard-header-right-dash">
  <button className="add-vendor-btn-dash">+ Add Vendor</button>

  {/* Notification Icon with Red Dot */}
  <div className="notification-icon-dash">
    <Bell size={20} />
    <span className="notification-dot-dash"></span>
  </div>

  <div className="profile-box-dash">
    <img
      src="https://i.pravatar.cc/100"
      alt="Profile"
      className="profile-img-dash"
    />

    <div>
      <h4>Priya Sharma</h4>
      <p>Super Admin</p>
    </div>
  </div>
</div>
        </header>

        {/* DYNAMIC CONTENT - This changes based on route */}
        <div className="dashboard-content-dash">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default Layout;