import { useState, useLayoutEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";

const Signup = () => {
  const [form, setForm] = useState({ fullName: "", email: "", mobileNumber: "", password: "" });
  const [error, setError] = useState("");
  const { signup } = useAuth();
  const navigate = useNavigate();

  // Inline global reset to prevent scrollbars
  useLayoutEffect(() => {
    document.body.style.margin = "0";
    document.body.style.padding = "0";
    document.body.style.overflow = "hidden"; // no scrollbars
    document.body.style.width = "100%";
    document.body.style.height = "100%";
    return () => {
      document.body.style.margin = "";
      document.body.style.padding = "";
      document.body.style.overflow = "";
      document.body.style.width = "";
      document.body.style.height = "";
    };
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await signup(form);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Signup failed");
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.heading}>Signup</h1>
        <p style={styles.subHeading}>Create your account to get started</p>

        <form onSubmit={handleSubmit} style={styles.form}>
          <input
            name="fullName"
            type="text"
            placeholder="Full Name"
            value={form.fullName}
            onChange={handleChange}
            style={styles.input}
            required
          />
          <input
            name="email"
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            style={styles.input}
            required
          />
          <input
            name="mobileNumber"
            type="text"
            placeholder="Mobile Number"
            value={form.mobileNumber}
            onChange={handleChange}
            style={styles.input}
            required
          />
          <input
            name="password"
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            style={styles.input}
            required
          />
          {error && <p style={styles.error}>{error}</p>}
          <button type="submit" style={styles.button}>Signup</button>
        </form>

        <div style={styles.links}>
          <Link to="/login" style={styles.link}>Already have an account? Login</Link>
        </div>
      </div>
    </div>
  );
};

export default Signup;

/* ---------------- STYLES ---------------- */

const styles = {
  page: {
    width: "100%",
    height: "100vh",
    overflow: "hidden", // remove scrollbars
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #0d47a1, #1976d2)",
    fontFamily: "Arial, sans-serif",
  },

  card: {
    width: "100%",
    maxWidth: "380px",
    padding: "30px",
    borderRadius: "12px",
    backgroundColor: "#fff",
    boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
    textAlign: "center",
  },

  heading: {
    fontSize: "28px",
    color: "#0d47a1",
    marginBottom: "6px",
  },

  subHeading: {
    fontSize: "14px",
    color: "#555",
    marginBottom: "25px",
  },

  form: { display: "flex", flexDirection: "column" },

  input: {
    padding: "12px",
    marginBottom: "15px",
    borderRadius: "8px",
    border: "1px solid #cfd8dc",
    fontSize: "15px",
    outline: "none",
  },

  button: {
    padding: "12px",
    borderRadius: "8px",
    border: "none",
    backgroundColor: "#1976d2",
    color: "#fff",
    fontSize: "16px",
    fontWeight: "bold",
    cursor: "pointer",
  },

  error: {
    color: "red",
    fontSize: "14px",
    marginBottom: "10px",
  },

  links: {
    marginTop: "20px",
    display: "flex",
    justifyContent: "center",
  },

  link: {
    color: "#1976d2",
    textDecoration: "none",
    fontSize: "14px",
    fontWeight: "bold",
  },
};
