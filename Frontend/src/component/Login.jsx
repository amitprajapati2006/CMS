
import React, { useState } from "react";
import { useNavigate, Link, useLocation } from "react-router-dom";
import { GraduationCap, Mail, Lock, User } from "lucide-react";

function Login() {
  const navigate = useNavigate();
  const location = useLocation();

  const courseId = location.state?.courseId;

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e, role) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const url =
        role === "admin"
          ? "http://127.0.0.1:8000/api/admin-login/"
          : "http://127.0.0.1:8000/api/login/";

      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ email, password })
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        setError(
          data.message || data.error || "Invalid email or password"
        );
        return;
      }

      // Admin Login
      if (role === "admin") {
        alert("Admin Login Successful!");
        navigate("/admin");
        return;
      }

      // Student Login
      if (!data.user_id) {
        setError("Student ID not received from server!");
        return;
      }

      // Clear old session
      sessionStorage.removeItem("student");

      // Save current student session
      sessionStorage.setItem("student", JSON.stringify(data));

      // Enroll selected course after login
      if (courseId) {
        const enrollResponse = await fetch(
          "http://127.0.0.1:8000/api/enroll-course/",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json"
            },
            body: JSON.stringify({
              student_id: data.user_id,
              course_id: Number(courseId)
            })
          }
        );

        const enrollData = await enrollResponse.json().catch(() => ({}));

        if (enrollResponse.status === 201) {
          alert(
            enrollData.message || "Course Enrolled Successfully!"
          );
        } else if (enrollResponse.status === 409) {
          alert(
            enrollData.message || "You are already enrolled in this course."
          );
        } else {
          setError(
            enrollData.message ||
            enrollData.error ||
            "Course enrollment failed."
          );
          return;
        }
      } else {
        alert("Login Successful!");
      }

      navigate("/dashboard", { replace: true });

    } catch (error) {
      console.error("Login Error:", error);
      setError("Backend connection failed!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-600 to-purple-700 p-5">

      <div className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-md">

        <div className="text-center">
          <GraduationCap size={55} className="mx-auto text-indigo-600" />

          <h1 className="text-3xl font-bold text-indigo-600 mt-3">
            CourseHub
          </h1>

          <p className="text-slate-500 mt-2">
            Welcome Back! Login to Continue
          </p>
        </div>

        <form className="mt-8">

          <label className="font-semibold">Email Address</label>

          <div className="flex items-center border rounded-lg p-3 mt-2 mb-5">
            <Mail className="text-indigo-600" />

            <input
              type="email"
              placeholder="Enter your email"
              className="outline-none ml-3 w-full"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <label className="font-semibold">Password</label>

          <div className="flex items-center border rounded-lg p-3 mt-2">
            <Lock className="text-indigo-600" />

            <input
              type="password"
              placeholder="Enter your password"
              className="outline-none ml-3 w-full"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {error && (
            <p className="text-red-600 text-sm mt-3">
              {error}
            </p>
          )}

          <button
            type="button"
            disabled={loading}
            onClick={(e) => {
              if (e.currentTarget.form.reportValidity()) {
                handleLogin(e, "student");
              }
            }}
            className="w-full bg-indigo-600 text-white p-3 rounded-lg mt-7 hover:bg-indigo-700 font-bold disabled:opacity-50"
          >
            <User className="inline mr-2" size={18} />
            {loading ? "Please Wait..." : "Student Login"}
          </button>

          <button
            type="button"
            disabled={loading}
            onClick={(e) => {
              if (e.currentTarget.form.reportValidity()) {
                handleLogin(e, "admin");
              }
            }}
            className="w-full bg-purple-600 text-white p-3 rounded-lg mt-4 hover:bg-purple-700 font-bold disabled:opacity-50"
          >
            <GraduationCap className="inline mr-2" size={20} />
            Admin Login
          </button>

        </form>

        <p className="text-center text-slate-500 mt-6">
          Don't have an account?

          <Link
            to="/register"
            state={{ courseId }}
            className="text-indigo-600 font-bold ml-1"
          >
            Register
          </Link>
        </p>

      </div>
    </div>
  );
}

export default Login;
