import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import logo8 from "../assets/logo8.png";
import AuthModal from "./AuthModal";

import img1 from "../assets/1.jpg";
import img3 from "../assets/3.jpg";
import img5 from "../assets/5.jpg";

function AllCourses() {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [user, setUser] = useState(null);
  const [enrolledCourses, setEnrolledCourses] = useState([]);
  const dropdownRef = useRef(null);

  const toggleDropdown = () => {
    setIsDropdownOpen((prev) => !prev);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleEnroll = async (courseName) => {
    if (!user) {
      setShowAuthModal(true);
      return;
    }

    try {
      const token = localStorage.getItem('token');
      const response = await fetch('http://localhost:5000/api/enroll', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ courseName })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message);
      }

      setEnrolledCourses(data.enrolledCourses);
      alert(`Successfully enrolled in ${courseName}!`);
    } catch (error) {
      alert(`Enrollment failed: ${error.message}`);
    }
  };

  const handleAuthSuccess = (authData) => {
    setUser(authData.user);
    setEnrolledCourses(authData.user.enrolledCourses || []);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    setEnrolledCourses([]);
  };

  
  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    const token = localStorage.getItem('token');
    if (savedUser && token) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const chapterNames = [
    "Introduction",
    "Basics",
    "Setup",
    "Syntax",
    "Variables",
    "Data Types",
    "Operators",
    "Control Flow",
    "Functions",
    "Modules",
    "File I/O",
    "Error Handling",
    "Classes & Objects",
    "Inheritance",
    "Polymorphism",
    "Decorators",
    "Generators",
    "Comprehensions",
    "Regular Expressions",
    "Multithreading",
    "Networking",
    "Database",
    "APIs",
    "Testing",
    "Debugging",
    "Packaging",
    "Virtual Environments",
    "Web Development",
    "Data Science",
    "Final Project",
  ];

  const courses = [
    {
      name: "Front-end Development",
      images: [
        "https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=400&h=300&fit=crop&crop=center",
        "https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?w=400&h=300&fit=crop&crop=center",
        "https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?w=400&h=300&fit=crop&crop=center"
      ],
      duration: "6 Months",
      difficulty: "Beginner to Advanced",
      instructor: "vjknkl",
      price: "₹15,000",
      rating: "4.8",
      students: "120+",
      syllabus: [
        "HTML5 Fundamentals & Semantic Markup",
        "CSS3 Styling & Layout Techniques",
        "JavaScript ES6+ Core Concepts",
        "DOM Manipulation & Events",
        "Responsive Web Design Principles",
        "CSS Grid & Flexbox Layouts",
        "JavaScript Functions & Scope",
        "Arrays, Objects & Data Structures",
        "Asynchronous JavaScript (Promises, Async/Await)",
        "ES6+ Features (Destructuring, Spread, Rest)",
        "Local Storage & Session Storage",
        "Form Validation & Handling",
        "AJAX & Fetch API",
        "JSON Data Handling",
        "Error Handling & Debugging",
        "Performance Optimization",
        "Cross-browser Compatibility",
        "Web Accessibility (WCAG)",
        "SEO Best Practices",
        "Final Project: Portfolio Website"
      ]
    },
    {
      name: "Back-end Development",
      images: [
        "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&h=300&fit=crop&crop=center",
        "https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?w=400&h=300&fit=crop&crop=center",
        "https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=400&h=300&fit=crop&crop=center"
      ],
      duration: "8 Months",
      difficulty: "Intermediate to Advanced",
      instructor: "rkgmopr",
      price: "₹20,000",
      rating: "4.9",
      students: "85+",
      syllabus: [
        "Node.js Fundamentals & Runtime",
        "Express.js Framework Setup",
        "RESTful API Design Principles",
        "Database Design & SQL Basics",
        "MongoDB & NoSQL Concepts",
        "Authentication & Authorization",
        "JWT Token Implementation",
        "Password Hashing & Security",
        "Input Validation & Sanitization",
        "Error Handling & Logging",
        "File Upload & Storage",
        "Email Services Integration",
        "Payment Gateway Integration",
        "Real-time Communication (Socket.io)",
        "API Documentation (Swagger)",
        "Testing with Jest & Supertest",
        "Deployment & CI/CD",
        "Performance Monitoring",
        "Security Best Practices",
        "Final Project: E-commerce Backend"
      ]
    },
    {
      name: "Ethical Hacking",
      images: [
        "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=400&h=300&fit=crop&crop=center",
        "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&h=300&fit=crop&crop=center",
        "https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?w=400&h=300&fit=crop&crop=center"
      ],
      duration: "7 Months",
      difficulty: "Intermediate to Advanced",
      instructor: "erlkfp[",
      price: "₹25,000",
      rating: "4.7",
      students: "65+",
      syllabus: [
        "Cybersecurity Fundamentals",
        "Linux Command Line Basics",
        "Network Protocols & Architecture",
        "Information Gathering Techniques",
        "Vulnerability Assessment",
        "Web Application Security",
        "SQL Injection Attacks & Prevention",
        "Cross-Site Scripting (XSS)",
        "Cross-Site Request Forgery (CSRF)",
        "Authentication Bypass Techniques",
        "Social Engineering Methods",
        "Wireless Network Security",
        "Mobile Application Security",
        "Cloud Security Assessment",
        "Incident Response & Forensics",
        "Penetration Testing Methodology",
        "Report Writing & Documentation",
        "Legal & Ethical Considerations",
        "Career Guidance in Cybersecurity",
        "Final Project: Security Audit Report"
      ]
    },
    {
      name: "Full Stack Python",
      images: [
        "https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?w=400&h=300&fit=crop&crop=center",
        "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&h=300&fit=crop&crop=center",
        "https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=400&h=300&fit=crop&crop=center"
      ],
      duration: "10 Months",
      difficulty: "Beginner to Advanced",
      instructor: "fglbm;",
      price: "₹30,000",
      rating: "4.8",
      students: "95+",
      syllabus: [
        "Python Programming Fundamentals",
        "Data Structures & Algorithms",
        "Object-Oriented Programming",
        "Django Framework Basics",
        "Django Models & Database",
        "Django Views & Templates",
        "Django Forms & Validation",
        "User Authentication System",
        "Django Admin Interface",
        "REST API Development",
        "Frontend Integration (HTML/CSS/JS)",
        "Database Design & Optimization",
        "File Handling & Media Upload",
        "Email & Notification Systems",
        "Payment Integration",
        "Testing & Debugging",
        "Deployment & Hosting",
        "Performance Optimization",
        "Security Best Practices",
        "Final Project: Full Stack Web Application"
      ]
    },
    {
      name: "JavaScript Mastery",
      images: [
        "https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?w=400&h=300&fit=crop&crop=center",
        "https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=400&h=300&fit=crop&crop=center",
        "https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?w=400&h=300&fit=crop&crop=center"
      ],
      duration: "5 Months",
      difficulty: "Beginner to Advanced",
      instructor: "flg;r",
      price: "₹18,000",
      rating: "4.6",
      students: "110+",
      syllabus: [
        "JavaScript Fundamentals & ES6+",
        "Advanced Functions & Closures",
        "Object-Oriented Programming in JS",
        "Asynchronous Programming",
        "Promises, Async/Await & Generators",
        "DOM Manipulation & Events",
        "Event Handling & Delegation",
        "Local Storage & Web APIs",
        "ES6+ Features Deep Dive",
        "Modules & Module Systems",
        "Error Handling & Debugging",
        "Testing with Jest Framework",
        "Build Tools (Webpack, Babel)",
        "Modern JavaScript Frameworks Intro",
        "Performance Optimization",
        "Memory Management",
        "Security Best Practices",
        "Browser Compatibility",
        "Debugging Tools & Techniques",
        "Final Project: JavaScript Application"
      ]
    },
    {
      name: "Data Science & AI",
      images: [
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop&crop=center",
        "https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?w=400&h=300&fit=crop&crop=center",
        "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&h=300&fit=crop&crop=center"
      ],
      duration: "9 Months",
      difficulty: "Intermediate to Advanced",
      instructor: "f,b;",
      price: "₹35,000",
      rating: "4.9",
      students: "75+",
      syllabus: [
        "Python for Data Science",
        "Mathematics & Statistics Fundamentals",
        "Data Manipulation with Pandas",
        "Data Visualization with Matplotlib & Seaborn",
        "Exploratory Data Analysis (EDA)",
        "Statistical Analysis & Hypothesis Testing",
        "Machine Learning Fundamentals",
        "Supervised Learning Algorithms",
        "Unsupervised Learning Techniques",
        "Feature Engineering & Selection",
        "Model Evaluation & Validation",
        "Deep Learning with TensorFlow/Keras",
        "Natural Language Processing (NLP)",
        "Computer Vision Basics",
        "Big Data Technologies (Hadoop, Spark)",
        "Data Pipeline Development",
        "Model Deployment & Production",
        "AI Ethics & Responsible AI",
        "Industry Case Studies",
        "Final Project: End-to-End ML Pipeline"
      ]
    },
  ];

  return (
    <div className="bg-[#dde4e6] min-h-screen flex flex-col justify-between">
    
      <div className="bg-[#408999] h-16 flex items-center justify-between px-8 fixed top-0 left-0 w-full shadow z-50">
        <div className="flex items-center gap-32">
          <Link to="/" className="font-semibold text-2xl">
            Home
          </Link>
          <div className="font-semibold text-2xl">About</div>
          <div className="font-semibold text-2xl">Contact</div>
        </div>
        <div className="flex items-center gap-8">
          <div ref={dropdownRef} className="relative">
            <button
              onClick={toggleDropdown}
              className="bg-[#397F8F] text-white text-2xl font-semibold rounded-md px-4 py-1"
            >
              Courses
            </button>

            {isDropdownOpen && (
              <div className="absolute right-0 mt-2 w-64 bg-white shadow-lg rounded-md overflow-hidden z-50">
                {[
                  { name: "Front-end Development", path: "frontend" },
                  { name: "Back-end Development", path: "backend" },
                  { name: "Ethical Hacking", path: "hacking" },
                  { name: "Full Stack Python", path: "fullstack" },
                  { name: "JavaScript", path: "javascript" },
                ].map((course, i) => (
                  <Link
                    to={`/courses/${course.path}`}
                    key={i}
                    onClick={() => setIsDropdownOpen(false)}
                    className="block px-6 py-3 hover:bg-[#397F8F] hover:text-white cursor-pointer transition-all duration-200"
                  >
                    {course.name}
                  </Link>
                ))}

                <Link
                  to="/all-courses"
                  onClick={() => setIsDropdownOpen(false)}
                  className="block px-6 py-3 text-center mt-1 bg-orange-500 text-black font-semibold rounded hover:bg-orange-600 transition-all duration-200"
                >
                  View All
                </Link>
              </div>
            )}
          </div>

          {user ? (
            <div className="flex items-center gap-4">
              <span className="text-white text-lg">Welcome, {user.name}</span>
              <button 
                onClick={handleLogout}
                className="bg-orange-500 text-black text-xl font-semibold rounded-full px-4 py-1 hover:bg-orange-600 transition-colors"
              >
                Logout
              </button>
            </div>
          ) : (
            <>
              <button 
                onClick={() => setShowAuthModal(true)}
                className="bg-orange-500 text-black text-2xl font-semibold rounded-full px-6 py-1 hover:bg-orange-600 transition-colors"
              >
            Sign Up
          </button>
              <button 
                onClick={() => setShowAuthModal(true)}
                className="bg-orange-500 text-black text-2xl font-semibold rounded-full px-6 py-1 hover:bg-orange-600 transition-colors"
              >
            Login
          </button>
            </>
          )}
        </div>
      </div>

    
      <div className="pt-24 px-8">
        <h1 className="text-4xl font-bold text-[#397F8F] mb-6 text-center">
          All Courses
        </h1>
        <p className="text-xl text-gray-600 text-center mb-12 max-w-3xl mx-auto">
          Master in-demand skills with our comprehensive courses designed for success in the digital world.
        </p>

        <div className="px-8 py-10">
          {courses.map((course, index) => (
            <div
              key={index}
              className="bg-white shadow-xl rounded-2xl mb-12 p-8 max-w-6xl mx-auto border border-gray-100 hover:shadow-2xl transition-all duration-300"
            >
          
              <div className="bg-gradient-to-r from-[#397F8F] to-[#408999] text-white text-3xl font-bold text-center py-6 rounded-xl mb-8 shadow-lg">
                {course.name}
              </div>

            
              <div className="flex justify-center gap-6 my-8">
                {course.images.map((img, idx) => (
                  <div key={idx} className="relative group">
                  <img
                    src={img}
                    alt={`Course ${idx}`}
                      className="w-48 h-32 rounded-lg object-cover shadow-md group-hover:scale-105 transition-transform duration-300"
                  />
                    <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 rounded-lg transition-all duration-300"></div>
                  </div>
                ))}
              </div>

              
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                <div className="bg-blue-50 p-4 rounded-lg text-center border border-blue-200">
                  <div className="text-blue-600 text-sm font-semibold mb-1">Duration</div>
                  <div className="text-lg font-bold text-blue-800">{course.duration}</div>
                </div>
                <div className="bg-green-50 p-4 rounded-lg text-center border border-green-200">
                  <div className="text-green-600 text-sm font-semibold mb-1">Difficulty</div>
                  <div className="text-lg font-bold text-green-800">{course.difficulty}</div>
                </div>
                <div className="bg-purple-50 p-4 rounded-lg text-center border border-purple-200">
                  <div className="text-purple-600 text-sm font-semibold mb-1">Instructor</div>
                  <div className="text-lg font-bold text-purple-800">{course.instructor}</div>
                </div>
                <div className="bg-orange-50 p-4 rounded-lg text-center border border-orange-200">
                  <div className="text-orange-600 text-sm font-semibold mb-1">Price</div>
                  <div className="text-lg font-bold text-orange-800">{course.price}</div>
                </div>
              </div>

              
              <div className="flex justify-center gap-8 mb-8">
                <div className="flex items-center gap-2">
                  <span className="text-yellow-500 text-2xl">⭐</span>
                  <span className="text-lg font-semibold">{course.rating}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-blue-500 text-2xl">👥</span>
                  <span className="text-lg font-semibold">{course.students}</span>
                </div>
              </div>

              
              <div className="mb-8">
                <h3 className="text-2xl font-bold text-[#397F8F] mb-4 text-center">
                  Course Syllabus
                </h3>
                <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl p-6 border border-gray-200">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                    {course.syllabus.map((chapter, i) => (
                  <div
                    key={i}
                        className="bg-white px-4 py-3 rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer group"
                      >
                        <div className="flex items-start gap-3">
                          <span className="bg-[#397F8F] text-white text-xs font-bold px-2 py-1 rounded-full flex-shrink-0">
                            {i + 1}
                          </span>
                          <span className="text-sm text-gray-700 group-hover:text-[#397F8F] transition-colors duration-200 leading-relaxed">
                            {chapter}
                          </span>
                        </div>
                  </div>
                ))}
                  </div>
                </div>
              </div>

              
                             <div className="flex justify-center gap-6">
                 <button className="bg-[#397F8F] text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-[#2f6f7d] transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-transform duration-200">
                   View Details
                 </button>
                 <button 
                   onClick={() => handleEnroll(course.name)}
                   className={`px-8 py-3 rounded-lg text-lg font-semibold transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-transform duration-200 ${
                     enrolledCourses.includes(course.name)
                       ? 'bg-green-600 text-white cursor-not-allowed'
                       : 'bg-orange-500 text-white hover:bg-orange-600'
                   }`}
                   disabled={enrolledCourses.includes(course.name)}
                 >
                   {enrolledCourses.includes(course.name) ? 'Enrolled ✓' : 'Enroll Now'}
                 </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      
      <div className="bg-[#397F8F] mt-20 relative overflow-hidden">
        
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-white via-transparent to-transparent"></div>
          <div className="absolute top-20 right-10 w-32 h-32 bg-orange-400 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 left-10 w-24 h-24 bg-orange-300 rounded-full blur-2xl"></div>
        </div>

        
        <div className="relative z-10 max-w-7xl mx-auto px-8 py-16">
          
          <div className="text-center mb-16">
            <div className="flex justify-center mb-6">
              <img src={logo8} alt="Admity Logo" className="h-20 w-auto" />
            </div>
            <h2 className="text-4xl font-bold text-white mb-4">
              Empowering Students with Flexible, Skill-Focused Learning
            </h2>
            <p className="text-xl text-gray-200 max-w-3xl mx-auto leading-relaxed">
              Join thousands of students who have transformed their careers with our industry-relevant courses. 
              Start your journey to success today with Code+.
            </p>
          </div>

          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
            {[
              { number: "2024", label: "Established", icon: "🎯" },
              { number: "50+", label: "Fun Projects", icon: "🚀" },
              { number: "100%", label: "Happy Students", icon: "😊" },
              { number: "5★", label: "Average Rating", icon: "⭐" }
            ].map((stat, index) => (
              <div
                key={index}
                className="text-center group"
              >
                <div className="text-4xl mb-2 group-hover:scale-110 transition-transform duration-300">
                  {stat.icon}
                </div>
                <div className="text-3xl font-bold text-orange-400 mb-2">{stat.number}</div>
                <div className="text-gray-200 text-lg">{stat.label}</div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pt-8 border-t border-gray-300 border-opacity-30">
            
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-white mb-4">About Admity</h3>
              <p className="text-gray-200 leading-relaxed">
                We provide industry-relevant courses that empower you to master in-demand skills 
                and unlock your full potential in the digital world.
              </p>
            </div>

            
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-white mb-4">Quick Links</h3>
              <ul className="space-y-3">
                {["Home", "About", "Courses", "Contact", "Blog"].map((link) => (
                  <li key={link}>
                    <a 
                      href="#" 
                      className="text-gray-200 hover:text-orange-400 transition-colors duration-300 flex items-center group"
                    >
                      <span className="w-2 h-2 bg-orange-400 rounded-full mr-3 group-hover:scale-150 transition-transform duration-300"></span>
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-white mb-4">Popular Courses</h3>
              <ul className="space-y-3">
                {["Ethical Hacking", "Full Stack Development", "Data Science", "JavaScript Mastery"].map((course) => (
                  <li key={course}>
                    <a 
                      href="#" 
                      className="text-gray-200 hover:text-orange-400 transition-colors duration-300 flex items-center group"
                    >
                      <span className="w-2 h-2 bg-orange-400 rounded-full mr-3 group-hover:scale-150 transition-transform duration-300"></span>
                      {course}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

  
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-white mb-4">Connect With Us</h3>
              <div className="space-y-3">
                <div className="flex items-center text-gray-200">
                  <span className="text-orange-400 mr-3">📧</span>
                  <span>codeplusssclasses@gmail.com</span>
                </div>
                <div className="flex items-center text-gray-200">
                  <span className="text-orange-400 mr-3">📱</span>
                  <span>+91 1234567891</span>
                </div>
                <div className="flex items-center text-gray-200">
                  <span className="text-orange-400 mr-3">📍</span>
                  <span> India</span>
                </div>
              </div>
              
          
              <div className="flex space-x-4 mt-6">
                {["📘", "🐦", "📷", "💼"].map((icon, index) => (
                  <div
                    key={index}
                    className="w-12 h-12 bg-white bg-opacity-20 rounded-full flex items-center justify-center text-xl cursor-pointer hover:bg-orange-400 transition-all duration-300"
                  >
                    {icon}
            </div>
          ))}
        </div>
            </div>
          </div>

        
          <div className="mt-12 pt-8 border-t border-gray-300 border-opacity-30">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <div className="text-gray-200 text-center md:text-left mb-4 md:mb-0">
                © 2024 Admity. All rights reserved. Empowering students worldwide.
              </div>
              <div className="flex space-x-6 text-sm">
                <a href="#" className="text-gray-200 hover:text-orange-400 transition-colors duration-300">Privacy Policy</a>
                <a href="#" className="text-gray-200 hover:text-orange-400 transition-colors duration-300">Terms of Service</a>
                <a href="#" className="text-gray-200 hover:text-orange-400 transition-colors duration-300">Cookie Policy</a>
          </div>
          </div>
        </div>
      </div>
       </div>

       
       <AuthModal
         isOpen={showAuthModal}
         onClose={() => setShowAuthModal(false)}
         onAuthSuccess={handleAuthSuccess}
       />
    </div>
  );
}

export default AllCourses;
