
import React from "react";
import { Link } from "react-router-dom";
import {
  Users,
  BookOpen,
  ClipboardList,
  IndianRupee,
  LogOut
} from "lucide-react";

function AdminDashboard() {

  const stats = [
    { title: "Total Students", value: "250", icon: Users, color: "text-blue-600" },
    { title: "Total Courses", value: "18", icon: BookOpen, color: "text-green-600" },
    { title: "Registrations", value: "180", icon: ClipboardList, color: "text-purple-600" },
    { title: "Total Revenue", value: "₹45,000", icon: IndianRupee, color: "text-orange-600" }
  ];

  const teachers = [
    {
      name: "Mr. Rajesh Patel",
      course: "Web Development",
      subject: "HTML, CSS, JavaScript",
      status: "Active"
    },
    {
      name: "Ms. Neha Shah",
      course: "Python Programming",
      subject: "Python, Django",
      status: "Active"
    },
    {
      name: "Mr. Amit Desai",
      course: "UI/UX Design",
      subject: "Figma, UI/UX Design",
      status: "Active"
    }
  ];

  return (
    <div className="min-h-screen bg-slate-100">

      {/* Navbar */}
      <nav className="bg-white shadow px-6 py-5 flex justify-between items-center">

        <Link to="/" className="text-2xl font-bold text-blue-600">
          CourseHub Admin
        </Link>

        <Link
          to="/"
          className="flex items-center gap-2 text-red-500 hover:text-red-700"
        >
          <LogOut size={18} />
          Logout
        </Link>

      </nav>

      <div className="max-w-7xl mx-auto p-6">

        {/* Welcome Section */}
        <h1 className="text-3xl font-bold text-slate-800">
          Teacher & Admin Dashboard
        </h1>

        <p className="text-slate-500 mt-3">
          Welcome to CourseHub! Manage teachers, courses and student
          registrations efficiently. Keep track of academic activities
          and provide students with a better learning experience.
        </p>

        {/* Statistics */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-8">

          {stats.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition"
              >
                <Icon className={item.color} size={30} />

                <h2 className="text-2xl font-bold mt-4">
                  {item.value}
                </h2>

                <p className="text-slate-500">
                  {item.title}
                </p>
              </div>
            );
          })}

        </div>

        {/* Management Links */}
        <div className="grid md:grid-cols-2 gap-5 mt-10">

          <Link
            to="/coursemanagement"
            className="bg-blue-600 text-white p-6 rounded-xl hover:bg-blue-700 transition"
          >
            <BookOpen size={30} />

            <h2 className="text-xl font-bold mt-3">
              Course Management
            </h2>

            <p className="text-blue-100 mt-2">
              Add, edit and delete courses.
            </p>
          </Link>

          <Link
            to="/registrationmanagement"
            className="bg-purple-600 text-white p-6 rounded-xl hover:bg-purple-700 transition"
          >
            <ClipboardList size={30} />

            <h2 className="text-xl font-bold mt-3">
              Registration Management
            </h2>

            <p className="text-purple-100 mt-2">
              View and manage student registrations.
            </p>
          </Link>

        </div>

        {/* Teacher Details */}
        <div className="bg-white rounded-xl shadow-sm p-6 mt-10">

          <h2 className="text-xl font-bold mb-6 text-slate-800">
            Teacher Details
          </h2>

          <div className="overflow-x-auto">

            <table className="w-full text-left">

              <thead>
                <tr className="border-b text-slate-500">
                  <th className="p-3">Teacher Name</th>
                  <th className="p-3">Course</th>
                  <th className="p-3">Subject</th>
                  <th className="p-3">Status</th>
                </tr>
              </thead>

              <tbody>
                {teachers.map((teacher, index) => (

                  <tr key={index} className="border-b">

                    <td className="p-3 font-medium">
                      {teacher.name}
                    </td>

                    <td className="p-3">
                      {teacher.course}
                    </td>

                    <td className="p-3">
                      {teacher.subject}
                    </td>

                    <td className="p-3">
                      <span className="px-3 py-1 rounded-full text-sm bg-green-100 text-green-700">
                        {teacher.status}
                      </span>
                    </td>

                  </tr>

                ))}
              </tbody>

            </table>

          </div>

        </div>

      </div>

    </div>
  );
}

export default AdminDashboard;
