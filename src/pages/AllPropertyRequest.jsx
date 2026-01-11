import { useEffect, useState } from "react";
import API from "../api/axios";

const AllPropertyRequest = () => {
  const [pendingProps, setPendingProps] = useState([]);
  const [approvedProps, setApprovedProps] = useState([]);
  const [rejectedProps, setRejectedProps] = useState([]);
  const [completedProps, setCompletedProps] = useState([]);
  const [currentSlides, setCurrentSlides] = useState({});
  const [loadingId, setLoadingId] = useState(null);

  /* ================= FETCH ALL ================= */
  useEffect(() => {
    const fetchAll = async () => {
      try {
        const [p, a, r, c] = await Promise.all([
          API.get("/properties/pending"),
          API.get("/properties/approvedd"),
          API.get("/properties/rejected"),
          API.get("/properties/completed"),
        ]);

        console.log("🟡 Pending API Response:", p.data);
      console.log("🟢 Approved API Response:", a.data);
      console.log("🔴 Rejected API Response:", r.data);
      console.log("🔵 Completed API Response:", c.data);

        setPendingProps(p.data?.properties || []);
        setApprovedProps(a.data?.properties || []);
        setRejectedProps(r.data?.properties || []);
        setCompletedProps(c.data?.properties || []);
      } catch (err) {
        console.error("Fetch failed:", err);
      }
    };

    fetchAll();
  }, []);

  /* ================= AUTO SLIDER ================= */
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlides((prev) => {
        const updated = { ...prev };

        [
          ...pendingProps,
          ...approvedProps,
          ...rejectedProps,
          ...completedProps,
        ].forEach((p) => {
          if (p.images?.length > 1) {
            updated[p._id] = ((prev[p._id] || 0) + 1) % p.images.length;
          }
        });

        return updated;
      });
    }, 2500);

    return () => clearInterval(interval);
  }, [pendingProps, approvedProps, rejectedProps, completedProps]);

  /* ================= STATUS UPDATE ================= */
  const updateStatus = async (id, action) => {
    try {
      setLoadingId(id);

      const res = await API.put(`/properties/${id}/${action}`);
      const updated = res.data.property;

      setPendingProps((p) => p.filter((i) => i._id !== id));
      setApprovedProps((p) => p.filter((i) => i._id !== id));
      setRejectedProps((p) => p.filter((i) => i._id !== id));
      setCompletedProps((p) => p.filter((i) => i._id !== id));

      if (updated.status === "pending") setPendingProps((p) => [updated, ...p]);
      if (updated.status === "approved") setApprovedProps((p) => [updated, ...p]);
      if (updated.status === "rejected") setRejectedProps((p) => [updated, ...p]);
      if (updated.status === "completed") setCompletedProps((p) => [updated, ...p]);
    } catch (err) {
      console.error("Status update failed:", err);
    } finally {
      setLoadingId(null);
    }
  };

  /* ================= CARD ================= */
  const Card = ({ p, type }) => (
    <div style={styles.card}>
      <div style={styles.slider}>
        <img
          src={p.images?.[currentSlides[p._id] || 0]}
          alt={p.title}
          style={styles.image}
        />

        {p.images?.length > 1 && (
          <>
            <button
              style={{ ...styles.arrow, left: 10 }}
              onClick={() =>
                setCurrentSlides((s) => ({
                  ...s,
                  [p._id]:
                    (s[p._id] || 0) === 0
                      ? p.images.length - 1
                      : (s[p._id] || 0) - 1,
                }))
              }
            >
              ❮
            </button>

            <button
              style={{ ...styles.arrow, right: 10 }}
              onClick={() =>
                setCurrentSlides((s) => ({
                  ...s,
                  [p._id]: ((s[p._id] || 0) + 1) % p.images.length,
                }))
              }
            >
              ❯
            </button>
          </>
        )}
      </div>

      <div style={styles.info}>
        <h3 style={styles.title}>{p.title}</h3>
        <p style={styles.meta}>📍 {p.location}</p>
        <p style={styles.meta}>₹ {p.price}</p>
        <p style={styles.status}>Status: {p.status}</p>

        {/* ❌ NO BUTTONS FOR COMPLETED */}
        {type !== "completed" && (
          <div style={styles.btnRow}>
            {type !== "pending" && (
              <button
                disabled={loadingId === p._id}
                style={styles.pendingBtn}
                onClick={() => updateStatus(p._id, "pending")}
              >
                Pending
              </button>
            )}

            {type !== "approved" && (
              <button
                disabled={loadingId === p._id}
                style={styles.approveBtn}
                onClick={() => updateStatus(p._id, "approve")}
              >
                Approve
              </button>
            )}

            {type !== "rejected" && (
              <button
                disabled={loadingId === p._id}
                style={styles.rejectBtn}
                onClick={() => updateStatus(p._id, "reject")}
              >
                Reject
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );

  const Section = ({ title, data, type }) => (
    <>
      <h2 style={styles.heading}>{title}</h2>
      <div style={styles.grid}>
        {data.map((p) => (
          <Card key={p._id} p={p} type={type} />
        ))}
      </div>
    </>
  );

  return (
    <div style={styles.page}>
      <Section title="Pending Properties" data={pendingProps} type="pending" />
      <Section title="Approved Properties" data={approvedProps} type="approved" />
      <Section title="Rejected Properties" data={rejectedProps} type="rejected" />
      <Section title="Completed Properties" data={completedProps} type="completed" />
    </div>
  );
};

export default AllPropertyRequest;

/* ================= STYLES ================= */

const styles = {
  page: {
    background: "#f9fafb",
    minHeight: "100vh",
    padding: "30px",
  },
  heading: {
    textAlign: "center",
    fontSize: "28px",
    margin: "40px 0 20px",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(320px,1fr))",
    gap: "24px",
    maxWidth: "1200px",
    margin: "auto",
  },
  card: {
    background: "#fff",
    borderRadius: "20px",
    overflow: "hidden",
    boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
    maxWidth: "400px",
    width: "100%",
    margin: "auto",
  },
  slider: {
    height: "350px",
    position: "relative",
  },
  image: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
  },
  arrow: {
    position: "absolute",
    top: "50%",
    transform: "translateY(-50%)",
    background: "rgba(0,0,0,0.5)",
    border: "none",
    color: "#fff",
    padding: "6px 12px",
    borderRadius: "50%",
    cursor: "pointer",
  },
  info: {
    padding: "20px",
  },
  title: {
    fontSize: "20px",
    marginBottom: "6px",
  },
  meta: {
    fontSize: "14px",
  },
  status: {
    fontWeight: "600",
    marginTop: "6px",
  },
  btnRow: {
    display: "flex",
    gap: "10px",
    marginTop: "14px",
  },
  pendingBtn: {
    flex: 1,
    background: "#f59e0b",
    color: "#fff",
    border: "none",
    padding: "10px",
    borderRadius: "10px",
    cursor: "pointer",
  },
  approveBtn: {
    flex: 1,
    background: "#16a34a",
    color: "#fff",
    border: "none",
    padding: "10px",
    borderRadius: "10px",
    cursor: "pointer",
  },
  rejectBtn: {
    flex: 1,
    background: "#dc2626",
    color: "#fff",
    border: "none",
    padding: "10px",
    borderRadius: "10px",
    cursor: "pointer",
  },
};
    