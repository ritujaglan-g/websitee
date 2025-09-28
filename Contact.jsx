import React from "react";

function Contact() {
  return (
    <div className="min-h-screen bg-gray-50">
    
      <div className="bg-teal-600 py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="mb-6 text-4xl font-bold text-white md:text-6xl">
            Get In <span className="text-orange-500">Touch</span>
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-white md:text-xl">
            Ready to start your coding journey? We'd love to hear from you!
            Reach out to learn more about our courses and programs.
          </p>
        </div>
      </div>

      
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        
          <div className="rounded-lg bg-white p-8 shadow-lg">
            <h2 className="mb-6 text-2xl font-bold text-gray-800">
              Send us a Message
            </h2>
            <form className="space-y-6">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div>
                  <label className="mb-2 block font-medium text-gray-700">
                    First Name
                  </label>
                  <input
                    type="text"
                    placeholder="Enter your first name"
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-transparent focus:ring-2 focus:ring-teal-500"
                  />
                </div>
                <div>
                  <label className="mb-2 block font-medium text-gray-700">
                    Last Name
                  </label>
                  <input
                    type="text"
                    placeholder="Enter your last name"
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-transparent focus:ring-2 focus:ring-teal-500"
                  />
                </div>
              </div>
              <div>
                <label className="mb-2 block font-medium text-gray-700">
                  Phone
                </label>
                <input
                  type="tel"
                  placeholder="Enter phone number"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-transparent focus:ring-2 focus:ring-teal-500"
                />
              </div>
              <div>
                <label className="mb-2 block font-medium text-gray-700">
                  Email
                </label>
                <input
                  type="email"
                  placeholder="Enter email address"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-transparent focus:ring-2 focus:ring-teal-500"
                />
              </div>
              <div>
                <label className="mb-2 block font-medium text-gray-700">
                  Course
                </label>
                <input
                  type="text"
                  placeholder="Enter Course Name"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-transparent focus:ring-2 focus:ring-teal-500"
                />
              </div>
              <div>
                <label className="mb-2 block font-medium text-gray-700">
                  Query
                </label>
                <textarea
                  rows="4"
                  placeholder="Enter Your Query"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-transparent focus:ring-2 focus:ring-teal-500"
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full rounded-lg bg-black px-6 py-3 font-semibold text-white transition-colors hover:bg-gray-800"
              >
                Submit
              </button>
            </form>
          </div>

          <div className="rounded-lg bg-white p-8 shadow-lg">
            <h2 className="mb-6 text-2xl font-bold text-gray-800">
              Contact Information
            </h2>
            <p className="mb-8 text-gray-600">
              We're here to help you get started on an exciting coding
              adventure! Contact us through any of the methods below.
            </p>

            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-teal-100">
                  <svg
                    className="h-5 w-5 text-teal-600"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800">Address</h3>
                  <p className="text-gray-600">
                     India
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-teal-100">
                  <svg
                    className="h-5 w-5 text-teal-600"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800">Phone</h3>
                  <p className="text-gray-600">+91 xxxxxxxxxx</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-teal-100">
                  <svg
                    className="h-5 w-5 text-teal-600"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                    <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800">Email</h3>
                  <p className="text-gray-600">codeplussssclasses@gmail.com</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-teal-100">
                  <svg
                    className="h-5 w-5 text-teal-600"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800">Hours</h3>
                  <p className="text-gray-600">Open 24/7</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="mb-6 text-3xl font-bold text-teal-600 md:text-4xl">
            Ready to Start Coding?
          </h2>
          <p className="mx-auto mb-8 max-w-3xl text-lg text-gray-600">
            Join our small, focused classes where every student gets
            personalized attention and hands-on experience with real coding
            projects.
          </p>
          <div className="mb-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <div className="flex items-center space-x-2 rounded-full bg-yellow-100 px-4 py-2">
              <span className="text-2xl">5</span>
              <span className="text-xl text-yellow-500">★</span>
              <span className="text-gray-700">Average Rating</span>
            </div>
          </div>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <button className="rounded-full bg-teal-600 px-8 py-2 text-lg font-semibold text-white transition-colors hover:bg-teal-700">
              Login
            </button>
            <button className="rounded-full bg-orange-500 px-8 py-2 text-lg font-semibold text-white transition-colors hover:bg-orange-600">
              Enroll
            </button>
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
              <img
                src="https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?w=400&h=300&fit=crop&crop=center"
                alt="Admity Logo"
                className="h-20 w-auto"
              />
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
              <div key={index} className="group text-center">
                <div className="mb-2 text-4xl transition-transform duration-300 group-hover:scale-110">
                  {stat.icon}
                </div>
                <div className="mb-2 text-3xl font-bold text-orange-400">
                  {stat.number}
                </div>
                <div className="text-lg text-gray-200">{stat.label}</div>
              </div>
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
                  <span>codeplusssclasses@gmail.com</span>
                </div>
                <div className="flex items-center text-gray-200">
                  <span className="mr-3 text-orange-400">📱</span>
                  <span>+91 xxxxxxxxxx</span>
                </div>
                <div className="flex items-center text-gray-200">
                  <span className="mr-3 text-orange-400">📍</span>
                  <span> India</span>
                </div>
              </div>

              
              <div className="mt-6 flex space-x-4">
                {["📘", "🐦", "📷", "💼"].map((icon, index) => (
                  <div
                    key={index}
                    className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-full bg-white bg-opacity-20 text-xl transition-all duration-300 hover:bg-orange-400"
                  >
                    {icon}
                  </div>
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

export default Contact;
