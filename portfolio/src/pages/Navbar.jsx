import React, { useState, useEffect } from "react";

export default function Navbar() {
  const [time, setTime] = useState("");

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

  return (
    <header className="bg-black sticky top-0 z-50 w-full bg-transparent flex flex-col items-center overflow-x-hidden">
      <nav className="w-full flex justify-center pt-5 px-2 sm:px-0">
        <div className="flex items-center bg-gray-900/80 rounded-full px-4 sm:px-10 py-2 shadow-2xl border border-gray-700 backdrop-blur-lg max-w-2xl w-full">
          {/* Profile initials */}
          <div
            className="flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 text-white font-extrabold text-xl mr-10 shadow-lg"
            aria-label="Profile Initials"
          >
            DK
          </div>

          {/* Nav links */}
          <nav className="flex gap-4 sm:gap-10 text-white font-medium text-base tracking-tight">
            <a href="#about" className="hover:text-cyan-400 transition-colors">About</a>
            <a href="#work" className="hover:text-cyan-400 transition-colors">Work</a>
            <a href="#skills" className="hover:text-cyan-400 transition-colors">Skills</a>
            <a href="#contact" className="hover:text-cyan-400 transition-colors">Contact</a>
          </nav>

          {/* Status with Live Clock */}
          <div className="ml-auto flex items-center gap-2 pl-8">
            <span className="text-xs text-gray-400 font-mono">{time}</span>
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
            <span className="text-xs text-green-400 font-medium">Online</span>
          </div>
        </div>
      </nav>
    </header>
  );
}
