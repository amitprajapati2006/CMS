
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  GraduationCap,
  BookOpen,
  Users,
  Award,
  ArrowRight,
  PlayCircle,
  Star
} from "lucide-react";

function Home() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const totalCourses = courses.length;

  // Load courses from Django database
  useEffect(() => {
    fetch("https://cms-wp6l.onrender.com/api/courses/")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Courses load failed");
        }
        return response.json();
      })
      .then((data) => setCourses(data))
      .catch((error) => {
        console.error("Course Error:", error);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen bg-slate-50">

      {/* NAVBAR */}
      <nav className="bg-white/95 backdrop-blur-md shadow-sm px-6 py-4 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex justify-between items-center">

          <Link to="/" className="flex items-center gap-2">
            <div className="bg-gradient-to-br from-blue-600 to-indigo-600 p-2 rounded-xl shadow-md">
              <GraduationCap className="text-white" size={28} />
            </div>

            <h1 className="text-2xl font-extrabold text-blue-700">
              Course<span className="text-indigo-500">Hub</span>
            </h1>
          </Link>

          <div className="hidden md:flex gap-8 items-center">
            <Link to="/" className="text-blue-600 font-bold">
              Home
            </Link>

            <Link to="/Courses" className="text-gray-600 hover:text-blue-600 transition">
              Courses
            </Link>

            <Link to="/About" className="text-gray-600 hover:text-blue-600 transition">
              About
            </Link>

            <Link to="/Login" className="text-gray-600 hover:text-blue-600 transition">
              Login
            </Link>

            <Link
              to="/Register"
              className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-2.5 rounded-full font-semibold shadow-md hover:shadow-lg hover:scale-105 transition"
            >
              Register Now
            </Link>
          </div>

          <Link
            to="/Register"
            className="md:hidden bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold"
          >
            Register
          </Link>

        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#071b49] via-[#174ea6] to-[#6236a5] px-6 py-20 md:py-28">

        <div className="absolute top-10 right-10 w-64 h-64 bg-cyan-400/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-10 w-72 h-72 bg-purple-400/20 rounded-full blur-3xl"></div>

        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-14 items-center relative z-10">

          <div>

            <span className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-cyan-200 px-5 py-2 rounded-full text-sm font-semibold">
              <Star size={16} className="text-yellow-300" />
              Welcome to CourseHub
            </span>

            <h1 className="text-4xl md:text-6xl font-extrabold text-white mt-7 leading-tight">
              Learn New Skills,
              <span className="block text-cyan-300">
                Build Your Future.
              </span>
            </h1>

            <p className="text-blue-100 mt-6 text-lg leading-8 max-w-xl">
              Discover professional courses, improve your skills
              and achieve your career goals with CourseHub.
              Start learning today and create a better tomorrow.
            </p>

            <div className="flex flex-wrap gap-4 mt-9">

              {/* Explore All Courses */}
              <Link
                to="/Courses"
                className="flex items-center gap-2 bg-cyan-400 text-slate-950 px-7 py-3.5 rounded-xl font-bold shadow-lg hover:bg-cyan-300 hover:-translate-y-1 transition"
              >
                Explore Courses
                <ArrowRight size={20} />
              </Link>

              <Link
                to="/About"
                className="flex items-center gap-2 border border-white/40 text-white px-7 py-3.5 rounded-xl font-semibold hover:bg-white hover:text-blue-900 transition"
              >
                <PlayCircle size={20} />
                Learn More
              </Link>

            </div>

            <div className="flex items-center gap-3 mt-10">

              <div className="flex -space-x-3">
                <img src="https://i.pravatar.cc/100?img=12" className="w-10 h-10 rounded-full border-2 border-white" alt="Student" />
                <img src="https://i.pravatar.cc/100?img=32" className="w-10 h-10 rounded-full border-2 border-white" alt="Student" />
                <img src="https://i.pravatar.cc/100?img=44" className="w-10 h-10 rounded-full border-2 border-white" alt="Student" />
              </div>

              <p className="text-blue-100 text-sm">
                Join our learning community
              </p>

            </div>

          </div>

          <div className="relative">

            <div className="absolute -inset-4 bg-cyan-300/20 rounded-[35px] blur-xl"></div>

            <img
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1000"
              alt="Students learning together"
              className="relative w-full h-[350px] md:h-[450px] object-cover rounded-3xl shadow-2xl border-4 border-white/20"
            />

            <div className="absolute -bottom-6 -left-3 md:-left-8 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-3">

              <div className="bg-blue-100 p-3 rounded-xl">
                <GraduationCap className="text-blue-600" size={30} />
              </div>

              <div>
                <h3 className="font-bold text-gray-900">
                  Learn & Grow
                </h3>
                <p className="text-gray-500 text-sm">
                  Build your career
                </p>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* STATISTICS */}
      <section className="max-w-7xl mx-auto px-6 -mt-1 py-12">

        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">

          {[
            { number: "10K+", label: "Students", icon: Users },
            { number: `${totalCourses}`, label: "Courses", icon: BookOpen },
            { number: "95%", label: "Success Rate", icon: Award },
            { number: "24/7", label: "Learning Access", icon: GraduationCap }
          ].map((item, index) => {

            const Icon = item.icon;

            return (
              <div
                key={index}
                className="bg-white p-6 rounded-2xl shadow-md border border-gray-100 text-center hover:shadow-xl hover:-translate-y-1 transition"
              >
                <Icon className="text-blue-600 mx-auto" size={30} />

                <h2 className="text-3xl font-extrabold text-gray-900 mt-3">
                  {item.number}
                </h2>

                <p className="text-gray-500 text-sm mt-1">
                  {item.label}
                </p>
              </div>
            );
          })}

        </div>
      </section>

      {/* POPULAR COURSES FROM DATABASE */}
      <section className="relative py-24 px-6 bg-gradient-to-b from-slate-100 via-blue-50 to-indigo-100">

        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-14">

            <span className="bg-blue-100 text-blue-700 px-5 py-2 rounded-full text-sm font-bold">
              ✨ EXPLORE & LEARN
            </span>

            <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mt-6">
              Explore Our <span className="text-blue-600">Popular Courses</span>
            </h2>

            <p className="text-gray-600 mt-5 max-w-2xl mx-auto text-lg">
              Upgrade your skills with our professional courses.
              Build your future with CourseHub.
            </p>

          </div>

          {loading ? (

            <p className="text-center p-8 text-gray-600">
              Loading courses...
            </p>

          ) : courses.length === 0 ? (

            <p className="text-center p-8 text-gray-600">
              No courses available yet.
            </p>

          ) : (

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

              {courses.map((course) => (

                <div
                  key={course.id}
                  className="group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
                >

                  <div className="overflow-hidden h-56">

                    <img
                      src={course.image || "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600"}
                      alt={course.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                    />

                  </div>

                  <div className="p-7">

                    <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-bold">
                      COURSE
                    </span>

                    <h3 className="text-2xl font-extrabold text-slate-900 mt-5">
                      {course.name}
                    </h3>

                    <p className="text-blue-600 text-2xl font-bold mt-4">
                      ₹{Number(course.fees).toLocaleString("en-IN")}
                    </p>

                    <div className="border-t border-gray-100 mt-6 pt-5">

                      {/* Open Selected Course Details */}
                      <Link
                        to={`/coursedetails/${course.id}`}
                        className="flex items-center justify-center gap-2 bg-blue-600 text-white px-5 py-3 rounded-xl font-bold hover:bg-blue-700 transition"
                      >
                        Explore Course
                        <ArrowRight size={18} />
                      </Link>

                    </div>

                  </div>

                </div>

              ))}

            </div>

          )}

          <div className="text-center mt-14">

            {/* View All Courses */}
            <Link
              to="/Courses"
              className="inline-flex items-center gap-3 bg-gradient-to-r from-blue-700 to-indigo-700 text-white px-9 py-4 rounded-2xl font-bold shadow-xl hover:scale-105 transition"
            >
              View All Courses
              <ArrowRight size={21} />
            </Link>

          </div>

        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="px-6 py-16">

        <div className="max-w-7xl mx-auto bg-gradient-to-r from-blue-700 to-indigo-700 rounded-3xl p-10 md:p-16 text-center shadow-xl">

          <h2 className="text-3xl md:text-4xl font-extrabold text-white">
            Ready to Start Your Learning Journey?
          </h2>

          <p className="text-blue-100 mt-5 text-lg">
            Join CourseHub and take the first step towards your future.
          </p>

          <Link
            to="/Register"
            className="inline-flex items-center gap-2 bg-white text-blue-700 px-8 py-3.5 rounded-xl font-bold mt-8 hover:bg-cyan-100 transition"
          >
            Join CourseHub
            <ArrowRight size={20} />
          </Link>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-slate-950 text-white px-6 py-10">

        <div className="max-w-7xl mx-auto text-center">

          <div className="flex justify-center items-center gap-2">

            <GraduationCap className="text-cyan-400" size={32} />

            <h2 className="text-2xl font-bold">
              Course<span className="text-cyan-400">Hub</span>
            </h2>

          </div>

          <p className="text-gray-400 mt-4">
            Learn Today, Lead Tomorrow.
          </p>

          <div className="flex justify-center gap-6 mt-6 text-sm">
            <Link to="/" className="hover:text-cyan-400">Home</Link>
            <Link to="/Courses" className="hover:text-cyan-400">Courses</Link>
            <Link to="/About" className="hover:text-cyan-400">About</Link>
            <Link to="/Login" className="hover:text-cyan-400">Login</Link>
          </div>

          <p className="text-gray-500 text-sm mt-8 border-t border-gray-800 pt-6">
            © 2026 CourseHub. All Rights Reserved.
          </p>

        </div>
      </footer>

    </div>
  );
}

export default Home;
