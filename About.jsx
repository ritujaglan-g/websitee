import React from "react";
import { motion } from "framer-motion";
import logo8 from "../assets/logo8.png";

function About() {
  return (
    <div className="min-h-screen bg-gray-50">
      
      <div className="bg-teal-600 py-16 text-center">
        <h1 className="mb-6 text-5xl font-bold text-white md:text-6xl">
          About <span className="text-orange-500">Us</span>
        </h1>
        <p className="mx-auto max-w-3xl text-2xl font-semibold italic text-white">
          We're passionate educators dedicated to helping you master the art of
          coding through comprehensive, hands-on learning experiences.
        </p>
      </div>

      
      <div className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="mb-12 text-center text-4xl font-bold md:text-5xl">
          Our <span className="italic text-teal-700">Mission</span>
        </h2>
        <div className="grid items-center gap-8 md:grid-cols-2">
          <div>
            <h3 className="mb-4 text-2xl font-bold text-gray-900">
              Empowering Through Education
            </h3>
            <p className="mb-4 text-lg text-gray-700">
              We believe that quality education should be accessible to
              everyone. Our mission is to bridge the gap between traditional
              learning and real-world application by providing practical,
              industry-relevant coding courses.
            </p>
            <p className="text-lg text-gray-700">
              Whether you're a complete beginner or looking to advance your
              skills, we're here to guide you through your coding journey with
              expert instruction and hands-on projects.
            </p>
          </div>
          <div className="rounded-xl border border-gray-200 bg-white p-6 shadow">
            <h4 className="mb-4 text-xl font-bold text-teal-700">
              What Sets Us Apart
            </h4>
            <ul className="list-disc space-y-2 pl-5 text-gray-700">
              <li>Industry-experienced instructors</li>
              <li>Hands-on project-based learning</li>
              <li>Comprehensive curriculum</li>
              <li>Personalized support and mentoring</li>
            </ul>
          </div>
        </div>
      </div>


      <div className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="mb-12 text-center text-4xl font-bold md:text-5xl">
          Our <span className="italic text-teal-700">Impact</span>
        </h2>
        <div className="grid grid-cols-2 gap-8 text-center md:grid-cols-4">
          <div>
            <div className="mb-2 text-4xl font-bold text-orange-500 md:text-5xl">
              2024
            </div>
            <div className="text-lg text-gray-700">Established</div>
          </div>
          <div>
            <div className="mb-2 text-4xl font-bold text-orange-500 md:text-5xl">
              50+
            </div>
            <div className="text-lg text-gray-700">Fun Projects</div>
          </div>
          <div>
            <div className="mb-2 text-4xl font-bold text-orange-500 md:text-5xl">
              100%
            </div>
            <div className="text-lg text-gray-700">Happy Students</div>
          </div>
          <div>
            <div className="mb-2 text-4xl font-bold text-orange-500 md:text-5xl">
              5<span className="text-yellow-500">★</span>
            </div>
            <div className="text-lg text-gray-700">Average Rating</div>
          </div>
        </div>
      </div>


      <div className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="mb-12 text-center text-4xl font-bold md:text-5xl">
          Our <span className="italic text-teal-700">Values</span>
        </h2>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div className="rounded-xl border border-gray-200 bg-white p-6 text-center shadow">
            <h3 className="mb-2 text-xl font-bold italic text-gray-900">
              Excellence
            </h3>
            <p className="text-gray-700">
              We strive for excellence in everything we do, from course content
              to student support.
            </p>
          </div>
          <div className="rounded-xl border border-gray-200 bg-white p-6 text-center shadow">
            <h3 className="mb-2 text-xl font-bold italic text-gray-900">
              Innovation
            </h3>
            <p className="text-gray-700">
              We continuously update our curriculum to reflect the latest
              industry trends and technologies.
            </p>
          </div>
          <div className="rounded-xl border border-gray-200 bg-white p-6 text-center shadow">
            <h3 className="mb-2 text-xl font-bold italic text-gray-900">
              Community
            </h3>
            <p className="text-gray-700">
              We foster a supportive learning community where students can grow
              and succeed together.
            </p>
          </div>
        </div>
      </div>

      
      <div className="relative mt-20 overflow-hidden bg-[#397F8F]">
        
        <div className="absolute inset-0 opacity-10">
          <div className="absolute left-0 top-0 h-full w-full bg-gradient-to-br from-white via-transparent to-transparent"></div>
          <div className="absolute right-10 top-20 h-32 w-32 rounded-full bg-orange-400 blur-3xl"></div>
          <div className="absolute bottom-20 left-10 h-24 w-24 rounded-full bg-orange-300 blur-2xl"></div>
        </div>

        
        <div className="relative z-10 mx-auto max-w-7xl px-8 py-16">
        
          <div className="mb-16 text-center">
            <div className="mb-6 flex justify-center">
              <img src={logo8} alt="Admity Logo" className="h-20 w-auto" />
            </div>
            <h2 className="mb-4 text-4xl font-bold text-white">
              Empowering Students with Flexible, Skill-Focused Learning
            </h2>
            <p className="mx-auto max-w-3xl text-xl leading-relaxed text-gray-200">
              Join thousands of students who have transformed their careers with
              our industry-relevant courses. Start your journey to success today
              with Code+.
            </p>
          </div>

          
          <div className="mb-16 grid grid-cols-2 gap-8 md:grid-cols-4">
            {[
              { number: "2024", label: "Established", icon: "🎯" },
              { number: "50+", label: "Fun Projects", icon: "🚀" },
              { number: "100%", label: "Happy Students", icon: "😊" },
              { number: "5★", label: "Average Rating", icon: "⭐" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="group text-center"
              >
                <div className="mb-2 text-4xl transition-transform duration-300 group-hover:scale-110">
                  {stat.icon}
                </div>
                <div className="mb-2 text-3xl font-bold text-orange-400">
                  {stat.number}
                </div>
                <div className="text-lg text-gray-200">{stat.label}</div>
              </motion.div>
            ))}
          </div>

          
          <div className="grid grid-cols-1 gap-8 border-t border-gray-300 border-opacity-30 pt-8 md:grid-cols-4">
          
            <div className="space-y-4">
              <h3 className="mb-4 text-2xl font-bold text-white">
                About Admity
              </h3>
              <p className="leading-relaxed text-gray-200">
                We provide industry-relevant courses that empower you to master
                in-demand skills and unlock your full potential in the digital
                world.
              </p>
            </div>

          
            <div className="space-y-4">
              <h3 className="mb-4 text-2xl font-bold text-white">
                Quick Links
              </h3>
              <ul className="space-y-3">
                {["Home", "About", "Courses", "Contact", "Blog"].map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="group flex items-center text-gray-200 transition-colors duration-300 hover:text-orange-400"
                    >
                      <span className="mr-3 h-2 w-2 rounded-full bg-orange-400 transition-transform duration-300 group-hover:scale-150"></span>
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

          
            <div className="space-y-4">
              <h3 className="mb-4 text-2xl font-bold text-white">
                Popular Courses
              </h3>
              <ul className="space-y-3">
                {[
                  "Ethical Hacking",
                  "Full Stack Development",
                  "Data Science",
                  "JavaScript Mastery",
                ].map((course) => (
                  <li key={course}>
                    <a
                      href="#"
                      className="group flex items-center text-gray-200 transition-colors duration-300 hover:text-orange-400"
                    >
                      <span className="mr-3 h-2 w-2 rounded-full bg-orange-400 transition-transform duration-300 group-hover:scale-150"></span>
                      {course}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

          
            <div className="space-y-4">
              <h3 className="mb-4 text-2xl font-bold text-white">
                Connect With Us
              </h3>
              <div className="space-y-3">
                <div className="flex items-center text-gray-200">
                  <span className="mr-3 text-orange-400">📧</span>
                  <span>info@admity.com</span>
                </div>
                <div className="flex items-center text-gray-200">
                  <span className="mr-3 text-orange-400">📱</span>
                  <span>+1 (555) 123-4567</span>
                </div>
                <div className="flex items-center text-gray-200">
                  <span className="mr-3 text-orange-400">📍</span>
                  <span>123 Learning Street, Tech City</span>
                </div>
              </div>

          
              <div className="mt-6 flex space-x-4">
                {["📘", "🐦", "📷", "💼"].map((icon, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.2, rotate: 5 }}
                    className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-full bg-white bg-opacity-20 text-xl transition-all duration-300 hover:bg-orange-400"
                  >
                    {icon}
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

    
          <div className="mt-12 border-t border-gray-300 border-opacity-30 pt-8">
            <div className="flex flex-col items-center justify-between md:flex-row">
              <div className="mb-4 text-center text-gray-200 md:mb-0 md:text-left">
                © 2024 Admity. All rights reserved. Empowering students
                worldwide.
              </div>
              <div className="flex space-x-6 text-sm">
                <a
                  href="#"
                  className="text-gray-200 transition-colors duration-300 hover:text-orange-400"
                >
                  Privacy Policy
                </a>
                <a
                  href="#"
                  className="text-gray-200 transition-colors duration-300 hover:text-orange-400"
                >
                  Terms of Service
                </a>
                <a
                  href="#"
                  className="text-gray-200 transition-colors duration-300 hover:text-orange-400"
                >
                  Cookie Policy
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
