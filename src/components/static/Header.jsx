import { useState } from "react";
import { Search, Share2, User, ChevronDown, LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../features/global/userAuth";

const Header = () => {
  const navigate = useNavigate();
  const { user, token, logout } = useAuth();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  console.log(user);

  const navLinks = [
    "Research & Insights",
    "Expertise",
    "Projects",
    "People",
    "Offices",
    "About",
    "Careers",
    "Contact Us",
  ];

  const handleLogout = () => {
    logout();
    setIsDropdownOpen(false);
    navigate("/");
  };

  const handleProfile = () => {
    setIsDropdownOpen(false);
    navigate("/profile");
  };

  return (
    <header className="w-full bg-white border-b border-neutral-100 px-6 py-4 flex items-center justify-between sticky top-0 z-50">
      {/* Grouped Logo and Nav */}
      <div className="flex items-center gap-10">
        <span
          onClick={() => navigate("/")}
          className="text-red-600 font-black text-2xl tracking-tight cursor-pointer"
        >
          Gensler
        </span>

        {/* Center Navigation */}
        <nav className="hidden lg:flex items-center space-x-6">
          {navLinks.map((link, index) => (
            <a
              key={index}
              href={`#${link.toLowerCase().replace(/[^a-z0-9]/g, "-")}`}
              className="text-neutral-800 text-sm font-semibold hover:text-red-600 transition-colors duration-200 whitespace-nowrap"
            >
              {link}
            </a>
          ))}
        </nav>
      </div>

      {/* Right Section */}
      <div className="flex items-center space-x-3 sm:space-x-4 text-neutral-900">
        {/* Search & Share Icons */}
        <div className="flex items-center space-x-1 sm:space-x-2">
          <button className="p-1.5 hover:bg-neutral-100 rounded-full transition-colors duration-200 cursor-pointer">
            <Share2 size={18} className="stroke-[2.5]" />
          </button>
          <button className="p-1.5 hover:bg-neutral-100 rounded-full transition-colors duration-200 cursor-pointer">
            <Search size={18} className="stroke-[2.5]" />
          </button>
        </div>

        <span className="text-neutral-200 font-light select-none">|</span>

        {/* Conditional Authentication UI */}
        {token ? (
          // Logged In: Profile Dropdown
          <div className="relative">
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="flex items-center space-x-2 bg-neutral-100 hover:bg-neutral-200 rounded-full pl-2 pr-3 py-1.5 transition-colors duration-200 cursor-pointer"
            >
              <div className="w-7 h-7 bg-red-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                {user?.name?.charAt(0).toUpperCase() || "U"}
              </div>
              <span className="text-xs font-semibold text-neutral-800 hidden sm:inline">
                {user?.name || "User"}
              </span>
              <ChevronDown size={14} className="text-neutral-600" />
            </button>

            {/* Dropdown Menu */}
            {isDropdownOpen && (
              <>
                <div
                  className="fixed inset-0 z-40"
                  onClick={() => setIsDropdownOpen(false)}
                />
                <div className="absolute right-0 mt-2 w-48 bg-white border border-neutral-200 rounded-md shadow-lg z-50 py-1">
                  <button
                    onClick={handleProfile}
                    className="w-full cursor-pointer text-left px-4 py-2 text-sm text-neutral-700 hover:bg-neutral-100 flex items-center gap-2"
                  >
                    <User size={16} />
                    Profile
                  </button>
                  <button
                    onClick={handleLogout}
                    className="w-full cursor-pointer text-left px-4 py-2 text-sm text-red-600 hover:bg-neutral-100 flex items-center gap-2"
                  >
                    <LogOut size={16} />
                    Logout
                  </button>
                </div>
              </>
            )}
          </div>
        ) : (
          // Logged Out: Sign In / Sign Up
          <div className="flex items-center space-x-2 sm:space-x-3">
            <button
              onClick={() => navigate("/login")}
              className="text-neutral-800 hover:text-red-600 text-xs sm:text-sm font-bold tracking-wider transition-colors duration-200 uppercase cursor-pointer py-1.5 px-2"
            >
              Sign In
            </button>
            <button
              onClick={() => navigate("/register")}
              className="bg-[#E51B24] hover:bg-[#b81219] text-white text-[11px] sm:text-xs font-black tracking-widest uppercase px-4 py-2 rounded-xs transition-colors duration-300 shadow-sm cursor-pointer"
            >
              Sign Up
            </button>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
