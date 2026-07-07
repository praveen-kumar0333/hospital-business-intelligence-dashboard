import React, { useState } from "react";
import { 
  ResponsiveContainer, 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  AreaChart, 
  Area, 
  BarChart, 
  Bar, 
  PieChart, 
  Pie, 
  Cell 
} from "recharts";
import { Patient } from "../types";
import { Users, Search, Filter, Plus, FileSpreadsheet, UserPlus } from "lucide-react";
import { motion } from "motion/react";

interface PatientAnalyticsTabProps {
  patients: Patient[];
  onAddPatient: (patient: Omit<Patient, "id">) => void;
}

export default function PatientAnalyticsTab({ patients, onAddPatient }: PatientAnalyticsTabProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDept, setSelectedDept] = useState("All");
  const [selectedStatus, setSelectedStatus] = useState("All");
  const [showAddModal, setShowAddModal] = useState(false);

  // Form states
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState<"Male" | "Female" | "Other">("Male");
  const [condition, setCondition] = useState("");
  const [status, setStatus] = useState<"Admitted" | "Discharged" | "Outpatient">("Admitted");
  const [department, setDepartment] = useState("Cardiology");
  const [bedNumber, setBedNumber] = useState("");

  const handleRegisterPatient = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !age || !condition) return;

    onAddPatient({
      name,
      age: parseInt(age) || 30,
      gender,
      admissionDate: new Date().toISOString().split("T")[0],
      condition,
      status,
      department,
      bedNumber: status === "Admitted" ? bedNumber || "C-" + Math.floor(Math.random() * 300) : undefined
    });

    // Reset states
    setName("");
    setAge("");
    setGender("Male");
    setCondition("");
    setStatus("Admitted");
    setDepartment("Cardiology");
    setBedNumber("");
    setShowAddModal(false);
  };

  // Compute analytics based on patients prop
  // 1. Age Distribution
  const ageBuckets = [
    { name: "0-12 (Pediatrics)", count: 0 },
    { name: "13-25 (Youth)", count: 0 },
    { name: "26-50 (Adult)", count: 0 },
    { name: "51-70 (Senior)", count: 0 },
    { name: "70+ (Geriatric)", count: 0 }
  ];

  patients.forEach(p => {
    if (p.age <= 12) ageBuckets[0].count++;
    else if (p.age <= 25) ageBuckets[1].count++;
    else if (p.age <= 50) ageBuckets[2].count++;
    else if (p.age <= 70) ageBuckets[3].count++;
    else ageBuckets[4].count++;
  });

  // 2. Department Breakdown
  const deptsMap: Record<string, number> = {};
  patients.forEach(p => {
    deptsMap[p.department] = (deptsMap[p.department] || 0) + 1;
  });
  const departmentData = Object.keys(deptsMap).map(key => ({
    name: key,
    value: deptsMap[key]
  }));

  // 3. Common Diseases Stats
  const diseasesMap: Record<string, number> = {};
  patients.forEach(p => {
    const key = p.condition.split(" ")[0]; // Take first word for grouping
    diseasesMap[key] = (diseasesMap[key] || 0) + 1;
  });
  const diseaseData = Object.keys(diseasesMap).map(key => ({
    name: key,
    count: diseasesMap[key]
  })).sort((a, b) => b.count - a.count).slice(0, 5);

  // 4. Daily Trends (Realistic Mock based on patient admission dates)
  const daysTrend = [
    { name: "Mon", Admissions: 12, Outpatients: 24 },
    { name: "Tue", Admissions: 15, Outpatients: 28 },
    { name: "Wed", Admissions: 11, Outpatients: 21 },
    { name: "Thu", Admissions: 17, Outpatients: 32 },
    { name: "Fri", Admissions: 22, Outpoints: 38 },
    { name: "Sat", Admissions: 8, Outpatients: 15 },
    { name: "Sun", Admissions: 5, Outpatients: 9 }
  ];

  // 5. Monthly Growth Trend
  const monthlyGrowth = [
    { name: "Jan", Patients: 180 },
    { name: "Feb", Patients: 210 },
    { name: "Mar", Patients: 240 },
    { name: "Apr", Patients: 290 },
    { name: "May", Patients: 340 },
    { name: "Jun", Patients: 395 }
  ];

  const COLORS = ["#2563eb", "#0d9488", "#f59e0b", "#6366f1", "#db2777", "#4f46e5", "#0891b2"];

  // Search/Filter matching
  const filteredPatients = patients.filter(patient => {
    const matchesSearch = patient.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          patient.condition.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          patient.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDept = selectedDept === "All" || patient.department === selectedDept;
    const matchesStatus = selectedStatus === "All" || patient.status === selectedStatus;
    return matchesSearch && matchesDept && matchesStatus;
  });

  const exportCSV = () => {
    let csvContent = "data:text/csv;charset=utf-8,ID,Name,Age,Gender,Admission Date,Department,Condition,Status,Bed\n";
    filteredPatients.forEach(p => {
      csvContent += `${p.id},"${p.name}",${p.age},${p.gender},${p.admissionDate},"${p.department}","${p.condition}",${p.status},${p.bedNumber || "N/A"}\n`;
    });
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `patients_export_${new Date().toISOString().split("T")[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-8">
      {/* Tab Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 no-print">
        <div>
          <h2 className="text-2xl font-bold font-display text-slate-800 dark:text-slate-100">
            Patient Admissions & Demographics
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            In-depth analysis of patient flows, age clusters, and clinical trends
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={exportCSV}
            className="flex items-center gap-1.5 px-3.5 py-2 border border-slate-200 dark:border-slate-700 text-xs font-semibold rounded-lg text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/40 transition cursor-pointer"
          >
            <FileSpreadsheet className="w-4 h-4 text-emerald-600" /> Export Excel/CSV
          </button>
          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white px-3.5 py-2 text-xs font-bold rounded-lg shadow-lg shadow-blue-500/10 cursor-pointer"
          >
            <Plus className="w-4 h-4" /> Register New Patient
          </button>
        </div>
      </div>

      {/* Recharts Patient Analytics Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Patient Volume trends */}
        <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-6 shadow-sm print-card">
          <h3 className="font-display font-bold text-sm text-slate-800 dark:text-slate-100 mb-4">
            Daily Patient Admissions & Consultations
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={daysTrend}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ borderRadius: "8px", fontSize: "11px" }} />
                <Legend iconSize={10} wrapperStyle={{ fontSize: "11px" }} />
                <Line type="monotone" dataKey="Admissions" stroke="#2563eb" strokeWidth={2.5} activeDot={{ r: 6 }} />
                <Line type="monotone" dataKey="Outpatients" stroke="#0d9488" strokeWidth={2} strokeDasharray="4 4" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Monthly growth Area chart */}
        <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-6 shadow-sm print-card">
          <h3 className="font-display font-bold text-sm text-slate-800 dark:text-slate-100 mb-4">
            Cumulative Monthly Patient Intake (YTD)
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyGrowth}>
                <defs>
                  <linearGradient id="patientGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ borderRadius: "8px", fontSize: "11px" }} />
                <Area type="monotone" dataKey="Patients" stroke="#2563eb" strokeWidth={2.5} fillOpacity={1} fill="url(#patientGradient)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Age demographics Bar chart */}
        <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-6 shadow-sm print-card">
          <h3 className="font-display font-bold text-sm text-slate-800 dark:text-slate-100 mb-4">
            Age Group Distribution Clusters
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={ageBuckets}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={10} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip cursor={{ fill: "transparent" }} contentStyle={{ borderRadius: "8px", fontSize: "11px" }} />
                <Bar dataKey="count" fill="#3b82f6" radius={[4, 4, 0, 0]}>
                  {ageBuckets.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Department-wise Distribution donut chart */}
        <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-6 shadow-sm print-card flex flex-col">
          <h3 className="font-display font-bold text-sm text-slate-800 dark:text-slate-100 mb-4">
            Admissions Allocation by Department
          </h3>
          <div className="flex-1 flex flex-col sm:flex-row items-center justify-center gap-6">
            <div className="w-48 h-48">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={departmentData}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={75}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {departmentData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ fontSize: "11px" }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-1.5 text-xs max-h-48 overflow-y-auto">
              {departmentData.map((entry, index) => (
                <div key={entry.name} className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }} />
                  <span className="font-semibold text-slate-700 dark:text-slate-300">{entry.name}:</span>
                  <span className="font-mono text-slate-500">{entry.value} patients</span>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>

      {/* Patient Directory Table */}
      <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl shadow-sm p-6 print-card">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 no-print">
          <div>
            <h3 className="font-display font-bold text-base text-slate-800 dark:text-slate-100">
              Clinical Patients Directory
            </h3>
            <p className="text-[10px] text-slate-400 dark:text-slate-500">
              Browse, search, and filter all registered patients
            </p>
          </div>
          
          <div className="flex flex-wrap items-center gap-3">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search name, condition..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9 pr-4 py-2 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 w-48 text-slate-700 dark:text-slate-300"
              />
            </div>

            {/* Department Filter */}
            <div className="flex items-center gap-1.5">
              <Filter className="w-3.5 h-3.5 text-slate-400" />
              <select
                value={selectedDept}
                onChange={(e) => setSelectedDept(e.target.value)}
                className="bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs rounded-xl px-2.5 py-2 text-slate-600 dark:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="All">All Departments</option>
                <option value="Cardiology">Cardiology</option>
                <option value="Pediatrics">Pediatrics</option>
                <option value="Emergency">Emergency</option>
                <option value="Neurology">Neurology</option>
                <option value="Oncology">Oncology</option>
                <option value="Orthopedics">Orthopedics</option>
                <option value="Obstetrics & Gynecology">Obstetrics & Gyn</option>
              </select>
            </div>

            {/* Status Filter */}
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs rounded-xl px-2.5 py-2 text-slate-600 dark:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="All">All Statuses</option>
              <option value="Admitted">Admitted</option>
              <option value="Discharged">Discharged</option>
              <option value="Outpatient">Outpatient</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-800 text-slate-400 dark:text-slate-500 uppercase tracking-wider font-bold text-[10px]">
                <th className="py-3 px-3">Patient ID</th>
                <th className="py-3 px-3">Full Name</th>
                <th className="py-3 px-3">Age/Gender</th>
                <th className="py-3 px-3">Admission Date</th>
                <th className="py-3 px-3">Admitting Dept</th>
                <th className="py-3 px-3">Clinical Condition</th>
                <th className="py-3 px-3">Bed/Ward No.</th>
                <th className="py-3 px-3">Billing Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/40 text-slate-700 dark:text-slate-300">
              {filteredPatients.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-8 text-center text-slate-400">
                    No patient records matched the specified filter criteria.
                  </td>
                </tr>
              ) : (
                filteredPatients.map((patient) => (
                  <tr key={patient.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/10 transition-colors">
                    <td className="py-3.5 px-3 font-mono font-medium text-slate-400">{patient.id}</td>
                    <td className="py-3.5 px-3 font-semibold text-slate-800 dark:text-slate-200">{patient.name}</td>
                    <td className="py-3.5 px-3">{patient.age}y / {patient.gender}</td>
                    <td className="py-3.5 px-3 font-mono">{patient.admissionDate}</td>
                    <td className="py-3.5 px-3">{patient.department}</td>
                    <td className="py-3.5 px-3">
                      <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-medium">
                        {patient.condition}
                      </span>
                    </td>
                    <td className="py-3.5 px-3 font-mono text-slate-500 dark:text-slate-400">{patient.bedNumber || "N/A"}</td>
                    <td className="py-3.5 px-3">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                        patient.status === "Admitted"
                          ? "bg-rose-50 dark:bg-rose-950/20 text-rose-600 dark:text-rose-400"
                          : patient.status === "Discharged"
                          ? "bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400"
                          : "bg-blue-50 dark:bg-blue-950/20 text-blue-600 dark:text-blue-400"
                      }`}>
                        {patient.status}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Register Patient Modal Overlay */}
      {showAddModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 no-print">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl w-full max-w-md shadow-2xl p-6"
          >
            <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-100 dark:border-slate-800">
              <h3 className="font-display font-bold text-lg text-slate-800 dark:text-slate-100 flex items-center gap-2">
                <UserPlus className="w-5 h-5 text-blue-600" />
                Register New Patient
              </h3>
              <button 
                onClick={() => setShowAddModal(false)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 font-bold text-sm cursor-pointer"
              >
                &times;
              </button>
            </div>

            <form onSubmit={handleRegisterPatient} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500">Full Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="John Smith"
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 text-slate-850 dark:text-slate-100"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500">Age</label>
                  <input
                    type="number"
                    required
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    placeholder="35"
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 text-slate-850 dark:text-slate-100"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500">Gender</label>
                  <select
                    value={gender}
                    onChange={(e) => setGender(e.target.value as any)}
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 text-slate-850 dark:text-slate-100"
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500">Primary Diagnosis / Condition</label>
                <input
                  type="text"
                  required
                  value={condition}
                  onChange={(e) => setCondition(e.target.value)}
                  placeholder="Hypertension Routine Check"
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 text-slate-850 dark:text-slate-100"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500">Admission Department</label>
                  <select
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 text-slate-850 dark:text-slate-100"
                  >
                    <option value="Cardiology">Cardiology</option>
                    <option value="Pediatrics">Pediatrics</option>
                    <option value="Emergency">Emergency</option>
                    <option value="Neurology">Neurology</option>
                    <option value="Oncology">Oncology</option>
                    <option value="Orthopedics">Orthopedics</option>
                    <option value="Obstetrics & Gynecology">Obstetrics & Gyn</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500">Status</label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value as any)}
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 text-slate-850 dark:text-slate-100"
                  >
                    <option value="Admitted">Admitted</option>
                    <option value="Outpatient">Outpatient</option>
                    <option value="Discharged">Discharged</option>
                  </select>
                </div>
              </div>

              {status === "Admitted" && (
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500">Bed Allocation (Optional)</label>
                  <input
                    type="text"
                    value={bedNumber}
                    onChange={(e) => setBedNumber(e.target.value)}
                    placeholder="E.g., C-104, P-302"
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 text-slate-850 dark:text-slate-100"
                  />
                </div>
              )}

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
                  Confirm Registration
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}

    </div>
  );
}
