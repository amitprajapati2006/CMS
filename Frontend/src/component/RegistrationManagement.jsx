
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  GraduationCap,
  Users,
  Search,
  Eye,
  X,
  RefreshCw
} from "lucide-react";

// Backend API
const API = "https://cms-wp6l.onrender.com/api/students/";

function RegistrationManagement() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch registered students
  const fetchStudents = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch(API);

      if (!response.ok) {
        throw new Error(`Server Error: ${response.status}`);
      }

      const data = await response.json();

      const studentList = Array.isArray(data)
        ? data
        : Array.isArray(data.students)
        ? data.students
        : Array.isArray(data.results)
        ? data.results
        : [];

      setStudents(studentList);

    } catch (err) {
      console.error("Fetch Students Error:", err);
      setError(
        "Unable to load students. Please check your internet connection or try again."
      );
      setStudents([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  // Search students
  const filteredStudents = students.filter((student) =>
    `${student.name || ""} ${student.email || ""} ${student.phone || ""}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-100 p-6">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="bg-gradient-to-r from-purple-600 to-indigo-600 p-7 rounded-2xl text-white shadow-lg">

          <Link to="/admin" className="hover:underline">
            ← Dashboard
          </Link>

          <h1 className="text-3xl font-bold mt-4">
            Registration Management
          </h1>

          <p className="mt-2">
            Manage all registered students
          </p>

        </div>

        {/* Statistics */}
        <div className="grid sm:grid-cols-2 gap-5 mt-7">

          <div className="bg-blue-600 text-white p-5 rounded-xl shadow">
            <Users size={30} />

            <h2 className="text-3xl font-bold mt-2">
              {students.length}
            </h2>

            Total Registrations
          </div>

          <div className="bg-green-600 text-white p-5 rounded-xl shadow">
            <GraduationCap size={30} />

            <h2 className="text-3xl font-bold mt-2">
              {students.length}
            </h2>

            Registered Students
          </div>

        </div>

        {/* Student List */}
        <div className="bg-white p-5 rounded-2xl shadow mt-8">

          <div className="flex flex-col sm:flex-row justify-between gap-4 mb-6">

            <h2 className="text-xl font-bold">
              Student Registrations
            </h2>

            <button
              onClick={fetchStudents}
              disabled={loading}
              className="bg-indigo-600 text-white px-4 py-2 rounded-lg flex items-center justify-center gap-2 hover:bg-indigo-700 disabled:opacity-50"
            >
              <RefreshCw
                size={18}
                className={loading ? "animate-spin" : ""}
              />
              Refresh
            </button>

          </div>

          {/* Search */}
          <div className="flex items-center border rounded-lg p-3 mb-6">
            <Search className="text-indigo-600" />

            <input
              type="text"
              placeholder="Search student name, email or phone..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="outline-none ml-3 w-full"
            />
          </div>

          {/* Loading */}
          {loading && (
            <p className="text-center py-8 text-indigo-600">
              Loading students...
            </p>
          )}

          {/* Error */}
          {!loading && error && (
            <div className="text-center py-8">
              <p className="text-red-600 mb-4">{error}</p>

              <button
                onClick={fetchStudents}
                className="bg-indigo-600 text-white px-5 py-2 rounded-lg"
              >
                Try Again
              </button>
            </div>
          )}

          {/* Empty */}
          {!loading && !error && filteredStudents.length === 0 && (
            <p className="text-center text-slate-500 py-8">
              {search
                ? "No matching students found."
                : "No students registered yet."}
            </p>
          )}

          {/* Student Records */}
          {!loading && !error && filteredStudents.map((student, index) => (

            <div
              key={student.id ?? index}
              className="flex flex-col sm:flex-row justify-between gap-4 p-4 border-b hover:bg-slate-50"
            >

              <div>
                <h3 className="font-bold text-lg">
                  {student.name || "N/A"}
                </h3>

                <p className="text-slate-500">
                  {student.email || "N/A"}
                </p>

                <p className="text-slate-500">
                  {student.phone || "N/A"}
                </p>

                <p className="text-indigo-600 mt-1">
                  {student.course || "N/A"}
                </p>
              </div>

              <div className="flex items-center">
                <button
                  onClick={() => setSelected(student)}
                  className="bg-indigo-100 text-indigo-700 px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-indigo-200"
                >
                  <Eye size={18} />
                  View Details
                </button>
              </div>

            </div>

          ))}

        </div>

        {/* Student Details Modal */}
        {selected && (
          <div
            className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
            onClick={() => setSelected(null)}
          >

            <div
              className="bg-white rounded-2xl p-6 w-full max-w-md shadow-xl"
              onClick={(e) => e.stopPropagation()}
            >

              <div className="flex justify-between items-center mb-5">

                <h2 className="text-xl font-bold">
                  Student Details
                </h2>

                <button
                  onClick={() => setSelected(null)}
                  className="text-slate-500 hover:text-red-600"
                >
                  <X size={22} />
                </button>

              </div>

              <div className="space-y-4">

                <p>
                  <b>Student ID:</b> {selected.id ?? "N/A"}
                </p>

                <p>
                  <b>Name:</b> {selected.name || "N/A"}
                </p>

                <p>
                  <b>Email:</b> {selected.email || "N/A"}
                </p>

                <p>
                  <b>Phone:</b> {selected.phone || "N/A"}
                </p>

                <p>
                  <b>Course:</b> {selected.course || "N/A"}
                </p>

              </div>

              <button
                onClick={() => setSelected(null)}
                className="w-full bg-indigo-600 text-white p-3 rounded-lg mt-6 hover:bg-indigo-700"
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
