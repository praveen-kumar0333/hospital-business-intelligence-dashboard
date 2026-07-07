import React, { useState, useEffect, useRef } from "react";
import Sidebar from "./components/Sidebar";
import AuthScreen from "./components/AuthScreen";
import OverviewTab from "./components/OverviewTab";
import PatientAnalyticsTab from "./components/PatientAnalyticsTab";
import DoctorAnalyticsTab from "./components/DoctorAnalyticsTab";
import AppointmentAnalyticsTab from "./components/AppointmentAnalyticsTab";
import RevenueAnalyticsTab from "./components/RevenueAnalyticsTab";
import AIInsightsTab from "./components/AIInsightsTab";
import LandingPage from "./components/LandingPage";
import EmergencyMonitoringTab from "./components/EmergencyMonitoringTab";
import SettingsSupportTab from "./components/SettingsSupportTab";

import { 
  seedDatabaseIfEmpty, 
  fetchDoctors, 
  fetchPatients, 
  fetchAppointments, 
  fetchDailyRevenue, 
  fetchMonthlyRevenue, 
  fetchNotifications,
  addPatient as addPatientToDb,
  addDoctor as addDoctorToDb,
  addAppointment as addAppointmentToDb,
  updateAppointmentStatus as updateAppointmentStatusInDb,
  dismissNotification as dismissNotificationInDb,
  getAIInsights
} from "./lib/dataService";
import { Doctor, Patient, Appointment, RevenueData, NotificationAlert, DashboardStats, AIInsights } from "./types";
import { BellRing, ShieldCheck, User, MessageSquare, Send, X, Sparkles, ShieldAlert, VolumeX } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function App() {
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [viewingAuth, setViewingAuth] = useState(false);
  const [currentTab, setCurrentTab] = useState("overview");
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Global Warning Alert Banner state
  const [globalAlert, setGlobalAlert] = useState<{ text: string; type: string } | null>(null);

  // AI Chat Assistant state
  const [chatOpen, setChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState<Array<{ sender: "user" | "ai"; text: string }>>([
    { sender: "ai", text: "Hello! I am CareInsight AI, your hospital's operational intelligence assistant. Ask me about busiest departments, bed occupancy, doctor rosters, or financial performance forecasting." }
  ]);
  const [chatInput, setChatInput] = useState("");
  const [chatLoading, setChatLoading] = useState(false);
  const chatBottomRef = useRef<HTMLDivElement | null>(null);

  // Core BI Data States
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [patients, setPatients] = useState<Patient[]>([]);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [dailyRevenue, setDailyRevenue] = useState<RevenueData[]>([]);
  const [monthlyRevenue, setMonthlyRevenue] = useState<RevenueData[]>([]);
  const [notifications, setNotifications] = useState<NotificationAlert[]>([]);

  // AI insights states
  const [aiInsights, setAiInsights] = useState<AIInsights | null>(null);
  const [aiLoading, setAiLoading] = useState(false);
  const [dbLoading, setDbLoading] = useState(true);

  // Theme support
  useEffect(() => {
    // Check local storage or defaults
    const storedTheme = localStorage.getItem("theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    if (storedTheme === "dark" || (!storedTheme && prefersDark)) {
      setIsDarkMode(true);
      document.documentElement.classList.add("dark");
    } else {
      setIsDarkMode(false);
      document.documentElement.classList.remove("dark");
    }
  }, []);

  const handleToggleDarkMode = () => {
    if (isDarkMode) {
      setIsDarkMode(false);
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    } else {
      setIsDarkMode(true);
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    }
  };

  // Check login state
  useEffect(() => {
    const sessionEmail = sessionStorage.getItem("adminEmail");
    if (sessionEmail) {
      setUserEmail(sessionEmail);
    }
  }, []);

  const handleAuthSuccess = (email: string) => {
    setUserEmail(email);
    sessionStorage.setItem("adminEmail", email);
  };

  const handleLogout = () => {
    setUserEmail(null);
    sessionStorage.removeItem("adminEmail");
  };

  // Synchronize with database on login
  useEffect(() => {
    if (!userEmail) return;

    const loadData = async () => {
      setDbLoading(true);
      try {
        // 1. Seed database with realistic dummy stats if Firestore collection is empty
        await seedDatabaseIfEmpty();

        // 2. Fetch synchronized datasets
        const fetchedDocs = await fetchDoctors();
        const fetchedPats = await fetchPatients();
        const fetchedAppts = await fetchAppointments();
        const fetchedDailyRev = await fetchDailyRevenue();
        const fetchedMonthlyRev = await fetchMonthlyRevenue();
        const fetchedNotifs = await fetchNotifications();

        setDoctors(fetchedDocs);
        setPatients(fetchedPats);
        setAppointments(fetchedAppts);
        setDailyRevenue(fetchedDailyRev);
        setMonthlyRevenue(fetchedMonthlyRev);
        setNotifications(fetchedNotifs);
      } catch (error) {
        console.error("Failed downloading database, offline backup data holds state:", error);
      } finally {
        setDbLoading(false);
      }
    };

    loadData();
  }, [userEmail]);

  // Handle AI insights generation initially on load once patients/stats exist
  useEffect(() => {
    if (patients.length > 0 && !aiInsights && !aiLoading) {
      triggerAiInsights();
    }
  }, [patients]);

  // Compute stats on-the-fly to keep dashboard reactive
  const stats: DashboardStats = {
    totalPatients: patients.length + 1240, // Base registered + current list
    todayAppointments: appointments.filter(a => a.date === "2026-07-06").length,
    occupiedBeds: patients.filter(p => p.status === "Admitted").length,
    availableBeds: 150 - patients.filter(p => p.status === "Admitted").length,
    totalBeds: 150,
    revenue: dailyRevenue.reduce((acc, curr) => acc + curr.revenue, 0) / 7 + 10500, // Avg daily revenue
    emergencyCases: patients.filter(p => p.department === "Emergency" && p.status === "Admitted").length,
    activeDoctors: doctors.filter(d => d.status === "Available" || d.status === "In Consultation").length
  };

  // Department distribution mapping
  const departmentStats: Record<string, number> = {};
  patients.forEach(p => {
    departmentStats[p.department] = (departmentStats[p.department] || 0) + 1;
  });

  const triggerAiInsights = async () => {
    setAiLoading(true);
    try {
      const generated = await getAIInsights(stats, departmentStats);
      setAiInsights(generated);
    } catch (err) {
      console.error("AI Insight fetch failure:", err);
    } finally {
      setAiLoading(false);
    }
  };

  // State mutations with instant Optimistic UI feedback
  const handleAddPatient = async (patient: Omit<Patient, "id">) => {
    // Optimistic UI updates
    const tempId = "pat-" + Math.floor(Math.random() * 1000);
    const mockPat: Patient = { ...patient, id: tempId };
    setPatients(prev => [mockPat, ...prev]);

    try {
      const savedPatient = await addPatientToDb(patient);
      // Swap temp id for real id returned from DB
      setPatients(prev => prev.map(p => p.id === tempId ? savedPatient : p));
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddDoctor = async (doctor: Omit<Doctor, "id">) => {
    const tempId = "doc-" + Math.floor(Math.random() * 1000);
    const mockDoc: Doctor = { ...doctor, id: tempId };
    setDoctors(prev => [mockDoc, ...prev]);

    try {
      const savedDoc = await addDoctorToDb(doctor);
      setDoctors(prev => prev.map(d => d.id === tempId ? savedDoc : d));
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddAppointment = async (appointment: Omit<Appointment, "id">) => {
    const tempId = "apt-" + Math.floor(Math.random() * 1000);
    const mockApt: Appointment = { ...appointment, id: tempId };
    setAppointments(prev => [mockApt, ...prev]);

    try {
      const savedApt = await addAppointmentToDb(appointment);
      setAppointments(prev => prev.map(a => a.id === tempId ? savedApt : a));
    } catch (err) {
      console.error(err);
    }
  };

  const handleUpdateAppointmentStatus = async (id: string, status: "Scheduled" | "Completed" | "No Show") => {
    // Optimistic update
    setAppointments(prev => prev.map(a => a.id === id ? { ...a, status } : a));
    try {
      await updateAppointmentStatusInDb(id, status);
    } catch (err) {
      console.error(err);
    }
  };

  const handleDismissNotification = async (id: string) => {
    // Optimistic update
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
    try {
      await dismissNotificationInDb(id);
    } catch (err) {
      console.error(err);
    }
  };

  // Dispatch live alerts and append them into notifications log
  const handleTriggerGlobalAlert = (text: string, type: string) => {
    setGlobalAlert({ text, type });
    const newAlertId = "alert-trigger-" + Math.floor(Math.random() * 10000);
    const newNotif: NotificationAlert = {
      id: newAlertId,
      type: type as any,
      message: text,
      timestamp: new Date().toISOString(),
      read: false
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  // Submit messages to the clinical AI Chat Assistant
  const handleSendChatMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim() || chatLoading) return;

    const userText = chatInput;
    setChatMessages(prev => [...prev, { sender: "user", text: userText }]);
    setChatInput("");
    setChatLoading(true);

    try {
      // Map simplified chat history for the endpoint
      const mappedHistory = chatMessages.slice(-6).map(m => ({
        sender: m.sender === "user" ? "user" : "model",
        text: m.text
      }));

      const response = await fetch("/api/ai-chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          message: userText,
          history: mappedHistory,
          stats: stats,
          doctorsCount: doctors.length,
          patientsCount: patients.length,
          appointmentsCount: appointments.length,
          departmentStats: departmentStats
        })
      });

      const result = await response.json();
      if (result.success && result.response) {
        setChatMessages(prev => [...prev, { sender: "ai", text: result.response }]);
      } else {
        throw new Error(result.error || "Failed reading chatbot response");
      }
    } catch (error) {
      console.error("AI chat assistant error:", error);
      setChatMessages(prev => [...prev, { 
        sender: "ai", 
        text: "The Clinical AI Core is recalibrating. Local status: The current bed occupancy is " + Math.round((stats.occupiedBeds / stats.totalBeds) * 100) + "%, with " + stats.activeDoctors + " active doctors on-call. Let me know if you would like me to suggest clinical throughput workflows." 
      }]);
    } finally {
      setChatLoading(false);
      // Auto scroll
      setTimeout(() => {
        chatBottomRef.current?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    }
  };

  // Scroll effect on chat open or update
  useEffect(() => {
    if (chatOpen) {
      chatBottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [chatOpen, chatMessages]);

  if (!userEmail) {
    if (viewingAuth) {
      return (
        <AuthScreen 
          onAuthSuccess={handleAuthSuccess} 
          onBack={() => setViewingAuth(false)}
        />
      );
    }
    return (
      <LandingPage 
        onEnterAuth={() => setViewingAuth(true)} 
        onQuickDemo={() => handleAuthSuccess("demo.admin@hospital.org")}
      />
    );
  }

  const activeAlertsCount = notifications.filter(n => !n.read).length;

  return (
    <div className="flex flex-col lg:flex-row min-h-screen bg-slate-50 dark:bg-slate-950 font-sans transition-colors duration-300 relative">
      
      {/* Responsive Navigation Drawer Sidebar */}
      <Sidebar
        currentTab={currentTab}
        onChangeTab={setCurrentTab}
        isDarkMode={isDarkMode}
        onToggleDarkMode={handleToggleDarkMode}
        userEmail={userEmail}
        onLogout={handleLogout}
      />

      {/* Main Panel Content Scroll Area */}
      <main className="flex-1 overflow-y-auto px-6 lg:px-8 py-8 w-full max-w-7xl mx-auto space-y-6 relative z-10">
        
        {/* Universal Top Header Action Bar */}
        <header className="flex items-center justify-between no-print border-b border-slate-200/50 dark:border-slate-800/40 pb-4">
          <div className="flex items-center gap-2">
            <span className="text-[10px] uppercase font-bold tracking-widest text-slate-400">
              Healthcare BI Node
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            <span className="text-[10px] uppercase font-mono font-bold text-emerald-600">
              Live Feed Connected
            </span>
          </div>

          <div className="flex items-center gap-4">
            {/* Quick alert indicator */}
            <div className="relative cursor-pointer" onClick={() => setCurrentTab("overview")}>
              <BellRing className="w-5 h-5 text-slate-600 dark:text-slate-400 hover:text-slate-900 transition" />
              {activeAlertsCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4.5 h-4.5 bg-rose-600 text-[10px] font-bold text-white rounded-full flex items-center justify-center animate-bounce">
                  {activeAlertsCount}
                </span>
              )}
            </div>

            <div className="h-4 w-[1px] bg-slate-200 dark:bg-slate-800" />

            <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-300">
              <User className="w-4 h-4 text-blue-500" />
              <span className="hidden sm:inline">Admin Node #1</span>
            </div>
          </div>
        </header>

        {/* Global Warning Alert Banner */}
        <AnimatePresence>
          {globalAlert && (
            <motion.div
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="bg-rose-600 text-white p-4 rounded-2xl shadow-lg shadow-rose-500/10 flex items-center justify-between gap-4 no-print relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-linear-to-r from-rose-500/0 via-white/10 to-rose-550/0 animate-shimmer pointer-events-none" style={{ backgroundSize: '200% 100%' }} />
              <div className="flex items-center gap-3 relative z-10">
                <ShieldAlert className="w-5.5 h-5.5 animate-bounce flex-shrink-0 text-white" />
                <span className="text-xs font-black tracking-tight leading-relaxed">
                  SYSTEM ALARM ACTIVE: {globalAlert.text}
                </span>
              </div>
              <button
                onClick={() => setGlobalAlert(null)}
                className="p-1.5 hover:bg-white/15 rounded-lg transition relative z-10 cursor-pointer"
              >
                <X className="w-4.5 h-4.5" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Dynamic loading states for database seed fetch */}
        {dbLoading ? (
          <div className="h-[60vh] flex flex-col items-center justify-center text-center">
            <div className="w-12 h-12 border-3 border-blue-600 border-t-transparent rounded-full animate-spin mb-4" />
            <h3 className="font-display font-bold text-base text-slate-800 dark:text-slate-100">
              Synchronizing Clinical Records
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Establishing Firestore pipeline and validating medical registry lists...
            </p>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            {/* Tab Routing Router */}
            {currentTab === "overview" && (
              <OverviewTab
                stats={stats}
                recentAppointments={appointments}
                doctors={doctors}
                notifications={notifications}
                patients={patients}
                onUpdateAppointmentStatus={handleUpdateAppointmentStatus}
                onDismissNotification={handleDismissNotification}
                onAddPatient={handleAddPatient}
                onNavigateToTab={setCurrentTab}
              />
            )}

            {currentTab === "patients" && (
              <PatientAnalyticsTab
                patients={patients}
                onAddPatient={handleAddPatient}
              />
            )}

            {currentTab === "doctors" && (
              <DoctorAnalyticsTab
                doctors={doctors}
                onAddDoctor={handleAddDoctor}
              />
            )}

            {currentTab === "appointments" && (
              <AppointmentAnalyticsTab
                appointments={appointments}
                doctors={doctors}
                onAddAppointment={handleAddAppointment}
                onUpdateAppointmentStatus={handleUpdateAppointmentStatus}
              />
            )}

            {currentTab === "revenue" && (
              <RevenueAnalyticsTab
                dailyRevenue={dailyRevenue}
                monthlyRevenue={monthlyRevenue}
              />
            )}

            {currentTab === "ai-insights" && (
              <AIInsightsTab
                insights={aiInsights}
                loading={aiLoading}
                onRefreshInsights={triggerAiInsights}
              />
            )}

            {currentTab === "emergency" && (
              <EmergencyMonitoringTab
                patients={patients}
                doctors={doctors}
                onTriggerGlobalAlert={handleTriggerGlobalAlert}
              />
            )}

            {currentTab === "settings" && (
              <SettingsSupportTab
                onTriggerGlobalAlert={handleTriggerGlobalAlert}
                userEmail={userEmail}
              />
            )}
          </motion.div>
        )}
      </main>

      {/* FLOATING ADMINISTRATIVE AI CHAT ASSISTANT WIDGET */}
      <div className="fixed bottom-6 right-6 z-50 no-print flex flex-col items-end">
        
        {/* Toggleable Chat Card Container */}
        <AnimatePresence>
          {chatOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 30 }}
              className="bg-white/95 dark:bg-slate-900/95 backdrop-blur-md rounded-2xl shadow-2xl border border-slate-200/50 dark:border-slate-800/60 w-96 max-w-[calc(100vw-2rem)] h-[480px] mb-4 overflow-hidden flex flex-col justify-between"
            >
              {/* Chat Card Header */}
              <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-4 flex items-center justify-between text-white">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 bg-white/10 rounded-lg flex items-center justify-center text-white">
                    <Sparkles className="w-4 h-4 animate-spin" style={{ animationDuration: '6s' }} />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-xs">CareInsight AI</h4>
                    <p className="text-[9px] opacity-80 font-mono">Live Hospital BI Assistant</p>
                  </div>
                </div>
                <button
                  onClick={() => setChatOpen(false)}
                  className="p-1 hover:bg-white/10 rounded-lg transition cursor-pointer"
                >
                  <X className="w-4.5 h-4.5" />
                </button>
              </div>

              {/* Chat Message Scroll List */}
              <div className="flex-1 overflow-y-auto p-4 space-y-3.5 max-h-[320px] custom-scrollbar">
                {chatMessages.map((msg, idx) => (
                  <div
                    key={idx}
                    className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[85%] rounded-2xl px-3.5 py-2 text-xs leading-relaxed ${
                        msg.sender === "user"
                          ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-br-none"
                          : "bg-slate-100 dark:bg-slate-850 text-slate-800 dark:text-slate-200 rounded-bl-none border border-slate-200/20 dark:border-slate-800/40"
                      }`}
                    >
                      <p className="whitespace-pre-wrap">{msg.text}</p>
                    </div>
                  </div>
                ))}

                {chatLoading && (
                  <div className="flex justify-start">
                    <div className="bg-slate-100 dark:bg-slate-850 text-slate-400 rounded-2xl rounded-bl-none px-4 py-2.5 text-xs flex items-center gap-2 border border-slate-200/20 dark:border-slate-800/40">
                      <span className="w-2 h-2 rounded-full bg-blue-600 animate-bounce" style={{ animationDelay: '0ms' }} />
                      <span className="w-2 h-2 rounded-full bg-blue-600 animate-bounce" style={{ animationDelay: '150ms' }} />
                      <span className="w-2 h-2 rounded-full bg-blue-600 animate-bounce" style={{ animationDelay: '300ms' }} />
                      <span className="text-[10px] font-mono ml-1 font-semibold text-slate-455">Analyzing Live Stats...</span>
                    </div>
                  </div>
                )}
                <div ref={chatBottomRef} />
              </div>

              {/* Suggestions Panel */}
              <div className="px-4 py-2 bg-slate-50 dark:bg-slate-950/40 border-t border-slate-100 dark:border-slate-850 flex flex-wrap gap-1.5 overflow-x-auto no-scrollbar">
                {[
                  "Which department is busiest?",
                  "Predict tomorrow's patient load",
                  "Suggest efficiency improvements"
                ].map((chip) => (
                  <button
                    key={chip}
                    onClick={() => {
                      setChatInput(chip);
                    }}
                    className="px-2 py-1 bg-white dark:bg-slate-900 hover:bg-blue-50 dark:hover:bg-slate-800 border border-slate-200/50 dark:border-slate-800/80 rounded-lg text-[9px] font-bold text-slate-600 dark:text-slate-450 transition active:scale-95 cursor-pointer flex-shrink-0"
                  >
                    {chip}
                  </button>
                ))}
              </div>

              {/* Chat Input form */}
              <form
                onSubmit={handleSendChatMessage}
                className="p-3 border-t border-slate-200/50 dark:border-slate-800/60 flex gap-2 items-center bg-white dark:bg-slate-900"
              >
                <input
                  type="text"
                  value={chatInput}
                  onChange={e => setChatInput(e.target.value)}
                  placeholder="Ask CareInsight AI anything about the BI data..."
                  className="flex-1 bg-slate-50 dark:bg-slate-950/40 border border-slate-200 dark:border-slate-800 rounded-xl px-3.5 py-2 text-xs focus:outline-none focus:border-blue-500 font-medium dark:text-slate-300 placeholder-slate-400"
                />
                <button
                  type="submit"
                  disabled={!chatInput.trim() || chatLoading}
                  className="bg-blue-650 hover:bg-blue-700 disabled:opacity-50 text-white p-2.5 rounded-xl transition cursor-pointer flex items-center justify-center"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Floating Bubble Circle Trigger Button */}
        <motion.button
          onClick={() => setChatOpen(!chatOpen)}
          className="w-14 h-14 bg-gradient-to-r from-blue-600 via-indigo-600 to-indigo-700 hover:from-blue-700 hover:to-indigo-800 text-white rounded-full flex items-center justify-center shadow-xl shadow-blue-500/10 cursor-pointer relative"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {chatOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <>
              <MessageSquare className="w-6 h-6" />
              <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-rose-500 border-2 border-white dark:border-slate-950 rounded-full animate-ping" />
              <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-rose-500 border-2 border-white dark:border-slate-950 rounded-full" />
            </>
          )}
        </motion.button>

      </div>
    </div>
  );
}
