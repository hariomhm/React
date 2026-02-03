import { Routes, Route } from "react-router-dom";
import React from "react";

// Auth pages
import Login from "../pages/Login";
import Register from "../pages/Register";

// Patient pages
import Home from "../pages/Home";
import Doctors from "../pages/Doctors";
import DoctorDetails from "../pages/DoctorDetails";
import BookAppointment from "../pages/BookAppointment";
import History from "../pages/History";

// Admin pages
import AdminLayout from "../admin/AdminLayout";
import Dashboard from "../admin/Dashboard";
import Appointments from "../admin/Appointments";
import DoctorProfile from "../admin/DoctorProfile";

// Route guards
import ProtectedRoute from "../components/ProtectedRoute";

export default function AppRoutes() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Protected Patient Routes */}
      <Route element={<ProtectedRoute />}>
        <Route path="/" element={<Home />} />
        <Route path="/doctors" element={<Doctors />} />
        <Route path="/doctor/:id" element={<DoctorDetails />} />
        <Route path="/book/:id" element={<BookAppointment />} />
        <Route path="/history" element={<History />} />
      </Route>

      {/* Admin (Doctor) Routes */}
      <Route element={<ProtectedRoute />}>
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="appointments" element={<Appointments />} />
          <Route path="profile" element={<DoctorProfile />} />
        </Route>
      </Route>
    </Routes>
  );
}
