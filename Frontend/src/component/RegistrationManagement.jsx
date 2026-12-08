
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  GraduationCap,
  Users,
  Search,
  Eye,
  X,
  RefreshCw,
  BookOpen,
  IndianRupee,
  Calendar
} from "lucide-react";

const API = "https://cms-wp6l.onrender.com/api/all-enrollments/";

function RegistrationManagement() {
  const [enrollments, setEnrollments] = useState([]);
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchEnrollments = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch(API);

      if (!response.ok) {
        throw new Error(`Server Error: ${response.status}`);
      }

      const data = await response.json();

      if (!Array.isArray(data)) {
        throw new Error("Invalid enrollment data");
      }

      setEnrollments(data);
    } catch (err) {
      console.error("Enrollment Error:", err);
      setError("Unable to load enrollment records. Please try again.");
      setEnrollments([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEnrollments();
  }, []);

  const filteredEnrollments = enrollments.filter((item) =>
    `${item.student_name || ""} ${item.student_email || ""} ${item.student_phone || ""} ${item.course_name || ""}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const formatDate = (date) => {
    if (!date) return "N/A";
    const parsedDate = new Date(date);
    if (Number.isNaN(parsedDate.getTime())) return "N/A";

    return parsedDate.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric"
    });
  };

  const uniqueStudents = new Set(
    enrollments.map(item => item.student_id)
  ).size;

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-blue-100 p-4 sm:p-6">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="bg-gradient-to-r from-violet-700 via-indigo-600 to-blue-600 p-7 sm:p-9 rounded-3xl text-white shadow-xl">
          <Link
            to="/admin"
            className="inline-block bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg text-sm transition"
          >
            ← Dashboard
          </Link>

          <h1 className="text-3xl sm:text-4xl font-bold mt-5">
            Registration Management
          </h1>

          <p className="mt-2 text-indigo-100">
            Manage and view all student course enrollments
          </p>
        </div>

        {/* Statistics */}
        <div className="grid sm:grid-cols-2 gap-5 mt-7">

          <div className="bg-gradient-to-br from-blue-500 to-indigo-600 text-white p-6 rounded-2xl shadow-lg hover:-translate-y-1 transition">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-blue-100 font-medium">
                  Total Enrollments
                </p>
                <h2 className="text-4xl font-bold mt-2">
                  {enrollments.length}
                </h2>
              </div>
              <div className="bg-white/20 p-4 rounded-2xl">
                <Users size={32} />
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-emerald-500 to-green-600 text-white p-6 rounded-2xl shadow-lg hover:-translate-y-1 transition">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-green-100 font-medium">
                  Enrolled Students
                </p>
                <h2 className="text-4xl font-bold mt-2">
                  {uniqueStudents}
                </h2>
              </div>
              <div className="bg-white/20 p-4 rounded-2xl">
                <GraduationCap size={34} />
              </div>
            </div>
          </div>

        </div>

        {/* Enrollment Section */}
        <div className="bg-white/90 backdrop-blur p-5 sm:p-7 rounded-3xl shadow-lg mt-8 border border-indigo-100">

          <div className="flex flex-col sm:flex-row justify-between gap-4 mb-6">
            <div>
              <h2 className="text-2xl font-bold text-slate-800">
                Student Enrollments
              </h2>
              <p className="text-slate-500 text-sm mt-1">
                All registered course enrollment records
              </p>
            </div>

            <button
              onClick={fetchEnrollments}
              disabled={loading}
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-3 rounded-xl flex items-center justify-center gap-2 shadow-md disabled:opacity-50 transition"
            >
              <RefreshCw
                size={18}
                className={loading ? "animate-spin" : ""}
              />
              Refresh
            </button>
          </div>

          {/* Search */}
          <div className="flex items-center bg-indigo-50 border border-indigo-200 rounded-xl p-3 mb-7 focus-within:ring-2 focus-within:ring-indigo-300">
            <Search className="text-indigo-600" />

            <input
              type="text"
              placeholder="Search student or course..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="outline-none ml-3 w-full bg-transparent text-slate-800 placeholder:text-slate-400"
            />
          </div>

          {loading && (
            <p className="text-center py-10 text-indigo-600 font-semibold">
              Loading enrollments...
            </p>
          )}

          {!loading && error && (
            <div className="bg-red-50 border border-red-200 text-red-700 text-center p-5 rounded-xl">
              <p>{error}</p>
              <button
                onClick={fetchEnrollments}
                className="mt-3 bg-red-600 text-white px-5 py-2 rounded-lg"
              >
                Try Again
              </button>
            </div>
          )}

          {!loading && !error && filteredEnrollments.length === 0 && (
            <div className="bg-slate-50 border border-dashed border-indigo-200 rounded-2xl text-center py-12">
              <BookOpen size={40} className="mx-auto text-indigo-300 mb-3" />
              <p className="text-slate-600 font-semibold">
                {search
                  ? "No matching enrollment found."
                  : "No course enrollments available yet."}
              </p>
            </div>
          )}

          {/* Colorful Enrollment Cards */}
          {!loading && !error && (
            <div className="grid md:grid-cols-2 gap-5">
              {filteredEnrollments.map((item, index) => (
                <div
                  key={item.enrollment_id ?? index}
                  className="bg-gradient-to-br from-white to-indigo-50 border border-indigo-100 rounded-2xl p-5 shadow-sm hover:shadow-lg hover:border-indigo-300 transition"
                >
                  <div className="flex justify-between items-start gap-3">
                    <div className="flex items-center gap-3">
                      <div className="bg-indigo-600 text-white w-12 h-12 rounded-xl flex items-center justify-center font-bold text-lg">
                        {(item.student_name || "S").charAt(0).toUpperCase()}
                      </div>

                      <div>
                        <h3 className="font-bold text-lg text-slate-800">
                          {item.student_name || "N/A"}
                        </h3>
                        <p className="text-sm text-slate-500">
                          Student ID: {item.student_id ?? "N/A"}
                        </p>
                      </div>
                    </div>

                    <span className="text-xs font-semibold bg-green-100 text-green-700 px-3 py-1 rounded-full">
                      Enrolled
                    </span>
                  </div>

                  <div className="mt-5 space-y-3">

                    <div className="bg-blue-100/80 p-3 rounded-xl">
                      <p className="text-xs text-blue-700 font-semibold mb-1">
                        COURSE NAME
                      </p>
                      <p className="text-blue-900 font-bold flex items-center gap-2">
                        <BookOpen size={18} />
                        {item.course_name || "N/A"}
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="bg-emerald-100 p-3 rounded-xl">
                        <p className="text-xs text-emerald-700 font-semibold">
                          COURSE FEES
                        </p>
                        <p className="text-emerald-900 font-bold mt-1 flex items-center">
                          <IndianRupee size={16} />
                          {item.course_fees ?? "N/A"}
                        </p>
                      </div>

                      <div className="bg-purple-100 p-3 rounded-xl">
                        <p className="text-xs text-purple-700 font-semibold">
                          ENROLLMENT DATE
                        </p>
                        <p className="text-purple-900 font-bold mt-1 flex items-center gap-1 text-sm">
                          <Calendar size={15} />
                          {formatDate(item.enrolled_at)}
                        </p>
                      </div>
                    </div>

                    <p className="text-sm text-slate-500 break-all">
                      Email: {item.student_email || "N/A"}
                    </p>

                    <p className="text-sm text-slate-500">
                      Phone: {item.student_phone || "N/A"}
                    </p>

                  </div>

                  <button
                    onClick={() => setSelected(item)}
                    className="w-full mt-5 bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl flex items-center justify-center gap-2 font-semibold transition"
                  >
                    <Eye size={18} />
                    View Full Details
                  </button>
                </div>
              ))}
            </div>
          )}

        </div>

        {/* Details Modal */}
        {selected && (
          <div
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4 z-50"
            onClick={() => setSelected(null)}
          >
            <div
              className="bg-white rounded-3xl p-6 w-full max-w-md shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-indigo-800">
                  Enrollment Details
                </h2>

                <button
                  onClick={() => setSelected(null)}
                  className="bg-red-100 text-red-600 p-2 rounded-lg hover:bg-red-200"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="space-y-3">

                {[
                  ["Enrollment ID", selected.enrollment_id],
                  ["Student ID", selected.student_id],
                  ["Student Name", selected.student_name],
                  ["Email", selected.student_email],
                  ["Phone", selected.student_phone],
                  ["Course ID", selected.course_id],
                  ["Course Name", selected.course_name],
                  ["Course Fees", `₹${selected.course_fees ?? "N/A"}`],
                  ["Enrollment Date", formatDate(selected.enrolled_at)]
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="flex justify-between gap-3 bg-indigo-50 p-3 rounded-xl"
                  >
                    <span className="text-slate-600 font-medium">
                      {label}
                    </span>
                    <span className="text-indigo-900 font-semibold text-right break-all">
                      {value ?? "N/A"}
                    </span>
                  </div>
                ))}

              </div>

              <button
                onClick={() => setSelected(null)}
                className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-3 rounded-xl mt-6 font-semibold hover:opacity-90"
              >
                Close
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

export default RegistrationManagement;
