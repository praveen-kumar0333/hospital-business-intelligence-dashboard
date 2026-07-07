import React, { useState } from "react";
import { 
  Users, 
  Calendar, 
  Bed, 
  CircleDollarSign, 
  Activity, 
  UserRound, 
  BellRing, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  Plus, 
  FileText,
  TrendingUp,
  TriangleAlert
} from "lucide-react";
import { Doctor, Patient, Appointment, NotificationAlert, DashboardStats } from "../types";
import MetricCard from "./MetricCard";
import { motion } from "motion/react";

interface OverviewTabProps {
  stats: DashboardStats;
  recentAppointments: Appointment[];
  doctors: Doctor[];
  notifications: NotificationAlert[];
  patients: Patient[];
  onUpdateAppointmentStatus: (id: string, status: "Scheduled" | "Completed" | "No Show") => void;
  onDismissNotification: (id: string) => void;
  onAddPatient: (patient: Omit<Patient, "id">) => void;
  onNavigateToTab: (tab: string) => void;
}

export default function OverviewTab({
  stats,
  recentAppointments,
  doctors,
  notifications,
  patients,
  onUpdateAppointmentStatus,
  onDismissNotification,
  onAddPatient,
  onNavigateToTab
}: OverviewTabProps) {
  const [showAddERModal, setShowAddERModal] = useState(false);
  const [erName, setErName] = useState("");
  const [erAge, setErAge] = useState("");
  const [erGender, setErGender] = useState<"Male" | "Female" | "Other">("Male");
  const [erCondition, setErCondition] = useState("");
  const [erBed, setErBed] = useState("");

  const activeAlerts = notifications.filter(n => !n.read);

  const handleAddERPatient = (e: React.FormEvent) => {
    e.preventDefault();
    if (!erName || !erAge || !erCondition) return;

    onAddPatient({
      name: erName,
      age: parseInt(erAge) || 30,
      gender: erGender,
      admissionDate: new Date().toISOString().split("T")[0],
      condition: erCondition,
      status: "Admitted",
      department: "Emergency",
      bedNumber: erBed || "E-" + Math.floor(Math.random() * 200 + 100)
    });

    // Clear form
    setErName("");
    setErAge("");
    setErGender("Male");
    setErCondition("");
    setErBed("");
    setShowAddERModal(false);
  };

  // Stagger animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.08 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } }
  };

  return (
    <div className="space-y-8 print:p-0">
      {/* Header section with print and quick date */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 no-print">
        <div>
          <h2 className="text-2xl font-bold font-display text-slate-800 dark:text-slate-100">
            Hospital Overview
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Live hospital metrics and operations center
          </p>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xs font-mono px-3 py-1.5 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 rounded-lg border border-slate-200 dark:border-slate-700">
            System Status: <span className="text-emerald-500 font-bold">● Operational</span>
          </span>
          <button 
            onClick={() => window.print()}
            className="flex items-center gap-2 px-3.5 py-1.5 border border-slate-200 dark:border-slate-700 text-xs font-semibold rounded-lg text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5" /> Print Report
          </button>
        </div>
      </div>

      {/* KPI Stats Grid */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-5 print:grid-cols-3"
      >
        <MetricCard
          title="Total Registered Patients"
          value={stats.totalPatients}
          icon={Users}
          color="blue"
          change={{ value: "+12%", isPositive: true }}
          onClick={() => onNavigateToTab("patients")}
        />
        <MetricCard
          title="Today's Appointments"
          value={stats.todayAppointments}
          icon={Calendar}
          color="teal"
          change={{ value: "+4.2%", isPositive: true }}
          onClick={() => onNavigateToTab("appointments")}
        />
        <MetricCard
          title="Bed Occupancy"
          value={`${stats.occupiedBeds}/${stats.totalBeds}`}
          icon={Bed}
          color="amber"
          description={`${stats.availableBeds} beds currently vacant`}
          onClick={() => onNavigateToTab("patients")}
        />
        <MetricCard
          title="Estimated Daily Revenue"
          value={`$${stats.revenue.toLocaleString()}`}
          icon={CircleDollarSign}
          color="emerald"
          change={{ value: "+18.4%", isPositive: true }}
          onClick={() => onNavigateToTab("revenue")}
        />
        <MetricCard
          title="Emergency Admissions"
          value={stats.emergencyCases}
          icon={Activity}
          color="rose"
          description="Requires high priority intake"
          onClick={() => onNavigateToTab("patients")}
        />
        <MetricCard
          title="Active On-Duty Doctors"
          value={stats.activeDoctors}
          icon={UserRound}
          color="indigo"
          description={`${doctors.filter(d => d.status === "Available").length} doctors available now`}
          onClick={() => onNavigateToTab("doctors")}
        />
      </motion.div>

      {/* Dynamic Alerts and ER Board Section */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        
        {/* Real-time notification board */}
        <div className="xl:col-span-1 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl shadow-sm p-6 flex flex-col no-print">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display font-bold text-base text-slate-800 dark:text-slate-100 flex items-center gap-2">
              <BellRing className="w-4.5 h-4.5 text-blue-600 dark:text-blue-400" />
              BI Notification Center
            </h3>
            {activeAlerts.length > 0 && (
              <span className="text-[10px] uppercase font-bold tracking-wider text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/20 px-2 py-0.5 rounded-full">
                {activeAlerts.length} Unresolved
              </span>
            )}
          </div>

          <div className="flex-1 space-y-3 max-h-[350px] overflow-y-auto pr-1">
            {notifications.length === 0 ? (
              <div className="h-48 flex flex-col items-center justify-center text-center text-slate-400">
                <CheckCircle2 className="w-8 h-8 text-slate-300 dark:text-slate-700 mb-2" />
                <p className="text-xs">All clear! No current operational alerts.</p>
              </div>
            ) : (
              notifications.map((alert) => (
                <div
                  key={alert.id}
                  className={`p-4 rounded-xl border transition-all text-xs flex gap-3 ${
                    alert.read 
                      ? "bg-slate-50/50 dark:bg-slate-950/20 border-slate-100 dark:border-slate-900/40 opacity-60" 
                      : alert.type === "emergency"
                      ? "bg-red-50/70 dark:bg-red-950/15 border-red-100 dark:border-red-900/30 text-red-900 dark:text-red-200"
                      : alert.type === "bed"
                      ? "bg-amber-50/70 dark:bg-amber-950/15 border-amber-100 dark:border-amber-900/30 text-amber-900 dark:text-amber-200"
                      : alert.type === "load"
                      ? "bg-blue-50/70 dark:bg-blue-950/15 border-blue-100 dark:border-blue-900/30 text-blue-900 dark:text-blue-200"
                      : "bg-slate-50 dark:bg-slate-850 border-slate-200 dark:border-slate-800"
                  }`}
                >
                  <div className="mt-0.5 flex-shrink-0">
                    {alert.type === "emergency" && <TriangleAlert className="w-4 h-4 text-red-600 dark:text-red-400" />}
                    {alert.type === "bed" && <Bed className="w-4 h-4 text-amber-500" />}
                    {alert.type === "load" && <TrendingUp className="w-4 h-4 text-blue-500" />}
                    {alert.type === "info" && <Clock className="w-4 h-4 text-slate-500" />}
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold leading-relaxed mb-1">{alert.message}</p>
                    <div className="flex items-center justify-between text-[10px] text-slate-400 dark:text-slate-500">
                      <span>{new Date(alert.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                      {!alert.read && (
                        <button 
                          onClick={() => onDismissNotification(alert.id)}
                          className="font-bold text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
                        >
                          Mark Solved
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* ER Live Admission Board */}
        <div className="xl:col-span-2 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl shadow-sm p-6 flex flex-col print-card">
          <div className="flex items-center justify-between mb-4 no-print">
            <div>
              <h3 className="font-display font-bold text-base text-slate-800 dark:text-slate-100 flex items-center gap-2">
                <Activity className="w-4.5 h-4.5 text-rose-500" />
                ER Live Triage Queue
              </h3>
              <p className="text-[10px] text-slate-400 dark:text-slate-500">
                Currently admitted patients in emergency department
              </p>
            </div>
            <button
              onClick={() => setShowAddERModal(true)}
              className="flex items-center gap-1.5 bg-rose-600 hover:bg-rose-700 text-white px-3 py-1.5 text-xs font-bold rounded-lg shadow-sm shadow-rose-500/10 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" /> Admit Emergency Patient
            </button>
          </div>

          <div className="print:block hidden mb-4">
            <h3 className="font-display font-bold text-base text-black flex items-center gap-2">
              ER Live Triage Queue
            </h3>
          </div>

          <div className="flex-1 overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-100 dark:border-slate-800 text-slate-400 dark:text-slate-500 uppercase tracking-wider font-bold text-[10px]">
                  <th className="py-3 px-3">Patient Name</th>
                  <th className="py-3 px-3">Age/Gender</th>
                  <th className="py-3 px-3">Primary Diagnosis</th>
                  <th className="py-3 px-3">Assigned Bed</th>
                  <th className="py-3 px-3">Admitted Date</th>
                  <th className="py-3 px-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/40 text-slate-700 dark:text-slate-300">
                {patients.filter(p => p.department === "Emergency" && p.status === "Admitted").length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-8 text-center text-slate-400 dark:text-slate-500">
                      No active emergency department beds occupied right now.
                    </td>
                  </tr>
                ) : (
                  patients.filter(p => p.department === "Emergency" && p.status === "Admitted").map((patient) => (
                    <tr key={patient.id} className="hover:bg-slate-50/55 dark:hover:bg-slate-800/20 transition-colors">
                      <td className="py-3 px-3 font-semibold text-slate-800 dark:text-slate-200">{patient.name}</td>
                      <td className="py-3 px-3">{patient.age}y / {patient.gender}</td>
                      <td className="py-3 px-3">
                        <span className="px-2 py-0.5 rounded-md bg-rose-50 dark:bg-rose-950/20 text-rose-600 dark:text-rose-400 font-medium">
                          {patient.condition}
                        </span>
                      </td>
                      <td className="py-3 px-3 font-mono text-slate-500 dark:text-slate-400">{patient.bedNumber || "N/A"}</td>
                      <td className="py-3 px-3">{patient.admissionDate}</td>
                      <td className="py-3 px-3">
                        <span className="flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full bg-rose-600 animate-pulse" />
                          <span className="font-bold text-[10px] uppercase text-rose-600 dark:text-rose-400">Triage Critical</span>
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

      </div>

      {/* Appointment Monitoring Triage Panel */}
      <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl shadow-sm p-6 print-card">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="font-display font-bold text-base text-slate-800 dark:text-slate-100 flex items-center gap-2">
              <Calendar className="w-4.5 h-4.5 text-teal-600 dark:text-teal-400" />
              Live Consultation Flow
            </h3>
            <p className="text-[10px] text-slate-400 dark:text-slate-500">
              Change status of scheduled consultations in real-time
            </p>
          </div>
          <span className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline cursor-pointer no-print" onClick={() => onNavigateToTab("appointments")}>
            Full Schedule &rarr;
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-800 text-slate-400 dark:text-slate-500 uppercase tracking-wider font-bold text-[10px]">
                <th className="py-3 px-3">Consultation</th>
                <th className="py-3 px-3">Department</th>
                <th className="py-3 px-3">Assigned Physician</th>
                <th className="py-3 px-3">Scheduled Slot</th>
                <th className="py-3 px-3">Consultation Mode</th>
                <th className="py-3 px-3">Status</th>
                <th className="py-3 px-3 text-right no-print">Quick Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/40 text-slate-700 dark:text-slate-300">
              {recentAppointments.slice(0, 5).map((apt) => (
                <tr key={apt.id} className="hover:bg-slate-50/55 dark:hover:bg-slate-800/20 transition-colors">
                  <td className="py-3 px-3">
                    <p className="font-semibold text-slate-800 dark:text-slate-200">{apt.patientName}</p>
                    <p className="text-[10px] text-slate-400">{apt.id}</p>
                  </td>
                  <td className="py-3 px-3">{apt.department}</td>
                  <td className="py-3 px-3 font-medium text-slate-600 dark:text-slate-400">{apt.doctorName}</td>
                  <td className="py-3 px-3 font-mono font-medium">{apt.time}</td>
                  <td className="py-3 px-3">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      apt.type === "Video Consultation" 
                        ? "bg-purple-50 dark:bg-purple-950/20 text-purple-600 dark:text-purple-400" 
                        : "bg-blue-50 dark:bg-blue-950/20 text-blue-600 dark:text-blue-400"
                    }`}>
                      {apt.type}
                    </span>
                  </td>
                  <td className="py-3 px-3">
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                      apt.status === "Completed"
                        ? "bg-emerald-50 dark:bg-emerald-950/25 text-emerald-600 dark:text-emerald-400"
                        : apt.status === "No Show"
                        ? "bg-rose-50 dark:bg-rose-950/25 text-rose-600 dark:text-rose-400"
                        : "bg-amber-50 dark:bg-amber-950/25 text-amber-600 dark:text-amber-400"
                    }`}>
                      {apt.status}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-right space-x-1.5 no-print">
                    {apt.status === "Scheduled" && (
                      <>
                        <button
                          onClick={() => onUpdateAppointmentStatus(apt.id, "Completed")}
                          title="Mark Consultation Completed"
                          className="p-1 text-emerald-600 hover:bg-emerald-50 dark:hover:bg-slate-800 rounded transition cursor-pointer"
                        >
                          <CheckCircle2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => onUpdateAppointmentStatus(apt.id, "No Show")}
                          title="Mark Consultation No Show"
                          className="p-1 text-rose-600 hover:bg-rose-50 dark:hover:bg-slate-800 rounded transition cursor-pointer"
                        >
                          <XCircle className="w-4 h-4" />
                        </button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* ER Triage Modal Popup */}
      {showAddERModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 no-print">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl w-full max-w-md shadow-2xl p-6"
          >
            <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-100 dark:border-slate-800">
              <h3 className="font-display font-bold text-lg text-slate-800 dark:text-slate-100 flex items-center gap-2">
                <Activity className="w-5 h-5 text-rose-500" />
                ER Patient Admission
              </h3>
              <button 
                onClick={() => setShowAddERModal(false)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 font-bold text-sm cursor-pointer"
              >
                &times;
              </button>
            </div>

            <form onSubmit={handleAddERPatient} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500">Patient Name</label>
                <input
                  type="text"
                  required
                  value={erName}
                  onChange={(e) => setErName(e.target.value)}
                  placeholder="E.g., Walter White"
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-rose-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500">Age</label>
                  <input
                    type="number"
                    required
                    value={erAge}
                    onChange={(e) => setErAge(e.target.value)}
                    placeholder="E.g., 52"
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-rose-500"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500">Gender</label>
                  <select
                    value={erGender}
                    onChange={(e) => setErGender(e.target.value as any)}
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-rose-500"
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500">Triage Diagnosis / Symptom</label>
                <input
                  type="text"
                  required
                  value={erCondition}
                  onChange={(e) => setErCondition(e.target.value)}
                  placeholder="E.g., Severe Chest Pain / Dyspnea"
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-rose-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500">Assigned Bed (Optional)</label>
                <input
                  type="text"
                  value={erBed}
                  onChange={(e) => setErBed(e.target.value)}
                  placeholder="E.g., E-102"
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-rose-500"
                />
              </div>

              <div className="pt-2 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowAddERModal(false)}
                  className="px-4 py-2 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-bold shadow-lg shadow-rose-500/20 cursor-pointer"
                >
                  Confirm Triage Intake
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}

    </div>
  );
}
