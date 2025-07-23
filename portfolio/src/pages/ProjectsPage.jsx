import React from "react";
import { FaCode, FaExternalLinkAlt } from "react-icons/fa";

const projects = [
  {
    title: "E-commerce Platform",
    description:
      "A full-stack e-commerce solution with advanced features like real-time inventory, payment processing, and admin dashboard",
    tags: ["Next.js", "TypeScript", "Stripe", "PostgreSQL"],
    github: "#",
    demo: "#"
  },
  {
    title: "Task Management App",
    description:
      "A collaborative productivity tool with real-time updates, team collaboration, and advanced project tracking",
    tags: ["React", "Node.js", "Socket.io", "MongoDB"],
    github: "#",
    demo: "#"
  },
  {
    title: "AI Analytics Dashboard",
    description:
      "An intelligent analytics platform with machine learning insights, data visualization, and predictive modeling",
    tags: ["Vue.js", "Python", "TensorFlow", "D3.js"],
    github: "#",
    demo: "#"
  },
  {
    title: "Portfolio Website",
    description:
      "A sleek and modern personal portfolio site showcasing projects, resume, and contact information",
    tags: ["React", "TailwindCSS", "Framer Motion"],
    github: "#",
    demo: "#"
  },
  {
    title: "Fitness Tracker",
    description:
      "A progressive web app to track workouts, nutrition, and progress with data visualization",
    tags: ["PWA", "Chart.js", "Firebase"],
    github: "#",
    demo: "#"
  }
];

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-black text-white py-16 px-6 font-sans">
      <h1 className="text-4xl md:text-5xl font-extrabold text-center mb-4">
        Featured <span className="text-transparent bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 bg-clip-text">Projects</span>
      </h1>
      <p className="text-center text-gray-300 mb-12 max-w-2xl mx-auto">
        A showcase of my recent work and creative solutions
      </p>

      <div className="relative">
        <div className="flex overflow-x-auto space-x-6 pb-6 px-2 scrollbar-thin scrollbar-thumb-purple-600 scrollbar-track-transparent snap-x snap-mandatory">
          {projects.map((project, idx) => (
            <div
              key={idx}
              className="snap-start min-w-[360px] max-w-[380px] bg-gray-900/80 text-white rounded-xl shadow-xl overflow-hidden flex-shrink-0 border border-gray-800 backdrop-blur-xl hover:scale-105 transition-all duration-300"
            >
              <div className="p-6">
                <div className="h-40 w-full bg-gray-800 rounded-xl mb-4 flex items-center justify-center text-gray-500">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                    className="w-10 h-10"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4m18 0l-3.172-3.172a4 4 0 00-5.656 0L12 13l-1.172-1.172a4 4 0 00-5.656 0L3 15m18 0V6a2 2 0 00-2-2H5a2 2 0 00-2 2v9"
                    />
                  </svg>
                </div>
                <h2 className="text-xl font-bold mb-2">{project.title}</h2>
                <p className="text-gray-300 text-sm mb-4">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 text-sm font-semibold rounded-full bg-gray-800 text-white border border-gray-700"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex gap-4">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 px-4 py-2 bg-white text-black font-semibold rounded-lg flex items-center justify-center gap-2"
                  >
                    <FaCode /> Code
                  </a>
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 px-4 py-2 bg-gradient-to-r from-purple-500 to-blue-500 text-white font-semibold rounded-lg flex items-center justify-center gap-2"
                  >
                    <FaExternalLinkAlt /> Live Demo
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
