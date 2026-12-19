import {
  BriefcaseBusiness,
  LayoutDashboard,
  LogOut,
  ChevronDown,
} from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const isDashboardActive = location.pathname === "/dashboard";

  const handleLogout = () => {
    logout();
    navigate("/", { replace: true });
  };

  const userInitial = user?.name?.charAt(0).toUpperCase() || "U";

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-slate-950/80 shadow-lg shadow-black/10 backdrop-blur-xl">
      <nav className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <button
          onClick={() => navigate("/dashboard")}
          className="group flex items-center gap-3"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 shadow-lg shadow-blue-600/20 transition duration-300 group-hover:scale-105">
            <BriefcaseBusiness className="h-5 w-5 text-white" />
          </div>

          <div className="text-left">
            <h1 className="text-lg font-extrabold tracking-tight text-white">
              Dev<span className="text-blue-400">Tracker</span>
            </h1>
            <p className="text-[11px] font-medium tracking-wide text-slate-500">
              CAREER MANAGEMENT
            </p>
          </div>
        </button>

        {/* Right Navigation */}
        <div className="flex items-center gap-2 sm:gap-4">
          {/* Dashboard Link */}
          <button
            onClick={() => navigate("/dashboard")}
            className={`flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold transition-all duration-200 sm:px-4 ${
              isDashboardActive
                ? "border border-blue-500/20 bg-blue-500/10 text-blue-400"
                : "text-slate-400 hover:bg-white/[0.05] hover:text-white"
            }`}
          >
            <LayoutDashboard size={18} />
            <span className="hidden sm:inline">Dashboard</span>
          </button>

          {/* Divider */}
          <div className="hidden h-9 w-px bg-slate-800 sm:block" />

          {/* User Profile */}
          <div className="group flex items-center gap-2 rounded-xl border border-white/[0.06] bg-white/[0.03] px-2.5 py-2 transition hover:border-white/10 sm:px-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full border border-blue-400/20 bg-gradient-to-br from-blue-500/20 to-indigo-500/20 text-sm font-bold text-blue-300">
              {userInitial}
            </div>

            <div className="hidden min-w-0 sm:block">
              <p className="max-w-28 truncate text-sm font-semibold text-white">
                {user?.name || "User"}
              </p>
              <p className="text-[11px] text-slate-500">Personal Account</p>
            </div>

            <ChevronDown size={14} className="hidden text-slate-500 sm:block" />
          </div>

          {/* Logout */}
          <button
            onClick={handleLogout}
            title="Logout"
            aria-label="Logout"
            className="group flex items-center justify-center gap-2 rounded-xl border border-red-500/20 bg-red-500/[0.06] px-3 py-2.5 text-sm font-semibold text-red-400 transition-all duration-200 hover:border-red-500/40 hover:bg-red-500/15 hover:text-red-300 active:scale-95 sm:px-4"
          >
            <LogOut
              size={17}
              className="transition-transform duration-200 group-hover:translate-x-0.5"
            />
            <span className="hidden sm:inline">Logout</span>
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
