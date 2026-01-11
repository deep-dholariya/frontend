import React, { useState, useEffect } from "react";
import axios from "../api/axios";

const AddProperty = () => {
  const [title, setTitle] = useState("");
  const [location, setLocation] = useState("");
  const [price, setPrice] = useState("");
  const [images, setImages] = useState([]);
  const [preview, setPreview] = useState([]);
  const [current, setCurrent] = useState(0);
  const [error, setError] = useState("");

  /* Auto slide like Home page */
  useEffect(() => {
    if (preview.length <= 1) return;
    const interval = setInterval(() => {
      setCurrent((p) => (p + 1) % preview.length);
    }, 2500);
    return () => clearInterval(interval);
  }, [preview]);

  const handleImageChange = (e) => {
    setError("");
    const files = Array.from(e.target.files);

    if (files.length > 5) {
      setError("Maximum 5 images allowed");
      return;
    }

    const base64 = [];
    const previews = [];

    files.forEach((file) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        base64.push(reader.result);
        previews.push(reader.result);
        if (base64.length === files.length) {
          setImages(base64);
          setPreview(previews);
          setCurrent(0);
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!images.length) return setError("Please upload at least one image");

    try {
      await axios.post("/properties", {
        title,
        location,
        price,
        images,
      });
      alert("Property submitted for approval");
      setTitle("");
      setLocation("");
      setPrice("");
      setImages([]);
      setPreview([]);
      setError("");
    } catch {
      alert("Something went wrong");
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.heading}>Add New Property</h2>
        <p style={styles.subHeading}>
          Upload property images & fill details
        </p>

        <form onSubmit={handleSubmit} style={styles.form}>
          {/* INPUTS */}
          <input
            style={styles.input}
            placeholder="🏠 Property Name"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />

          <input
            style={styles.input}
            placeholder="📍 Location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            required
          />

          <input
            style={styles.input}
            type="number"
            placeholder="💰 Price"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            required
          />

          {/* IMAGE SLIDER */}
          {preview.length > 0 && (
            <div style={styles.slider}>
              <img src={preview[current]} alt="preview" style={styles.image} />

              {preview.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setCurrent(
                        current === 0 ? preview.length - 1 : current - 1
                      )
                    }
                    style={{ ...styles.arrow, left: "12px" }}
                  >
                    ❮
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setCurrent((current + 1) % preview.length)
                    }
                    style={{ ...styles.arrow, right: "12px" }}
                  >
                    ❯
                  </button>
                </>
              )}
            </div>
          )}

          {/* THUMBNAILS */}
          {preview.length > 1 && (
            <div style={styles.thumbRow}>
              {preview.map((img, i) => (
                <img
                  key={i}
                  src={img}
                  alt="thumb"
                  onClick={() => setCurrent(i)}
                  style={{
                    ...styles.thumb,
                    border:
                      current === i
                        ? "2px solid #fff"
                        : "2px solid transparent",
                  }}
                />
              ))}
            </div>
          )}

          {/* CHOOSE IMAGE BUTTON */}
          <label style={styles.fileBtn}>
            📸 Choose Images
            <input
              type="file"
              multiple
              accept="image/*"
              hidden
              onChange={handleImageChange}
            />
          </label>

          {error && <p style={styles.error}>{error}</p>}

          {/* SUBMIT BUTTON */}
          <button type="submit" style={styles.submitBtn}>
            Submit Property
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddProperty;

/* ================= STYLES ================= */

const styles = {
  page: {
    minHeight: "80vh",
    background: "#ffffff",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "30px 20px",
    fontFamily: "system-ui, sans-serif",
  },

  card: {
    width: "100%",
    maxWidth: "560px",
    background: "linear-gradient(135deg, #2563EB, #1D4ED8)",
    borderRadius: "24px",
    padding: "30px",
    color: "#fff",
    boxShadow: "0 22px 45px rgba(0,0,0,0.25)",
  },

  heading: {
    textAlign: "center",
    fontSize: "30px",
    marginBottom: "6px",
  },

  subHeading: {
    textAlign: "center",
    fontSize: "14px",
    opacity: 0.9,
    marginBottom: "18px",
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },

  input: {
    padding: "14px",
    borderRadius: "12px",
    border: "none",
    fontSize: "15px",
    outline: "none",
  },

  /* 🔥 INCREASED IMAGE HEIGHT */
  slider: {
    height: "360px",
    borderRadius: "18px",
    overflow: "hidden",
    position: "relative",
    background: "#0f172a",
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
    background: "rgba(0,0,0,0.55)",
    border: "none",
    color: "#fff",
    fontSize: "24px",
    padding: "6px 14px",
    borderRadius: "50%",
    cursor: "pointer",
  },

  thumbRow: {
    display: "flex",
    gap: "8px",
    overflowX: "auto",
  },

  thumb: {
    width: "65px",
    height: "55px",
    objectFit: "cover",
    borderRadius: "10px",
    cursor: "pointer",
  },

  fileBtn: {
    background: "#38BDF8",
    color: "#0F172A",
    padding: "12px",
    borderRadius: "12px",
    textAlign: "center",
    cursor: "pointer",
    fontWeight: "600",
  },

  submitBtn: {
    padding: "15px",
    borderRadius: "14px",
    border: "none",
    background: "#ffffff",
    color: "#1D4ED8",
    fontSize: "16px",
    fontWeight: "700",
    cursor: "pointer",
  },

  error: {
    color: "#FFCDD2",
    textAlign: "center",
    fontSize: "14px",
  },
};
