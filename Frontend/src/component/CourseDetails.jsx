
import React, { useState, useEffect } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { Clock, Users, BookOpen } from "lucide-react";

const API_URL = "http://127.0.0.1:8000/api";

function CourseDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [enrolling, setEnrolling] = useState(false);

  // Fetch course details
  useEffect(() => {
    fetch(`${API_URL}/courses/`)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch courses");
        }
        return response.json();
      })
      .then((data) => {
        const selectedCourse = data.find(
          (item) => item.id === Number(id)
        );
        setCourse(selectedCourse || null);
      })
      .catch((error) => {
        console.log("Course Details Error:", error);
      })
      .finally(() => setLoading(false));
  }, [id]);

  // Enroll course
  const handleEnroll = async () => {
    if (!course || enrolling) return;

    let student = null;

    try {
      student = JSON.parse(
        sessionStorage.getItem("student") || "null"
      );
    } catch {
      sessionStorage.removeItem("student");
    }

    // If not logged in, open Register page directly
    if (!student || !student.user_id) {
      sessionStorage.removeItem("student");

      navigate("/register", {
        state: { courseId: course.id }
      });

      return;
    }

    try {
      setEnrolling(true);

      const response = await fetch(
        `${API_URL}/enroll-course/`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            student_id: student.user_id,
            course_id: course.id
          })
        }
      );

      const data = await response.json();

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
          text: data.message || "You are already enrolled.",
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
      setEnrolling(false);
    }
  };

  if (loading) {
    return (
      <h2 className="text-center text-xl mt-20">
        Loading Course Details...
      </h2>
    );
  }

  if (!course) {
    return (
      <div className="text-center mt-20">
        <h1 className="text-2xl font-bold">
          Course Not Found
        </h1>
        <Link to="/courses" className="text-blue-600 mt-4 block">
          Back to Courses
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">

      <nav className="bg-white shadow px-8 py-5 flex justify-between">
        <Link to="/" className="text-2xl font-bold text-blue-600">
          CourseHub
        </Link>

        <Link to="/courses" className="text-blue-600 font-semibold">
          Courses
        </Link>
      </nav>

      <div className="max-w-6xl mx-auto p-6 grid md:grid-cols-2 gap-10 mt-10">

        <div>
          <img
            src={
              course.image ||
              "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800"
            }
            alt={course.name}
            className="w-full h-72 object-cover rounded-2xl"
          />

          <span className="text-blue-600 font-semibold mt-6 block">
            Course
          </span>

          <h1 className="text-3xl font-bold mt-3">
            {course.name}
          </h1>

          <p className="text-slate-500 mt-4 leading-7">
            Learn {course.name} and improve your practical skills.
          </p>

          <div className="flex flex-wrap gap-5 mt-6 text-slate-600">
            <span>
              <Clock className="inline" /> Self Paced
            </span>
            <span>
              <Users className="inline" /> Online Course
            </span>
          </div>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-lg h-fit">

          <h2 className="text-2xl font-bold">
            Course Information
          </h2>

          <h1 className="text-4xl font-bold text-blue-600 mt-6">
            ₹{Number(course.fees).toLocaleString("en-IN")}
          </h1>

          <div className="mt-7 space-y-5 text-slate-600">
            <p>
              <BookOpen className="inline mr-2" />
              Course: {course.name}
            </p>

            <p>
              <Clock className="inline mr-2" />
              Duration: Self Paced
            </p>

            <p>
              <Users className="inline mr-2" />
              Mode: Online
            </p>
          </div>

          <button
            onClick={handleEnroll}
            disabled={enrolling}
            className="w-full bg-blue-600 text-white py-3 rounded-xl mt-8 hover:bg-blue-700 disabled:bg-gray-400"
          >
            {enrolling ? "Enrolling..." : "Enroll Now"}
          </button>

          <Link
            to="/courses"
            className="block text-center text-blue-600 mt-5"
          >
            Back to Courses
          </Link>

        </div>
      </div>
    </div>
  );
}

export default CourseDetails;
