import React from "react";
import { Activity, BrainCircuit, ShieldAlert, TrendingUp, Users, HeartHandshake, ShieldCheck, ArrowRight, CheckCircle2, ChevronRight, Lock } from "lucide-react";
import { motion } from "motion/react";

interface LandingPageProps {
  onEnterAuth: () => void;
  onQuickDemo: () => void;
}

export default function LandingPage({ onEnterAuth, onQuickDemo }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 font-sans selection:bg-blue-500 selection:text-white overflow-x-hidden relative transition-colors duration-300">
      
      {/* Decorative ambient glowing backdrops */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-blue-500/10 dark:bg-blue-600/5 rounded-full blur-3xl pointer-events-none -translate-y-1/2" />
      <div className="absolute top-[60vh] right-0 w-[400px] h-[400px] bg-teal-500/10 dark:bg-teal-600/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-[300px] h-[300px] bg-indigo-500/10 dark:bg-indigo-600/5 rounded-full blur-2xl pointer-events-none" />

      {/* Global Navigation Header */}
      <header className="max-w-7xl mx-auto px-6 lg:px-8 py-5 flex items-center justify-between border-b border-slate-200/50 dark:border-slate-800/30 relative z-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-500/20">
            <Activity className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <h1 className="font-display font-extrabold text-lg text-slate-900 dark:text-white tracking-tight leading-none">
              CareInsight <span className="text-blue-600 dark:text-blue-400 font-semibold text-xs uppercase px-1.5 py-0.5 rounded-md bg-blue-50 dark:bg-blue-950/40 ml-1">Enterprise</span>
            </h1>
            <p className="text-[10px] text-slate-400 tracking-wider uppercase font-bold mt-0.5">Clinical BI Platform</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button 
            onClick={onQuickDemo}
            className="hidden sm:inline-flex text-xs font-bold text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition cursor-pointer"
          >
            Quick Demo Bypass
          </button>
          <button
            onClick={onEnterAuth}
            className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-950 px-4 py-2 text-xs font-bold rounded-xl shadow-md transition active:scale-98 cursor-pointer border border-slate-200 dark:border-transparent"
          >
            <Lock className="w-3.5 h-3.5" />
            Sign In Portal
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 lg:px-8 pt-16 pb-20 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-50 dark:bg-blue-950/40 border border-blue-200/40 dark:border-blue-900/30 rounded-full text-xs font-bold text-blue-600 dark:text-blue-400">
            <BrainCircuit className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: '8s' }} />
            Powered by Gemini 3.5 AI Core
          </div>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight font-display text-slate-900 dark:text-white leading-tight">
            Next-Generation <br className="hidden sm:inline" />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-indigo-600 to-teal-500 dark:from-blue-400 dark:via-indigo-400 dark:to-teal-400">
              Healthcare Intelligence
            </span>
          </h2>

          <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
            Equip clinical coordinators and administrative directors with real-time analytics, 7-day predictive forecasting, live Emergency Room queue optimization, and automated staffing audits in one secure workspace.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
            <button
              onClick={onEnterAuth}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-6 py-3.5 text-xs font-extrabold rounded-xl shadow-lg shadow-blue-500/10 hover:shadow-blue-500/20 transition active:scale-98 cursor-pointer"
            >
              Access Secure Console
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={onQuickDemo}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 px-6 py-3.5 text-xs font-bold rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 transition active:scale-98 cursor-pointer"
            >
              Bypass with Sample Data
            </button>
          </div>

          {/* Quick trust metrics */}
          <div className="grid grid-cols-3 gap-6 pt-10 border-t border-slate-200/50 dark:border-slate-800/30 max-w-md mx-auto lg:mx-0">
            <div>
              <p className="text-xl sm:text-2xl font-black font-mono text-slate-900 dark:text-white">215+</p>
              <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Synced Patients</p>
            </div>
            <div>
              <p className="text-xl sm:text-2xl font-black font-mono text-slate-900 dark:text-white">52</p>
              <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Active Clinicians</p>
            </div>
            <div>
              <p className="text-xl sm:text-2xl font-black font-mono text-slate-900 dark:text-white">15</p>
              <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Clinical Depts</p>
            </div>
          </div>
        </div>

        {/* Right side: Mock Dashboard Preview Card with Glassmorphic Elements */}
        <div className="lg:col-span-5 relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="relative bg-white/70 dark:bg-slate-900/60 backdrop-blur-xl rounded-2xl shadow-2xl border border-slate-200/40 dark:border-slate-800/40 overflow-hidden p-6"
          >
            {/* Header of fake dashboard */}
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4 mb-4">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
                <span className="text-[10px] uppercase font-mono font-extrabold text-slate-400 dark:text-slate-500">
                  CareInsight Central Registry Node
                </span>
              </div>
              <span className="text-[9px] px-2 py-0.5 rounded bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 font-bold">
                PROGNOSIS ONLINE
              </span>
            </div>

            {/* Fake KPIs */}
            <div className="grid grid-cols-2 gap-4 mb-5">
              <div className="bg-slate-50 dark:bg-slate-950/40 rounded-xl p-3 border border-slate-100 dark:border-slate-900">
                <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider block">Bed Utilization</span>
                <span className="text-lg font-black font-mono text-slate-800 dark:text-white">82.4%</span>
                <div className="w-full bg-slate-200 dark:bg-slate-850 h-1 rounded-full mt-1.5 overflow-hidden">
                  <div className="bg-blue-600 h-full rounded-full" style={{ width: '82%' }} />
                </div>
              </div>
              <div className="bg-slate-50 dark:bg-slate-950/40 rounded-xl p-3 border border-slate-100 dark:border-slate-900">
                <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider block">ICU Critical Cases</span>
                <span className="text-lg font-black font-mono text-rose-600 dark:text-rose-400">14 <span className="text-[9px] font-normal text-slate-400">/ 20</span></span>
                <span className="text-[8px] text-rose-500 block font-semibold mt-1">⚠️ High Occupancy</span>
              </div>
            </div>

            {/* Fake Predictive Line Drawing */}
            <div className="space-y-2">
              <span className="text-[10px] text-slate-400 font-extrabold uppercase block">Gemini 7-Day Patient Load Forecast</span>
              <div className="h-28 bg-slate-50/50 dark:bg-slate-950/20 rounded-xl border border-slate-100 dark:border-slate-900 flex items-end justify-between p-3">
                {[45, 58, 52, 74, 88, 62, 48].map((bar, index) => (
                  <div key={index} className="flex flex-col items-center gap-1.5 flex-1">
                    <div 
                      className="w-4 bg-gradient-to-t from-blue-600/70 to-indigo-600 rounded-t-sm" 
                      style={{ height: `${bar}%` }}
                    />
                    <span className="text-[8px] font-bold text-slate-400">{["M","T","W","T","F","S","S"][index]}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Simulated Live Feed Log */}
            <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 space-y-1.5">
              <span className="text-[8px] uppercase tracking-wider font-bold text-slate-400">Automated Dispatcher Stream</span>
              <div className="p-2.5 bg-rose-50/50 dark:bg-rose-950/10 border border-rose-100 dark:border-rose-950 rounded-lg text-[9px] text-rose-700 dark:text-rose-400 flex items-start gap-2">
                <ShieldAlert className="w-3.5 h-3.5 flex-shrink-0 mt-0.5 animate-bounce" />
                <p className="leading-relaxed font-semibold">
                  <strong>Trauma Alarm</strong>: Emergency Ward reports 4 incoming critical admits in 10 mins. Staff alerts active.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Floater overlay badge */}
          <div className="absolute -bottom-5 -left-5 bg-teal-500 text-white rounded-2xl px-4 py-3 shadow-xl flex items-center gap-2.5 max-w-[180px] z-20 border border-teal-400">
            <HeartHandshake className="w-5 h-5 flex-shrink-0 animate-bounce" />
            <div>
              <p className="text-[10px] font-bold tracking-wider uppercase opacity-85">Admissions</p>
              <p className="text-xs font-black">94.2% Satisfied</p>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Bento Grid Section */}
      <section className="max-w-7xl mx-auto px-6 lg:px-8 py-16 relative z-10 border-t border-slate-200/50 dark:border-slate-800/30">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-[11px] font-black uppercase text-blue-600 dark:text-blue-400 tracking-widest block">Comprehensive Capability Map</span>
          <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white font-display">
            Designed for Healthcare Judges & Hackathon Administrators
          </h3>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            Every screen and module in CareInsight is optimized for precision metrics reporting, offering enterprise-grade performance.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          {/* Card 1: Gemini Forecast */}
          <div className="p-6 bg-white dark:bg-slate-900 border border-slate-200/40 dark:border-slate-800/40 rounded-2xl shadow-sm flex flex-col justify-between hover:border-blue-500/20 dark:hover:border-blue-500/20 transition duration-300">
            <div className="space-y-4">
              <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/40 flex items-center justify-center text-blue-600 dark:text-blue-400">
                <BrainCircuit className="w-5 h-5" />
              </div>
              <h4 className="font-display font-bold text-base text-slate-900 dark:text-white">Gemini AI Prognosis</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Automatically generate executive operational summaries, predict 7-day patient flow, predict ICU load, and forecast daily revenue runs with advanced machine reasoning.
              </p>
            </div>
            <div className="pt-4 flex items-center gap-1.5 text-xs text-blue-600 dark:text-blue-400 font-bold mt-2">
              Explore forecasting <ChevronRight className="w-3.5 h-3.5" />
            </div>
          </div>

          {/* Card 2: Interactive BI Charts */}
          <div className="p-6 bg-white dark:bg-slate-900 border border-slate-200/40 dark:border-slate-800/40 rounded-2xl shadow-sm flex flex-col justify-between hover:border-indigo-500/20 dark:hover:border-indigo-500/20 transition duration-300">
            <div className="space-y-4">
              <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
                <TrendingUp className="w-5 h-5" />
              </div>
              <h4 className="font-display font-bold text-base text-slate-900 dark:text-white">Multidimensional Charts</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Filter clinic trends, bed utilization grids, and surgical revenue indexes with responsive Daily, Weekly, Monthly, and Yearly controls built using robust D3-based graphs.
              </p>
            </div>
            <div className="pt-4 flex items-center gap-1.5 text-xs text-indigo-600 dark:text-indigo-400 font-bold mt-2">
              Explore analytics <ChevronRight className="w-3.5 h-3.5" />
            </div>
          </div>

          {/* Card 3: Emergency Room Board */}
          <div className="p-6 bg-white dark:bg-slate-900 border border-slate-200/40 dark:border-slate-800/40 rounded-2xl shadow-sm flex flex-col justify-between hover:border-rose-500/20 dark:hover:border-rose-500/20 transition duration-300">
            <div className="space-y-4">
              <div className="w-10 h-10 rounded-xl bg-rose-50 dark:bg-rose-950/40 flex items-center justify-center text-rose-600 dark:text-rose-400">
                <ShieldAlert className="w-5 h-5" />
              </div>
              <h4 className="font-display font-bold text-base text-slate-900 dark:text-white">Live Emergency Dispatch</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Continuous dispatcher tracking panel with color-coded critical alerts, ambulance service status lines, ICU bed limits, and live triage response times.
              </p>
            </div>
            <div className="pt-4 flex items-center gap-1.5 text-xs text-rose-600 dark:text-rose-400 font-bold mt-2">
              Explore dispatcher <ChevronRight className="w-3.5 h-3.5" />
            </div>
          </div>

          {/* Card 4: Clinical Seeding */}
          <div className="p-6 bg-white dark:bg-slate-900 border border-slate-200/40 dark:border-slate-800/40 rounded-2xl shadow-sm flex flex-col justify-between hover:border-teal-500/20 dark:hover:border-teal-500/20 transition duration-300">
            <div className="space-y-4">
              <div className="w-10 h-10 rounded-xl bg-teal-50 dark:bg-teal-950/40 flex items-center justify-center text-teal-600 dark:text-teal-400">
                <Users className="w-5 h-5" />
              </div>
              <h4 className="font-display font-bold text-base text-slate-900 dark:text-white">Seeded Medical Registry</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Pre-loaded clinical database representing 200+ distinct patient profiles, 52 active doctors, and 12 full months of financial accounting synchronized directly in Firestore.
              </p>
            </div>
            <div className="pt-4 flex items-center gap-1.5 text-xs text-teal-600 dark:text-teal-400 font-bold mt-2">
              View clinical records <ChevronRight className="w-3.5 h-3.5" />
            </div>
          </div>

          {/* Card 5: Real-time Notification Hub */}
          <div className="p-6 bg-white dark:bg-slate-900 border border-slate-200/40 dark:border-slate-800/40 rounded-2xl shadow-sm flex flex-col justify-between hover:border-amber-500/20 dark:hover:border-amber-500/20 transition duration-300">
            <div className="space-y-4">
              <div className="w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-950/40 flex items-center justify-center text-amber-600 dark:text-amber-400">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h4 className="font-display font-bold text-base text-slate-900 dark:text-white">Notification Center</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Receive live alerts for low critical beds, anomalous caseload surges, and clinical billing achievements with an interactive alert history tray.
              </p>
            </div>
            <div className="pt-4 flex items-center gap-1.5 text-xs text-amber-600 dark:text-amber-400 font-bold mt-2">
              View notification hub <ChevronRight className="w-3.5 h-3.5" />
            </div>
          </div>

          {/* Card 6: Export & Audit Reports */}
          <div className="p-6 bg-white dark:bg-slate-900 border border-slate-200/40 dark:border-slate-800/40 rounded-2xl shadow-sm flex flex-col justify-between hover:border-slate-500/20 dark:hover:border-slate-500/20 transition duration-300">
            <div className="space-y-4">
              <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-700 dark:text-slate-300">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <h4 className="font-display font-bold text-base text-slate-900 dark:text-white">One-Click PDF/Excel Audits</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Download a comprehensive hospital performance report, export live dataset listings to formatted Excel tables, or send clean dashboard templates to paper print queues.
              </p>
            </div>
            <div className="pt-4 flex items-center gap-1.5 text-xs text-slate-700 dark:text-slate-300 font-bold mt-2">
              Explore export pipelines <ChevronRight className="w-3.5 h-3.5" />
            </div>
          </div>

        </div>
      </section>

      {/* Footer bar */}
      <footer className="bg-slate-100 dark:bg-slate-950/80 border-t border-slate-200/50 dark:border-slate-800/30 py-8 relative z-10 transition-colors">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400 dark:text-slate-500">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded bg-blue-600 flex items-center justify-center text-white text-[10px]">C</div>
            <p className="font-semibold text-slate-600 dark:text-slate-400">CareInsight Enterprise Health Platform</p>
          </div>
          <p>&copy; 2026 CareInsight BI Systems. Developed for Hospital Hackathons.</p>
        </div>
      </footer>

    </div>
  );
}
