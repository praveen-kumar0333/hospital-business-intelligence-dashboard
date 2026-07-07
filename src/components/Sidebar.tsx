import React, { useState } from "react";
import { 
  Activity, 
  LayoutDashboard, 
  Users, 
  UserRound, 
  Calendar, 
  CircleDollarSign, 
  BrainCircuit, 
  LogOut, 
  Moon, 
  Sun,
  Menu,
  X,
  ShieldAlert,
  Settings
} from "lucide-react";
import { motion } from "motion/react";

interface SidebarProps {
  currentTab: string;
  onChangeTab: (tab: string) => void;
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
  userEmail: string;
  onLogout: () => void;
}

export default function Sidebar({
  currentTab,
  onChangeTab,
  isDarkMode,
  onToggleDarkMode,
  userEmail,
  onLogout
}: SidebarProps) {
  const navItems = [
    { id: "overview", label: "Overview", icon: LayoutDashboard },
    { id: "patients", label: "Patient Analytics", icon: Users },
    { id: "doctors", label: "Doctor Analytics", icon: UserRound },
    { id: "appointments", label: "Appointment Analytics", icon: Calendar },
    { id: "revenue", label: "Revenue Dashboard", icon: CircleDollarSign },
    { id: "ai-insights", label: "AI Insights Panel", icon: BrainCircuit },
    { id: "emergency", label: "Emergency Dispatch", icon: ShieldAlert },
    { id: "settings", label: "Settings & Help", icon: Settings }
  ];

  const adminName = userEmail.split("@")[0].replace(/[._]/g, " ");
  const displayName = adminName.charAt(0).toUpperCase() + adminName.slice(1);

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex flex-col w-64 h-screen bg-slate-900 dark:bg-slate-950 border-r border-slate-800 p-6 flex-shrink-0 transition-colors duration-300 no-print">
        {/* Header Logo */}
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-500/30">
            <Activity className="w-5.5 h-5.5 animate-pulse" />
          </div>
          <div>
            <h1 className="font-display font-bold text-lg text-white tracking-tight leading-none">
              CareInsight
            </h1>
            <span className="text-[10px] font-bold text-blue-400 uppercase tracking-widest">
              Business Intelligence
            </span>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-1.5">
          {navItems.map((item) => {
            const isActive = currentTab === item.id;
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => onChangeTab(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-200 group cursor-pointer ${
                  isActive
                    ? "bg-slate-800 text-blue-400 border border-slate-700/50 shadow-sm shadow-blue-500/5"
                    : "text-slate-400 hover:bg-slate-800/40 hover:text-slate-100"
                }`}
              >
                <Icon className={`w-4.5 h-4.5 transition-transform group-hover:scale-110 ${isActive ? "text-blue-400" : "text-slate-500"}`} />
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Footer Actions */}
        <div className="pt-6 border-t border-slate-800 space-y-4">
          {/* Dark Mode Toggle */}
          <button
            onClick={onToggleDarkMode}
            className="w-full flex items-center justify-between px-4 py-2.5 rounded-xl bg-slate-800/50 border border-slate-850 text-slate-400 hover:text-slate-200 text-xs font-semibold hover:bg-slate-850 transition cursor-pointer"
          >
            <span className="flex items-center gap-2">
              {isDarkMode ? <Sun className="w-4 h-4 text-amber-500" /> : <Moon className="w-4 h-4 text-blue-400" />}
              {isDarkMode ? "Light Mode" : "Dark Mode"}
            </span>
            <div className={`w-8 h-4 rounded-full p-0.5 transition-colors duration-300 ${isDarkMode ? "bg-amber-500" : "bg-slate-700"}`}>
              <div className={`w-3 h-3 rounded-full bg-white transition-transform duration-300 ${isDarkMode ? "translate-x-4" : ""}`} />
            </div>
          </button>

          {/* User Profiling */}
          <div className="flex items-center gap-3 px-2 py-1.5">
            <div className="w-9 h-9 rounded-full bg-blue-900/30 flex items-center justify-center text-blue-400 font-bold text-sm">
              {displayName.charAt(0)}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-bold text-slate-200 truncate">
                {displayName}
              </p>
              <p className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">
                Chief Administrator
              </p>
            </div>
          </div>

          {/* Logout */}
          <button
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-xs font-bold text-red-400 hover:bg-red-950/20 transition cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            Sign Out Session
          </button>
        </div>
      </aside>

      {/* Mobile Top Navigation */}
      <header className="lg:hidden flex items-center justify-between bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-6 py-4 w-full no-print">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-blue-600 dark:bg-blue-500 rounded-lg flex items-center justify-center text-white">
            <Activity className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <h1 className="font-display font-bold text-base text-slate-800 dark:text-slate-100 leading-none">
              CareInsight
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Mobile Dark Mode Toggle */}
          <button
            onClick={onToggleDarkMode}
            className="p-2 bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-400 rounded-lg border border-slate-200 dark:border-slate-700 cursor-pointer"
          >
            {isDarkMode ? <Sun className="w-4.5 h-4.5 text-amber-500" /> : <Moon className="w-4.5 h-4.5 text-blue-600" />}
          </button>

          {/* Mobile Menu Toggle */}
          <MobileMenu 
            navItems={navItems} 
            currentTab={currentTab} 
            onChangeTab={onChangeTab} 
            displayName={displayName}
            onLogout={onLogout}
          />
        </div>
      </header>
    </>
  );
}

interface MobileMenuProps {
  navItems: Array<{ id: string; label: string; icon: any }>;
  currentTab: string;
  onChangeTab: (tab: string) => void;
  displayName: string;
  onLogout: () => void;
}

function MobileMenu({ navItems, currentTab, onChangeTab, displayName, onLogout }: MobileMenuProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="p-2 bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-400 rounded-lg border border-slate-200 dark:border-slate-700 cursor-pointer"
      >
        {isOpen ? <X className="w-4.5 h-4.5" /> : <Menu className="w-4.5 h-4.5" />}
      </button>

      {isOpen && (
        <>
          <div className="fixed inset-0 bg-slate-900/20 backdrop-blur-xs z-40" onClick={() => setIsOpen(false)} />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -10 }}
            className="absolute right-0 mt-2 w-56 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl p-3 z-50 flex flex-col gap-1"
          >
            <div className="px-3 py-2 border-b border-slate-100 dark:border-slate-800 mb-1.5">
              <p className="text-xs font-bold text-slate-800 dark:text-slate-200">{displayName}</p>
              <p className="text-[9px] uppercase font-bold tracking-wider text-slate-400">Chief Administrator</p>
            </div>

            {navItems.map((item) => {
              const isActive = currentTab === item.id;
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    onChangeTab(item.id);
                    setIsOpen(false);
                  }}
                  className={`flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-semibold w-full text-left cursor-pointer ${
                    isActive 
                      ? "bg-blue-600 text-white" 
                      : "text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {item.label}
                </button>
              );
            })}

            <button
              onClick={() => {
                onLogout();
                setIsOpen(false);
              }}
              className="flex items-center gap-3 px-3 py-2 mt-2 pt-2 border-t border-slate-100 dark:border-slate-800 rounded-xl text-xs font-bold text-red-600 dark:text-red-400 w-full text-left cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              Sign Out Session
            </button>
          </motion.div>
        </>
      )}
    </div>
  );
}
