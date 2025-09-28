const express = require('express');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('MongoDB connection error:', err))

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  enrolledCourses: [{ type: String }],
  createdAt: { type: Date, default: Date.now }
});

const User = mongoose.model('User', userSchema);

// Course Schema
const courseSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  duration: { type: String, required: true },
  difficulty: { type: String, required: true },
  instructor: { type: String, required: true },
  price: { type: String, required: true },
  rating: { type: String, required: true },
  students: { type: String, required: true },
  syllabus: [{ type: String }],
  image: { type: String, required: true }
});

const Course = mongoose.model('Course', courseSchema);

// Authentication Middleware
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ message: 'Access token required' });
  }

  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ message: 'Invalid token' });
    }
    req.user = user;
    next();
  });
};

// Routes

// Register User
app.post('/api/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists' });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 12);

    // Create new user
    const user = new User({
      name,
      email,
      password: hashedPassword
    });

    await user.save();

    // Generate JWT token
    const token = jwt.sign(
      { userId: user._id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: '24h' }
    );

    res.status(201).json({
      message: 'User created successfully',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email
      }
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Login User
app.post('/api/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find user
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    // Check password
    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    // Generate JWT token
    const token = jwt.sign(
      { userId: user._id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: '24h' }
    );

    res.json({
      message: 'Login successful',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        enrolledCourses: user.enrolledCourses
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Enroll in Course
app.post('/api/enroll', authenticateToken, async (req, res) => {
  try {
    const { courseName } = req.body;
    const userId = req.user.userId;

    // Find user and update enrolled courses
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Check if already enrolled
    if (user.enrolledCourses.includes(courseName)) {
      return res.status(400).json({ message: 'Already enrolled in this course' });
    }

    user.enrolledCourses.push(courseName);
    await user.save();

    res.json({
      message: 'Successfully enrolled in course',
      enrolledCourses: user.enrolledCourses
    });
  } catch (error) {
    console.error('Enrollment error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get User Profile
app.get('/api/profile', authenticateToken, async (req, res) => {
  try {
    const user = await User.findById(req.user.userId).select('-password');
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.json(user);
  } catch (error) {
    console.error('Profile error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get All Courses
app.get('/api/courses', async (req, res) => {
  try {
    const courses = await Course.find();
    res.json(courses);
  } catch (error) {
    console.error('Courses error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Initialize courses in database
app.post('/api/init-courses', async (req, res) => {
  try {
    const courses = [
      {
        name: "Front-end Development",
        description: "Master HTML, CSS, JavaScript, and modern frameworks",
        duration: "6 Months",
        difficulty: "Beginner to Advanced",
        instructor: "xckaps",
        price: "₹15,000",
        rating: "4.8",
        students: "120+",
        image: "https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=400&h=300&fit=crop&crop=center",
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
        description: "Learn Node.js, Python, databases, and server-side programming",
        duration: "8 Months",
        difficulty: "Intermediate to Advanced",
        instructor: "xkcmasp",
        price: "₹20,000",
        rating: "4.9",
        students: "85+",
        image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&h=300&fit=crop&crop=center",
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
        description: "Master cybersecurity, penetration testing, and network security",
        duration: "7 Months",
        difficulty: "Intermediate to Advanced",
        instructor: "xmcp[a",
        price: "₹25,000",
        rating: "4.7",
        students: "65+",
        image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=400&h=300&fit=crop&crop=center",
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
        description: "Complete web development with Python, Django, and React",
        duration: "10 Months",
        difficulty: "Beginner to Advanced",
        instructor: "diojapo[vi",
        price: "₹30,000",
        rating: "4.8",
        students: "95+",
        image: "https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?w=400&h=300&fit=crop&crop=center",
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
        description: "Deep dive into JavaScript, ES6+, and modern JS frameworks",
        duration: "5 Months",
        difficulty: "Beginner to Advanced",
        instructor: "kxpks[",
        price: "₹18,000",
        rating: "4.6",
        students: "110+",
        image: "https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?w=400&h=300&fit=crop&crop=center",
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
        description: "Learn Python, machine learning, and artificial intelligence",
        duration: "9 Months",
        difficulty: "Intermediate to Advanced",
        instructor: "xklmp",
        price: "₹35,000",
        rating: "4.9",
        students: "75+",
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop&crop=center",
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
      }
    ];

    // Clear existing courses and add new ones
    await Course.deleteMany({});
    await Course.insertMany(courses);

    res.json({ message: 'Courses initialized successfully' });
  } catch (error) {
    console.error('Init courses error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
