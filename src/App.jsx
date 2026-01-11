import { Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "./context/AuthContext";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import ForgotPassword from "./pages/ForgotPassword";
import Admin from "./pages/Admin";
import EditProfile from "./pages/EditProfile";
import AddProperty from "./pages/AddProperty";
import MyProperties from "./pages/MyProperties";
import Search from "./pages/Search";
import MyInterest from "./pages/MyInterest";
import Profile from "./pages/Profile";

import MainLayout from "./layout/MainLayout";

const App = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div style={{ textAlign: "center", marginTop: "50px" }}>
        Loading...
      </div>
    );
  }

  return (
    <Routes>
      {/* PUBLIC ROUTES */}
      <Route path="/login" element={!user ? <Login /> : <Navigate to="/" />} />
      <Route path="/signup" element={!user ? <Signup /> : <Navigate to="/" />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />

      {/* PROTECTED ROUTES */}
      <Route
        path="/"
        element={
          user ? (
            <MainLayout>
              <Home />
            </MainLayout>
          ) : (
            <Navigate to="/login" />
          )
        }
      />

      <Route
        path="/MyProperties"
        element={
          user ? (
            <MainLayout>
              <MyProperties />
            </MainLayout>
          ) : (
            <Navigate to="/login" />
          )
        }
      />

      <Route
        path="/AddProperty"
        element={
          user ? (
            <MainLayout>
              <AddProperty />
            </MainLayout>
          ) : (
            <Navigate to="/login" />
          )
        }
      />

      <Route
        path="/MyInterest"
        element={
          user ? (
            <MainLayout>
              <MyInterest />
            </MainLayout>
          ) : (
            <Navigate to="/login" />
          )
        }
      />

      <Route
        path="/Search"
        element={
          user ? (
            <MainLayout>
              <Search />
            </MainLayout>
          ) : (
            <Navigate to="/login" />
          )
        }
      />

      <Route
        path="/profile"
        element={
          user ? (
            <MainLayout>
              <Profile />
            </MainLayout>
          ) : (
            <Navigate to="/login" />
          )
        }
      />

      <Route
        path="/edit-profile"
        element={
          user ? (
            <MainLayout>
              <EditProfile />
            </MainLayout>
          ) : (
            <Navigate to="/login" />
          )
        }
      />

      <Route
        path="/admin"
        element={
          user && user.role === "admin" ? (
            <MainLayout>
              <Admin />
            </MainLayout>
          ) : (
            <Navigate to="/" />
          )
        }
      />
    </Routes>
  );
};

export default App;
