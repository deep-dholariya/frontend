import { useAuth } from "../context/AuthContext";
import AllUsers from "./AllUsers";
import AllPropertyRequest from "./AllPropertyRequest";
import AllContactRequests from "./AllContactRequests";

const Admin = () => {
  const { user } = useAuth();

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#f4f6f9",
        display: "flex",
        justifyContent: "center",
        padding: "30px 10px",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "1200px",
        }}
      >
        <h1 style={{ color: "#0d6efd", marginBottom: "5px" }}>
          Admin Panel
        </h1>

        <p style={{ marginBottom: "30px", color: "#555" }}>
          Welcome {user.fullName}
        </p>

        <div style={{ display: "flex", flexDirection: "column", gap: "40px" }}>
          <AllUsers />
          <AllPropertyRequest />
          <AllContactRequests />
        </div>
      </div>
    </div>
  );
};

export default Admin;
