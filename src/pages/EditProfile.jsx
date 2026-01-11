import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import API from "../api/axios";
import { useNavigate } from "react-router-dom";

const EditProfile = () => {
  const { user, setUser } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: user.fullName || "",
    email: user.email || "",
    mobileNumber: user.mobileNumber || "",
    currentPassword: "",
  });

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    try {
      setLoading(true);
      const res = await API.put("/user/profile", form);
      setUser(res.data.user);
      setMessage("Profile updated successfully");

      setTimeout(() => navigate("/profile"), 1200);
    } catch (err) {
      setError(err.response?.data?.message || "Update failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.heading}>Edit Profile</h2>

        <form onSubmit={handleSubmit} style={styles.form}>
          {/* FULL NAME */}
          <div style={styles.formRow}>
            <label style={styles.label}>Full Name</label>
            <input
              type="text"
              name="fullName"
              value={form.fullName}
              onChange={handleChange}
              style={styles.input}
              required
            />
          </div>

          {/* EMAIL */}
          <div style={styles.formRow}>
            <label style={styles.label}>Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              style={styles.input}
              required
            />
          </div>

          {/* MOBILE */}
          <div style={styles.formRow}>
            <label style={styles.label}>Mobile Number</label>
            <input
              type="text"
              name="mobileNumber"
              value={form.mobileNumber}
              onChange={handleChange}
              style={styles.input}
              required
            />
          </div>

          {/* PASSWORD */}
          <div style={styles.formRow}>
            <label style={styles.label}>Current Password</label>
            <input
              type="password"
              name="currentPassword"
              value={form.currentPassword}
              onChange={handleChange}
              style={styles.input}
              required
            />
          </div>

          {/* MESSAGES */}
          {message && <p style={styles.success}>{message}</p>}
          {error && <p style={styles.error}>{error}</p>}

          {/* BUTTONS */}
          <button type="submit" style={styles.saveBtn} disabled={loading}>
            {loading ? "Updating..." : "Update Profile"}
          </button>

          <button
            type="button"
            style={styles.cancelBtn}
            onClick={() => navigate("/profile")}
          >
            Cancel
          </button>
        </form>
      </div>
    </div>
  );
};

export default EditProfile;

/* ================= STYLES ================= */

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#f9fafb",
    padding: "20px",
    fontFamily: "system-ui",
  },

  card: {
    width: "100%",
    maxWidth: "420px",
    background: "#ffffff",
    padding: "28px",
    borderRadius: "18px",
    boxShadow: "0 14px 35px rgba(0,0,0,0.15)",
  },

  heading: {
    textAlign: "center",
    marginBottom: "20px",
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "14px",
  },

  formRow: {
    display: "flex",
    flexDirection: "column",
  },

  label: {
    fontSize: "14px",
    fontWeight: "600",
    marginBottom: "6px",
    color: "#374151",
  },

  input: {
    padding: "12px",
    borderRadius: "10px",
    border: "1px solid #d1d5db",
    fontSize: "15px",
    outline: "none",
  },

  success: {
    color: "#16A34A",
    textAlign: "center",
    fontSize: "14px",
    marginTop: "6px",
  },

  error: {
    color: "#DC2626",
    textAlign: "center",
    fontSize: "14px",
    marginTop: "6px",
  },

  saveBtn: {
    marginTop: "10px",
    padding: "12px",
    borderRadius: "12px",
    border: "none",
    background: "#2563EB",
    color: "#fff",
    fontSize: "15px",
    fontWeight: "600",
    cursor: "pointer",
  },

  cancelBtn: {
    padding: "12px",
    borderRadius: "12px",
    border: "none",
    background: "#e5e7eb",
    color: "#111827",
    fontSize: "15px",
    fontWeight: "600",
    cursor: "pointer",
  },
};
