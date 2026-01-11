import { useEffect, useState } from "react";
import API from "../api/axios";

const AllUsers = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    API.get("/auth/all-users")
      .then(res => setUsers(res.data.users))
      .catch(err => console.error(err));
  }, []);

  return (
    <div
      style={{
        backgroundColor: "#ffffff",
        padding: "20px",
        borderRadius: "10px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
      }}
    >
      <h2 style={{ color: "#0d6efd", marginBottom: "15px" }}>
        All Users
      </h2>

      <div style={{ overflowX: "auto" }}>
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            backgroundColor: "#ffffff",
          }}
        >
          <thead>
            <tr style={{ backgroundColor: "#0d6efd", color: "#ffffff" }}>
              <th style={thStyle}>Name</th>
              <th style={thStyle}>Email</th>
              <th style={thStyle}>Mobile</th>
              <th style={thStyle}>Role</th>
            </tr>
          </thead>

          <tbody>
            {users.length === 0 ? (
              <tr>
                <td colSpan="4" style={{ padding: "15px", textAlign: "center" }}>
                  No users found
                </td>
              </tr>
            ) : (
              users.map((u, index) => (
                <tr
                  key={u._id}
                  style={{
                    backgroundColor: index % 2 === 0 ? "#f8f9fa" : "#ffffff",
                  }}
                >
                  <td style={tdStyle}>{u.fullName}</td>
                  <td style={tdStyle}>{u.email}</td>
                  <td style={tdStyle}>{u.mobileNumber}</td>
                  <td style={tdStyle}>
                    <span
                      style={{
                        padding: "5px 10px",
                        borderRadius: "20px",
                        fontSize: "13px",
                        fontWeight: "bold",
                        color: "#0d6efd",
                        backgroundColor: "#e7f1ff",
                      }}
                    >
                      {u.role}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// Styles
const thStyle = {
  padding: "12px",
  textAlign: "left",
  fontWeight: "bold",
};

const tdStyle = {
  padding: "12px",
  borderBottom: "1px solid #dee2e6",
};

export default AllUsers;
