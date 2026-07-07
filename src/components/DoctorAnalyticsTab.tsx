import React, { useState } from "react";
import { 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Cell 
} from "recharts";
import { Doctor } from "../types";
import { UserRound, Star, Phone, Mail, Clock, ShieldAlert, Plus, CheckCircle2, UserCheck } from "lucide-react";
import { motion } from "motion/react";

interface DoctorAnalyticsTabProps {
  doctors: Doctor[];
  onAddDoctor: (doctor: Omit<Doctor, "id">) => void;
}

export default function DoctorAnalyticsTab({ doctors, onAddDoctor }: DoctorAnalyticsTabProps) {
  const [showAddModal, setShowAddModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSpecialty, setSelectedSpecialty] = useState("All");

  // Form states
  const [name, setName] = useState("");
  const [specialty, setSpecialty] = useState("Cardiology");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [status, setStatus] = useState<"Available" | "In Consultation" | "On Leave">("Available");
  const [rating, setRating] = useState("4.8");
  const [avgTime, setAvgTime] = useState("15");

  const handleRegisterDoctor = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) return;

    onAddDoctor({
      name,
      specialty,
      email,
      phone: phone || "555-0100",
      status,
      patientsTreated: 0,
      avgConsultationTime: parseInt(avgTime) || 15,
      rating: parseFloat(rating) || 4.8
    });

    // Reset Form
    setName("");
    setSpecialty("Cardiology");
    setEmail("");
    setPhone("");
    setStatus("Available");
    setRating("4.8");
    setAvgTime("15");
    setShowAddModal(false);
  };

  // Compute stats for comparative charts
  const performanceData = doctors.map(doc => ({
    name: doc.name.replace("Dr. ", ""),
    Treated: doc.patientsTreated,
    Time: doc.avgConsultationTime
  })).sort((a, b) => b.Treated - a.Treated);

  const specialties = ["All", ...Array.from(new Set(doctors.map(d => d.specialty)))];

  const filteredDoctors = doctors.filter(doc => {
    const matchesSearch = doc.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          doc.specialty.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSpecialty = selectedSpecialty === "All" || doc.specialty === selectedSpecialty;
    return matchesSearch && matchesSpecialty;
  });

  const COLORS = ["#3b82f6", "#0d9488", "#f59e0b", "#6366f1", "#db2777", "#06b6d4"];

  return (
    <div className="space-y-8">
      {/* Tab Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 no-print">
        <div>
          <h2 className="text-2xl font-bold font-display text-slate-800 dark:text-slate-100">
            Medical Staff & Doctor Analytics
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Monitor physician active status, load throughput, and patient review scores
          </p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white px-3.5 py-2 text-xs font-bold rounded-lg shadow-lg shadow-blue-500/10 cursor-pointer"
        >
          <Plus className="w-4 h-4" /> Add Doctor Profile
        </button>
      </div>

      {/* Comparative Performance Visuals */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Total Treated comparison chart */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-6 shadow-sm print-card">
          <h3 className="font-display font-bold text-sm text-slate-800 dark:text-slate-100 mb-4">
            Patient Load Throughput comparison
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={10} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip cursor={{ fill: "transparent" }} contentStyle={{ borderRadius: "8px", fontSize: "11px" }} />
                <Bar dataKey="Treated" fill="#3b82f6" radius={[4, 4, 0, 0]}>
                  {performanceData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Doctor Stats metrics board */}
        <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-6 shadow-sm print-card flex flex-col justify-between">
          <div>
            <h3 className="font-display font-bold text-sm text-slate-800 dark:text-slate-100 mb-4">
              Staff Utilization Matrix
            </h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center text-xs p-3.5 bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-900 rounded-xl">
                <span className="text-slate-500 font-semibold">Total On-Duty Medical Staff</span>
                <span className="font-bold text-lg text-slate-800 dark:text-slate-100 font-display">{doctors.length}</span>
              </div>
              <div className="flex justify-between items-center text-xs p-3.5 bg-emerald-50/50 dark:bg-emerald-950/10 border border-emerald-100/50 dark:border-emerald-950/30 rounded-xl">
                <span className="text-emerald-700 font-semibold">Available for Emergency</span>
                <span className="font-bold text-lg text-emerald-600 dark:text-emerald-400 font-display">
                  {doctors.filter(d => d.status === "Available").length}
                </span>
              </div>
              <div className="flex justify-between items-center text-xs p-3.5 bg-blue-50/50 dark:bg-blue-950/10 border border-blue-100/50 dark:border-blue-950/30 rounded-xl">
                <span className="text-blue-700 font-semibold">Active in Consultations</span>
                <span className="font-bold text-lg text-blue-600 dark:text-blue-400 font-display">
                  {doctors.filter(d => d.status === "In Consultation").length}
                </span>
              </div>
              <div className="flex justify-between items-center text-xs p-3.5 bg-rose-50/50 dark:bg-rose-950/10 border border-rose-100/50 dark:border-rose-950/30 rounded-xl">
                <span className="text-rose-700 font-semibold">Scheduled Off / Leave</span>
                <span className="font-bold text-lg text-rose-600 dark:text-rose-400 font-display">
                  {doctors.filter(d => d.status === "On Leave").length}
                </span>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Staff directory Search Filter */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 no-print">
        <h3 className="font-display font-bold text-base text-slate-800 dark:text-slate-100">
          Medical Roster & Directory ({filteredDoctors.length} results)
        </h3>
        <div className="flex items-center gap-3">
          <input
            type="text"
            placeholder="Search physicians..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-4 pr-4 py-2 text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800 dark:text-slate-200 w-44"
          />
          <select
            value={selectedSpecialty}
            onChange={(e) => setSelectedSpecialty(e.target.value)}
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs rounded-xl px-2.5 py-2 text-slate-600 dark:text-slate-400"
          >
            {specialties.map(spec => (
              <option key={spec} value={spec}>{spec}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Grid of Doctor Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredDoctors.map((doc) => (
          <motion.div
            whileHover={{ y: -4 }}
            key={doc.id}
            className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-5 shadow-sm hover:shadow-md transition relative flex flex-col justify-between print-card"
          >
            {/* Status indicators */}
            <div className="absolute top-4 right-4">
              <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider ${
                doc.status === "Available"
                  ? "bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400"
                  : doc.status === "In Consultation"
                  ? "bg-blue-50 dark:bg-blue-950/20 text-blue-600 dark:text-blue-400"
                  : "bg-rose-50 dark:bg-rose-950/20 text-rose-600 dark:text-rose-400"
              }`}>
                {doc.status}
              </span>
            </div>

            <div>
              {/* Doctor Header */}
              <div className="flex items-center gap-3.5 mb-4">
                <div className="w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 font-bold">
                  {doc.name.replace("Dr. ", "").charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-sm text-slate-800 dark:text-slate-100 leading-none">{doc.name}</h4>
                  <span className="text-[10px] text-blue-600 dark:text-blue-400 font-bold tracking-wider uppercase mt-1 block">
                    {doc.specialty}
                  </span>
                </div>
              </div>

              {/* Stats & performance metrics */}
              <div className="grid grid-cols-3 gap-2 py-3.5 border-y border-slate-100 dark:border-slate-800/60 mb-4 text-center">
                <div>
                  <p className="text-[9px] text-slate-400 uppercase font-bold tracking-wider">Treated</p>
                  <p className="text-sm font-bold font-display text-slate-800 dark:text-slate-100 mt-0.5">
                    {doc.patientsTreated}
                  </p>
                </div>
                <div>
                  <p className="text-[9px] text-slate-400 uppercase font-bold tracking-wider">Avg Consultation</p>
                  <p className="text-sm font-bold font-display text-slate-800 dark:text-slate-100 mt-0.5">
                    {doc.avgConsultationTime}m
                  </p>
                </div>
                <div>
                  <p className="text-[9px] text-slate-400 uppercase font-bold tracking-wider">Rating</p>
                  <p className="text-sm font-bold font-display text-slate-800 dark:text-slate-100 mt-0.5 flex items-center justify-center gap-0.5">
                    {doc.rating} <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                  </p>
                </div>
              </div>

              {/* Roster Contact details */}
              <div className="space-y-2 text-[11px] text-slate-500 dark:text-slate-400">
                <div className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-slate-400" />
                  <span className="truncate">{doc.email || "n.a@hospital.org"}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-slate-400" />
                  <span>{doc.phone || "555-0100"}</span>
                </div>
              </div>
            </div>

            {/* Quick Action footer */}
            <div className="mt-4 pt-3.5 border-t border-slate-100 dark:border-slate-800/40 flex justify-end no-print">
              <span className="text-[9px] text-slate-400 font-bold uppercase flex items-center gap-1">
                <UserCheck className="w-3 h-3 text-blue-500" /> Roster Sync Verified
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Add Doctor Profile Overlay Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 no-print">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl w-full max-w-md shadow-2xl p-6"
          >
            <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-100 dark:border-slate-800">
              <h3 className="font-display font-bold text-lg text-slate-800 dark:text-slate-100 flex items-center gap-2">
                <UserRound className="w-5 h-5 text-blue-600" />
                Add Physician Profile
              </h3>
              <button 
                onClick={() => setShowAddModal(false)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 font-bold text-sm cursor-pointer"
              >
                &times;
              </button>
            </div>

            <form onSubmit={handleRegisterDoctor} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500">Physician Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Dr. Gregory House"
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 text-slate-850 dark:text-slate-100"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500">Specialty</label>
                  <select
                    value={specialty}
                    onChange={(e) => setSpecialty(e.target.value)}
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
                  <label className="text-xs font-bold text-slate-500">Initial Status</label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value as any)}
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 text-slate-850 dark:text-slate-100"
                  >
                    <option value="Available">Available</option>
                    <option value="In Consultation">In Consultation</option>
                    <option value="On Leave">On Leave</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500">Contact Number</label>
                  <input
                    type="text"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="555-0100"
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 text-slate-850 dark:text-slate-100"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500">Email Address</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="g.house@hospital.org"
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 text-slate-850 dark:text-slate-100"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500">Consultation Time (mins)</label>
                  <input
                    type="number"
                    value={avgTime}
                    onChange={(e) => setAvgTime(e.target.value)}
                    placeholder="15"
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 text-slate-850 dark:text-slate-100"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500">Rating Scale</label>
                  <input
                    type="text"
                    value={rating}
                    onChange={(e) => setRating(e.target.value)}
                    placeholder="4.8"
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 text-slate-850 dark:text-slate-100"
                  />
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
                  Add Profile
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}

    </div>
  );
}
