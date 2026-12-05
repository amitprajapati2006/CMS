
import React from "react";
import { Link } from "react-router-dom";

import {
  GraduationCap,
  BookOpen,
  Users,
  Award,
  Target,
  Eye,
  Laptop,
  Code,
  Palette,
  ArrowRight,
  CheckCircle,
  Mail
} from "lucide-react";

function About() {

  const features = [
    {
      icon: <BookOpen size={30}/>,
      title: "Quality Courses",
      description: "Learn from structured courses designed to build practical skills."
    },
    {
      icon: <Users size={30}/>,
      title: "Expert Guidance",
      description: "Get guidance and support throughout your learning journey."
    },
    {
      icon: <Award size={30}/>,
      title: "Career Growth",
      description: "Develop skills that help you move towards your career goals."
    },
    {
      icon: <Laptop size={30}/>,
      title: "Learn Anywhere",
      description: "Access learning resources and improve your skills at your own pace."
    }
  ];

  const courses = [
    {
      icon: <Code size={35}/>,
      title: "Web Development",
      description: "Learn HTML, CSS, JavaScript and React.",
      color: "bg-blue-100 text-blue-600"
    },
    {
      icon: <Laptop size={35}/>,
      title: "Python Programming",
      description: "Learn Python programming from basics to advanced.",
      color: "bg-purple-100 text-purple-600"
    },
    {
      icon: <Palette size={35}/>,
      title: "UI/UX Design",
      description: "Create beautiful and user-friendly designs.",
      color: "bg-pink-100 text-pink-600"
    }
  ];

  return (

    <div className="min-h-screen bg-slate-50">

      {/* NAVBAR */}

      <nav className="bg-white shadow-md px-6 py-4">

        <div className="max-w-7xl mx-auto flex justify-between items-center">

          <Link to="/" className="flex items-center gap-2">

            <div className="bg-blue-600 p-2 rounded-xl">
              <GraduationCap className="text-white" size={27}/>
            </div>

            <h1 className="text-2xl font-bold text-blue-600">
              CourseHub
            </h1>

          </Link>

          <div className="hidden md:flex items-center gap-8">

            <Link to="/" className="text-gray-700 hover:text-blue-600">
              Home
            </Link>

            <Link to="/courses" className="text-gray-700 hover:text-blue-600">
              Courses
            </Link>

            <Link to="/about" className="text-blue-600 font-semibold">
              About
            </Link>

            <Link to="/login" className="text-gray-700 hover:text-blue-600">
              Login
            </Link>

            <Link
              to="/register"
              className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700"
            >
              Register
            </Link>

          </div>

        </div>

      </nav>


      {/* HERO SECTION */}

      <section className="bg-gradient-to-r from-blue-900 via-blue-700 to-indigo-700 py-20 px-6">

        <div className="max-w-7xl mx-auto text-center">

          <span className="bg-white/20 text-cyan-200 px-5 py-2 rounded-full text-sm font-semibold">
            Welcome To CourseHub
          </span>

          <h1 className="text-4xl md:text-6xl font-extrabold text-white mt-7">
            About <span className="text-cyan-300">CourseHub</span>
          </h1>

          <p className="text-blue-100 text-lg max-w-3xl mx-auto mt-6 leading-8">
            We believe that learning is the key to success.
            CourseHub helps students discover new skills,
            explore opportunities and build a better future.
          </p>

          <Link
            to="/courses"
            className="inline-flex items-center gap-2 mt-8 bg-cyan-400 text-slate-900 px-7 py-3 rounded-xl font-bold hover:bg-cyan-300 transition"
          >
            Explore Our Courses
            <ArrowRight size={20}/>
          </Link>

        </div>

      </section>


      {/* ABOUT US */}

      <section className="py-20 px-6">

        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">

          <div>

            <img
              src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=1000"
              alt="Students learning"
              className="w-full h-[400px] object-cover rounded-3xl shadow-xl"
            />

          </div>

          <div>

            <span className="text-blue-600 font-bold uppercase tracking-wider">
              Who We Are
            </span>

            <h2 className="text-4xl font-extrabold text-gray-900 mt-3">
              Making Learning Simple And Effective
            </h2>

            <p className="text-gray-600 mt-6 leading-8">
              CourseHub is an online learning platform created
              to help students improve their knowledge and
              professional skills.
            </p>

            <p className="text-gray-600 mt-4 leading-8">
              We provide learning opportunities in Web Development,
              Python Programming, UI/UX Design and other
              technology-related fields.
            </p>

            <div className="space-y-4 mt-7">

              <div className="flex items-center gap-3">
                <CheckCircle className="text-blue-600"/>
                <span className="text-gray-700 font-medium">
                  Beginner-friendly learning
                </span>
              </div>

              <div className="flex items-center gap-3">
                <CheckCircle className="text-blue-600"/>
                <span className="text-gray-700 font-medium">
                  Practical skill development
                </span>
              </div>

              <div className="flex items-center gap-3">
                <CheckCircle className="text-blue-600"/>
                <span className="text-gray-700 font-medium">
                  Flexible learning opportunities
                </span>
              </div>

            </div>

          </div>

        </div>

      </section>


      {/* MISSION AND VISION */}

      <section className="bg-blue-50 py-20 px-6">

        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-12">

            <h2 className="text-4xl font-extrabold text-gray-900">
              Our Mission & Vision
            </h2>

            <p className="text-gray-600 mt-4">
              Our goal is to make learning accessible and meaningful.
            </p>

          </div>

          <div className="grid md:grid-cols-2 gap-8">

            <div className="bg-white p-9 rounded-3xl shadow-md hover:shadow-xl transition">

              <div className="bg-blue-100 text-blue-600 p-4 rounded-2xl inline-block">
                <Target size={35}/>
              </div>

              <h3 className="text-2xl font-bold mt-5">
                Our Mission
              </h3>

              <p className="text-gray-600 mt-4 leading-8">
                Our mission is to provide quality learning
                opportunities and help students develop
                practical skills for their future careers.
              </p>

            </div>

            <div className="bg-white p-9 rounded-3xl shadow-md hover:shadow-xl transition">

              <div className="bg-purple-100 text-purple-600 p-4 rounded-2xl inline-block">
                <Eye size={35}/>
              </div>

              <h3 className="text-2xl font-bold mt-5">
                Our Vision
              </h3>

              <p className="text-gray-600 mt-4 leading-8">
                Our vision is to create a learning community
                where everyone can access knowledge,
                improve their abilities and achieve success.
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* WHY CHOOSE US */}

      <section className="py-20 px-6">

        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-14">

            <span className="text-blue-600 font-bold">
              OUR BENEFITS
            </span>

            <h2 className="text-4xl font-extrabold text-gray-900 mt-3">
              Why Choose CourseHub?
            </h2>

            <p className="text-gray-600 mt-4">
              Everything you need to grow your skills and knowledge.
            </p>

          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-7">

            {features.map((feature, index) => (

              <div
                key={index}
                className="bg-white p-7 rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-2 transition duration-300 border border-gray-100"
              >

                <div className="bg-blue-100 text-blue-600 p-4 rounded-xl inline-block">
                  {feature.icon}
                </div>

                <h3 className="text-xl font-bold text-gray-900 mt-5">
                  {feature.title}
                </h3>

                <p className="text-gray-600 mt-3 leading-7">
                  {feature.description}
                </p>

              </div>

            ))}

          </div>

        </div>

      </section>


      {/* POPULAR COURSES */}

      <section className="bg-blue-50 py-20 px-6">

        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-12">

            <h2 className="text-4xl font-extrabold text-gray-900">
              Our Popular Courses
            </h2>

            <p className="text-gray-600 mt-4">
              Choose your favourite course and start learning.
            </p>

          </div>

          <div className="grid md:grid-cols-3 gap-8">

            {courses.map((course, index) => (

              <div
                key={index}
                className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition"
              >

                <div className={`${course.color} p-4 rounded-2xl inline-block`}>
                  {course.icon}
                </div>

                <h3 className="text-2xl font-bold text-gray-900 mt-5">
                  {course.title}
                </h3>

                <p className="text-gray-600 mt-3 leading-7">
                  {course.description}
                </p>

                <Link
                  to="/courses"
                  className="inline-flex items-center gap-2 text-blue-600 font-bold mt-6 hover:gap-3 transition-all"
                >
                  Explore Course
                  <ArrowRight size={18}/>
                </Link>

              </div>

            ))}

          </div>

        </div>

      </section>


      {/* CONTACT CTA */}

      <section className="bg-gradient-to-r from-blue-900 to-indigo-700 py-16 px-6">

        <div className="max-w-4xl mx-auto text-center">

          <Mail className="text-cyan-300 mx-auto" size={45}/>

          <h2 className="text-3xl md:text-4xl font-extrabold text-white mt-5">
            Start Your Learning Journey Today!
          </h2>

          <p className="text-blue-100 mt-5 text-lg">
            Explore our courses and take the next step towards your future.
          </p>

          <Link
            to="/courses"
            className="inline-flex items-center gap-2 bg-cyan-400 text-slate-900 font-bold px-8 py-3 rounded-xl mt-8 hover:bg-cyan-300 transition"
          >
            Get Started
            <ArrowRight size={20}/>
          </Link>

        </div>

      </section>


      {/* FOOTER */}

      <footer className="bg-slate-950 text-white py-10 px-6">

        <div className="max-w-7xl mx-auto text-center">

          <div className="flex justify-center items-center gap-2">

            <GraduationCap className="text-cyan-400" size={30}/>

            <h2 className="text-2xl font-bold">
              Course<span className="text-cyan-400">Hub</span>
            </h2>

          </div>

          <p className="text-gray-400 mt-4">
            Learn Today, Lead Tomorrow.
          </p>

          <div className="flex justify-center gap-6 mt-6 text-sm">

            <Link to="/" className="hover:text-cyan-400">
              Home
            </Link>

            <Link to="/courses" className="hover:text-cyan-400">
              Courses
            </Link>

            <Link to="/register" className="hover:text-cyan-400">
              Register
            </Link>

          </div>

          <p className="text-gray-500 text-sm mt-8 border-t border-gray-800 pt-6">
            © 2026 CourseHub. All Rights Reserved.
          </p>

        </div>

      </footer>

    </div>
  );
}

export default About;
