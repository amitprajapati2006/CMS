
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { BookOpen, Plus, Edit, Trash2 } from "lucide-react";

const API = "https://cms-wp6l.onrender.com/api/";

// Course name ke according automatic image
const getCourseImage = (courseName) => {
  const name = courseName.toLowerCase();

  if (name.includes("python")) {
    return "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=600";
  }

  if (name.includes("artificial intelligence") || name === "ai" || name.includes("machine learning")) {
    return "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600";
  }

  if (name.includes("web")) {
    return "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600";
  }

  if (name.includes("java")) {
    return "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600";
  }

  if (name.includes("design") || name.includes("ui") || name.includes("ux")) {
    return "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600";
  }

  if (name.includes("data science") || name.includes("data analytics")) {
    return "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600";
  }

  if (name.includes("cyber") || name.includes("security")) {
    return "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=600";
  }

  if (name.includes("react")) {
    return "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=600";
  }

  if (name.includes("django")) {
    return "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=600";
  }

  if (name.includes("database") || name.includes("sql")) {
    return "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=600";
  }

  // Other course names ke liye different fallback images
  const fallbackImages = [
    "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600",
    "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=600",
    "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600",
    "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600"
  ];

  const index = [...name].reduce(
    (total, char) => total + char.charCodeAt(0),
    0
  ) % fallbackImages.length;

  return fallbackImages[index];
};

function CourseManagement() {
  const [courses, setCourses] = useState([]);
  const [name, setName] = useState("");
  const [fees, setFees] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchCourses = async () => {
    try {
      const response = await fetch(`${API}courses/`);

      if (!response.ok) {
        throw new Error("Courses load nahi hue");
      }

      const data = await response.json();
      setCourses(data);

    } catch (error) {
      console.log("Fetch Error:", error);
      alert("Backend connection failed!");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  // New course add karna
  const addCourse = async () => {
    if (!name.trim() || !fees || Number(fees) <= 0) {
      alert("Please enter valid course details");
      return;
    }

    try {
      const response = await fetch(`${API}add-course/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name: name.trim(),
          fees: Number(fees),
          image: getCourseImage(name)
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Course add failed!");
      }

      alert("Course added successfully!");
      setName("");
      setFees("");
      fetchCourses();

    } catch (error) {
      alert(error.message || "Course add failed!");
    }
  };

  // Course delete karna
  const deleteCourse = async (id) => {
    if (!window.confirm("Delete this course?")) return;

    try {
      const response = await fetch(
        `${API}delete-course/${id}/`,
        { method: "DELETE" }
      );

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(data.message || "Delete failed!");
      }

      alert("Course deleted successfully!");
      fetchCourses();

    } catch (error) {
      alert(error.message || "Delete failed!");
    }
  };

  // Course update karna
  const editCourse = async (course) => {
    const newName = prompt("Enter Course Name", course.name);

    if (newName === null || !newName.trim()) return;

    const newFees = prompt("Enter Course Fees", course.fees);

    if (
      newFees === null ||
      newFees.trim() === "" ||
      !Number.isFinite(Number(newFees)) ||
      Number(newFees) <= 0
    ) {
      alert("Please enter valid fees");
      return;
    }

    try {
      const response = await fetch(
        `${API}update-course/${course.id}/`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            name: newName.trim(),
            fees: Number(newFees),
            image: getCourseImage(newName)
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Update failed!");
      }

      alert("Course updated successfully!");
      fetchCourses();

    } catch (error) {
      alert(error.message || "Update failed!");
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 p-5 md:p-8">
      <div className="max-w-7xl mx-auto">

        <div className="bg-gradient-to-r from-indigo-700 to-purple-700 text-white p-8 rounded-3xl shadow-xl">
          <Link to="/admin" className="text-indigo-100 hover:text-white">
            ← Back to Dashboard
          </Link>

          <h1 className="text-3xl md:text-4xl font-bold mt-5">
            Course Management
          </h1>

          <p className="mt-3 text-indigo-100">
            Explore, add and manage your learning courses.
          </p>

          <div className="mt-5 flex items-center gap-2">
            <BookOpen size={22} />
            <span>{courses.length} Available Courses</span>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-md mt-8">
          <h2 className="text-2xl font-bold text-slate-800 mb-5">
            + Add New Course
          </h2>

          <div className="grid md:grid-cols-3 gap-4">
            <input
              className="border p-3 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="Enter Course Name"
              value={name}
              onChange={e => setName(e.target.value)}
            />

            <input
              type="number"
              className="border p-3 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="Enter Course Fees"
              value={fees}
              onChange={e => setFees(e.target.value)}
            />

            <button
              onClick={addCourse}
              className="bg-indigo-600 text-white rounded-xl p-3 hover:bg-indigo-700 font-bold transition"
            >
              <Plus className="inline mr-2" />
              Add Course
            </button>
          </div>
        </div>

        <h2 className="text-2xl font-bold mt-10 mb-6 text-slate-800">
          Our Popular Courses
        </h2>

        {loading ? (
          <p className="text-center p-8">Loading courses...</p>
        ) : courses.length === 0 ? (
          <p className="text-center bg-white rounded-xl p-8">
            No courses available. Please add a course.
          </p>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {courses.map(course => (
              <div
                key={course.id}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-300 hover:-translate-y-1"
              >
                <img
                  src={getCourseImage(course.name)}
                  alt={course.name}
                  className="w-full h-52 object-cover"
                  onError={e => {
                    e.currentTarget.src =
                      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600";
                  }}
                />

                <div className="p-5">
                  <span className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-xs font-bold">
                    COURSE
                  </span>

                  <h3 className="text-xl font-bold text-slate-800 mt-4">
                    {course.name}
                  </h3>

                  <p className="text-indigo-600 text-2xl font-bold mt-3">
                    ₹{Number(course.fees).toLocaleString("en-IN")}
                  </p>

                  <div className="flex gap-3 mt-5">
                    <button
                      onClick={() => editCourse(course)}
                      className="flex-1 bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700"
                    >
                      <Edit size={17} className="inline mr-2" />
                      Edit
                    </button>

                    <button
                      onClick={() => deleteCourse(course.id)}
                      className="flex-1 bg-red-500 text-white p-3 rounded-lg hover:bg-red-600"
                    >
                      <Trash2 size={17} className="inline mr-2" />
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default CourseManagement;