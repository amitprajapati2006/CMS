
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  User,
  Mail,
  Phone,
  Lock,
  GraduationCap,
  ArrowRight,
  ShieldCheck,
  BookOpen
} from "lucide-react";

const API = "https://cms-wp6l.onrender.com/api";

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: ""
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!/^[6-9][0-9]{9}$/.test(formData.phone)) {
      alert("Please enter a valid 10 digit phone number!");
      return;
    }

    if (formData.password.length < 8) {
      alert("Password must contain at least 8 characters!");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(`${API}/register/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          phone: formData.phone,
          password: formData.password
        })
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          data.message ||
          data.error ||
          data.detail ||
          `Registration failed: ${response.status}`
        );
      }

      alert("Registration Successful! Please Login.");

      navigate("/login");

    } catch (error) {
      console.error("Registration Error:", error);
      alert(error.message || "Backend connection failed!");
    } finally {
      setLoading(false);
    }
  };

  const inputStyle =
    "w-full bg-white/10 border border-white/20 rounded-xl p-3 pl-11 text-white placeholder-blue-200 outline-none focus:border-cyan-300 focus:ring-2 focus:ring-cyan-300/20 transition";

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#07152e] via-[#123b70] to-[#512b83]">

      <nav className="flex justify-between items-center px-6 md:px-12 py-5 border-b border-white/10 bg-white/5 backdrop-blur-lg">

        <Link to="/" className="flex items-center gap-3">
          <div className="bg-cyan-400 p-2 rounded-xl">
            <GraduationCap className="text-slate-900" size={28} />
          </div>

          <span className="text-2xl font-extrabold text-white">
            Course<span className="text-cyan-400">Hub</span>
          </span>
        </Link>

        <Link
          to="/login"
          className="text-white border border-white/30 px-5 py-2 rounded-full hover:bg-white hover:text-blue-900 transition"
        >
          Login
        </Link>

      </nav>

      <div className="min-h-[85vh] flex items-center justify-center px-4 py-12">

        <div className="w-full max-w-6xl grid md:grid-cols-2 gap-10 items-center">

          <div className="text-white space-y-6">

            <span className="inline-block bg-cyan-400/20 text-cyan-300 px-5 py-2 rounded-full text-sm font-semibold">
              🚀 Start Learning Today
            </span>

            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
              Build Your Future
              <span className="text-cyan-400">
                {" "}With CourseHub
              </span>
            </h1>

            <p className="text-blue-100 text-lg leading-relaxed">
              Join our learning community and develop new skills
              with industry-focused courses and expert guidance.
            </p>

            <div className="flex items-center gap-4 pt-4">
              <div className="bg-white/10 p-4 rounded-2xl">
                <BookOpen className="text-cyan-300" size={30} />
              </div>

              <div>
                <h3 className="font-bold text-xl">
                  Learn New Skills
                </h3>
                <p className="text-blue-200 text-sm">
                  Explore courses and improve your skills
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 text-blue-100 pt-3">
              <ShieldCheck className="text-cyan-300" size={24} />
              <span className="text-sm">
                Start your learning journey with CourseHub
              </span>
            </div>

          </div>

          <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-6 md:p-9">

            <div className="flex flex-col items-center mb-7">

              <div className="bg-gradient-to-br from-cyan-300 to-blue-500 p-4 rounded-2xl shadow-lg">
                <GraduationCap className="text-slate-900" size={42} />
              </div>

              <h2 className="text-3xl font-extrabold text-white mt-3">
                Course<span className="text-cyan-400">Hub</span>
              </h2>

              <p className="text-blue-200 text-sm mt-1">
                Learn Today, Lead Tomorrow
              </p>

              <div className="w-16 h-1 bg-cyan-400 rounded-full mt-4"></div>

            </div>

            <div className="text-center mb-7">

              <h2 className="text-3xl font-extrabold text-white">
                Create Account
              </h2>

              <p className="text-blue-100 mt-2">
                Register and start your learning journey
              </p>

            </div>

            <form onSubmit={handleSubmit} className="space-y-4">

              <div>
                <label className="text-white font-semibold text-sm">
                  Full Name
                </label>

                <div className="relative mt-2">
                  <User className="absolute left-3 top-3.5 text-cyan-300" size={20} />

                  <input
                    type="text"
                    name="name"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className={inputStyle}
                  />
                </div>
              </div>

              <div>
                <label className="text-white font-semibold text-sm">
                  Email Address
                </label>

                <div className="relative mt-2">
                  <Mail className="absolute left-3 top-3.5 text-cyan-300" size={20} />

                  <input
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    autoComplete="email"
                    required
                    className={inputStyle}
                  />
                </div>
              </div>

              <div>
                <label className="text-white font-semibold text-sm">
                  Phone Number
                </label>

                <div className="flex gap-2 mt-2">

                  <div className="flex items-center justify-center bg-white/10 border border-white/20 rounded-xl px-3 text-white font-semibold">
                    🇮🇳 +91
                  </div>

                  <div className="relative flex-1">
                    <Phone className="absolute left-3 top-3.5 text-cyan-300" size={20} />

                    <input
                      type="tel"
                      name="phone"
                      placeholder="10 digit mobile number"
                      value={formData.phone}
                      onChange={(e) => {
                        const value = e.target.value
                          .replace(/\D/g, "")
                          .slice(0, 10);

                        setFormData({
                          ...formData,
                          phone: value
                        });
                      }}
                      pattern="[6-9][0-9]{9}"
                      required
                      className={inputStyle}
                    />
                  </div>

                </div>

                <p className="text-blue-200 text-xs mt-2">
                  Enter your 10-digit Indian mobile number.
                </p>
              </div>

              <div>
                <label className="text-white font-semibold text-sm">
                  Password
                </label>

                <div className="relative mt-2">
                  <Lock className="absolute left-3 top-3.5 text-cyan-300" size={20} />

                  <input
                    type="password"
                    name="password"
                    placeholder="Create password (minimum 8 characters)"
                    value={formData.password}
                    onChange={handleChange}
                    autoComplete="new-password"
                    minLength={8}
                    required
                    className={inputStyle}
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 font-extrabold py-3.5 rounded-xl hover:scale-[1.02] transition duration-300 disabled:opacity-50"
              >
                {loading ? "Registering..." : "Register Now"}
                <ArrowRight size={20} />
              </button>

            </form>

            <p className="text-center text-blue-100 mt-6 text-sm">
              Already have an account?{" "}
              <Link
                to="/login"
                className="text-cyan-300 font-bold hover:text-white"
              >
                Login Here
              </Link>
            </p>

          </div>

        </div>
      </div>

      <footer className="text-center text-blue-200 text-sm py-5 border-t border-white/10">
        © 2026 CourseHub. All Rights Reserved.
      </footer>

    </div>
  );
}

export default Register;
