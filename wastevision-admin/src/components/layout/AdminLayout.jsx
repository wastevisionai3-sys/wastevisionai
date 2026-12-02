
import { useEffect, useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import "./AdminLayout.css";

const menuItems = [
  { name: "Dashboard", path: "/admin/dashboard", icon: "▦" },
  { name: "Complaints", path: "/admin/complaints", icon: "▤" },
  { name: "Smart Bins", path: "/admin/bins", icon: "▥" },
  { name: "Collectors", path: "/admin/collectors", icon: "♙" },
  { name: "Task Assignment", path: "/admin/tasks", icon: "▧" },
  { name: "Live Tracking", path: "/admin/tracking", icon: "◎" },
  { name: "Reports & Analytics", path: "/admin/reports", icon: "▨" },
  { name: "Citizen Management", path: "/admin/citizens", icon: "♧" },
  { name: "Zone Management", path: "/admin/zones", icon: "⌖" },
  { name: "Waste Categories", path: "/admin/waste-categories", icon: "♻" },
  { name: "Settings", path: "/admin/settings", icon: "⚙" },
];

function AdminLayout() {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  function handleLogout() {
    closeMenu();
    navigate("/");
  }

  function handleNavigation() {
    closeMenu();
  }

  // Close mobile menu when Escape is pressed
  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === "Escape") {
        closeMenu();
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  // Prevent background scrolling while mobile menu is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <div className="admin-layout">

      {/* MOBILE OVERLAY */}
      {menuOpen && (
        <button
          type="button"
          className="sidebar-overlay"
          onClick={closeMenu}
          aria-label="Close navigation menu"
          tabIndex={0}
        />
      )}

      {/* SIDEBAR */}
      <aside
        className={`admin-sidebar ${menuOpen ? "sidebar-open" : ""}`}
        aria-label="Admin navigation"
        aria-hidden={!menuOpen && window.innerWidth <= 768}
      >
        <div className="sidebar-brand">

          <div className="brand-icon">♻</div>

          <div>
            <h2>WasteVision AI</h2>
            <p>ADMINISTRATION</p>
          </div>

          <button
            type="button"
            className="sidebar-close"
            onClick={closeMenu}
            aria-label="Close navigation menu"
          >
            ×
          </button>

        </div>

        <div className="sidebar-divider"></div>

        <p className="menu-heading">MAIN MENU</p>

        <nav className="sidebar-menu">

          {menuItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={handleNavigation}
              className={({ isActive }) =>
                isActive ? "menu-link active" : "menu-link"
              }
            >
              <span className="menu-icon">{item.icon}</span>
              <span>{item.name}</span>
            </NavLink>
          ))}

        </nav>

        {/* SIDEBAR BOTTOM */}
        <div className="sidebar-bottom">

          <div className="admin-profile">

            <div className="profile-avatar">A</div>

            <div className="profile-details">
              <h4>Administrator</h4>
              <p>Admin Account</p>
            </div>

          </div>

          <button
            type="button"
            className="logout-button"
            onClick={handleLogout}
          >
            <span>↪</span>
            Sign Out
          </button>

        </div>

      </aside>

      {/* MAIN CONTENT */}
      <main className="admin-main">

        {/* TOPBAR */}
        <header className="admin-topbar">

          <div className="topbar-left">

            <button
              type="button"
              className="mobile-menu-button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
            >
              ☰
            </button>

            <div>
              <h3>Waste Management System</h3>

              <p>
                Smart Monitoring. Intelligent Reporting. Cleaner Cities.
              </p>
            </div>

          </div>

          <div className="topbar-right">

            <div className="system-indicator">
              <span className="status-dot"></span>
              System Interface
            </div>

            <div className="topbar-avatar">A</div>

          </div>

        </header>

        {/* PAGE CONTENT */}
        <section className="admin-content">
          <Outlet />
        </section>

      </main>

    </div>
  );
}

export default AdminLayout;
