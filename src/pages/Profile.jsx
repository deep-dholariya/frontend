import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

const Profile = () => {
  const { user, logout, loading } = useAuth();
  const navigate = useNavigate();
  const [deleting, setDeleting] = useState(false);

  if (loading) return <p style={styles.center}>Loading...</p>;
  if (!user) return <p style={styles.center}>Not logged in</p>;

  const handleDeleteAccount = async () => {
    const confirmDelete = window.confirm(
      "Are you sure you want to permanently delete your account?"
    );
    if (!confirmDelete) return;

    try {
      setDeleting(true);
      await API.delete("/user/delete");
      alert("Account deleted successfully");
      logout();
    } catch (err) {
      alert(err.response?.data?.message || "Delete failed");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.heading}>My Profile</h2>

        {/* PROFILE INFO */}
        <div style={styles.infoBox}>
          <p style={styles.row}>
            <span style={styles.label}>Name:</span>
            <span style={styles.value}>{user.fullName}</span>
          </p>

          <p style={styles.row}>
            <span style={styles.label}>Email:</span>
            <span style={styles.value}>{user.email}</span>
          </p>

          <p style={styles.row}>
            <span style={styles.label}>Mobile:</span>
            <span style={styles.value}>{user.mobileNumber || "-"}</span>
          </p>

          <p style={styles.row}>
            <span style={styles.label}>Role:</span>
            <span style={styles.role}>{user.role}</span>
          </p>
        </div>

        {/* ACTION BUTTONS */}
        <button
          style={styles.primaryBtn}
          onClick={() => navigate("/edit-profile")}
        >
          Edit Profile
        </button>

        <button style={styles.primaryBtn} onClick={logout}>
          Logout
        </button>

        <button
          style={{
            ...styles.deleteBtn,
            opacity: deleting ? 0.7 : 1,
          }}
          onClick={handleDeleteAccount}
          disabled={deleting}
        >
          {deleting ? "Deleting..." : "Delete Account"}
        </button>
      </div>
    </div>
  );
};

export default Profile;

/* ================= STYLES ================= */

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#ffffff",
    padding: "20px",
    fontFamily: "system-ui",
  },

  card: {
    background: "#ffffff",
    width: "100%",
    maxWidth: "420px",
    padding: "30px",
    borderRadius: "16px",
    border: "1px solid #e2e8f0",
    boxShadow: "0 10px 25px rgba(0,0,0,0.08)",
  },

  heading: {
    textAlign: "center",
    marginBottom: "24px",
    color: "#1e3a8a",
    fontSize: "22px",
  },

  infoBox: {
    marginBottom: "26px",
  },

  row: {
    display: "flex",
    gap: "6px",
    padding: "10px 0",
    borderBottom: "1px solid #e5e7eb",
    fontSize: "14px",
  },

  label: {
    fontWeight: "600",
    color: "#1e293b",
    minWidth: "70px",
  },

  value: {
    color: "#334155",
  },

  role: {
    fontWeight: "600",
    color: "#2563EB",
    textTransform: "capitalize",
  },

  primaryBtn: {
    width: "100%",
    padding: "12px",
    marginTop: "12px",
    background: "#2563EB",
    color: "#ffffff",
    border: "none",
    borderRadius: "10px",
    fontSize: "15px",
    fontWeight: "600",
    cursor: "pointer",
  },

  deleteBtn: {
    width: "100%",
    padding: "12px",
    marginTop: "12px",
    background: "#DC2626",
    color: "#ffffff",
    border: "none",
    borderRadius: "10px",
    fontSize: "15px",
    fontWeight: "600",
    cursor: "pointer",
  },

  center: {
    textAlign: "center",
    marginTop: "50px",
    color: "#334155",
  },
};
