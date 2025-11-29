import React, { useRef, useState } from "react";
import { FaCode, FaExternalLinkAlt } from "react-icons/fa";
import { MdKeyboardArrowLeft, MdKeyboardArrowRight } from "react-icons/md";
import { motion } from "framer-motion"; // ✅ Added
import { FiCalendar, FiBookOpen, FiAward } from "react-icons/fi"; // ✅ Added

// 🖼️ Import project images
import smartParentsImg from "../assets/smart_parents.png";
import flixTexImg from "../assets/Flextix.png";
import dheeraCircuitsImg from "../assets/Dheera.png";
import coffeeBarImg from "../assets/coffee_bar.png";
import homeDecorImg from "../assets/Homedecore.png";
import shareNotesImg from "../assets/ShareNotes.png";
import gitInsightImg from "../assets/Gitinsights.png";

// 📦 Project data
const projects = [
  {
    title: "Share Notes",
    description:
      "A modern AI-powered note-taking web application with rich-text editor, enabling users to create, organize, and analyze notes with improved productivity. Features real-time grammar checking, multilingual translation, content summarization, and AES-256 encryption for offline security.",
    tags: ["React", "TailwindCSS", "Groq AI", "Llama 3.3 70B", "CryptoJS", "LocalStorage"],
    github: "https://github.com/Dhruvinkatakiya/share-notes",
    demo: "https://share-notes.dhruvinkatakiya.me",
    image: shareNotesImg,
    featured: true,
  },
  {
    title: "GitInsight - GitHub Link Extractor",
    description:
      "A powerful web application that extracts and analyzes GitHub profiles from resumes, providing detailed developer insights and analytics. Features PDF upload, smart GitHub link extraction, repository statistics, contribution tracking, language breakdown, and comprehensive developer portfolio visualization.",
    tags: ["Next.js 16", "TailwindCSS v4", "Framer Motion", "PDF.js", "TypeScript", "GitHub API"],
    github: "https://github.com/Dhruvinkatakiya/gitinsight",
    demo: "https://gitinsight.dhruvinkatakiya.me",
    image: gitInsightImg,
    featured: true,
  },
  {
    title: "Smart Parents App",
    description: `Developed a full-featured College Life Cycle Management App to streamline interactions between students, faculty, parents, and administrators. The app includes role-based login/signup, enabling each user type to access tailored features such as notices, schedules, results, and attendance tracking. It also integrates real-time student location tracking for parents, enhancing safety and transparency. The solution delivers an efficient, centralized platform for managing day-to-day college activities.`,
    tags: ["Flutter", "Dart", "Firebase", "Google Maps"],
    github: "https://github.com/Dhruvinkatakiya/smart_parents.git",
    demo: "https://github.com/Dhruvinkatakiya/smart_parents.git",
    image: smartParentsImg,
  },
 
  {
    title: "Dheera Circuits Website",
    description:
      "A professional website built as a freelance project. Integrated with Google Sheets API to capture form submissions in real time.",
    tags: ["React.js", "SCSS", "Google Sheets API", "AWS"],
    demo: "https://dheeracircuits.com/",
    image: dheeraCircuitsImg,
  },
   {
    title: "Flix-tex E-Commerce",
    description:
      "FlixTex is an innovative clothing site that offers a diverse range of clothing collections for men and women.",
    tags: ["React", "TailwindCSS", "Node.js", "MySQL"],
    github: "https://github.com/Dhruvinkatakiya/FlixTex.git",
    demo: "https://github.com/Dhruvinkatakiya/FlixTex.git",
    image: flixTexImg,
  },
  {
    title: "Coffee Bar Management System",
    description:
      "A simple and effective web-based management system for coffee bar operations including ordering and billing.",
    tags: ["PHP", "MySQL", "HTML", "CSS"],
    github: "https://github.com/Dhruvinkatakiya/coffee_bar",
    demo: "#",
    image: coffeeBarImg,
  },
  {
    title: "Home Decor Website",
    description:
      "A static website to showcase home décor items using elegant design and layout built with HTML & CSS.",
    tags: ["HTML", "CSS", "Responsive Design"],
    github: "https://github.com/Dhruvinkatakiya/home_decore.git",
    demo: "https://dhruvinkatakiya.github.io/home_decore/",
    image: homeDecorImg,
  },
];

// 📚 Publications data
const publications = [
  {
    id: 1,
    title:
      "Cryptography-Based Secure JSON Web Token for Robotic Telesurgery Systems in Healthcare 4.0",
    authors: "Dhruvin Katakiya",
    journal: "IEEE",
    publishDate: "22 May, 2025",
    type: "Research Paper",
    keySkills: [
      "JSON Web Token (JWT)",
      "Advanced Encryption Standard",
      "Cryptography",
      "Healthcare 4.0",
    ],
    tags: [
      "Cryptography",
      "JWT",
      "AES Algorithm",
      "Robotic Surgery",
      "Healthcare 4.0",
      "Telesurgery",
      "Cybersecurity",
      "Medical IoT",
    ],
    status: "Published",
    publisher: "IEEE",
    link: "https://ieeexplore.ieee.org/document/11006207",
    isUpcoming: false,
  },
];

export default function ProjectsPage() {
  const scrollRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const [filter, setFilter] = useState('All');
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  // Get unique categories
  const categories = [];

  // Filter projects based on selected category
  const filteredProjects = filter === 'All' ? projects : projects.filter(project => project.category === filter);

  // Check scroll position
  const checkScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setCanScrollLeft(scrollLeft > 10);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  React.useEffect(() => {
    checkScroll();
    const el = scrollRef.current;
    if (el) {
      el.addEventListener('scroll', checkScroll);
      return () => el.removeEventListener('scroll', checkScroll);
    }
  }, [filteredProjects]);

  const scroll = (dir) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: dir === "left" ? -380 : 380,
        behavior: "smooth",
      });
    }
  };

  // 🖱️ Drag-to-scroll logic
  const handleMouseDown = (e) => {
    setIsDragging(true);
    setStartX(e.pageX - scrollRef.current.offsetLeft);
    setScrollLeft(scrollRef.current.scrollLeft);
  };

  const handleMouseLeave = () => setIsDragging(false);
  const handleMouseUp = () => setIsDragging(false);

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    e.preventDefault();
    const x = e.pageX - scrollRef.current.offsetLeft;
    const walk = (x - startX) * 1.2; // drag speed
    scrollRef.current.scrollLeft = scrollLeft - walk;
  };

  return (
    <main
      id="work"
      className="min-h-screen bg-black text-white py-12 sm:py-16 px-2 sm:px-6 font-sans overflow-hidden relative"
    >
      <h1 className="text-4xl md:text-5xl font-extrabold mt-10 text-center mb-4">
        Featured{" "}
        <span className="text-transparent bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 bg-clip-text">
          Projects
        </span>
      </h1>
      <p className="text-center text-gray-300 mb-8 max-w-2xl mx-auto">
        A showcase of my recent work and creative solutions
      </p>

      {/* Filter Buttons */}
      <div className="flex flex-wrap justify-center gap-3 mb-12">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setFilter(category)}
            className={`px-6 py-2 rounded-full font-semibold text-sm transition-all duration-300 ${
              filter === category
                ? 'bg-gradient-to-r from-purple-500 to-blue-500 text-white shadow-lg shadow-purple-500/25'
                : 'bg-gray-800/50 text-gray-300 hover:bg-gray-700/50 hover:text-white border border-gray-600'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Carousel */}
      <div className="relative w-full max-w-7xl mx-auto px-0 sm:px-4">
        {/* Left Arrow - always visible */}
        <button
          onClick={() => scroll("left")}
          disabled={!canScrollLeft}
          className={`flex absolute left-2 top-1/2 -translate-y-1/2 bg-white/20 backdrop-blur-lg border border-white/30 text-white rounded-full p-3 shadow-lg z-20 hover:scale-110 hover:bg-white/30 transition ${canScrollLeft ? '' : 'opacity-40 cursor-not-allowed'} sm:left-0`}
        >
          <MdKeyboardArrowLeft size={28} />
        </button>

        {/* Gradient overlay edges */}
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-black via-black/50 to-transparent pointer-events-none z-10 hidden sm:block" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-black via-black/50 to-transparent pointer-events-none z-10 hidden sm:block" />

        {/* Scroll Container */}
        <div
          ref={scrollRef}
          onMouseDown={handleMouseDown}
          onMouseLeave={handleMouseLeave}
          onMouseUp={handleMouseUp}
          onMouseMove={handleMouseMove}
          className="flex space-x-4 sm:space-x-6 pb-6 px-2 sm:px-6 snap-x snap-mandatory overflow-x-auto scroll-smooth cursor-grab active:cursor-grabbing"
        >
          {filteredProjects.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="snap-start min-w-[90vw] max-w-[95vw] sm:min-w-[340px] sm:max-w-[360px] bg-gradient-to-b from-gray-900/90 to-gray-800/90 text-white rounded-2xl shadow-2xl overflow-hidden flex-shrink-0 border border-gray-700/50 backdrop-blur-xl hover:scale-[1.02] hover:border-purple-500/50 hover:shadow-purple-500/20 transition-all duration-300 group"
            >
              <div className="relative">
                <img
                  src={project.image}
                  alt={`${project.title} screenshot`}
                  className="h-40 sm:h-48 w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent opacity-60" />
              </div>
              <div className="p-4 sm:p-6">
                <h2 className="text-lg sm:text-2xl font-bold mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-blue-400 transition-all">
                  {project.title}
                </h2>
                <p className="text-gray-400 text-xs sm:text-sm mb-4 line-clamp-3">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-4 sm:mb-5">
                  {project.tags.slice(0, 4).map((tag, i) => (
                    <span
                      key={i}
                      className="px-2 py-1 sm:px-3 sm:py-1 text-[10px] sm:text-xs font-semibold rounded-full bg-gray-700/50 text-gray-300 border border-gray-600/50 hover:border-purple-500/50 transition"
                    >
                      {tag}
                    </span>
                  ))}
                  {project.tags.length > 4 && (
                    <span className="px-2 py-1 sm:px-3 sm:py-1 text-[10px] sm:text-xs font-semibold rounded-full bg-gray-700/50 text-gray-300 border border-gray-600/50">
                      +{project.tags.length - 4}
                    </span>
                  )}
                </div>
                <div className="flex gap-2 sm:gap-3">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 px-2 py-2 sm:px-4 sm:py-2.5 bg-white/10 backdrop-blur text-white font-semibold rounded-lg flex items-center justify-center gap-1 sm:gap-2 border border-white/20 hover:bg-white/20 hover:border-white/40 transition"
                    >
                      <FaCode /> Code
                    </a>
                  )}
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 px-2 py-2 sm:px-4 sm:py-2.5 bg-gradient-to-r from-purple-500 to-blue-500 text-white font-semibold rounded-lg flex items-center justify-center gap-1 sm:gap-2 hover:shadow-lg hover:shadow-purple-500/40 hover:scale-105 transition-all"
                  >
                    <FaExternalLinkAlt /> Live Demo
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Right Arrow - always visible */}
        <button
          onClick={() => scroll("right")}
          disabled={!canScrollRight}
          className={`flex absolute right-2 top-1/2 -translate-y-1/2 bg-white/20 backdrop-blur-lg border border-white/30 text-white rounded-full p-3 shadow-lg z-20 hover:scale-110 hover:bg-white/30 transition ${canScrollRight ? '' : 'opacity-40 cursor-not-allowed'} sm:right-0`}
        >
          <MdKeyboardArrowRight size={28} />
        </button>
      </div>

      {/* Research Section */}
      <div className="mt-20">
        <h1 className="text-4xl md:text-5xl font-extrabold mt-28 text-center mb-4">
          Research &{" "}
          <span className="text-transparent bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 bg-clip-text">
            Publication
          </span>
        </h1>
        <p className="text-center text-gray-300 mb-12 max-w-2xl mx-auto">
          Advancing healthcare technology through innovative research
        </p>

        <div className="max-w-6xl mx-auto px-4 mb-12">
          {publications.map((publication) => (
            <motion.div
              key={publication.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-gradient-to-br from-gray-900/90 to-gray-800/90 backdrop-blur-sm rounded-3xl p-8 md:p-10 border border-gray-700/50 hover:border-purple-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-purple-500/15 relative overflow-hidden"
            >
              {/* Header */}
              <div className="relative z-10 flex flex-wrap items-center justify-between mb-8">
                <div className="flex flex-wrap gap-3">
                  <span className="flex items-center gap-2 bg-gradient-to-r from-green-500/20 to-emerald-500/20 text-green-300 px-4 py-2 rounded-full text-sm font-semibold border border-green-500/30">
                    <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                    Published
                  </span>
                  <span className="bg-gradient-to-r from-orange-500/20 to-red-500/20 text-orange-300 px-4 py-2 rounded-full text-sm font-semibold border border-orange-500/30">
                    IEEE Xplore
                  </span>
                  <span className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 text-purple-300 px-4 py-2 rounded-full text-sm font-semibold border border-purple-500/30">
                    Research Paper
                  </span>
                </div>
                <div className="flex items-center gap-2 bg-gray-800/60 px-4 py-2 rounded-full border border-gray-700/50">
                  <FiCalendar className="text-blue-400" />
                  <span className="text-gray-300 font-medium">
                    {publication.publishDate}
                  </span>
                </div>
              </div>

              {/* Title */}
              <div className="relative z-10 mb-8">
                <h2 className="text-2xl md:text-3xl font-bold text-white leading-tight">
                  {publication.title}
                </h2>
              </div>

              {/* Details */}
              <div className="relative z-10 mb-8">
                <div className="flex items-center gap-4 bg-gray-800/40 p-5 rounded-xl border border-gray-700/30">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-xl flex items-center justify-center border border-blue-500/30">
                    <FiBookOpen className="text-blue-400 text-xl" />
                  </div>
                  <div>
                    <div className="text-gray-400 text-sm">Published in</div>
                    <div className="text-white font-semibold">
                      2025 11th International Conference on Web Research (ICWR)
                    </div>
                  </div>
                </div>
              </div>

              {/* Key Technologies */}
              <div className="relative z-10 mb-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-gradient-to-br from-yellow-500/20 to-orange-500/20 rounded-xl flex items-center justify-center border border-yellow-500/30">
                    <FiAward className="text-yellow-400 text-lg" />
                  </div>
                  <h3 className="text-xl font-bold text-white">
                    Key Technologies
                  </h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
                  {publication.keySkills.map((skill, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                      className="bg-gradient-to-br from-purple-500/15 to-pink-500/15 border border-purple-500/30 rounded-xl p-3 text-center hover:border-purple-400/50 transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/20 cursor-pointer group"
                    >
                      <div className="text-purple-300 font-semibold text-sm group-hover:text-purple-200 transition-colors">
                        {skill}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Buttons */}
              <div className="relative z-10 flex flex-col sm:flex-row gap-4">
                <a
                  href={publication.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 text-white px-8 py-4 rounded-xl font-bold hover:shadow-xl hover:shadow-blue-500/25 flex items-center justify-center gap-3"
                >
                  <FiBookOpen className="text-xl" />
                  View Paper
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </main>
  );
}
