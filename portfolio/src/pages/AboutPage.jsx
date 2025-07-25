import React from "react";

export default function AboutPage() {
  return (
    <main id="about" className="min-h-screen bg-black flex flex-col items-center justify-center relative overflow-hidden font-sans">
      {/* Floating particles */}
      <div className="absolute inset-0 z-0">
        {[...Array(32)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-cyan-400 opacity-20 blur-2xl"
            style={{
              width: `${10 + Math.random() * 18}px`,
              height: `${10 + Math.random() * 18}px`,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              transition: "all 1s"
            }}
          />
        ))}
      </div>

      {/* Main Content */}
      <section className="relative z-10 flex flex-col items-center w-full px-4 md:px-8 lg:px-12 py-8">
        {/* Title */}
        <h1 className="text-[56px] font-extrabold text-white text-center mb-2 leading-none tracking-tight drop-shadow-lg">
          About {" "}
          <span className="bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 bg-clip-text text-transparent animate-gradient">
            Me
          </span>
        </h1>
        <p className="text-center text-lg text-gray-300 mb-12 max-w-2xl font-medium">
          Passionate about pushing the boundaries of what's possible in web development.
        </p>

        {/* Cards Layout */}
        <div className="flex flex-col md:flex-row gap-12 w-full justify-center items-start md:items-stretch">
          {/* Main Card */}
          <div className="bg-gradient-to-br from-gray-900/90 to-gray-800/90 rounded-2xl shadow-2xl border border-gray-800 backdrop-blur-xl w-full md:w-3/5 flex flex-col p-10 transition-all duration-300 hover:shadow-[0_0_40px_0_rgba(0,255,255,0.15)]">
            <div className="flex items-center mb-4">
              <div className="bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 p-3 rounded-xl mr-4 flex items-center justify-center shadow-lg">
                {/* Sparkle Icon */}
                <svg width="32" height="32" fill="none" viewBox="0 0 24 24">
                  <path d="M12 2.5v3M12 18.5v3M21.5 12h-3M5.5 12h-3" stroke="white" strokeWidth="2" strokeLinecap="round" />
                  <path d="M17.07 6.93l2.12-2.12M4.81 19.19l2.12-2.12M17.07 17.07l2.12 2.12M4.81 4.81l2.12 2.12" stroke="white" strokeWidth="2" strokeLinecap="round" />
                  <circle cx="12" cy="12" r="4" fill="white" />
                </svg>
              </div>
              <div>
                <h2 className="text-2xl font-extrabold text-white drop-shadow">My Journey</h2>
                <div className="text-sm text-gray-400 font-medium">From curiosity to mastery</div>
              </div>
            </div>
            <div className="text-gray-300 text-base mb-6 leading-relaxed">
              With over 5 years of experience in full-stack development, I've collaborated with startups and enterprises, turning visions into interactive, scalable, and performant applications. My journey started with a spark of curiosity and evolved into a mission to engineer intuitive experiences.<br /><br />
              Proficient in React, Next.js, and Node.js, I'm driven by clean code and impactful results. Whether it's crafting pixel-perfect UI or orchestrating backend logic, I thrive at the intersection of creativity and technology.
            </div>

            {/* Timeline */}
            <div className="mb-6 space-y-3">
              {[{
                year: "2024", title: "Senior Full-Stack Developer", company: "Tech Innovators Inc.", color: "bg-cyan-400"
              }, {
                year: "2022", title: "Lead Frontend Developer", company: "Digital Solutions Co.", color: "bg-purple-400"
              }, {
                year: "2020", title: "Full-Stack Developer", company: "StartupXYZ", color: "bg-pink-400"
              }, {
                year: "2019", title: "Junior Developer", company: "WebDev Agency", color: "bg-green-400"
              }].map((item, idx) => (
                <div className="flex items-center gap-3" key={idx}>
                  <span className={`w-2 h-2 rounded-full ${item.color}`}></span>
                  <span className="text-white font-semibold">{item.year} {item.title}</span>
                  <span className="text-gray-400 text-sm ml-2">{item.company}</span>
                </div>
              ))}
            </div>

            {/* Tags */}
            <div className="flex gap-3 flex-wrap mt-2">
              {"Problem Solver,Creative Thinker,Team Player,Lifelong Learner".split(",").map((tag, i) => (
                <span
                  key={i}
                  className={`bg-gray-800 text-sm font-semibold shadow hover:scale-105 transition px-4 py-2 rounded-full text-${["cyan", "purple", "pink", "green"][i]}-400`}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Side Feature Cards */}
          <div className="flex flex-col gap-8 w-full md:w-2/5 justify-center">
            {[{
              title: "Clean Architecture",
              color: "cyan",
              desc: "Building scalable, maintainable systems with modern design patterns and best practices.",
              icon: (
                <path stroke="#22d3ee" strokeWidth="2" strokeLinecap="round" d="M8 7l-5 5 5 5M16 7l5 5-5 5" />
              )
            }, {
              title: "Design Systems",
              color: "purple",
              desc: "Creating cohesive design languages that ensure consistency across all platforms.",
              icon: (
                <>
                  <circle cx="12" cy="12" r="8" stroke="#a78bfa" strokeWidth="2" />
                  <circle cx="15" cy="10" r="1.5" fill="#a78bfa" />
                  <circle cx="9" cy="10" r="1.5" fill="#a78bfa" />
                  <circle cx="12" cy="15" r="1.5" fill="#a78bfa" />
                </>
              )
            }, {
              title: "Performance",
              color: "pink",
              desc: "Optimizing applications for lightning-fast performance and exceptional user experience.",
              icon: (
                <path stroke="#f472b6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M13 2L3 14h7v8l8-12h-7z" />
              )
            }].map((card, idx) => (
              <div
                key={idx}
                className={`bg-gradient-to-br from-gray-900/80 to-${card.color}-900/80 rounded-2xl shadow-xl p-8 border border-gray-800 backdrop-blur-md flex-1 flex flex-col justify-center transition-all duration-300 hover:shadow-[0_0_40px_0_rgba(255,255,255,0.15)] hover:scale-[1.07]`}
                style={{ minHeight: "180px" }}
              >
                <div className="flex items-center mb-4">
                  <svg width="32" height="32" fill="none" viewBox="0 0 24 24" className="mr-4">
                    {card.icon}
                  </svg>
                  <span className="text-xl font-bold text-white">{card.title}</span>
                </div>
                <div className="text-gray-300 text-base font-medium">
                  {card.desc}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gradient animation for title */}
      <style>
        {`
          .animate-gradient {
            background-size: 200% 200%;
            animation: gradientMove 3s ease infinite;
          }
          @keyframes gradientMove {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }
        `}
      </style>
    </main>
  );
}
