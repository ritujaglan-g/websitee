import React from "react";
import { useParams, Link } from "react-router-dom";

const courses = {
  frontend: {
    name: "Front-end Development",
    description:
      "Learn to build beautiful and responsive user interfaces using HTML, CSS, JavaScript, and React.",
    price: 10000,
    mode: "Online Only",
    instructor: "kdfps",
  },
  backend: {
    name: "Back-end Development",
    description:
      "Master server-side programming, databases, and APIs with Node.js, Express, and MongoDB.",
    price: 10000,
    mode: "Online Only",
    instructor: "kdnfls",
  },
  hacking: {
    name: "Ethical Hacking",
    description:
      "Understand cybersecurity principles and ethical hacking techniques to protect systems.",
    price: 10000,
    mode: "Online Only",
    instructor: "cm;s",
  },
  fullstack: {
    name: "Full Stack Python",
    description:
      "Become a full stack developer using Python, Django, frontend technologies, and databases.",
    price: 10000,
    mode: "Online Only",
    instructor: "mclml",
  },
  javascript: {
    name: "JavaScript",
    description:
      "Deep dive into JavaScript, from basics to advanced concepts, frameworks, and best practices.",
    price: 10000,
    mode: "Online Only",
    instructor: "cdvvml",
  },
};

const CourseDetails = () => {
  const { courseId } = useParams();
  const courseKey = courseId ? courseId.toLowerCase() : "";
  const course = courses[courseKey];

  if (!course) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#397F8F] p-10 text-center text-white">
        <h2 className="text-4xl font-bold">Course not found!</h2>
        <Link
          to="/"
          className="mt-6 inline-block rounded-lg bg-orange-500 px-6 py-3 text-black transition hover:bg-orange-600"
        >
          Go Back Home
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#397F8F] p-10 pt-36 text-white">
      <div className="mx-auto max-w-4xl rounded-xl bg-white p-10 text-black shadow-lg">
        <h1 className="mb-6 text-5xl font-bold">{course.name}</h1>
        <p className="mb-4 text-lg">{course.description}</p>
        <p className="mb-2 text-xl font-semibold">
          Price: ₹{course.price.toLocaleString()}
        </p>
        <p className="mb-2 text-xl font-semibold">Mode: {course.mode}</p>
        <p className="text-xl font-semibold">Instructor: {course.instructor}</p>
        <Link
          to="/"
          className="mt-8 inline-block rounded-full bg-[#FD8006] px-6 py-3 text-2xl font-semibold text-white transition hover:bg-orange-600"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
};

export default CourseDetails;
