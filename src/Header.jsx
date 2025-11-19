import { Menu, X, LogOut, User, Calendar, Users, UserPlus, LayoutDashboard } from "lucide-react";
import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { logoutAdminThunk, clearAdminSuccess } from "./features/adminAuthSlice";
import { getAdminProfileThunk } from "./features/adminProfileSlice";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const { admin } = useSelector((state) => state.adminProfile);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const closeMenu = () => setIsOpen(false);
  const toggleMenu = () => setIsOpen((s) => !s);

  const handleLogout = async () => {
    await dispatch(logoutAdminThunk()).unwrap();
    dispatch(clearAdminSuccess());
    dispatch(getAdminProfileThunk());
    navigate("/register");
    closeMenu();
  };

  return (
    // Glassmorphism Container
    <nav className="sticky top-0 z-50 w-full bg-[#0d0d0d]/80 backdrop-blur-lg border-b border-white/10 shadow-lg shadow-purple-900/10 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">

          {/* --- LOGO --- */}
          <div className="flex items-center gap-2 group cursor-pointer" onClick={() => navigate("/")}>
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center shadow-lg shadow-purple-500/30 group-hover:shadow-purple-500/50 transition-all">
              <span className="text-white font-bold text-xl">L</span>
            </div>
            <span className="text-2xl font-extrabold tracking-tight text-white group-hover:opacity-90 transition">
              LOGICAL <span className="bg-gradient-to-r from-blue-400 to-purple-400 text-transparent bg-clip-text">2025</span>
            </span>
          </div>

          {/* --- DESKTOP MENU --- */}
          <div className="hidden md:flex items-center gap-8">
            <NavLink to="/schedule" icon={<Calendar size={16} />} label="Schedule" />
            <NavLink to="/participants" icon={<Users size={16} />} label="Participants" />
            <NavLink to="/register/user" icon={<UserPlus size={16} />} label="Reg. User" />
            <NavLink to="/create/admin" icon={<LayoutDashboard size={16} />} label="Create Admin" />
          </div>

          {/* --- ACTION BUTTONS (Desktop) --- */}
          <div className="hidden md:flex gap-4 items-center">
            {admin ? (
              <div className="flex items-center gap-4">
                {/* Admin Badge/Name Display (Optional) */}
                <span className="text-gray-400 text-sm font-medium border border-white/10 px-3 py-1 rounded-full">
                  Admin Mode
                </span>
                
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 bg-red-500/10 hover:bg-red-500 text-red-500 hover:text-white border border-red-500/20 px-5 py-2 rounded-full font-semibold transition-all duration-300 shadow-sm hover:shadow-red-500/30 active:scale-95"
                >
                  <LogOut size={18} />
                  Logout
                </button>
              </div>
            ) : (
              <Link
                to="/register"
                className="flex items-center gap-2 bg-white text-black px-6 py-2.5 rounded-full font-bold hover:bg-gray-200 transition-all shadow-lg shadow-white/10 hover:shadow-white/20 transform hover:-translate-y-0.5"
              >
                <User size={18} />
                Register
              </Link>
            )}
          </div>

          {/* --- MOBILE MENU TOGGLE --- */}
          <button
            onClick={toggleMenu}
            className="md:hidden p-2 text-gray-300 hover:text-white hover:bg-white/10 rounded-full transition focus:outline-none"
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* --- MOBILE MENU (Slide Down) --- */}
      {isOpen && (
        <div className="md:hidden absolute top-20 left-0 w-full bg-[#0d0d0d]/95 backdrop-blur-xl border-b border-white/10 shadow-2xl animate-in slide-in-from-top-5 fade-in duration-200">
          <div className="flex flex-col p-4 space-y-2">
            <MobileNavLink to="/" onClick={closeMenu} icon={<LayoutDashboard size={18}/>} label="Dashboard Home" />
            <MobileNavLink to="/schedule" onClick={closeMenu} icon={<Calendar size={18}/>} label="Schedule" />
            <MobileNavLink to="/participants" onClick={closeMenu} icon={<Users size={18}/>} label="Participants" />
            <MobileNavLink to="/register/user" onClick={closeMenu} icon={<UserPlus size={18}/>} label="Register User" />
            <MobileNavLink to="/create/admin" onClick={closeMenu} icon={<LayoutDashboard size={18}/>} label="Create Admin" />

            <div className="pt-4 border-t border-white/10 mt-2">
              {admin ? (
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center justify-center gap-2 bg-red-600 text-white py-3 rounded-xl font-semibold hover:bg-red-700 transition shadow-lg shadow-red-900/20"
                >
                  <LogOut size={20} />
                  Logout
                </button>
              ) : (
                <Link
                  to="/register"
                  onClick={closeMenu}
                  className="w-full flex items-center justify-center gap-2 bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition shadow-lg shadow-blue-900/20"
                >
                  <User size={20} />
                  Register Now
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}

// --- HELPER COMPONENTS FOR CLEANER CODE ---

const NavLink = ({ to, label, icon }) => (
  <Link
    to={to}
    className="flex items-center gap-2 text-gray-400 hover:text-white font-medium text-sm transition-colors duration-200 hover:bg-white/5 px-3 py-2 rounded-lg group relative"
  >
    <span className="text-gray-500 group-hover:text-blue-400 transition-colors">{icon}</span>
    {label}
    {/* Hover Underline Effect */}
    <span className="absolute bottom-0 left-1/2 w-0 h-0.5 bg-blue-500 transition-all duration-300 group-hover:w-1/2 group-hover:left-1/4"></span>
  </Link>
);

const MobileNavLink = ({ to, onClick, label, icon }) => (
  <Link
    to={to}
    onClick={onClick}
    className="flex items-center gap-4 text-gray-300 hover:text-white hover:bg-white/10 px-4 py-3 rounded-xl transition-all active:scale-95"
  >
    <span className="text-blue-400">{icon}</span>
    <span className="font-medium text-lg">{label}</span>
  </Link>
);