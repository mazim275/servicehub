import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useContext, useEffect } from "react";
import socket from "./socket";

import Login from "./Pages/Login";
import Register from "./Pages/Register";
import Home from "./Pages/Home";
import ServiceDetails from "./Pages/ServiceDetails";
import Profile from "./Pages/Profile";
import UserBookings from "./Pages/UserBookings";

import ProviderLogin from "./Pages/ProviderLogin";
import ProviderRegister from "./Pages/ProviderRegister";

import ProviderLayout from "./Pages/provider/ProviderLayout";
import ProviderDashboard from "./Pages/provider/ProviderDashboard";
import ProviderServices from "./Pages/provider/ProviderServices";
import ProviderBookings from "./Pages/provider/ProviderBookings";
import ProviderEarnings from "./Pages/provider/ProviderEarnings";
import ProviderProfile from "./Pages/provider/ProviderProfile";
import ProviderSupport from "./Pages/provider/ProviderSupport";

import AdminLayout from "./Pages/Admin/AdminLayout";
import AdminDashboard from "./Pages/Admin/AdminDashboard";
import AdminServices from "./Pages/Admin/AdminServices";
import AdminBookings from "./Pages/Admin/AdminBookings";
import AdminEarnings from "./Pages/Admin/AdminEarnings";
import AdminProfile from "./Pages/Admin/AdminProfile";
import AdminUsers from "./Pages/Admin/AdminUsers";
import AdminProviders from "./Pages/Admin/AdminProviders";
import AdminSupport from "./Pages/Admin/AdminSupport";
import AdminRoute from "./components/AdminRoute";

import { AuthContext } from "./context/AuthContext";
import { ProviderAuthContext } from "./context/ProviderAuthContext";

function App() {
  const { user } = useContext(AuthContext);
  const { provider } = useContext(ProviderAuthContext);
  console.log("APP STATE - User:", user?.email, "Provider:", provider?.email);
  console.log("APP STATE - Provider Full:", provider);

  // 🔌 USER SOCKET JOIN
  useEffect(() => {
    if (user?._id) {
      socket.emit("join", user._id);
    }
  }, [user]);

  return (
    <Router>
      <Routes>

        {/* USER */}
        <Route
          path="/"
          element={
            provider ? (
              <Navigate to="/provider/dashboard" />
            ) : user?.role === "admin" ? (
              <Navigate to="/admin/dashboard" />
            ) : (
              <Home />
            )
          }
        />

        <Route path="/my-bookings" element={user ? <UserBookings /> : <Navigate to="/login" />} />

        <Route path="/services/:id" element={<ServiceDetails />} />

        <Route
          path="/login"
          element={!user ? <Login /> : <Navigate to="/" />}
        />

        <Route
          path="/register"
          element={!user ? <Register /> : <Navigate to="/" />}
        />

        <Route
          path="/profile"
          element={user ? <Profile /> : <Navigate to="/login" />}
        />

        {/* ADMIN */}
        <Route
          path="/admin"
          element={
            <AdminRoute>
              <AdminLayout />
            </AdminRoute>
          }
        >
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="users" element={<AdminUsers />} />
          <Route path="providers" element={<AdminProviders />} />
          <Route path="services" element={<AdminServices />} />
          <Route path="bookings" element={<AdminBookings />} />
          <Route path="earnings" element={<AdminEarnings />} />
          <Route path="support" element={<AdminSupport />} />
          <Route path="profile" element={<AdminProfile />} />
        </Route>

        {/* PROVIDER AUTH */}
        <Route path="/provider/login" element={<ProviderLogin />} />
        <Route path="/provider/register" element={<ProviderRegister />} />

        {/* PROVIDER DASHBOARD */}
        <Route
          path="/provider"
          element={provider ? <ProviderLayout /> : <Navigate to="/provider/login" />}
        >
          <Route path="dashboard" element={<ProviderDashboard />} />
          <Route path="support" element={<ProviderSupport />} />
          <Route path="services" element={<ProviderServices />} />
          <Route path="bookings" element={<ProviderBookings />} />
          <Route path="earnings" element={<ProviderEarnings />} />
          <Route path="profile" element={<ProviderProfile />} />
        </Route>

        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;
