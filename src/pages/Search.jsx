import React, { useEffect, useState } from "react";
import axios from "../api/axios";

const Search = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [currentSlide, setCurrentSlide] = useState({});

  /* ================= SEARCH ================= */
  useEffect(() => {
    if (!searchQuery.trim()) {
      setSearchResults([]);
      return;
    }

    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const res = await axios.get(
          `/properties/search?query=${encodeURIComponent(searchQuery)}`
        );
        setSearchResults(res.data.properties || []);
      } catch {
        setSearchResults([]);
      } finally {
        setLoading(false);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  /* ================= AUTO SLIDER ================= */
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => {
        const updated = { ...prev };
        searchResults.forEach((p) => {
          if (p.images?.length > 1) {
            updated[p._id] =
              ((prev[p._id] || 0) + 1) % p.images.length;
          }
        });
        return updated;
      });
    }, 2500);

    return () => clearInterval(interval);
  }, [searchResults]);

  /* ================= CONTACT OWNER ================= */
  const handleContactOwner = async (propertyId) => {
    try {
      const res = await axios.post(
        `/contact-requests/${propertyId}`,
        {},
        { withCredentials: true }
      );
      alert(res.data.message || "Contact request sent");
    } catch (err) {
      alert(
        err.response?.data?.message ||
          "Please login to contact owner"
      );
    }
  };

  return (
    <div style={styles.page}>
      <h1 style={styles.heading}>Search Properties</h1>

      <div style={styles.searchBox}>
        <input
          style={styles.input}
          placeholder="🔍 Search by name or location..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {loading ? (
        <p style={styles.center}>Searching...</p>
      ) : searchResults.length === 0 && searchQuery ? (
        <p style={styles.center}>No properties found</p>
      ) : (
        <div style={styles.grid}>
          {searchResults.map((prop) => {
            const index = currentSlide[prop._id] || 0;

            return (
              <div key={prop._id} style={styles.card}>
                {/* IMAGE */}
                <div style={styles.slider}>
                  {prop.images?.length ? (
                    <img
                      src={prop.images[index]}
                      alt={prop.title}
                      style={styles.image}
                    />
                  ) : (
                    <div style={styles.noImage}>No Image</div>
                  )}
                </div>

                {/* DETAILS */}
                <div style={styles.info}>
                  <p style={styles.row}>
                    <span style={styles.label}>Name:</span>
                    <span>{prop.title || "-"}</span>
                  </p>

                  <p style={styles.row}>
                    <span style={styles.label}>Location:</span>
                    <span>{prop.location || "-"}</span>
                  </p>

                  <p style={styles.row}>
                    <span style={styles.label}>Price:</span>
                    <span style={styles.price}>
                      ₹ {prop.price?.toLocaleString() || "N/A"}
                    </span>
                  </p>

                  {/* CONTACT OWNER BUTTON */}
                  <button
                    style={styles.contactBtn}
                    onClick={() => handleContactOwner(prop._id)}
                  >
                    Contact Owner
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Search;

/* ================= STYLES ================= */

const styles = {
  page: {
    padding: "30px 20px",
    maxWidth: "1200px",
    margin: "auto",
    fontFamily: "system-ui",
  },

  heading: {
    textAlign: "center",
    marginBottom: "20px",
  },

  searchBox: {
    display: "flex",
    justifyContent: "center",
    marginBottom: "30px",
  },

  input: {
    width: "420px",
    padding: "12px",
    borderRadius: "10px",
    border: "1px solid #ccc",
  },

  center: {
    textAlign: "center",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 320px))",
    gap: "24px",
    justifyContent: "center",
  },

  card: {
    background: "#fff",
    borderRadius: "16px",
    overflow: "hidden",
    boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
  },

  slider: {
    height: "200px",
    background: "#e5e7eb",
  },

  image: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
  },

  noImage: {
    height: "100%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#6b7280",
  },

  info: {
    padding: "14px",
  },

  row: {
    display: "flex",
    gap: "6px",
    marginBottom: "6px",
    fontSize: "14px",
  },

  label: {
    fontWeight: "600",
    minWidth: "70px",
  },

  price: {
    fontWeight: "700",
    color: "#1D4ED8",
  },

  /* NEW BUTTON STYLE (UI consistent) */
  contactBtn: {
    marginTop: "10px",
    width: "100%",
    padding: "10px",
    borderRadius: "10px",
    border: "none",
    background: "#16a34a",
    color: "#fff",
    fontWeight: "600",
    cursor: "pointer",
  },
};
