
import React from "react";
import { Link } from "react-router-dom";
import { BookOpen, Clock, Star } from "lucide-react";

function MyCourses() {

  const courses = [
    {
      id: 1,
      title: "Web Development",
      duration: "12 Weeks",
      progress: 75,
      rating: 4.9,
      image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600"
    },
    {
      id: 2,
      title: "Python Programming",
      duration: "10 Weeks",
      progress: 45,
      rating: 4.8,
      image: "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=600"
    },
    {
      id: 3,
      title: "UI/UX Design",
      duration: "8 Weeks",
      progress: 90,
      rating: 4.9,
      image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600"
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50">

      {/* Navbar */}
      <nav className="bg-white shadow px-8 py-5 flex justify-between">
        <Link to="/" className="text-2xl font-bold text-blue-600">
          CourseHub
        </Link>

        <Link to="/deshboard" className="text-blue-600 font-semibold">
          Dashboard
        </Link>
      </nav>

      {/* Heading */}
      <div className="max-w-7xl mx-auto px-6 py-10">

        <h1 className="text-3xl font-bold text-slate-900">
          My Courses
        </h1>

        <p className="text-slate-500 mt-2">
          Manage your enrolled courses and track your learning progress.
        </p>

        {/* Course Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7 mt-10">

          {courses.map((course) => (

            <div key={course.id} className="bg-white rounded-2xl shadow-sm overflow-hidden border">

              <img
                src={course.image}
                alt={course.title}
                className="w-full h-48 object-cover"
              />

              <div className="p-5">

                <h2 className="text-xl font-bold">
                  {course.title}
                </h2>

                <div className="flex justify-between text-sm text-slate-500 mt-4">
                  <span><Clock className="inline" size={16}/> {course.duration}</span>
                  <span><Star className="inline text-yellow-500" size={16}/> {course.rating}</span>
                </div>

                <div className="flex justify-between mt-6 mb-2">
                  <span className="text-sm text-slate-500">Progress</span>
                  <span className="text-blue-600 font-bold">{course.progress}%</span>
                </div>

                <div className="w-full bg-slate-200 h-2 rounded-full">
                  <div
                    className="bg-blue-600 h-2 rounded-full"
                    style={{ width: `${course.progress}%` }}
                  />
                </div>

                <Link
                  to={`/coursedetails/${course.id}`}
                  className="block text-center bg-blue-600 text-white py-3 rounded-lg mt-6 hover:bg-blue-700"
                >
                  Continue Learning
                </Link>

              </div>
            </div>

          ))}

        </div>

        {/* Explore More */}
        <div className="text-center mt-12">
          <BookOpen className="mx-auto text-blue-600" size={40}/>

          <h2 className="text-2xl font-bold mt-4">
            Want to Learn More?
          </h2>

          <Link
            to="/courses"
            className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg mt-5"
          >
            Explore Courses
          </Link>
        </div>

      </div>

    </div>
  );
}

export default MyCourses;
