import React, { useState } from "react";
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  BarChart, 
  Bar, 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  Cell 
} from "recharts";
import { Appointment, Doctor } from "../types";
import { Calendar, Plus, Clock, Video, User, Check, AlertCircle, X, ShieldAlert } from "lucide-react";
import { motion } from "motion/react";

interface AppointmentAnalyticsTabProps {
  appointments: Appointment[];
  doctors: Doctor[];
  onAddAppointment: (appointment: Omit<Appointment, "id">) => void;
  onUpdateAppointmentStatus: (id: string, status: "Scheduled" | "Completed" | "No Show") => void;
}

export default function AppointmentAnalyticsTab({
  appointments,
  doctors,
  onAddAppointment,
  onUpdateAppointmentStatus
}: AppointmentAnalyticsTabProps) {
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedDept, setSelectedDept] = useState("Cardiology");
  const [selectedDoc, setSelectedDoc] = useState("");
  const [patientName, setPatientName] = useState("");
  const [apptTime, setApptTime] = useState("09:00 AM");
  const [apptDate, setApptDate] = useState("2026-07-06");
  const [apptType, setApptType] = useState<"In-person" | "Video Consultation">("In-person");

  const handleCreateAppointment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!patientName || !apptDate) return;

    // Get doctor name or default
    const docObj = doctors.find(d => d.id === selectedDoc) || doctors.find(d => d.specialty === selectedDept) || doctors[0];
    const docName = docObj ? docObj.name : "Dr. Sarah Jenkins";

    onAddAppointment({
      patientName,
      doctorName: docName,
      department: selectedDept,
      time: apptTime,
      date: apptDate,
      status: "Scheduled",
      type: apptType
    });

    // Reset Form
    setPatientName("");
    setApptTime("09:00 AM");
    setApptDate("2026-07-06");
    setApptType("In-person");
    setShowAddModal(false);
  };

  // Compute stats
  const total = appointments.length;
  const completed = appointments.filter(a => a.status === "Completed").length;
  const scheduled = appointments.filter(a => a.status === "Scheduled").length;
  const noShow = appointments.filter(a => a.status === "No Show").length;
  const noShowRate = total > 0 ? Math.round((noShow / total) * 100) : 0;

  // 1. Hourly Peak Distribution (8 AM - 5 PM)
  const peakHoursData = [
    { hour: "08:00 AM", Volume: 5 },
    { hour: "09:00 AM", Volume: 12 },
    { hour: "10:00 AM", Volume: 18 },
    { hour: "11:00 AM", Volume: 15 },
    { hour: "12:00 PM", Volume: 4 }, // lunch
    { hour: "01:00 PM", Volume: 8 },
    { hour: "02:00 PM", Volume: 14 },
    { hour: "03:00 PM", Volume: 16 },
    { hour: "04:00 PM", Volume: 9 },
    { hour: "05:00 PM", Volume: 3 }
  ];

  // Adjust peak hours volume based on appointments in state to make it dynamic
  appointments.forEach(a => {
    const matchedHour = peakHoursData.find(h => a.time.startsWith(h.hour.split(":")[0]) && a.time.endsWith(h.hour.split(" ")[1]));
    if (matchedHour) {
      matchedHour.Volume++;
    }
  });

  // 2. Department wise appointment allocation
  const deptMap: Record<string, number> = {};
  appointments.forEach(a => {
    deptMap[a.department] = (deptMap[a.department] || 0) + 1;
  });
  const deptData = Object.keys(deptMap).map(key => ({
    name: key,
    Appointments: deptMap[key]
  })).sort((a, b) => b.Appointments - a.Appointments);

  // 3. Appointment Trends over time
  const datesMap: Record<string, { Completed: number; NoShow: number; Scheduled: number }> = {};
  appointments.forEach(a => {
    if (!datesMap[a.date]) {
      datesMap[a.date] = { Completed: 0, NoShow: 0, Scheduled: 0 };
    }
    if (a.status === "Completed") datesMap[a.date].Completed++;
    else if (a.status === "No Show") datesMap[a.date].NoShow++;
    else datesMap[a.date].Scheduled++;
  });
  const trendData = Object.keys(datesMap).map(date => ({
    date: date.substring(5), // Just MM-DD
    Completed: datesMap[date].Completed,
    "No Show": datesMap[date].NoShow,
    Scheduled: datesMap[date].Scheduled
  })).sort((a, b) => a.date.localeCompare(b.date));

  // Default trends if empty
  const defaultTrendData = [
    { date: "07-01", Completed: 12, "No Show": 1, Scheduled: 0 },
    { date: "07-02", Completed: 14, "No Show": 2, Scheduled: 0 },
    { date: "07-03", Completed: 11, "No Show": 1, Scheduled: 0 },
    { date: "07-04", Completed: 18, "No Show": 3, Scheduled: 0 },
    { date: "07-05", Completed: 8, "No Show": 0, Scheduled: 0 },
    { date: "07-06", Completed: completed, "No Show": noShow, Scheduled: scheduled },
  ];

  const COLORS = ["#3b82f6", "#0d9488", "#f59e0b", "#10b981", "#ef4444", "#6366f1"];

  // Filter doctors based on selected specialty for scheduler
  const availableDocsForDept = doctors.filter(d => d.specialty === selectedDept);

  return (
    <div className="space-y-8">
      {/* Tab Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 no-print">
        <div>
          <h2 className="text-2xl font-bold font-display text-slate-800 dark:text-slate-100">
            Consultation Scheduling & Trends
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Monitor clinical peak hours, compliance rates, and department consultation bookings
          </p>
        </div>
        <button
          onClick={() => {
            setSelectedDept("Cardiology");
            const firstDoc = doctors.find(d => d.specialty === "Cardiology");
            setSelectedDoc(firstDoc ? firstDoc.id : "");
            setShowAddModal(true);
          }}
          className="flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white px-3.5 py-2 text-xs font-bold rounded-lg shadow-lg shadow-blue-500/10 cursor-pointer"
        >
          <Plus className="w-4 h-4" /> Book Consultation
        </button>
      </div>

      {/* Overview Analytics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-5 no-print">
        
        <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-5 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Total Booked</p>
            <h3 className="text-2xl font-bold font-display text-slate-800 dark:text-slate-100 mt-1">{total}</h3>
          </div>
          <div className="p-3 bg-blue-50 dark:bg-blue-950/20 text-blue-600 rounded-xl">
            <Calendar className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-5 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Completed Sessions</p>
            <h3 className="text-2xl font-bold font-display text-slate-800 dark:text-slate-100 mt-1">{completed}</h3>
          </div>
          <div className="p-3 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 rounded-xl">
            <Check className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-5 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Scheduled Today</p>
            <h3 className="text-2xl font-bold font-display text-slate-800 dark:text-slate-100 mt-1">{scheduled}</h3>
          </div>
          <div className="p-3 bg-amber-50 dark:bg-amber-950/20 text-amber-600 rounded-xl">
            <Clock className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-5 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Appointment No-Show Rate</p>
            <h3 className="text-2xl font-bold font-display text-slate-800 dark:text-slate-100 mt-1">
              {noShowRate}%
            </h3>
          </div>
          <div className="p-3 bg-rose-50 dark:bg-rose-950/20 text-rose-600 rounded-xl">
            <AlertCircle className="w-5 h-5" />
          </div>
        </div>

      </div>

      {/* Appointment Chart Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Daily trends */}
        <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-6 shadow-sm print-card">
          <h3 className="font-display font-bold text-sm text-slate-800 dark:text-slate-100 mb-4">
            Consultation Activity Volume Trend
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trendData.length > 1 ? trendData : defaultTrendData}>
                <defs>
                  <linearGradient id="compGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.15}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="nsGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.15}/>
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="date" stroke="#94a3b8" fontSize={11} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ borderRadius: "8px", fontSize: "11px" }} />
                <Legend iconSize={10} wrapperStyle={{ fontSize: "11px" }} />
                <Area type="monotone" dataKey="Completed" stroke="#10b981" strokeWidth={2} fillOpacity={1} fill="url(#compGrad)" />
                <Area type="monotone" dataKey="No Show" stroke="#ef4444" strokeWidth={2} fillOpacity={1} fill="url(#nsGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Peak Visiting Hours bar chart */}
        <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-6 shadow-sm print-card">
          <h3 className="font-display font-bold text-sm text-slate-800 dark:text-slate-100 mb-4">
            Hourly Peak Patient Flow Distribution
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={peakHoursData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="hour" stroke="#94a3b8" fontSize={9} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip cursor={{ fill: "transparent" }} contentStyle={{ borderRadius: "8px", fontSize: "11px" }} />
                <Bar dataKey="Volume" fill="#0d9488" radius={[4, 4, 0, 0]}>
                  {peakHoursData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index === 2 || index === 7 ? "#0284c7" : "#0d9488"} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Department Bookings Chart */}
        <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-6 shadow-sm print-card lg:col-span-2">
          <h3 className="font-display font-bold text-sm text-slate-800 dark:text-slate-100 mb-4">
            Consultation Allocation by Medical Department
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={deptData.length > 0 ? deptData : [{ name: "Cardiology", Appointments: 4 }, { name: "Pediatrics", Appointments: 3 }]}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={10} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip cursor={{ fill: "transparent" }} contentStyle={{ borderRadius: "8px", fontSize: "11px" }} />
                <Bar dataKey="Appointments" fill="#6366f1" radius={[4, 4, 0, 0]}>
                  {deptData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* Appointment Schedule List */}
      <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl shadow-sm p-6 print-card">
        <h3 className="font-display font-bold text-base text-slate-800 dark:text-slate-100 mb-4">
          Clinical Master Consultation Schedule
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-800 text-slate-400 dark:text-slate-500 uppercase tracking-wider font-bold text-[10px]">
                <th className="py-3 px-3">Patient</th>
                <th className="py-3 px-3">Medical Officer</th>
                <th className="py-3 px-3">Department</th>
                <th className="py-3 px-3">Consultation Date</th>
                <th className="py-3 px-3">Slot Time</th>
                <th className="py-3 px-3">Mode</th>
                <th className="py-3 px-3">Adherence Status</th>
                <th className="py-3 px-3 text-right no-print">Quick Toggle</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/40 text-slate-700 dark:text-slate-300">
              {appointments.map((apt) => (
                <tr key={apt.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/10 transition-colors">
                  <td className="py-3.5 px-3 font-semibold text-slate-800 dark:text-slate-200">{apt.patientName}</td>
                  <td className="py-3.5 px-3 font-medium text-slate-600 dark:text-slate-400">{apt.doctorName}</td>
                  <td className="py-3.5 px-3">{apt.department}</td>
                  <td className="py-3.5 px-3 font-mono">{apt.date}</td>
                  <td className="py-3.5 px-3 font-mono font-semibold text-slate-600 dark:text-slate-300">{apt.time}</td>
                  <td className="py-3.5 px-3">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      apt.type === "Video Consultation" 
                        ? "bg-purple-50 dark:bg-purple-950/25 text-purple-600 dark:text-purple-400" 
                        : "bg-blue-50 dark:bg-blue-950/25 text-blue-600 dark:text-blue-400"
                    }`}>
                      {apt.type}
                    </span>
                  </td>
                  <td className="py-3.5 px-3">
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
                  <td className="py-3.5 px-3 text-right space-x-1 no-print">
                    {apt.status === "Scheduled" ? (
                      <div className="flex justify-end gap-1">
                        <button
                          onClick={() => onUpdateAppointmentStatus(apt.id, "Completed")}
                          className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-[10px] font-bold cursor-pointer"
                        >
                          Arrived
                        </button>
                        <button
                          onClick={() => onUpdateAppointmentStatus(apt.id, "No Show")}
                          className="px-2.5 py-1 bg-rose-50 dark:bg-rose-950/30 hover:bg-rose-100 text-rose-600 dark:text-rose-400 rounded-lg text-[10px] font-bold cursor-pointer"
                        >
                          Absent
                        </button>
                      </div>
                    ) : (
                      <span className="text-[10px] text-slate-400">Locked</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Book Appointment Overlay Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 no-print">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl w-full max-w-md shadow-2xl p-6"
          >
            <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-100 dark:border-slate-800">
              <h3 className="font-display font-bold text-lg text-slate-800 dark:text-slate-100 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-blue-600" />
                Book Consultation
              </h3>
              <button 
                onClick={() => setShowAddModal(false)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 font-bold text-sm cursor-pointer"
              >
                &times;
              </button>
            </div>

            <form onSubmit={handleCreateAppointment} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500">Patient Full Name</label>
                <input
                  type="text"
                  required
                  value={patientName}
                  onChange={(e) => setPatientName(e.target.value)}
                  placeholder="Martha Kent"
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 text-slate-850 dark:text-slate-100"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500">Department specialty</label>
                  <select
                    value={selectedDept}
                    onChange={(e) => {
                      setSelectedDept(e.target.value);
                      const filteredDocs = doctors.filter(d => d.specialty === e.target.value);
                      setSelectedDoc(filteredDocs.length > 0 ? filteredDocs[0].id : "");
                    }}
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 text-slate-850 dark:text-slate-100"
                  >
                    <option value="Cardiology">Cardiology</option>
                    <option value="Pediatrics">Pediatrics</option>
                    <option value="Emergency Medicine">Emergency Medicine</option>
                    <option value="Neurology">Neurology</option>
                    <option value="Oncology">Oncology</option>
                    <option value="Orthopedics">Orthopedics</option>
                    <option value="Obstetrics & Gynecology">Obstetrics & Gyn</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500">Assign Consultant</label>
                  <select
                    value={selectedDoc}
                    onChange={(e) => setSelectedDoc(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 text-slate-850 dark:text-slate-100"
                  >
                    {availableDocsForDept.length === 0 ? (
                      <option value="">No Active Doctor</option>
                    ) : (
                      availableDocsForDept.map((doc) => (
                        <option key={doc.id} value={doc.id}>{doc.name}</option>
                      ))
                    )}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500">Date</label>
                  <input
                    type="date"
                    required
                    value={apptDate}
                    onChange={(e) => setApptDate(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 text-slate-850 dark:text-slate-100"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500">Consultation Hour</label>
                  <select
                    value={apptTime}
                    onChange={(e) => setApptTime(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 text-slate-850 dark:text-slate-100"
                  >
                    <option value="08:00 AM">08:00 AM</option>
                    <option value="09:00 AM">09:00 AM</option>
                    <option value="10:00 AM">10:00 AM</option>
                    <option value="11:00 AM">11:00 AM</option>
                    <option value="01:30 PM">01:30 PM</option>
                    <option value="02:30 PM">02:30 PM</option>
                    <option value="03:30 PM">03:30 PM</option>
                    <option value="04:30 PM">04:30 PM</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500">Consultation Mode</label>
                <div className="flex gap-4">
                  <label className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
                    <input
                      type="radio"
                      name="apptType"
                      checked={apptType === "In-person"}
                      onChange={() => setApptType("In-person")}
                      className="text-blue-600 focus:ring-blue-500"
                    />
                    In-person Visit
                  </label>
                  <label className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
                    <input
                      type="radio"
                      name="apptType"
                      checked={apptType === "Video Consultation"}
                      onChange={() => setApptType("Video Consultation")}
                      className="text-blue-600 focus:ring-blue-500"
                    />
                    Video Consultation
                  </label>
                </div>
              </div>

              <div className="pt-2 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold shadow-lg shadow-blue-500/20 cursor-pointer"
                >
                  Schedule Session
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}

    </div>
  );
}
