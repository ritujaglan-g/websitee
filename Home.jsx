import React, { useEffect, useState, useRef } from "react"; 
import { Link } from "react-router-dom";

import logo1 from "../assets/logo1.png";
import logo2 from "../assets/logo2.png";
import logo3 from "../assets/logo3.png";
import logo4 from "../assets/logo4.png";
import logo5 from "../assets/logo5.png";
import logo6 from "../assets/logo6.png";
import logo7 from "../assets/logo7.png";
import logo8 from "../assets/logo8.png";

import Tilt from "react-parallax-tilt";
import { motion } from "framer-motion";
import AOS from "aos";
import "aos/dist/aos.css";
import AuthModal from "./AuthModal";

function Home() {
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [showSearchResults, setShowSearchResults] = useState(false);
  const [showAllCourses, setShowAllCourses] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [user, setUser] = useState(null);
  const [enrolledCourses, setEnrolledCourses] = useState([]);
  const dropdownRef = useRef(null);

  
  const allCourses = [
    { 
      name: "Front-end Development", 
      description: "Master HTML, CSS, JavaScript, and modern frameworks",
      image: "https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=400&h=300&fit=crop&crop=center",
      duration: "6 months",
      level: "Beginner to Advanced",
      keywords: ["frontend", "front-end", "front end", "html", "css", "javascript", "react", "vue", "angular"]
    },
    { 
      name: "Back-end Development", 
      description: "Learn Node.js, Python, databases, and server-side programming",
      image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&h=300&fit=crop&crop=center",
      duration: "8 months",
      level: "Intermediate to Advanced",
      keywords: ["backend", "back-end", "back end", "nodejs", "node.js", "python", "database", "server"]
    },
    { 
      name: "Ethical Hacking", 
      description: "Master cybersecurity, penetration testing, and network security",
      image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=400&h=300&fit=crop&crop=center",
      duration: "7 months",
      level: "Intermediate to Advanced",
      keywords: ["hacking", "ethical", "cybersecurity", "cyber security", "penetration", "network", "security"]
    },
    { 
      name: "Full Stack Development", 
      description: "Complete web development journey",
      image: "https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?w=400&h=300&fit=crop&crop=center",
      duration: "10 months",
      level: "Beginner to Advanced",
      keywords: ["fullstack", "full stack", "full-stack", "web development", "complete"]
    },
    { 
      name: "Full Stack Python", 
      description: "Complete web development with Python, Django, and React",
      image: "https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?w=400&h=300&fit=crop&crop=center",
      duration: "10 months",
      level: "Beginner to Advanced",
      keywords: ["python", "django", "fullstack", "full stack", "full-stack"]
    },
    { 
      name: "JavaScript Mastery", 
      description: "Deep dive into JavaScript, ES6+, and modern JS frameworks",
      image: "https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?w=400&h=300&fit=crop&crop=center",
      duration: "5 months",
      level: "Beginner to Advanced",
      keywords: ["javascript", "js", "es6", "java", "script", "react", "vue", "angular"]
    },
    { 
      name: "Data Science & AI", 
      description: "Learn Python, machine learning, and artificial intelligence",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop&crop=center",
      duration: "9 months",
      level: "Intermediate to Advanced",
      keywords: ["data science", "ai", "artificial intelligence", "machine learning", "python", "ml"]
    }
  ];

  const toggleDropdown = () => {
    setIsDropdownOpen((prev) => !prev);
  };

  const handleSearch = () => {
    if (searchQuery.trim()) {
      setShowSearchResults(true);
      console.log("Searching for:", searchQuery);
    } else {
    
      setShowSearchResults(true);
    }
  };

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

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const handleViewAllCourses = () => {
    setShowAllCourses(!showAllCourses);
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

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);
  return (
    <div>
      <div className="bg-gray-200 h-16 flex items-center justify-between px-8 fixed top-0 left-0 w-full shadow z-50">
        <div className="flex items-center gap-32">
          <Link to="/" className="font-semibold text-2xl hover:text-gray-600 transition-colors">Home</Link>
          <Link to="/about" className="font-semibold text-2xl hover:text-gray-600 transition-colors">About</Link>
          <Link to="/contact" className="font-semibold text-2xl hover:text-gray-600 transition-colors">Contact</Link>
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

      <div className="bg-[#397F8F] min-h-screen pt-36 pl-16">
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-white text-7xl font-bold italic mb-2"
        >
          Take Step To Success
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
          className="text-orange-400 text-7xl font-bold italic"
        >
          With Code+
        </motion.div>
        <br />
        <div className="text-white italic space-y-2 font-semibold text-4xl">
          <div>Empowering Students with Flexible, Skill-Focused</div>
          <div>Learning for a Brighter Future.</div>
        </div>
        <div className="flex items-center space-x-4 mt-32">
          <motion.div
            whileHover={{ scale: 1.03 }}
            className="relative"
          >
            <input
              type="text"
              placeholder="Search Courses..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyPress={handleKeyPress}
              className="bg-gray-300 text-gray-600 py-3 px-10 rounded-xl text-2xl font-bold w-[600px] text-left focus:outline-none focus:ring-2 focus:ring-orange-400"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700 text-xl"
              >
                ×
              </button>
            )}
          </motion.div>
          <motion.button
            whileHover={{ scale: 1.03 }}
            onClick={handleSearch}
            className="bg-[#FD8006] text-white px-20 py-3 rounded-3xl text-3xl font-bold hover:bg-orange-600 transition-colors cursor-pointer"
          >
            <i>Search</i>
          </motion.button>
        </div>
        
    
        {showSearchResults && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 bg-white rounded-xl p-6 shadow-lg max-w-4xl"
          >
            <h3 className="text-2xl font-bold text-[#397F8F] mb-4">
              {searchQuery ? `Search Results for "${searchQuery}"` : "All Available Courses"}
            </h3>
            <div className="space-y-3">
              {allCourses
                .filter(course => 
                  !searchQuery || 
                  course.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                  course.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                  course.keywords.some(keyword => 
                    keyword.toLowerCase().includes(searchQuery.toLowerCase())
                  )
                )
                .map((course, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                    <div className="flex-1">
                      <span className="text-lg font-semibold text-[#397F8F]">{course.name}</span>
                      <p className="text-sm text-gray-600 mt-1">{course.description}</p>
                      <div className="flex items-center gap-4 mt-2 text-xs text-gray-500">
                        <span>⏱️ {course.duration}</span>
                        <span>📚 {course.level}</span>
                      </div>
                    </div>
                    <button
                      onClick={() => handleEnroll(course.name)}
                      className={`px-4 py-2 rounded-lg transition-colors ml-4 ${
                        enrolledCourses.includes(course.name)
                          ? 'bg-green-600 text-white cursor-not-allowed'
                          : 'bg-[#397F8F] text-white hover:bg-[#2f6f7d]'
                      }`}
                      disabled={enrolledCourses.includes(course.name)}
                    >
                      {enrolledCourses.includes(course.name) ? 'Enrolled ✓' : 'Enroll Now'}
                    </button>
                  </div>
                ))}
              {searchQuery && allCourses.filter(course => 
                course.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                course.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                course.keywords.some(keyword => 
                  keyword.toLowerCase().includes(searchQuery.toLowerCase())
                )
              ).length === 0 && (
                <div className="text-center py-8">
                  <p className="text-gray-500 text-lg">No courses found matching "{searchQuery}"</p>
                  <p className="text-gray-400 text-sm mt-2">Try searching for: Front-end, Back-end, Python, JavaScript, Hacking, Data Science</p>
                </div>
              )}
            </div>
            <button
              onClick={() => setShowSearchResults(false)}
              className="mt-4 text-[#397F8F] hover:text-[#2f6f7d] font-semibold"
            >
              Close Results
            </button>
          </motion.div>
        )}
      </div>

    
      <div className="bg-white py-20">
      
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold">
              <span className="text-black">Our </span>
              <span className="text-[#397F8F]">Mission</span>
            </h2>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h3 className="text-4xl font-bold text-[#397F8F] mb-6">
                Empowering Through Education
              </h3>
              <p className="text-xl text-gray-700 leading-relaxed">
                We believe that quality education should be accessible to everyone. Our mission is to bridge the gap between traditional learning and real-world application by providing practical, industry-relevant coding courses. Whether you're a complete beginner or looking to advance your skills, we're here to guide you through your coding journey with expert instruction and hands-on projects.
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="bg-gray-100 rounded-2xl p-8">
                <h4 className="text-2xl font-bold text-[#397F8F] mb-6">What Sets Us Apart</h4>
                <ul className="space-y-4">
                  <li className="flex items-start">
                    <span className="text-orange-500 text-xl mr-3">•</span>
                    <span className="text-lg">Industry-experienced instructors</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-orange-500 text-xl mr-3">•</span>
                    <span className="text-lg">Hands-on project-based learning</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-orange-500 text-xl mr-3">•</span>
                    <span className="text-lg">Comprehensive curriculum</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-orange-500 text-xl mr-3">•</span>
                    <span className="text-lg">Personalized support and mentoring</span>
                  </li>
                </ul>
              </div>
            </motion.div>
          </div>
        </div>

      
        <div className="max-w-7xl mx-auto px-8 mt-32">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold">
              <span className="text-black">Our </span>
              <span className="text-[#397F8F]">Impact</span>
            </h2>
          </div>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            <div className="text-center">
              <div className="text-5xl font-bold text-orange-500 mb-2">2024</div>
              <div className="text-xl text-gray-700">Established</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-[#397F8F] mb-2">50+</div>
              <div className="text-xl text-gray-700">Fun Projects</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-orange-500 mb-2">100%</div>
              <div className="text-xl text-gray-700">Happy Students</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-orange-500 mb-2">5★</div>
              <div className="text-xl text-gray-700">Average Rating</div>
            </div>
          </motion.div>
        </div>

      
        <div className="max-w-7xl mx-auto px-8 mt-32">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold">
              <span className="text-black">Our </span>
              <span className="text-[#397F8F]">Values</span>
            </h2>
          </div>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            <Tilt scale={1.05}>
              <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-200 text-center h-64 flex flex-col justify-center">
                <h3 className="text-2xl font-bold text-[#397F8F] mb-4">Excellence</h3>
                <p className="text-gray-700">
                  We strive for excellence in everything we do, from course content to student support.
                </p>
              </div>
            </Tilt>
            
            <Tilt scale={1.05}>
              <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-200 text-center h-64 flex flex-col justify-center">
                <h3 className="text-2xl font-bold text-[#397F8F] mb-4">Innovation</h3>
                <p className="text-gray-700">
                  We continuously update our curriculum to reflect the latest industry trends and technologies.
                </p>
              </div>
            </Tilt>
            
            <Tilt scale={1.05}>
              <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-200 text-center h-64 flex flex-col justify-center">
                <h3 className="text-2xl font-bold text-[#397F8F] mb-4">Community</h3>
                <p className="text-gray-700">
                  We foster a supportive learning community where students can grow and succeed together.
                </p>
              </div>
            </Tilt>
          </motion.div>
        </div>
      </div>

      <div className="flex text-4xl font-bold pl-20 pt-20">
        <div className="text-black">
          <i>Technologies You </i>
        </div>
        <div className="text-[#397F8F]">
          <i>Will Learn</i>
        </div>
      </div>
      <div className="flex justify-evenly pt-14 h-20">
        {[logo1, logo2, logo3, logo4, logo5, logo6, logo7].map(
          (logo, index) => (
            <motion.img
              key={index}
              src={logo}
              alt={`Logo ${index}`}
              className="h-16 w-auto"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            />
          )
        )}
      </div>

      <div className="flex text-4xl font-bold pl-20 pt-32">
        <div className="text-black">
          <i>Our </i>
        </div>
        <div className="text-[#397F8F]">
          <i>Popular Courses</i>
        </div>
      </div>
      <div className="text-black text-2xl font-semibold pt-10 pl-20">
        Master In-Demand Skills with Our Popular Courses Designed for Success in
        the digital world.
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 px-20 pt-12">
        {[
          { 
            name: "Ethical Hacking", 
            description: "Learn cybersecurity, penetration testing, and network security",
            image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=400&h=300&fit=crop&crop=center"
          },
          { 
            name: "Back-end Development", 
            description: "Learn Node.js, Python, and databases",
            image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&h=300&fit=crop&crop=center"
          },
          { 
            name: "Full Stack Development", 
            description: "Complete web development journey",
            image: "https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?w=400&h=300&fit=crop&crop=center"
          }
        ].map((course, index) => (
          <Tilt glareEnable={true} glareMaxOpacity={0.3} scale={1.05} key={index}>
            <div
              data-aos="fade-up"
              className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden group relative"
            >
            
              <div className="relative h-48 overflow-hidden">
                <img
                  src={course.image}
                  alt={course.name}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
                
                <div className="absolute inset-0 bg-black bg-opacity-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <button
                    onClick={() => handleEnroll(course.name)}
                    className="bg-[#397F8F] text-white px-8 py-4 rounded-lg text-xl font-semibold hover:bg-[#2f6f7d] transition-colors transform scale-0 group-hover:scale-100 transition-transform duration-300"
                  >
                    Enroll Now
                  </button>
                </div>
              </div>
              
              
              <div className="p-6">
                <h3 className="text-2xl font-bold text-[#397F8F] mb-3">{course.name}</h3>
                <p className="text-gray-600 text-lg mb-4">{course.description}</p>
                <button
                  onClick={() => handleEnroll(course.name)}
                  className={`px-6 py-3 rounded-lg text-xl font-semibold transition-colors w-full ${
                    enrolledCourses.includes(course.name)
                      ? 'bg-green-600 text-white cursor-not-allowed'
                      : 'bg-[#397F8F] text-white hover:bg-[#2f6f7d]'
                  }`}
                  disabled={enrolledCourses.includes(course.name)}
                >
                  {enrolledCourses.includes(course.name) ? 'Enrolled ✓' : 'Enroll Now'}
                </button>
              </div>
            </div>
          </Tilt>
        ))}
      </div>
      <motion.div
        whileInView={{ opacity: 1, y: 0 }}
        initial={{ opacity: 0, y: 30 }}
        transition={{ duration: 0.5 }}
        className="flex justify-center pt-20"
      >
        <button 
          onClick={handleViewAllCourses}
          className="bg-[#397F8F] text-white text-3xl font-semibold px-6 py-3 rounded-full hover:bg-[#2f6f7d] transition duration-300 cursor-pointer"
        >
          <i>{showAllCourses ? 'HIDE ALL COURSES' : 'VIEW ALL COURSES'}</i>
        </button>
      </motion.div>

      
      {showAllCourses && (
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-7xl mx-auto px-20 pt-16"
        >
          <h2 className="text-4xl font-bold text-center text-[#397F8F] mb-12">
            All Available Courses
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {[
              { 
                name: "Front-end Development", 
                description: "Master HTML, CSS, JavaScript, and modern frameworks",
                image: "https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=400&h=300&fit=crop&crop=center",
                duration: "6 months",
                level: "Beginner to Advanced"
              },
              { 
                name: "Back-end Development", 
                description: "Learn Node.js, Python, databases, and server-side programming",
                image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&h=300&fit=crop&crop=center",
                duration: "8 months",
                level: "Intermediate to Advanced"
              },
              { 
                name: "Ethical Hacking", 
                description: "Master cybersecurity, penetration testing, and network security",
                image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=400&h=300&fit=crop&crop=center",
                duration: "7 months",
                level: "Intermediate to Advanced"
              },
              { 
                name: "Full Stack Python", 
                description: "Complete web development with Python, Django, and React",
                image: "https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?w=400&h=300&fit=crop&crop=center",
                duration: "10 months",
                level: "Beginner to Advanced"
              },
              { 
                name: "JavaScript Mastery", 
                description: "Deep dive into JavaScript, ES6+, and modern JS frameworks",
                image: "https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?w=400&h=300&fit=crop&crop=center",
                duration: "5 months",
                level: "Beginner to Advanced"
              },
              { 
                name: "Data Science & AI", 
                description: "Learn Python, machine learning, and artificial intelligence",
                image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop&crop=center",
                duration: "9 months",
                level: "Intermediate to Advanced"
              }
            ].map((course, index) => (
              <Tilt glareEnable={true} glareMaxOpacity={0.3} scale={1.05} key={index}>
                <div
                  data-aos="fade-up"
                  data-aos-delay={index * 100}
                  className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden group relative"
                >
                
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={course.image}
                      alt={course.name}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                  
                    <div className="absolute inset-0 bg-black bg-opacity-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <button
                        onClick={() => handleEnroll(course.name)}
                        className="bg-[#397F8F] text-white px-8 py-4 rounded-lg text-xl font-semibold hover:bg-[#2f6f7d] transition-colors transform scale-0 group-hover:scale-100 transition-transform duration-300"
                      >
                        Enroll Now
                      </button>
                    </div>
                  </div>
                  
            
                  <div className="p-6">
                    <h3 className="text-2xl font-bold text-[#397F8F] mb-3">{course.name}</h3>
                    <p className="text-gray-600 text-lg mb-4">{course.description}</p>
                    
                
                    <div className="flex justify-between items-center mb-4 text-sm text-gray-500">
                      <span>⏱️ {course.duration}</span>
                      <span>📚 {course.level}</span>
                    </div>
                    
                    <button
                      onClick={() => handleEnroll(course.name)}
                      className={`px-6 py-3 rounded-lg text-xl font-semibold transition-colors w-full ${
                        enrolledCourses.includes(course.name)
                          ? 'bg-green-600 text-white cursor-not-allowed'
                          : 'bg-[#397F8F] text-white hover:bg-[#2f6f7d]'
                      }`}
                      disabled={enrolledCourses.includes(course.name)}
                    >
                      {enrolledCourses.includes(course.name) ? 'Enrolled ✓' : 'Enroll Now'}
                    </button>
                  </div>
                </div>
              </Tilt>
            ))}
          </div>
        </motion.div>
      )}

      <div className="flex text-4xl font-bold pl-20 pt-32">
        <div className="text-black">
          <i>Why </i>
        </div>
        <div className="text-[#397F8F]">
          <i>Choose Us</i>
        </div>
      </div>
      <div className="text-black text-2xl font-semibold pt-6 pl-20">
        At Admity, we provide industry-relevant courses that empower you to
        master in-demand skills and unlock your full potential.
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 px-20 pt-12">
        {[
          { 
            title: "Industry-Relevant Courses", 
            description: "Learn skills that are directly applicable to current industry demands",
            image: "https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?w=400&h=300&fit=crop&crop=center"
          },
          { 
            title: "Flexible Learning Paths", 
            description: "Choose your own learning journey with customizable course paths",
            image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&h=300&fit=crop&crop=center"
          },
          { 
            title: "Scholarship Opportunities", 
            description: "Access to financial aid and scholarship programs for deserving students",
            image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=400&h=300&fit=crop&crop=center"
          },
          { 
            title: "Expert Instructors", 
            description: "Learn from industry professionals with years of real-world experience",
            image: "https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?w=400&h=300&fit=crop&crop=center"
          },
          { 
            title: "Practical, Hands-On Training", 
            description: "Get real-world experience through hands-on projects and practical exercises",
            image: "https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=400&h=300&fit=crop&crop=center"
          },
          { 
            title: "Personalized Support", 
            description: "Receive individualized attention and support throughout your learning journey",
            image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop&crop=center"
          }
        ].map((feature, index) => (
          <Tilt scale={1.05} key={index}>
            <div
              data-aos="zoom-in-up"
              className="border border-gray-300 bg-white rounded-lg overflow-hidden font-semibold h-80 flex flex-col shadow-lg group"
            >
          
              <div className="relative h-40 overflow-hidden">
                <img
                  src={feature.image}
                  alt={feature.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
            
                <div className="absolute inset-0 bg-black bg-opacity-30 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              
              
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-2xl font-bold text-[#397F8F] mb-3">{feature.title}</h3>
                  <p className="text-gray-600 text-lg leading-relaxed">{feature.description}</p>
                </div>
                <button
                  onClick={() => handleEnroll(feature.title)}
                  className={`px-6 py-3 rounded-lg text-xl font-semibold transition-colors mt-4 w-full ${
                    enrolledCourses.includes(feature.title)
                      ? 'bg-green-600 text-white cursor-not-allowed'
                      : 'bg-orange-500 text-black hover:bg-orange-600'
                  }`}
                  disabled={enrolledCourses.includes(feature.title)}
                >
                  {enrolledCourses.includes(feature.title) ? 'Enrolled ✓' : 'Enroll Now'}
                </button>
              </div>
            </div>
          </Tilt>
        ))}
      </div>

      <div>
        <div></div>
      </div>
      <div className="text-3xl font-bold pl-20 pt-32 text-black">
        <i>The reviews are in</i>
        <div className="text-[#397F8F] text-4xl">
          <i>What learners are saying</i>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 px-20 pt-12">
        {[1, 2, 3].map((num) => (
          <Tilt key={num}>
            <div
              data-aos="fade-up"
              className="rounded-3xl p-8 bg-gray-200 text-center font-semibold h-64"
            >
              Review Box {num}
            </div>
          </Tilt>
        ))}
      </div>
      <div className="flex justify-center pt-20">
        <button className="bg-[#397F8F] text-white text-3xl font-bold px-32 py-4 rounded-full">
          <i>View All</i>
        </button>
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
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="text-center group"
              >
                <div className="text-4xl mb-2 group-hover:scale-110 transition-transform duration-300">
                  {stat.icon}
                </div>
                <div className="text-3xl font-bold text-orange-400 mb-2">{stat.number}</div>
                <div className="text-gray-200 text-lg">{stat.label}</div>
              </motion.div>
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
                  <span>infoo@admity.com</span>
                </div>
                <div className="flex items-center text-gray-200">
                  <span className="text-orange-400 mr-3">📱</span>
                  <span>+1 (555) 123-4567</span>
                </div>
                <div className="flex items-center text-gray-200">
                  <span className="text-orange-400 mr-3">📍</span>
                  <span>123 Learning Street, Tech City</span>
                </div>
              </div>
              
              
              <div className="flex space-x-4 mt-6">
                {["📘", "🐦", "📷", "💼"].map((icon, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.2, rotate: 5 }}
                    className="w-12 h-12 bg-white bg-opacity-20 rounded-full flex items-center justify-center text-xl cursor-pointer hover:bg-orange-400 transition-all duration-300"
                  >
                    {icon}
                  </motion.div>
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

export default Home;
