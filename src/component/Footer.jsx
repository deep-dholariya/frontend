import React, { useState, useEffect } from "react";

const Footer = () => {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const styles = {
    footer: {
      backgroundColor: "#ffffff",
      borderTop: "1px solid #e5e7eb",
      color: "#374151",
      padding: "32px",
      fontSize: "15px",
    },
    sectionContainer: {
      display: "flex",
      flexDirection: isMobile ? "column" : "row",
      gap: "32px",
      alignItems: "flex-start",
    },

    /* ABOUT → BIGGER */
    aboutSection: {
      flex: 2, // 👈 MORE SPACE
      minWidth: "280px",
    },

    /* FOLLOW + CONTACT → SMALLER */
    smallSection: {
      flex: 1, // 👈 LESS SPACE
      minWidth: "200px",
    },

    title: {
      fontSize: "17px",
      fontWeight: "600",
      color: "#2563EB",
      marginBottom: "8px", // 👈 LESS GAP
      textAlign: "left",
    },

    text: {
      lineHeight: "1.6",
      marginBottom: "6px", // 👈 REMOVE EXTRA SPACE
    },

    linkButtonsContainer: {
      display: "flex",
      gap: "8px",
      flexWrap: "wrap",
    },

    linkButton: {
      backgroundColor: "#2563EB",
      color: "white",
      padding: "6px 12px", // 👈 COMPACT
      border: "none",
      borderRadius: "6px",
      cursor: "pointer",
      fontSize: "14px",
      transition: "0.3s",
    },

    bottom: {
      textAlign: "center",
      color: "#6B7280",
      paddingTop: "16px",
      borderTop: "1px solid #e5e7eb",
      marginTop: "24px",
      fontSize: "14px",
    },
  };

  return (
    <footer style={styles.footer}>
      <div style={styles.sectionContainer}>
        {/* ABOUT (WIDER) */}
        <div style={styles.aboutSection}>
          <h3 style={styles.title}>About MyWebsite</h3>
          <p style={styles.text}>
            MyWebsite is a trusted platform for finding rental properties.
            We help tenants and landlords connect easily with verified
            listings and reliable support.
          </p>
        </div>

        {/* FOLLOW US (COMPACT) */}
        <div style={styles.smallSection}>
          <h3 style={styles.title}>Follow Us</h3>
          <div style={styles.linkButtonsContainer}>
            <button style={styles.linkButton}>Facebook</button>
            <button style={styles.linkButton}>Twitter</button>
            <button style={styles.linkButton}>LinkedIn</button>
          </div>
        </div>

        {/* CONTACT (COMPACT) */}
        <div style={styles.smallSection}>
          <h3 style={styles.title}>Contact Us</h3>
          <p style={styles.text}>Email: support@mywebsite.com</p>
          <p style={styles.text}>Phone: +91 123 456 7890</p>
        </div>
      </div>

      <div style={styles.bottom}>
        © {new Date().getFullYear()} MyWebsite. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
