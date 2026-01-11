import { useEffect, useState } from "react";
import API from "../api/axios";

const AllContactRequests = () => {
  const [pending, setPending] = useState([]);
  const [dealDone, setDealDone] = useState([]);
  const [notInterested, setNotInterested] = useState([]);
  const [loadingId, setLoadingId] = useState(null);

  /* ================= FETCH ALL ================= */
  const fetchAll = async () => {
    try {
      const [p, d, n] = await Promise.all([
        API.get("/contact-requests/pending"),
        API.get("/contact-requests/deal-done"),
        API.get("/contact-requests/not-interested"),
      ]);

      setPending(p.data.requests || []);
      setDealDone(d.data.requests || []);
      setNotInterested(n.data.requests || []);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchAll();
  }, []);

  /* ================= UPDATE STATUS (SAFE WAY) ================= */
  const updateStatus = async (id, action) => {
    try {
      setLoadingId(id);
      await API.put(`/contact-requests/${id}/${action}`);
      await fetchAll(); // 🔥 FIX: reload state safely
    } catch (err) {
      console.error("Update failed", err);
    } finally {
      setLoadingId(null);
    }
  };

  /* ================= CARD ================= */
  const Card = ({ r, type }) => (
    <div style={styles.card}>
      {r.propertyId?.images?.[0] && (
        <img
          src={r.propertyId.images[0]}
          alt=""
          style={styles.image}
        />
      )}

      <div style={styles.info}>
        <h3 style={styles.title}>{r.propertyId?.title}</h3>

        {/* INTERESTED USER */}
        <div style={styles.userBox}>
          <h4>Interested User</h4>
          <p>Name: {r.interestedUserId?.fullName}</p>
          <p>Email: {r.interestedUserId?.email}</p>
          <p>Mobile: {r.interestedUserId?.mobileNumber}</p>
          <p>Role: {r.interestedUserId?.role}</p>
        </div>

        {/* OWNER USER */}
        <div style={styles.userBox}>
          <h4>Owner</h4>
          <p>Name: {r.ownerUserId?.fullName}</p>
          <p>Email: {r.ownerUserId?.email}</p>
          <p>Mobile: {r.ownerUserId?.mobileNumber}</p>
          <p>Role: {r.ownerUserId?.role}</p>
        </div>

        <p style={styles.status}>Status: {r.status}</p>

        {type === "pending" && (
          <div style={styles.btnRow}>
            <button
              disabled={loadingId === r._id}
              style={styles.approveBtn}
              onClick={() => updateStatus(r._id, "deal-done")}
            >
              Deal Done
            </button>

            <button
              disabled={loadingId === r._id}
              style={styles.rejectBtn}
              onClick={() => updateStatus(r._id, "not-interested")}
            >
              Not Interested
            </button>
          </div>
        )}
      </div>
    </div>
  );

  /* ================= SECTION ================= */
  const Section = ({ title, data, type }) => (
    <>
      <h2 style={styles.heading}>{title}</h2>
      <div style={styles.grid}>
        {data.length === 0
          ? <p style={{ textAlign: "center" }}>No records</p>
          : data.map(r => (
              <Card key={r._id} r={r} type={type} />
            ))}
      </div>
    </>
  );

  return (
    <div style={styles.page}>
      <Section title="Pending Contact Requests" data={pending} type="pending" />
      <Section title="Deal Done" data={dealDone} type="deal-done" />
      <Section title="Not Interested" data={notInterested} type="not-interested" />
    </div>
  );
};

export default AllContactRequests;

/* ================= STYLES ================= */

const styles = {
  page: {
    background: "#f9fafb",
    minHeight: "100vh",
    padding: "30px",
  },

  heading: {
    textAlign: "center",
    fontSize: "26px",
    margin: "40px 0 20px",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(350px,1fr))",
    gap: "24px",
    maxWidth: "1200px",
    margin: "auto",
  },

  card: {
    background: "#fff",
    borderRadius: "20px",
    overflow: "hidden",
    boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
    maxWidth: "420px",
    margin: "auto",
  },

  image: {
    width: "400px",
    height: "350px",
    objectFit: "cover",
  },

  info: {
    padding: "20px",
  },

  title: {
    fontSize: "20px",
    marginBottom: "10px",
  },

  userBox: {
    background: "#f1f5f9",
    padding: "10px",
    borderRadius: "10px",
    marginBottom: "10px",
    fontSize: "14px",
  },

  status: {
    marginTop: "6px",
    fontWeight: "600",
  },

  btnRow: {
    display: "flex",
    gap: "10px",
    marginTop: "14px",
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
