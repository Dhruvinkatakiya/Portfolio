import React from "react";
import { FaGithub, FaLinkedin, FaEnvelope, FaAward, FaLeetcode } from "react-icons/fa";
import { FiDownload, FiSend } from "react-icons/fi";
import { motion } from "framer-motion";
import { ReactTyped } from "react-typed";
import profileImg from "../assets/profile.jpeg";
import { SiLeetcode } from "react-icons/si";


const containerVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 1,
      ease: "easeOut",
      when: "beforeChildren",
      staggerChildren: 0.3
    }
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8 } }
};

export default function HeroSection() {
  return (
    <motion.section
      id="home"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="min-h-screen w-full bg-black text-white px-2 sm:px-6 py-32 sm:py-44 mt-[-80px] sm:mt-[-120px] flex justify-center items-start relative overflow-x-hidden overflow-y-visible"
    >
      {/* Animated floating particles */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        {[...Array(25)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-cyan-400 opacity-20 blur-2xl animate-pulse"
            style={{
              width: `${10 + Math.random() * 20}px`,
              height: `${10 + Math.random() * 20}px`,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDuration: `${3 + Math.random() * 5}s`
            }}
          ></div>
        ))}
      </div>

      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 z-10">
        <motion.div
          variants={cardVariants}
          className="lg:col-span-2 flex flex-col justify-center bg-gradient-to-br from-gray-900/80 to-black/80 p-10 rounded-3xl shadow-lg border border-gray-800 backdrop-blur-md"
        >
          <div className="mb-4">
            <button className="px-4 py-1 bg-gray-800 text-sm rounded-full text-gray-300 border border-gray-700 animate-pulse">
              ✨ Available for exciting projects
            </button>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold leading-tight">
            Hello, I'm <br />
            <span className="bg-gradient-to-r from-cyan-400 to-purple-500 text-transparent bg-clip-text">
              Dhruvin Katakiya
            </span>
          </h1>
          <h2 className="text-xl mt-2 text-purple-400 font-semibold">
            <ReactTyped
              strings={[
                "Problem Solver",
                "Creative Coder",
                "UI/UX Enthusiast",
                "Full-Stack Developer",
                "Team Player",
                "Lifelong Learner"
              ]}
              typeSpeed={60}
              backSpeed={30}
              backDelay={1000}
              loop
            />

          </h2>
          <p className="text-gray-400 mt-4 max-w-xl leading-relaxed">
            I craft exceptional digital experiences through innovative design and cutting-edge technology.
            Transforming ideas into reality with passion, precision, and a touch of magic ✨
          </p>

          <div className="flex flex-wrap gap-4 mt-6">
            <button className="px-6 py-2 rounded-full bg-gradient-to-r from-cyan-500 to-purple-500 hover:scale-105 hover:shadow-lg transform transition duration-300 text-white font-medium flex items-center gap-2">
              <FiSend /> Explore My Work
            </button>
            <button className="px-6 py-2 rounded-full border border-gray-600 hover:bg-gray-800 hover:scale-105 hover:shadow-md transform transition duration-300 text-white font-medium flex items-center gap-2">
              <FiDownload /> Download Resume
            </button>
          </div>

          <div className="flex flex-wrap gap-3 mt-6">
            <span className="bg-gray-800 px-4 py-1 rounded-full text-sm flex items-center gap-2 border border-gray-700 hover:scale-105 hover:shadow   animate-bounce">
              Flutter 
            </span>
            <span className="bg-gray-800 px-4 py-1 rounded-full text-sm flex items-center gap-2 border border-gray-700 hover:scale-105 hover:shadow  animate-bounce">
             React.js
            </span>
            <span className="bg-gray-800 px-4 py-1 rounded-full text-sm flex items-center gap-2 border border-gray-700 hover:scale-105 hover:shadow  animate-bounce">
             Figma
            </span>
          </div>
        </motion.div>

        <motion.div variants={cardVariants} className="flex flex-col gap-6">
          <div className="bg-gradient-to-b from-gray-900/80 to-black/80 p-6 rounded-2xl border border-gray-800 text-center shadow-xl backdrop-blur-md hover:shadow-2xl transition">
            <img
              src={profileImg}
              alt="Profile"
              className="w-44 h-44 object-cover rounded-full mx-auto mb-3 border-4 border-cyan-400 shadow-md hover:scale-105 transform transition"
            />

            <div className="flex justify-center gap-3">
              <a className="p-2 rounded-full bg-gray-800 hover:bg-cyan-600 transition" href="#"><FaGithub /></a>
              <a className="p-2 rounded-full bg-gray-800 hover:bg-blue-700 transition" href="#"><FaLinkedin /></a>

              <a className="p-2 rounded-full bg-gray-800 hover:bg-red-600 transition" href="#"><FaEnvelope /></a>
              <a
                className="p-2 rounded-full bg-gray-800 hover:bg-yellow-500 transition"
                href="https://leetcode.com/yourprofile"
                target="_blank"
                rel="noopener noreferrer"
              >
                <SiLeetcode className="text-white" />

              </a>
            </div>
          </div>

          <motion.div variants={cardVariants} className="bg-gradient-to-br from-purple-500/20 to-cyan-500/20 p-6 rounded-2xl border border-gray-800 grid grid-cols-2 gap-4 text-center text-sm font-medium hover:shadow-lg transition">
            <div><span className="text-2xl font-bold text-purple-400">15+</span><br />Projects</div>
            <div><span className="text-2xl font-bold text-pink-400">5+</span><br />Years</div>
            <div><span className="text-2xl font-bold text-cyan-400">100%</span><br />Satisfaction</div>
            <div><span className="text-2xl font-bold text-blue-400">24/7</span><br />Support</div>
          </motion.div>

          <motion.div variants={cardVariants} className="bg-gray-900/80 p-4 rounded-2xl border border-gray-800 flex items-center justify-between hover:shadow-lg transition">
            <div>
              <h4 className="text-lg font-semibold p-1">Expertise</h4>
              <p className="text-sm text-gray-400 p-1">UI/UX · Web Dev · App Dev</p>
            </div>
            <FaAward className="text-white text-3xl animate-pulse" />
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  );
}
