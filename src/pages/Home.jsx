import React, { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import axios from "../api/axios";

/* ================= HOME ================= */

const Home = () => {
  const { user } = useAuth();

  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [contacting, setContacting] = useState({});

  useEffect(() => {
    const fetchApprovedProperties = async () => {
      try {
        const res = await axios.get("/properties/approved");
        setProperties(res.data.properties || []);
      } catch {
        alert("Failed to load properties");
      } finally {
        setLoading(false);
      }
    };
    fetchApprovedProperties();
  }, []);

  const handleContactOwner = async (id) => {
    if (!user) return alert("Please login first");

    try {
      setContacting((p) => ({ ...p, [id]: true }));
      await axios.post(`/contact-requests/${id}`);
      alert("Contact request sent successfully");
    } catch {
      alert("Failed to send contact request");
    } finally {
      setContacting((p) => ({ ...p, [id]: false }));
    }
  };

  return (
    <div style={pageStyle}>
      {loading ? (
        <p style={center}>Loading...</p>
      ) : properties.length === 0 ? (
        <p style={center}>No approved properties found</p>
      ) : (
        <div style={gridStyle}>
          {properties.map((prop) => (
            <PropertyCard
              key={prop._id}
              prop={prop}
              onContact={handleContactOwner}
              contacting={contacting}
            />
          ))}
        </div>
      )}
    </div>
  );
};

/* ================= PROPERTY CARD ================= */

const PropertyCard = ({ prop, onContact, contacting }) => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!prop.images || prop.images.length <= 1) return;
    const interval = setInterval(
      () => setIndex((p) => (p + 1) % prop.images.length),
      3000
    );
    return () => clearInterval(interval);
  }, [prop.images]);

  return (
    <div style={cardStyle}>
      {prop.images?.length > 0 ? (
        <img
          src={prop.images[index]}
          alt={prop.title}
          style={imageStyle}
        />
      ) : (
        <div style={noImage}>No Image</div>
      )}

      <div style={cardBody}>
        <p style={rowText}>
          <span style={label}>Name :</span> {prop.title}
        </p>

        <p style={rowText}>
          <span style={label}>Location :</span> {prop.location}
        </p>

        <p style={rowText}>
          <span style={label}>Price :</span> ₹{" "}
          {Number(prop.price).toLocaleString("en-IN")}
        </p>

        <button
          style={contactBtn}
          onClick={() => onContact(prop._id)}
          disabled={contacting[prop._id]}
        >
          {contacting[prop._id] ? "Sending..." : "Contact Owner"}
        </button>
      </div>
    </div>
  );
};

/* ================= STYLES ================= */

const pageStyle = {
  maxWidth: "1300px",
  margin: "auto",
  padding: "30px 20px",
};

const center = { textAlign: "center" };

const gridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(380px, 1fr))",
  gap: "28px",
};

const cardStyle = {
  background: "#fff",
  borderRadius: "14px",
  overflow: "hidden",
  boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
  maxWidth: "450px",
  margin: "auto",
};

const imageStyle = {
  width: "400px",
  height: "350px",
  objectFit: "cover",
};

const cardBody = {
  padding: "18px",
};

const rowText = {
  fontSize: "15px",
  marginBottom: "10px",
  color: "#334155",
};

const label = {
  fontWeight: "600",
  color: "#1e293b",
};

const contactBtn = {
  marginTop: "14px",
  width: "100%",
  padding: "12px",
  background: "#2563EB",
  color: "#fff",
  border: "none",
  borderRadius: "8px",
  fontSize: "15px",
  cursor: "pointer",
};

const noImage = {
  height: "260px",
  background: "#f1f5f9",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  color: "#64748b",
};

export default Home;
