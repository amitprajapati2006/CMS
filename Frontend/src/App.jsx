
import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Home from "./component/Home";
import Courses from "./component/Courses";
import Register from "./component/Register";
import Login from "./component/Login";
import Dashboard from "./component/Dashboard";
import MyCourses from "./component/MyCourses";
import About from "./component/about";
import AdminDeshboard from "./component/AdminDeshboard";
import CourseManagement from "./component/CourseManagement";
import RegistrationManagement from "./component/RegistrationManagement";
import CourseDetails from "./component/CourseDetails";

// Student Protected Route
function ProtectedRoute({ children }) {
  const student = sessionStorage.getItem("student");

  if (!student) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Public Pages */}
        <Route path="/" element={<Home />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/about" element={<About />} />

        {/* Course Details */}
        <Route
          path="/coursedetails/:id"
          element={<CourseDetails />}
        />

        {/* Student Protected Pages */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/mycourses"
          element={
            <ProtectedRoute>
              <MyCourses />
            </ProtectedRoute>
          }
        />

        {/* Admin Pages */}
        <Route path="/admin" element={<AdminDeshboard />} />
        <Route path="/coursemanagement" element={<CourseManagement />} />
        <Route
          path="/registrationmanagement"
          element={<RegistrationManagement />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
