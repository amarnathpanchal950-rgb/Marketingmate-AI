import React, { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  BarChart3,
  CalendarRange,
  ChevronDown,
  Home,
  LogOut,
  Menu,
  Moon,
  Package,
  Sparkles,
  Stethoscope,
  Store,
  Sun,
  Tag,
  Users,
  Wand2,
  X,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useBusiness } from "../../context/BusinessContext";
import { useTheme } from "../../context/ThemeContext";
import { useToast } from "../../context/ToastContext";

const NAV_ITEMS = [
  { to: "/app", label: "Dashboard Home", icon: Home, end: true },
  { to: "/app/profile", label: "Business Profile", icon: Store },
  { to: "/app/products", label: "Products & Menu", icon: Package },
  { to: "/app/content", label: "AI Content Writer", icon: Wand2 },
  { to: "/app/campaigns", label: "Campaign Planner", icon: CalendarRange },
  { to: "/app/segments", label: "Customer Groups", icon: Users },
  { to: "/app/offers", label: "Offers & Discounts", icon: Tag },
  { to: "/app/analytics", label: "Analytics", icon: BarChart3 },
  { to: "/app/doctor", label: "AI Marketing Doctor", icon: Stethoscope, badge: "AI" },
];

export default function AppLayout() {
  const { user, logout } = useAuth();
  const { profile } = useBusiness();
  const { theme, toggleTheme } = useTheme();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    showToast("You've signed out safely. See you soon!", "info");
    navigate("/login");
  };

  const initials = (user?.displayName || user?.email || "M")
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  const SidebarContent = () => (
    <div className="flex flex-col h-full p-4">
      <div className="flex items-center justify-between px-2 py-2 mb-5">
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-2.5 text-left"
        >
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-teal-400 via-emerald-400 to-violet-500 flex items-center justify-center text-slate-950 shadow-glow">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <p className="font-display font-bold text-base leading-tight dark:text-white text-slate-900">
              MarketMate <span className="gradient-text">AI</span>
            </p>
            <p className="text-[11px] dark:text-slate-400 text-slate-500">
              Smart Growth Assistant
            </p>
          </div>
        </button>
        <button
          onClick={() => setSidebarOpen(false)}
          className="lg:hidden p-1.5 rounded-lg dark:text-slate-400 text-slate-600"
          aria-label="Close sidebar"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Business badge */}
      <div className="mb-5 px-3 py-2.5 rounded-xl border dark:border-slate-800 border-slate-200 dark:bg-slate-900/60 bg-slate-100/80">
        <p className="text-[11px] uppercase tracking-wider font-semibold dark:text-teal-400 text-teal-600">
          Active Shop
        </p>
        <p className="text-sm font-semibold truncate dark:text-white text-slate-900">
          {profile?.business_name || "Set up your business"}
        </p>
        <p className="text-xs truncate dark:text-slate-400 text-slate-500">
          {profile?.location || "Click Business Profile to start"}
        </p>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto pr-1">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  isActive
                    ? "bg-gradient-to-r from-teal-500/20 to-emerald-500/10 text-teal-400 border border-teal-500/30 shadow-sm"
                    : "dark:text-slate-300 text-slate-600 hover:bg-teal-500/10 hover:text-teal-400 border border-transparent"
                }`
              }
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span className="flex-1 truncate">{item.label}</span>
              {item.badge && (
                <span className="px-1.5 py-0.5 text-[10px] font-bold rounded-md bg-gradient-to-r from-teal-400 to-violet-400 text-slate-950">
                  {item.badge}
                </span>
              )}
            </NavLink>
          );
        })}
      </nav>

      <div className="pt-4 mt-4 border-t dark:border-slate-800 border-slate-200">
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium dark:text-rose-400 text-rose-600 hover:bg-rose-500/10 transition"
        >
          <LogOut className="w-4 h-4" />
          Sign Out
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex dark:bg-[#070b16] bg-slate-50 relative overflow-x-hidden">
      {/* Subtle ambient background */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
        <div className="absolute -top-32 -left-24 w-96 h-96 rounded-full bg-teal-500/10 blur-[120px]" />
        <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-violet-600/10 blur-[130px]" />
      </div>

      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 xl:w-72 shrink-0 border-r dark:border-slate-800/80 border-slate-200 dark:bg-[#090f20]/90 bg-white/90 backdrop-blur-xl z-20 sticky top-0 h-screen">
        <SidebarContent />
      </aside>

      {/* Mobile Sidebar Drawer */}
      <AnimatePresence>
        {sidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSidebarOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
            />
            <motion.aside
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: "spring", damping: 25, stiffness: 260 }}
              className="fixed inset-y-0 left-0 w-72 dark:bg-[#090f20] bg-white border-r dark:border-slate-800 border-slate-200 z-50 lg:hidden"
            >
              <SidebarContent />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main content area */}
      <div className="flex-1 flex flex-col min-w-0 z-10">
        {/* Top bar */}
        <header className="sticky top-0 z-30 h-16 px-4 sm:px-6 border-b dark:border-slate-800/80 border-slate-200 dark:bg-[#070b16]/80 bg-white/80 backdrop-blur-xl flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-xl border dark:border-slate-800 border-slate-200 dark:text-slate-200 text-slate-700"
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            {user?.isDemo && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-teal-500/15 text-teal-400 border border-teal-500/30">
                <Sparkles className="w-3.5 h-3.5" />
                Demo Mode: Chai & Crumb Café
              </span>
            )}
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-xl border dark:border-slate-800 border-slate-200 dark:text-slate-300 text-slate-700 hover:border-teal-500/40 transition"
              title="Switch Light / Dark Mode"
            >
              {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* User Avatar Menu */}
            <div className="relative">
              <button
                onClick={() => setMenuOpen((v) => !v)}
                className="flex items-center gap-2.5 pl-2 pr-3 py-1.5 rounded-xl border dark:border-slate-800 border-slate-200 hover:border-teal-500/40 transition"
              >
                {user?.photoURL ? (
                  <img
                    src={user.photoURL}
                    alt={user.displayName}
                    className="w-7 h-7 rounded-lg object-cover"
                  />
                ) : (
                  <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-teal-400 to-violet-500 flex items-center justify-center text-xs font-bold text-slate-950">
                    {initials}
                  </div>
                )}
                <span className="hidden sm:block text-sm font-medium dark:text-slate-200 text-slate-800 max-w-[130px] truncate">
                  {user?.displayName || "Owner"}
                </span>
                <ChevronDown className="w-4 h-4 text-slate-400" />
              </button>

              {menuOpen && (
                <div
                  onMouseLeave={() => setMenuOpen(false)}
                  className="absolute right-0 mt-2 w-56 glass-card p-2 shadow-2xl z-50"
                >
                  <div className="px-3 py-2 border-b dark:border-slate-800 border-slate-200 mb-1">
                    <p className="text-sm font-semibold dark:text-white text-slate-900 truncate">
                      {user?.displayName}
                    </p>
                    <p className="text-xs dark:text-slate-400 text-slate-500 truncate">
                      {user?.email}
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      setMenuOpen(false);
                      navigate("/app/profile");
                    }}
                    className="w-full text-left px-3 py-2 rounded-lg text-sm dark:text-slate-200 text-slate-700 hover:bg-teal-500/10 hover:text-teal-400 transition"
                  >
                    Business Profile
                  </button>
                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-3 py-2 rounded-lg text-sm dark:text-rose-400 text-rose-600 hover:bg-rose-500/10 transition flex items-center gap-2"
                  >
                    <LogOut className="w-4 h-4" />
                    Sign Out
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
