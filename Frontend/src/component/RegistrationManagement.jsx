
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

// LOCAL DJANGO BACKEND API
const API = "http://127.0.0.1:8000/api";

function RegistrationManagement() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchStudents = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch(`${API}/students/`);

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
      setError("Backend connection failed! Please check the server.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const filteredStudents = students.filter((student) =>
    `${student.name || ""} ${student.email || ""}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-100 p-6">
      <div className="max-w-6xl mx-auto">

        <div className="bg-gradient-to-r from-purple-600 to-indigo-600 p-7 rounded-2xl text-white shadow-lg">
          <Link to="/admin">← Dashboard</Link>

          <h1 className="text-3xl font-bold mt-4">
            Registration Management
          </h1>

          <p className="mt-2">
            Manage all registered students
          </p>
        </div>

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

        <div className="bg-white p-5 rounded-2xl shadow mt-8">

          <div className="flex flex-col sm:flex-row justify-between gap-4 mb-6">

            <h2 className="text-xl font-bold">
              Student Registrations
            </h2>

            <button
              onClick={fetchStudents}
              disabled={loading}
              className="bg-indigo-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 disabled:opacity-50"
            >
              <RefreshCw size={18} />
              Refresh
            </button>

          </div>

          <div className="flex items-center border rounded-lg p-3 mb-6">
            <Search className="text-indigo-600" />

            <input
              type="text"
              placeholder="Search student name or email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="outline-none ml-3 w-full"
            />
          </div>

          {loading && (
            <p className="text-center py-8">
              Loading students...
            </p>
          )}

          {error && (
            <p className="text-red-600 text-center py-5">
              {error}
            </p>
          )}

          {!loading && !error && filteredStudents.length === 0 && (
            <p className="text-center text-slate-500 py-8">
              No students found.
            </p>
          )}

          {!loading && filteredStudents.map((student) => (

            <div
              key={student.id}
              className="flex flex-col sm:flex-row justify-between gap-4 p-4 border-b"
            >

              <div>
                <h3 className="font-bold text-lg">
                  {student.name}
                </h3>

                <p className="text-slate-500">
                  {student.email}
                </p>

                <p className="text-slate-500">
                  {student.phone}
                </p>

                <p className="text-indigo-600 mt-1">
                  {student.course}
                </p>
              </div>

              <div className="flex items-center">
                <button
                  onClick={() => setSelected(student)}
                  className="bg-indigo-100 text-indigo-700 px-4 py-2 rounded-lg flex items-center gap-2"
                >
                  <Eye size={18} />
                  View Details
                </button>
              </div>

            </div>

          ))}

        </div>

        {selected && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">

            <div className="bg-white rounded-2xl p-6 w-full max-w-md">

              <div className="flex justify-between items-center mb-5">
                <h2 className="text-xl font-bold">
                  Student Details
                </h2>

                <button onClick={() => setSelected(null)}>
                  <X />
                </button>
              </div>

              <div className="space-y-4">

                <p>
                  <b>Student ID:</b> {selected.id}
                </p>

                <p>
                  <b>Name:</b> {selected.name}
                </p>

                <p>
                  <b>Email:</b> {selected.email}
                </p>

                <p>
                  <b>Phone:</b> {selected.phone}
                </p>

                <p>
                  <b>Course:</b> {selected.course}
                </p>

              </div>

              <button
                onClick={() => setSelected(null)}
                className="w-full bg-indigo-600 text-white p-3 rounded-lg mt-6"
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
