import { useEffect, useState } from "react";
import API from "../api/axios";
import { useAuth } from "../context/AuthContext";

const MyInterestPage = () => {
  const { user } = useAuth();

  const [pendingProperties, setPendingProperties] = useState([]);
  const [dealDoneProperties, setDealDoneProperties] = useState([]);
  const [notInterestedProperties, setNotInterestedProperties] = useState([]);
  const [currentSlide, setCurrentSlide] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  /* ================= FETCH DATA ================= */
  const fetchProperties = async () => {
    try {
      setLoading(true);

      const [pendingRes, dealDoneRes, notInterestedRes] = await Promise.all([
        API.get("/contact-requests/user-pending"),
        API.get("/contact-requests/user-deal-done"),
        API.get("/contact-requests/user-not-interested"),
      ]);

      setPendingProperties(
        (pendingRes.data.requests || []).map((req) => ({
          ...req.propertyId,
          requestId: req._id,
        }))
      );

      setDealDoneProperties(
        (dealDoneRes.data.requests || []).map((req) => ({
          ...req.propertyId,
          requestId: req._id,
        }))
      );

      setNotInterestedProperties(
        (notInterestedRes.data.requests || []).map((req) => ({
          ...req.propertyId,
          requestId: req._id,
        }))
      );
    } catch (err) {
      setError("Failed to load properties");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProperties();
  }, []);

  /* ================= AUTO SLIDER ================= */
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => {
        const updated = { ...prev };
        [
          ...pendingProperties,
          ...dealDoneProperties,
          ...notInterestedProperties,
        ].forEach((p) => {
          if (p.images?.length > 1) {
            updated[p.requestId] =
              ((prev[p.requestId] || 0) + 1) % p.images.length;
          }
        });
        return updated;
      });
    }, 2500);

    return () => clearInterval(interval);
  }, [pendingProperties, dealDoneProperties, notInterestedProperties]);

  /* ================= ACTIONS ================= */
  const handleMoveToPending = async (id) => {
    await API.patch(`/contact-requests/set-pending/${id}`);
    fetchProperties();
  };

  const handleDelete = async (id) => {
    await API.delete(`/contact-requests/${id}`);
    fetchProperties();
  };

  if (loading) return <p style={styles.center}>Loading...</p>;
  if (error) return <p style={styles.center}>{error}</p>;

  /* ================= RENDER SECTION ================= */
  const renderSection = (title, properties, section) => (
    <>
      <h2 style={styles.sectionTitle}>{title}</h2>

      {properties.length === 0 ? (
        <p style={styles.center}>No properties found</p>
      ) : (
        <div style={styles.grid}>
          {properties.map((prop) => {
            const index = currentSlide[prop.requestId] || 0;

            return (
              <div key={prop.requestId} style={styles.card}>
                {/* IMAGE SLIDER */}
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

                  {prop.images?.length > 1 && (
                    <>
                      <button
                        style={{ ...styles.arrow, left: "10px" }}
                        onClick={() =>
                          setCurrentSlide((s) => ({
                            ...s,
                            [prop.requestId]:
                              index === 0
                                ? prop.images.length - 1
                                : index - 1,
                          }))
                        }
                      >
                        ❮
                      </button>

                      <button
                        style={{ ...styles.arrow, right: "10px" }}
                        onClick={() =>
                          setCurrentSlide((s) => ({
                            ...s,
                            [prop.requestId]:
                              (index + 1) % prop.images.length,
                          }))
                        }
                      >
                        ❯
                      </button>
                    </>
                  )}
                </div>

                {/* DETAILS BELOW IMAGE */}
                <div style={styles.info}>
                  <h3 style={styles.title}>{prop.title}</h3>
                  <p style={styles.text}>📍 Location: {prop.location}</p>
                  <p style={styles.text}>
                    💰 Price: ₹{prop.price?.toLocaleString()}
                  </p>

                  <div style={styles.actions}>
                    {section !== "dealDone" && (
                      <button
                        style={styles.deleteBtn}
                        onClick={() => handleDelete(prop.requestId)}
                      >
                        Delete
                      </button>
                    )}

                    {section === "notInterested" && (
                      <button
                        style={styles.pendingBtn}
                        onClick={() =>
                          handleMoveToPending(prop.requestId)
                        }
                      >
                        Move to Pending
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </>
  );

  return (
    <div style={styles.page}>
      {renderSection("Pending Properties", pendingProperties, "pending")}
      {renderSection("Deal Done Properties", dealDoneProperties, "dealDone")}
      {renderSection(
        "Not Interested Properties",
        notInterestedProperties,
        "notInterested"
      )}
    </div>
  );
};

export default MyInterestPage;

/* ================= STYLES ================= */

const styles = {
  page: {
    padding: "20px",
    fontFamily: "system-ui",
  },

  sectionTitle: {
    textAlign: "center", // ✅ CENTER
    margin: "30px 0 20px",
    fontSize: "24px",
  },

  center: {
    textAlign: "center",
    marginTop: "10px",
  },

  grid: {
    display: "flex",
    flexWrap: "wrap",
    gap: "20px",
    justifyContent: "center",
  },

  card: {
    width: "300px",
    background: "#fff",
    borderRadius: "14px",
    overflow: "hidden",
    boxShadow: "0 10px 25px rgba(0,0,0,0.12)",
  },

  slider: {
    height: "220px",
    position: "relative",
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
    justifyContent: "center",
    alignItems: "center",
    background: "#e5e7eb",
  },

  arrow: {
    position: "absolute",
    top: "50%",
    transform: "translateY(-50%)",
    background: "rgba(0,0,0,0.5)",
    color: "#fff",
    border: "none",
    borderRadius: "50%",
    padding: "6px 10px",
    cursor: "pointer",
  },

  info: {
    padding: "12px",
  },

  title: {
    margin: "0 0 6px",
    fontSize: "18px",
  },

  text: {
    margin: "4px 0",
    fontSize: "14px",
  },

  actions: {
    display: "flex",
    gap: "8px",
    marginTop: "10px",
  },

  deleteBtn: {
    flex: 1,
    background: "#DC2626",
    color: "#fff",
    border: "none",
    padding: "8px",
    borderRadius: "8px",
    cursor: "pointer",
  },

  pendingBtn: {
    flex: 1,
    background: "#2563EB",
    color: "#fff",
    border: "none",
    padding: "8px",
    borderRadius: "8px",
    cursor: "pointer",
  },
};
