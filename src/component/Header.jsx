import React, { useState, useEffect } from "react";
import { FaUserCircle } from "react-icons/fa";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();

  const [menuOpen, setMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleNavigation = (path) => {
    navigate(path);
    setMenuOpen(false);
  };

  const isActive = (path) => location.pathname === path;

  const styles = {
    header: {
      backgroundColor: "#2563EB",
      color: "white",
      padding: "16px 32px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      position: "sticky",
      top: 0,
      zIndex: 1000,
    },
    logo: {
      fontSize: "28px",
      fontWeight: "bold",
      cursor: "pointer",
    },
    nav: {
      display: isMobile ? (menuOpen ? "flex" : "none") : "flex",
      flexDirection: isMobile ? "column" : "row",
      gap: "12px",
      marginTop: isMobile ? "12px" : "0",
      alignItems: isMobile ? "flex-start" : "center",
    },
    button: {
      backgroundColor: "transparent",
      border: "none",
      color: "white",
      padding: "8px 16px",
      borderRadius: "6px",
      cursor: "pointer",
      fontSize: "16px",
      transition: "0.3s",
      display: "flex",
      alignItems: "center",
      gap: "6px",
    },
    activeButton: {
      backgroundColor: "#1D4ED8",
    },
    mobileMenuButton: {
      display: isMobile ? "block" : "none",
      padding: "8px 16px",
      border: "1px solid white",
      borderRadius: "6px",
      background: "transparent",
      color: "white",
      cursor: "pointer",
      fontSize: "16px",
    },
    profileIcon: {
      fontSize: "28px",
    },
  };

  return (
    <header style={styles.header}>
      <div style={styles.logo} onClick={() => handleNavigation("/")}>
        Property rental
      </div>

      <nav style={styles.nav}>
        <button
          style={{ ...styles.button, ...(isActive("/") && styles.activeButton) }}
          onClick={() => handleNavigation("/")}
        >
          Home
        </button>

        <button
          style={{ ...styles.button, ...(isActive("/MyProperties") && styles.activeButton) }}
          onClick={() => handleNavigation("/MyProperties")}
        >
          MyProperties
        </button>

        <button
          style={{ ...styles.button, ...(isActive("/AddProperty") && styles.activeButton) }}
          onClick={() => handleNavigation("/AddProperty")}
        >
          AddProperty
        </button>

        <button
          style={{ ...styles.button, ...(isActive("/MyInterest") && styles.activeButton) }}
          onClick={() => handleNavigation("/MyInterest")}
        >
          My Interested Properties
        </button>

        {/* ✅ ADMIN ONLY */}
        {user?.role === "admin" && (
          <button
            style={{ ...styles.button, ...(isActive("/admin") && styles.activeButton) }}
            onClick={() => handleNavigation("/admin")}
          >
            Admin
          </button>
        )}

        <button
          style={{ ...styles.button, ...(isActive("/search") && styles.activeButton) }}
          onClick={() => handleNavigation("/search")}
        >
          Search
        </button>

        <button
          style={{ ...styles.button, ...(isActive("/profile") && styles.activeButton) }}
          onClick={() => handleNavigation("/profile")}
          title="Profile"
        >
          <FaUserCircle style={styles.profileIcon} />
        </button>
      </nav>

      {isMobile && (
        <button
          style={styles.mobileMenuButton}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? "Close" : "Menu"}
        </button>
      )}
    </header>
  );
};

export default Header;
