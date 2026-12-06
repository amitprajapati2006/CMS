
import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

import {
  BookOpen,
  Clock,
  Award,
  User,
  LogOut,
  ArrowRight,
  Pencil,
  Trash2
} from "lucide-react";

const API_URL = "https://cms-wp6l.onrender.com/api";

function Dashboard() {
  const [courses, setCourses] = useState([]);
  const [enrollments, setEnrollments] = useState([]);

  const [profile, setProfile] = useState(
    JSON.parse(sessionStorage.getItem("student") || "{}")
  );

  const [loading, setLoading] = useState(true);
  const [enrollmentLoading, setEnrollmentLoading] = useState(true);

  const navigate = useNavigate();
  const studentId = profile.user_id;

  // Load Student Profile
  useEffect(() => {
    if (!studentId) {
      navigate("/login", { replace: true });
      return;
    }

    fetch(
      `${API_URL}/student-profile/?student_id=${studentId}`
    )
      .then((res) => {
        if (!res.ok) throw new Error("Profile loading failed");
        return res.json();
      })
      .then((data) => {
        const updatedProfile = {
          ...JSON.parse(sessionStorage.getItem("student") || "{}"),
          name: data.name,
          email: data.email,
          phone: data.phone,
          course: data.course
        };

        setProfile(updatedProfile);
        sessionStorage.setItem(
          "student",
          JSON.stringify(updatedProfile)
        );
      })
      .catch((error) => console.log("Profile Error:", error));
  }, [studentId, navigate]);

  // Load Available Courses
  useEffect(() => {
    fetch(`${API_URL}/courses/`)
      .then((res) => {
        if (!res.ok) throw new Error("Courses loading failed");
        return res.json();
      })
      .then((data) => setCourses(data))
      .catch((error) => console.log(error))
      .finally(() => setLoading(false));
  }, []);

  // Load Enrolled Courses
  useEffect(() => {
    if (!studentId) {
      setEnrollmentLoading(false);
      return;
    }

    fetch(
      `${API_URL}/my-enrollments/?student_id=${studentId}`
    )
      .then((res) => {
        if (!res.ok) throw new Error("Enrollment loading failed");
        return res.json();
      })
      .then((data) => setEnrollments(data))
      .catch((error) => console.log(error))
      .finally(() => setEnrollmentLoading(false));
  }, [studentId]);

  // Logout
  const handleLogout = () => {
    sessionStorage.removeItem("student");
    navigate("/", { replace: true });
  };

  // Update Profile
  const handleUpdate = async () => {
    const escapeHTML = (value) =>
      String(value || "").replace(/[&<>"']/g, (char) => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
      })[char]);

    const result = await Swal.fire({
      title: "Update Profile",
      html: `
        <input id="name" class="swal2-input"
          placeholder="Full Name"
          value="${escapeHTML(profile.name)}">

        <input id="email" type="email" class="swal2-input"
          placeholder="Email"
          value="${escapeHTML(profile.email)}">

        <input id="phone" class="swal2-input"
          placeholder="Phone Number"
          maxlength="10"
          value="${escapeHTML(profile.phone)}">

        <input id="current_password" type="password"
          class="swal2-input"
          placeholder="Enter Current Password">
      `,
      confirmButtonText: "Update Profile",
      showCancelButton: true,
      cancelButtonText: "Cancel",
      confirmButtonColor: "#2563eb",

      preConfirm: () => {
        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const current_password =
          document.getElementById("current_password").value;

        if (!name || !email || !phone || !current_password) {
          Swal.showValidationMessage("Please fill all fields");
          return false;
        }

        if (!/^\d{10}$/.test(phone)) {
          Swal.showValidationMessage("Enter valid 10 digit phone number");
          return false;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          Swal.showValidationMessage("Enter valid email address");
          return false;
        }

        return { name, email, phone, current_password };
      }
    });

    if (!result.isConfirmed) return;

    try {
      const response = await fetch(
        `${API_URL}/update-student/`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            student_id: studentId,
            ...result.value
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Profile update failed");
      }

      const updatedProfile = {
        ...profile,
        name: data.name,
        email: data.email,
        phone: data.phone
      };

      setProfile(updatedProfile);
      sessionStorage.setItem(
        "student",
        JSON.stringify(updatedProfile)
      );

      Swal.fire({
        icon: "success",
        title: "Profile Updated!",
        text: "Your profile has been updated successfully.",
        confirmButtonColor: "#2563eb"
      });

    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Update Failed",
        text: error.message
      });
    }
  };

  // Delete Account
  const handleDelete = async () => {
    const result = await Swal.fire({
      icon: "warning",
      title: "Are you sure?",
      text: "Your account and enrolled course records will be deleted.",
      showCancelButton: true,
      confirmButtonText: "Yes, Delete",
      cancelButtonText: "No, Cancel",
      confirmButtonColor: "#dc2626",
      cancelButtonColor: "#64748b"
    });

    if (!result.isConfirmed) return;

    try {
      const response = await fetch(
        `${API_URL}/delete-student/`,
        {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            student_id: studentId
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Account deletion failed");
      }

      sessionStorage.removeItem("student");

      await Swal.fire({
        icon: "success",
        title: "Account Deleted!",
        text: "Your account has been deleted successfully.",
        confirmButtonColor: "#2563eb"
      });

      navigate("/", { replace: true });

    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Delete Failed",
        text: error.message
      });
    }
  };

  return (
    <div className="min-h-screen bg-slate-100">

      {/* Navbar */}
      <nav className="bg-white px-6 py-5 shadow flex justify-between">
        <Link to="/" className="text-2xl font-bold text-blue-600">
          CourseHub
        </Link>

        <button
          onClick={handleLogout}
          className="text-slate-600 flex items-center gap-2"
        >
          <LogOut size={18} /> Logout
        </button>
      </nav>

      <div className="max-w-7xl mx-auto p-6">

        {/* Welcome */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold">
            Welcome, {profile.name || "Student"}!
          </h1>

          <p className="text-gray-500">{profile.email}</p>

          <p className="text-slate-500 mt-2">
            Welcome back! Continue your learning journey.
          </p>
        </div>

        {/* Statistics */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">

          <div className="bg-white p-6 rounded-xl shadow-sm">
            <BookOpen className="text-blue-600 mb-3" />
            <h2 className="text-2xl font-bold">{courses.length}</h2>
            <p className="text-slate-500">Available Courses</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm">
            <BookOpen className="text-green-600 mb-3" />
            <h2 className="text-2xl font-bold">
              {enrollments.length}
            </h2>
            <p className="text-slate-500">Enrolled Courses</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm">
            <Clock className="text-orange-500 mb-3" />
            <h2 className="text-2xl font-bold">--</h2>
            <p className="text-slate-500">Learning Hours</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm">
            <Award className="text-purple-600 mb-3" />
            <h2 className="text-2xl font-bold">--</h2>
            <p className="text-slate-500">Certificates</p>
          </div>

        </div>

        {/* My Enrolled Courses */}
        <div className="mt-10">
          <h2 className="text-2xl font-bold mb-6">
            My Enrolled Courses
          </h2>

          {enrollmentLoading ? (
            <p className="text-center p-8">Loading enrolled courses...</p>
          ) : enrollments.length === 0 ? (
            <div className="bg-white p-8 rounded-xl text-center">
              <BookOpen size={40} className="mx-auto text-slate-300" />
              <h3 className="font-bold text-xl mt-3">
                No Enrolled Courses
              </h3>
              <p className="text-slate-500 mt-2">
                You have not enrolled in any course yet.
              </p>
              <Link
                to="/courses"
                className="inline-block bg-blue-600 text-white px-5 py-3 rounded-lg mt-5"
              >
                Explore Courses
              </Link>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {enrollments.map((item) => (
                <div
                  key={item.enrollment_id}
                  className="bg-white rounded-xl shadow-sm overflow-hidden"
                >
                  <img
                    src={item.image || "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600"}
                    alt={item.name}
                    className="w-full h-48 object-cover"
                  />

                  <div className="p-5">
                    <span className="text-green-600 text-sm font-semibold">
                      Enrolled
                    </span>

                    <h3 className="text-xl font-bold mt-2">
                      {item.name}
                    </h3>

                    <p className="text-blue-600 text-xl font-bold mt-3">
                      ₹{Number(item.fees).toLocaleString("en-IN")}
                    </p>

                    <p className="text-slate-500 text-sm mt-3">
                      Enrollment Date:{" "}
                      {new Date(item.enrolled_at).toLocaleDateString("en-IN")}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Available Courses */}
        <div className="mt-10">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold">
              Available Courses
            </h2>

            <Link to="/courses" className="text-blue-600 font-semibold">
              View All
            </Link>
          </div>

          {loading ? (
            <p className="text-center p-8">Loading courses...</p>
          ) : courses.length === 0 ? (
            <p className="text-center bg-white p-8">
              No courses available yet.
            </p>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {courses.map((course) => (
                <div
                  key={course.id}
                  className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-lg transition"
                >
                  <img
                    src={course.image || "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600"}
                    alt={course.name}
                    className="w-full h-48 object-cover"
                  />

                  <div className="p-5">
                    <h3 className="text-xl font-bold">
                      {course.name}
                    </h3>

                    <p className="text-blue-600 text-xl font-bold mt-3">
                      ₹{Number(course.fees).toLocaleString("en-IN")}
                    </p>

                    <Link
                      to="/courses"
                      className="flex justify-center items-center gap-2 bg-blue-600 text-white py-3 rounded-lg mt-5 hover:bg-blue-700"
                    >
                      View Course <ArrowRight size={18} />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Student Profile */}
        <div className="bg-white rounded-xl p-6 mt-10 shadow-sm">

          <div className="flex flex-wrap justify-between items-center gap-4 mb-6">

            <div className="flex items-center gap-4">
              <div className="bg-blue-100 p-4 rounded-full">
                <User className="text-blue-600" size={30} />
              </div>

              <div>
                <h3 className="font-bold text-xl">Student Profile</h3>
                <p className="text-slate-500">
                  Manage your personal information
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={handleUpdate}
                className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
              >
                <Pencil size={17} /> Edit Profile
              </button>

              <button
                onClick={handleDelete}
                className="flex items-center gap-2 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700"
              >
                <Trash2 size={17} /> Delete Account
              </button>
            </div>

          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">

            <div className="bg-slate-50 p-4 rounded-lg">
              <p className="text-slate-500 text-sm">Student ID</p>
              <h3 className="font-bold mt-1">{studentId || "--"}</h3>
            </div>

            <div className="bg-slate-50 p-4 rounded-lg">
              <p className="text-slate-500 text-sm">Full Name</p>
              <h3 className="font-bold mt-1">{profile.name || "--"}</h3>
            </div>

            <div className="bg-slate-50 p-4 rounded-lg">
              <p className="text-slate-500 text-sm">Email Address</p>
              <h3 className="font-bold mt-1 break-all">{profile.email || "--"}</h3>
            </div>

            <div className="bg-slate-50 p-4 rounded-lg">
              <p className="text-slate-500 text-sm">Phone Number</p>
              <h3 className="font-bold mt-1">{profile.phone || "--"}</h3>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}

export default Dashboard;
