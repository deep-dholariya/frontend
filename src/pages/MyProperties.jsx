import React, { useEffect, useState } from "react";
import axios from "../api/axios";

const MyProperties = () => {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentSlides, setCurrentSlides] = useState({});
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({
    title: "",
    location: "",
    price: "",
    images: [],
  });
  const [newFiles, setNewFiles] = useState([]);

  const fetchMyProperties = async () => {
    try {
      const res = await axios.get("/properties/my", {
        withCredentials: true,
      });
      setProperties(res.data.properties || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyProperties();
  }, []);

  /* AUTO SLIDER */
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlides((prev) => {
        const updated = { ...prev };
        properties.forEach((p) => {
          if (p.images?.length > 1) {
            updated[p._id] =
              ((prev[p._id] || 0) + 1) % p.images.length;
          }
        });
        return updated;
      });
    }, 2500);

    return () => clearInterval(interval);
  }, [properties]);

  const openEdit = (p) => {
    setEditingId(p._id);
    setEditForm({
      title: p.title,
      location: p.location,
      price: p.price,
      images: p.images || [],
    });
    setNewFiles([]);
  };

  const filesToBase64 = async (files) =>
    Promise.all(
      [...files].map(
        (file) =>
          new Promise((res) => {
            const reader = new FileReader();
            reader.onload = () => res(reader.result);
            reader.readAsDataURL(file);
          })
      )
    );

  const saveEdit = async (id) => {
    try {
      let imgs = editForm.images;
      if (newFiles.length) imgs = await filesToBase64(newFiles);

      await axios.put(
        `/properties/${id}`,
        { ...editForm, images: imgs },
        { withCredentials: true }
      );

      setEditingId(null);
      fetchMyProperties();
    } catch (err) {
      console.error(err);
    }
  };

  const deleteProperty = async (id) => {
    if (!window.confirm("Delete this property?")) return;
    try {
      await axios.delete(`/properties/${id}`, {
        withCredentials: true,
      });
      fetchMyProperties();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div style={styles.page}>
      <h2 style={styles.heading}>My Properties</h2>

      {loading ? (
        <p style={styles.loading}>Loading...</p>
      ) : properties.length === 0 ? (
        <p style={styles.loading}>No properties found</p>
      ) : (
        <div style={styles.grid}>
          {properties.map((p) => (
            <div key={p._id} style={styles.card}>
              {/* IMAGE SLIDER */}
              <div style={styles.slider}>
                <img
                  src={p.images?.[currentSlides[p._id] || 0]}
                  alt={p.title}
                  style={styles.image}
                />

                {p.images?.length > 1 && (
                  <>
                    <button
                      style={{ ...styles.arrow, left: "12px" }}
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
                      style={{ ...styles.arrow, right: "12px" }}
                      onClick={() =>
                        setCurrentSlides((s) => ({
                          ...s,
                          [p._id]:
                            ((s[p._id] || 0) + 1) % p.images.length,
                        }))
                      }
                    >
                      ❯
                    </button>
                  </>
                )}
              </div>

              {/* DETAILS */}
              <div style={styles.info}>
                {editingId === p._id ? (
                  <div style={styles.formWrapper}>
                    <div style={styles.formRow}>
                      <label style={styles.label}>Name</label>
                      <input
                        style={styles.input}
                        value={editForm.title}
                        onChange={(e) =>
                          setEditForm({
                            ...editForm,
                            title: e.target.value,
                          })
                        }
                      />
                    </div>

                    <div style={styles.formRow}>
                      <label style={styles.label}>Location</label>
                      <input
                        style={styles.input}
                        value={editForm.location}
                        onChange={(e) =>
                          setEditForm({
                            ...editForm,
                            location: e.target.value,
                          })
                        }
                      />
                    </div>

                    <div style={styles.formRow}>
                      <label style={styles.label}>Price</label>
                      <input
                        style={styles.input}
                        value={editForm.price}
                        onChange={(e) =>
                          setEditForm({
                            ...editForm,
                            price: e.target.value,
                          })
                        }
                      />
                    </div>

                    <div style={styles.formRow}>
                      <label style={styles.label}>Images</label>
                      <input
                        type="file"
                        multiple
                        style={styles.fileInput}
                        onChange={(e) =>
                          setNewFiles(e.target.files)
                        }
                      />
                    </div>

                    <div style={styles.btnRow}>
                      <button
                        style={styles.saveBtn}
                        onClick={() => saveEdit(p._id)}
                      >
                        Save
                      </button>
                      <button
                        style={styles.cancelBtn}
                        onClick={() => setEditingId(null)}
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <h3 style={styles.title}>Name: {p.title}</h3>
                    <p style={styles.meta}>Location: {p.location}</p>
                    <p style={styles.meta}>Price: {p.price}</p>
                    <p style={styles.status}>
                      Status: {p.status}
                    </p>

                    {p.status !== "completed" && (
                      <div style={styles.btnRow}>
                        <button
                          style={styles.editBtn}
                          onClick={() => openEdit(p)}
                        >
                          Edit
                        </button>
                        <button
                          style={styles.deleteBtn}
                          onClick={() =>
                            deleteProperty(p._id)
                          }
                        >
                          Delete
                        </button>
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyProperties;

/* ================= STYLES ================= */

const styles = {
page: {
  background: "#f9fafb",
  minHeight: "100vh",
  padding: "30px",
  fontFamily: "system-ui",
  boxSizing: "border-box", // ✅ ADD
},


  heading: {
    textAlign: "center",
    fontSize: "32px",
    marginBottom: "30px",
  },

  loading: {
    textAlign: "center",
    fontSize: "18px",
  },

grid: {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
  gap: "24px",
  maxWidth: "1200px",
  margin: "auto",
  justifyItems: "center", // ✅ ADD
},


card: {
  background: "#fff",
  borderRadius: "20px",
  overflow: "hidden",
  boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
  width: "100%",          // ✅ ADD
  maxWidth: "400px",      // ✅ REQUIRED
},


  slider: {
    height: "380px",
    position: "relative",
  },

image: {
  width: "100%",      // ✅ FIX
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
    fontSize: "22px",
    padding: "6px 12px",
    borderRadius: "50%",
    cursor: "pointer",
  },

  info: {
    padding: "22px",
  },

  title: {
    margin: "0 0 6px",
    fontSize: "20px",
  },

  meta: {
    fontSize: "14px",
  },

  status: {
    fontSize: "14px",
    marginTop: "6px",
    fontWeight: "600",
  },

  /* FORM STYLES */
formWrapper: {
  display: "flex",
  flexDirection: "column",
  width: "100%",          // ✅ ADD
  boxSizing: "border-box",
},


formRow: {
  display: "flex",
  flexDirection: "column",
  width: "100%",
  boxSizing: "border-box", // ✅ ADD
  marginBottom: "14px",
},


label: {
  fontWeight: "600",
  textAlign: "left", // 🔥 right hata diya
  marginBottom: "5px"
},

input: {
  width: "100%",
  maxWidth: "100%",        // ✅ ADD
  padding: "12px",
  borderRadius: "10px",
  border: "1px solid #d1d5db",
  boxSizing: "border-box", // ✅ ADD
},

fileInput: {
  width: "100%",
  maxWidth: "100%",        // ✅ ADD
  padding: "12px",
  borderRadius: "10px",
  border: "1px dashed #9ca3af",
  background: "#f8fafc",
  boxSizing: "border-box", // ✅ ADD
},


btnRow: {
  display: "flex",
  gap: "12px",
  width: "100%",
  marginTop: "12px",
},


  editBtn: {
    flex: 1,
    background: "#2563EB",
    border: "none",
    padding: "12px",
    borderRadius: "10px",
    color: "#fff",
    cursor: "pointer",
  },

  deleteBtn: {
    flex: 1,
    background: "#DC2626",
    border: "none",
    padding: "12px",
    borderRadius: "10px",
    color: "#fff",
    cursor: "pointer",
  },

  saveBtn: {
    flex: 1,
    background: "#16a34a",
    border: "none",
    padding: "12px",
    borderRadius: "12px",
    color: "#fff",
    cursor: "pointer",
  },

  cancelBtn: {
    flex: 1,
    background: "#e5e7eb",
    border: "none",
    padding: "12px",
    borderRadius: "12px",
    cursor: "pointer",
  },
};
