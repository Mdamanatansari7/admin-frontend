import React from "react";
import { Link } from "react-router-dom";
import { Github, Linkedin, Twitter, Heart } from "lucide-react"; // Ensure you have lucide-react installed, or remove icons if not needed

const Home = () => {
  return (
    <div className="min-h-screen bg-[#0d0d0d] flex flex-col relative overflow-hidden text-white selection:bg-purple-500/30">
      
      {/* Glow Background Effects - Fixed to stay in background */}
      <div className="fixed inset-0 -z-10 pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-purple-600 opacity-20 blur-3xl rounded-full animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-72 h-72 bg-blue-600 opacity-20 blur-3xl rounded-full animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-pink-500 opacity-10 blur-[120px] rounded-full -translate-x-1/2 -translate-y-1/2"></div>
      </div>

      {/* Main Content Area - Grows to fill space */}
      <main className="flex-grow flex items-center justify-center px-6 py-10 z-10">
        <div className="max-w-4xl w-full text-center">
          
          {/* Title */}
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight bg-gradient-to-r from-purple-400 via-blue-400 to-purple-400 text-transparent bg-clip-text animate-gradient bg-300%">
            Welcome Admin
          </h1>

          {/* Motivational Line */}
          <p className="text-gray-300 mt-4 text-lg sm:text-xl italic font-light">
            “Leadership is creating a vision, inspiring others, and guiding them to success.”
          </p>

          {/* Sub Description */}
          <p className="mt-6 text-gray-400 max-w-xl mx-auto leading-relaxed">
            You’re in control of the entire platform — schedules, participants, 
            admins, and important updates. Use your dashboard to make powerful, 
            organized, and confident decisions every day.
          </p>

          {/* Quick Actions */}
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
            {/* Schedule */}
            <Link
              to="/schedule"
              className="p-6 bg-[#151515]/80 backdrop-blur-sm rounded-2xl border border-white/10 hover:border-blue-500 transition-all duration-300 group shadow-lg hover:shadow-blue-500/20 hover:-translate-y-1"
            >
              <h3 className="text-xl font-semibold text-blue-400 group-hover:text-blue-300">
                View Schedules
              </h3>
              <p className="text-gray-400 text-sm mt-2">
                Manage time slots, admin events & important dates.
              </p>
            </Link>

            {/* Participants */}
            <Link
              to="/participants"
              className="p-6 bg-[#151515]/80 backdrop-blur-sm rounded-2xl border border-white/10 hover:border-purple-500 transition-all duration-300 group shadow-lg hover:shadow-purple-500/20 hover:-translate-y-1"
            >
              <h3 className="text-xl font-semibold text-purple-400 group-hover:text-purple-300">
                Manage Participants
              </h3>
              <p className="text-gray-400 text-sm mt-2">
                Add, update, and track registered participants.
              </p>
            </Link>

            {/* Register New User */}
            <Link
              to="/register/user"
              className="p-6 bg-[#151515]/80 backdrop-blur-sm rounded-2xl border border-white/10 hover:border-pink-500 transition-all duration-300 group shadow-lg hover:shadow-pink-500/20 hover:-translate-y-1"
            >
              <h3 className="text-xl font-semibold text-pink-400 group-hover:text-pink-300">
                Register New User
              </h3>
              <p className="text-gray-400 text-sm mt-2">
                Quickly onboard new users into the system.
              </p>
            </Link>
          </div>

          {/* Bonus Motivational Text */}
          <p className="mt-12 text-gray-500 text-sm opacity-80">
            Your decisions today build a stronger system for tomorrow.
          </p>
        </div>
      </main>

      {/* --- NEW PREMIUM FOOTER --- */}
      <footer className="w-full border-t border-white/10 bg-[#0d0d0d]/60 backdrop-blur-md z-20">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Left Side: Copyright */}
          <div className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} Admin Dashboard. All rights reserved.
          </div>

          {/* Center/Right Side: Developer Credit */}
          <div className="flex flex-col items-center md:items-end">
            <div className="flex items-center gap-1.5 text-gray-400 text-sm">
              <span>Designed & Developed with</span>
              <Heart className="w-4 h-4 text-red-500 fill-red-500 animate-pulse" />
              <span>by</span>
            </div>
            
            {/* Name with Gradient Effect */}
            <a 
              href="#" 
              className="text-lg font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 text-transparent bg-clip-text hover:opacity-80 transition-opacity duration-300"
            >
              Md Amanat Ansari
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;