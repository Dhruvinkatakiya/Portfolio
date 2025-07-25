import React, { useState, useEffect } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

export default function Navbar() {
  const [time, setTime] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const hours = now.getHours().toString().padStart(2, "0");
      const minutes = now.getMinutes().toString().padStart(2, "0");
      const seconds = now.getSeconds().toString().padStart(2, "0");
      setTime(`${hours}:${minutes}:${seconds}`);
    };

    updateClock(); // Set initial time
    const interval = setInterval(updateClock, 1000); // Update every second

    return () => clearInterval(interval); // Cleanup on unmount
  }, []);

  // Close menu on navigation
  const handleNavClick = () => setMenuOpen(false);

  return (
    <header className="bg-black sticky top-0 z-50 w-full flex flex-col items-center overflow-x-hidden">
      <nav className="w-full flex justify-center pt-5 px-2 sm:px-0">
        <div className="flex items-center bg-gray-900/80 rounded-full px-4 sm:px-10 py-2 shadow-2xl border border-gray-700 backdrop-blur-lg max-w-2xl w-full relative">
          {/* Profile initials */}
          <div
            className="flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 text-white font-extrabold text-xl mr-4 sm:mr-10 shadow-lg"
            aria-label="Profile Initials"
          >
            DK
          </div>

          {/* Desktop Nav links */}
          <nav className="hidden sm:flex gap-4 sm:gap-10 text-white font-medium text-base tracking-tight">
            <a href="#about" className="hover:text-cyan-400 transition-colors">About</a>
            <a href="#work" className="hover:text-cyan-400 transition-colors">Work</a>
            <a href="#skills" className="hover:text-cyan-400 transition-colors">Skills</a>
            <a href="#contact" className="hover:text-cyan-400 transition-colors">Contact</a>
          </nav>

          {/* Hamburger for mobile */}
          <button
            className="sm:hidden ml-auto text-white text-2xl focus:outline-none"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation menu"
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>

          {/* Status with Live Clock (desktop only) */}
          <div className="hidden sm:flex ml-auto items-center gap-2 pl-8">
            <span className="text-xs text-gray-400 font-mono">{time}</span>
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
            <span className="text-xs text-green-400 font-medium">Online</span>
          </div>
        </div>
        {/* Mobile Nav Dropdown */}
        <div
          className={`sm:hidden fixed left-0 right-0 top-[70px] z-40 transition-all duration-300 ease-in-out ${
            menuOpen
              ? "opacity-100 translate-y-0 pointer-events-auto"
              : "opacity-0 -translate-y-10 pointer-events-none"
          }`}
        >
          <div className="mx-2 rounded-2xl bg-black/80 backdrop-blur-lg shadow-2xl border border-gray-800 flex flex-col items-center py-6 gap-2 animate-fade-in">
            <a
              href="#about"
              className="w-full text-center py-3 text-lg font-semibold text-white rounded-xl transition-all duration-200 hover:bg-cyan-500/20 hover:scale-105 hover:text-cyan-400"
              style={{ letterSpacing: "0.02em" }}
              onClick={handleNavClick}
            >
              About
            </a>
            <a
              href="#work"
              className="w-full text-center py-3 text-lg font-semibold text-white rounded-xl transition-all duration-200 hover:bg-cyan-500/20 hover:scale-105 hover:text-cyan-400"
              style={{ letterSpacing: "0.02em" }}
              onClick={handleNavClick}
            >
              Work
            </a>
            <a
              href="#skills"
              className="w-full text-center py-3 text-lg font-semibold text-white rounded-xl transition-all duration-200 hover:bg-cyan-500/20 hover:scale-105 hover:text-cyan-400"
              style={{ letterSpacing: "0.02em" }}
              onClick={handleNavClick}
            >
              Skills
            </a>
            <a
              href="#contact"
              className="w-full text-center py-3 text-lg font-semibold text-white rounded-xl transition-all duration-200 hover:bg-cyan-500/20 hover:scale-105 hover:text-cyan-400"
              style={{ letterSpacing: "0.02em" }}
              onClick={handleNavClick}
            >
              Contact
            </a>
          </div>
        </div>
        {/* End Mobile Nav Dropdown */}
      </nav>
    </header>
  );
}
