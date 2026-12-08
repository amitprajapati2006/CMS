
import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import {
  Search,
  Clock,
  Users,
  BookOpen,
  ArrowRight
} from "lucide-react";

// LOCAL BACKEND API

const API = "https://cms-wp6l.onrender.com/api/";

const Courses = () => {
  const [search, setSearch] = useState("");
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [enrolling, setEnrolling] = useState(null);
  const navigate = useNavigate();

  // Fetch Courses
  useEffect(() => {
    fetch(`${API}courses/`)
      .then((res) => {
        if (!res.ok) throw new Error("Unable to fetch courses");
        return res.json();
      })
      .then((data) => {
        setCourses(data);
      })
      .catch((error) => {
        console.log("Courses Error:", error);
        Swal.fire({
          icon: "error",
          title: "Connection Failed",
          text: "Unable to load courses. Please start the backend server."
        });
      })
      .finally(() => setLoading(false));
  }, []);

  const filteredCourses = courses.filter((course) =>
    course.name.toLowerCase().includes(search.toLowerCase())
  );

  // Enroll Course
  const handleEnroll = async (courseId) => {
    let student = null;

    try {
      student = JSON.parse(
        sessionStorage.getItem("student") || "null"
      );
    } catch {
      sessionStorage.removeItem("student");
    }

    if (!student || !student.user_id) {
      sessionStorage.removeItem("student");

      navigate("/register", {
        state: { courseId: courseId }
      });

      return;
    }

    try {
      setEnrolling(courseId);

      const response = await fetch(
        `${API}enroll-course/`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            student_id: student.user_id,
            course_id: courseId
          })
        }
      );

      const data = await response.json().catch(() => ({}));

      if (response.status === 201) {
        Swal.fire({
          icon: "success",
          title: "Enrollment Successful!",
          text: data.message || "Course enrolled successfully!",
          confirmButtonText: "Go to Dashboard"
        }).then(() => navigate("/dashboard"));

      } else if (response.status === 409) {
        Swal.fire({
          icon: "info",
          title: "Already Enrolled",
          text: data.message || "You are already enrolled in this course.",
          confirmButtonText: "Go to Dashboard"
        }).then(() => navigate("/dashboard"));

      } else {
        Swal.fire({
          icon: "error",
          title: "Enrollment Failed",
          text: data.message || "Something went wrong."
        });
      }

    } catch (error) {
      console.log("Enrollment Error:", error);

      Swal.fire({
        icon: "error",
        title: "Server Error",
        text: "Unable to connect to the server."
      });
    } finally {
      setEnrolling(null);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">

      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-5 py-4 flex justify-between items-center">
          <Link to="/" className="text-2xl font-bold text-blue-600">
            CourseHub
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <Link to="/" className="text-slate-600 hover:text-blue-600">Home</Link>
            <Link to="/courses" className="text-blue-600 font-semibold">Courses</Link>
            <Link to="/login" className="text-slate-600 hover:text-blue-600">Login</Link>
            <Link to="/register" className="bg-blue-600 text-white px-5 py-2.5 rounded-lg hover:bg-blue-700">
              Register
            </Link>
          </div>
        </div>
      </nav>

      <section className="bg-blue-600 px-5 py-16">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-blue-100 font-semibold mb-3">
            EXPLORE YOUR FUTURE
          </p>
          <h1 className="text-4xl md:text-5xl font-bold text-white">
            Explore Our Courses
          </h1>
          <p className="text-blue-100 mt-4 text-lg">
            Find the perfect course and start learning new skills today.
          </p>

          <div className="max-w-2xl mx-auto mt-8 relative">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400" size={22} />
            <input
              type="text"
              placeholder="Search your favourite course..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-white text-slate-800 pl-14 pr-5 py-4 rounded-xl outline-none shadow-lg"
            />
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-5 py-14">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-slate-900">
            All Available Courses
          </h2>
          <p className="text-slate-500 mt-2">
            Choose a course that matches your career goals.
          </p>
        </div>

        <p className="text-slate-500 mb-6">
          Showing <b className="text-slate-900">{filteredCourses.length}</b> courses
        </p>

        {loading ? (
          <p className="text-center py-12 text-blue-600">
            Loading courses...
          </p>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCourses.map((course) => (
              <div key={course.id} className="bg-white rounded-2xl overflow-hidden border border-slate-200 hover:shadow-xl transition">
                <div className="relative">
                  <img
                    src={course.image || "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800"}
                    alt={course.name}
                    className="w-full h-52 object-cover"
                  />
                  <span className="absolute top-4 left-4 bg-white text-blue-600 text-xs font-bold px-3 py-2 rounded-full">
                    Course
                  </span>
                </div>

                <div className="p-6">
                  <div className="flex justify-between items-center text-sm text-slate-500">
                    <span>All Levels</span>
                    <span className="flex items-center gap-1">
                      <Users size={16} /> CourseHub
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 mt-4">
                    {course.name}
                  </h3>

                  <p className="text-slate-500 text-sm mt-2">
                    Learn {course.name} and improve your skills.
                  </p>

                  <div className="flex justify-between mt-5 text-sm text-slate-500">
                    <span className="flex items-center gap-2">
                      <Clock size={16} /> Self Paced
                    </span>
                    <span className="flex items-center gap-2">
                      <BookOpen size={16} /> Online Course
                    </span>
                  </div>

                  <div className="border-t border-slate-100 mt-5 pt-5">
                    <p className="text-xs text-slate-400">Course Fee</p>
                    <h3 className="text-xl font-bold text-blue-600 mb-4">
                      ₹{Number(course.fees).toLocaleString("en-IN")}
                    </h3>

                    <div className="flex gap-2">
                      <Link
                        to={`/coursedetails/${course.id}`}
                        className="border border-blue-600 text-blue-600 px-3 py-3 rounded-lg flex items-center gap-1 text-sm font-semibold"
                      >
                        Details <ArrowRight size={15} />
                      </Link>

                      <button
                        onClick={() => handleEnroll(course.id)}
                        disabled={enrolling === course.id}
                        className="flex-1 bg-blue-600 text-white px-3 py-3 rounded-lg text-sm font-semibold hover:bg-blue-700 disabled:bg-gray-400"
                      >
                        {enrolling === course.id ? "Enrolling..." : "Enroll Now"}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {!loading && filteredCourses.length === 0 && (
          <div className="text-center py-16 bg-white rounded-2xl">
            <BookOpen size={45} className="mx-auto text-slate-300" />
            <h3 className="text-xl font-bold text-slate-800 mt-4">
              No Courses Found
            </h3>
            <p className="text-slate-500 mt-2">
              Try another course name.
            </p>
          </div>
        )}
      </section>

      <section className="bg-blue-600 py-14 px-5 text-center">
        <h2 className="text-3xl font-bold text-white">
          Ready to Start Learning?
        </h2>
        <p className="text-blue-100 mt-3">
          Find your course and take the next step towards your future.
        </p>
        <Link to="/register" className="inline-block bg-white text-blue-700 px-7 py-3 rounded-xl font-bold mt-7">
          Join CourseHub
        </Link>
      </section>

      <footer className="bg-slate-900 text-slate-400 py-7 px-5 text-center">
        <p>© 2026 CourseHub. All Rights Reserved.</p>
      </footer>

    </div>
  );
};

export default Courses;
