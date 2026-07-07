import React, { useState } from "react";
import { ShieldAlert, Truck, Users, Activity, Clock, Heart, UsersRound, HelpCircle, Bell, Volume2, ShieldCheck, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface EmergencyMonitoringTabProps {
  patients: any[];
  doctors: any[];
  onTriggerGlobalAlert: (alertText: string, alertType: string) => void;
}

export default function EmergencyMonitoringTab({
  patients,
  doctors,
  onTriggerGlobalAlert
}: EmergencyMonitoringTabProps) {
  const [activeAlarms, setActiveAlarms] = useState<string[]>([]);
  const [ambulances, setAmbulances] = useState([
    { id: "AMB-201", status: "En Route", location: "Hwy 101 MM 42", eta: "4 mins", condition: "Multiple Trauma" },
    { id: "AMB-108", status: "On Scene", location: "8th & Pine Residences", eta: "12 mins", condition: "Suspected Stroke" },
    { id: "AMB-304", status: "Hospital Inbound", location: "Metro Mall Plaza", eta: "2 mins", condition: "Cardiac Arrest" },
    { id: "AMB-094", status: "Awaiting Dispatch", location: "Substation 3", eta: "N/A", condition: "None" }
  ]);

  const [triageBayState, setTriageBayState] = useState([
    { id: "BAY-01", occupied: true, condition: "Acute Myocardial Infarction", clinician: "Dr. Elena Rostova" },
    { id: "BAY-02", occupied: true, condition: "Severe Respiratory Distress", clinician: "Dr. Samuel Lee" },
    { id: "BAY-03", occupied: false, condition: "None", clinician: "None" },
    { id: "BAY-04", occupied: true, condition: "Subdural Hematoma", clinician: "Dr. Elena Rostova" },
    { id: "BAY-05", occupied: false, condition: "None", clinician: "None" },
    { id: "BAY-06", occupied: false, condition: "None", clinician: "None" }
  ]);

  // Extract real emergency patients from the clinical registry
  const liveEmergencyPatients = patients
    .filter(p => p.department === "Emergency Medicine" || p.condition.toLowerCase().includes("acute") || p.condition.toLowerCase().includes("stroke") || p.condition.toLowerCase().includes("infarction"))
    .slice(0, 8);

  const toggleAlarm = (codeName: string, text: string, type: string) => {
    if (activeAlarms.includes(codeName)) {
      setActiveAlarms(prev => prev.filter(a => a !== codeName));
      onTriggerGlobalAlert(`Resolved: Administrative ${codeName} alarm cleared.`, "info");
    } else {
      setActiveAlarms(prev => [...prev, codeName]);
      onTriggerGlobalAlert(`CRITICAL ALERT: Administrative ${codeName} is active: ${text}`, type);
    }
  };

  const dispatchAmbulance = (id: string) => {
    setAmbulances(prev => prev.map(amb => {
      if (amb.id === id) {
        return {
          ...amb,
          status: "En Route",
          location: "Regional Dispatch",
          eta: "9 mins",
          condition: "Heat Exhaustion Outbreak"
        };
      }
      return amb;
    }));
    onTriggerGlobalAlert(`DISPATCHED: Ambulance ${id} mobilized to downtown center.`, "info");
  };

  const releaseBay = (id: string) => {
    setTriageBayState(prev => prev.map(bay => {
      if (bay.id === id) {
        return {
          ...bay,
          occupied: !bay.occupied,
          condition: !bay.occupied ? "Acute Appendicitis" : "None",
          clinician: !bay.occupied ? "Dr. Samuel Lee" : "None"
        };
      }
      return bay;
    }));
  };

  return (
    <div className="space-y-6">
      
      {/* Title & Stats */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black font-display text-slate-900 dark:text-white tracking-tight flex items-center gap-2.5">
            <span className="p-2 bg-rose-50 dark:bg-rose-950/40 text-rose-600 rounded-xl inline-flex">
              <Activity className="w-5.5 h-5.5 animate-pulse" />
            </span>
            Live Emergency Room Dispatch Monitor
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Real-time ambulance telemetry, trauma bay assignments, and critical alarm triggers.
          </p>
        </div>

        {/* Global Alarm Activation Panel */}
        <div className="flex flex-wrap items-center gap-2 bg-white dark:bg-slate-900 p-2.5 border border-slate-200/50 dark:border-slate-800/50 rounded-2xl shadow-xs">
          <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 dark:text-slate-500 px-2 flex items-center gap-1">
            <Volume2 className="w-3.5 h-3.5 animate-bounce" />
            Alarm Controllers:
          </span>
          <button
            onClick={() => toggleAlarm("CODE BLUE TRAUMA", "Ambulance trauma caseload surge incoming on Bay 1-4", "emergency")}
            className={`px-3 py-1.5 text-[10px] font-black uppercase rounded-lg border transition active:scale-95 cursor-pointer ${
              activeAlarms.includes("CODE BLUE TRAUMA")
                ? "bg-rose-650 border-rose-600 text-white animate-pulse"
                : "bg-slate-50 dark:bg-slate-950 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:bg-rose-500/10 hover:text-rose-600 hover:border-rose-500/25"
            }`}
          >
            Code Blue
          </button>
          <button
            onClick={() => toggleAlarm("PEDIATRIC SURGE", "Child Asthma outpatient load exceeding standard ratio limits", "load")}
            className={`px-3 py-1.5 text-[10px] font-black uppercase rounded-lg border transition active:scale-95 cursor-pointer ${
              activeAlarms.includes("PEDIATRIC SURGE")
                ? "bg-amber-600 border-amber-500 text-white animate-pulse"
                : "bg-slate-50 dark:bg-slate-950 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:bg-amber-500/10 hover:text-amber-600 hover:border-amber-500/25"
            }`}
          >
            Peds Surge
          </button>
          <button
            onClick={() => toggleAlarm("BED CAPACITY ALARM", "ICU and Critical care beds remaining under critical threshold", "bed")}
            className={`px-3 py-1.5 text-[10px] font-black uppercase rounded-lg border transition active:scale-95 cursor-pointer ${
              activeAlarms.includes("BED CAPACITY ALARM")
                ? "bg-purple-650 border-purple-600 text-white animate-pulse"
                : "bg-slate-50 dark:bg-slate-950 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:bg-purple-500/10 hover:text-purple-600 hover:border-purple-500/25"
            }`}
          >
            ICU Alert
          </button>
        </div>
      </div>

      {/* Emergency Active Banner (if any alarm active) */}
      <AnimatePresence>
        {activeAlarms.length > 0 && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="bg-rose-600 text-white rounded-2xl p-4 flex items-center justify-between gap-4 shadow-lg shadow-rose-500/10 overflow-hidden"
          >
            <div className="flex items-center gap-3">
              <ShieldAlert className="w-6 h-6 animate-ping flex-shrink-0" />
              <div>
                <p className="text-xs font-black uppercase tracking-widest font-mono">WARNING: INTERNAL SYSTEM SIREN IS ACTIVE</p>
                <p className="text-xs font-medium opacity-90 mt-0.5">
                  Currently executing operational triage rules for: <span className="underline font-bold">{activeAlarms.join(", ")}</span>. Outpatient admissions restricted.
                </p>
              </div>
            </div>
            <button
              onClick={() => {
                setActiveAlarms([]);
                onTriggerGlobalAlert("Administrative warning sirens cleared.", "info");
              }}
              className="px-3 py-1 bg-white/20 hover:bg-white/30 rounded-lg text-[10px] font-bold uppercase transition"
            >
              All Clear
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Grid: Trauma Bays & Ambulances */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Trauma Bays Monitor */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 rounded-2xl shadow-xs p-5 lg:col-span-7">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-850">
            <div>
              <h3 className="font-display font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
                Trauma Critical Bay Grid
              </h3>
              <p className="text-[11px] text-slate-400">Bay occupancy and supervising clinician records.</p>
            </div>
            <span className="text-[10px] bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 px-2.5 py-1 rounded-lg font-mono font-bold text-slate-600 dark:text-slate-400">
              OCCUPIED: {triageBayState.filter(b => b.occupied).length} / {triageBayState.length}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-5">
            {triageBayState.map((bay) => (
              <div 
                key={bay.id}
                className={`p-4 rounded-xl border transition ${
                  bay.occupied 
                    ? "bg-rose-500/5 border-rose-500/20 dark:border-rose-500/10" 
                    : "bg-slate-50/50 dark:bg-slate-950/20 border-slate-200/40 dark:border-slate-850"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className={`text-[10px] font-mono font-extrabold px-2 py-0.5 rounded ${
                    bay.occupied 
                      ? "bg-rose-500/15 text-rose-600" 
                      : "bg-emerald-500/15 text-emerald-600"
                  }`}>
                    {bay.id}
                  </span>
                  
                  <button 
                    onClick={() => releaseBay(bay.id)}
                    className="text-[9px] font-bold text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 uppercase"
                  >
                    {bay.occupied ? "Clear Bay" : "Force Admit"}
                  </button>
                </div>

                <div className="mt-3.5 space-y-1.5">
                  <p className="text-xs font-bold text-slate-800 dark:text-slate-200">
                    {bay.occupied ? bay.condition : "Vacant - Ready"}
                  </p>
                  <p className="text-[10px] text-slate-400 flex items-center gap-1">
                    <Users className="w-3 h-3" />
                    Clinician: <span className="font-semibold text-slate-600 dark:text-slate-300">{bay.clinician}</span>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Ambulance Dispatch Center */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 rounded-2xl shadow-xs p-5 lg:col-span-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-850">
              <div>
                <h3 className="font-display font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
                  <Truck className="w-4.5 h-4.5 text-blue-500" />
                  Active Ambulance Fleet
                </h3>
                <p className="text-[11px] text-slate-400">Mobile telemetry and patient condition indicators.</p>
              </div>
            </div>

            <div className="space-y-3.5 pt-5">
              {ambulances.map((amb) => (
                <div 
                  key={amb.id}
                  className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-950/40 border border-slate-100 dark:border-slate-900 rounded-xl"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono font-black text-slate-700 dark:text-slate-300">{amb.id}</span>
                      <span className={`text-[9px] font-bold uppercase px-1.5 py-0.5 rounded-md ${
                        amb.status === "Hospital Inbound" ? "bg-amber-100 dark:bg-amber-950/60 text-amber-600" :
                        amb.status === "On Scene" ? "bg-purple-100 dark:bg-purple-950/60 text-purple-600" :
                        amb.status === "En Route" ? "bg-blue-100 dark:bg-blue-950/60 text-blue-600" :
                        "bg-slate-100 dark:bg-slate-850 text-slate-500"
                      }`}>
                        {amb.status}
                      </span>
                    </div>
                    <p className="text-[10px] text-slate-400">Loc: <span className="text-slate-600 dark:text-slate-300 font-semibold">{amb.location}</span></p>
                    {amb.condition !== "None" && (
                      <p className="text-[9px] font-bold text-rose-550 flex items-center gap-1">
                        <Heart className="w-2.5 h-2.5 text-rose-500" />
                        {amb.condition}
                      </p>
                    )}
                  </div>

                  <div className="text-right">
                    <p className="text-[9px] text-slate-400 font-bold uppercase">ETA</p>
                    <p className="text-xs font-mono font-black text-slate-800 dark:text-slate-200">{amb.eta}</p>
                    {amb.status === "Awaiting Dispatch" && (
                      <button
                        onClick={() => dispatchAmbulance(amb.id)}
                        className="mt-1 px-2 py-0.5 bg-blue-650 hover:bg-blue-700 text-white rounded text-[8px] font-black uppercase transition active:scale-95 cursor-pointer"
                      >
                        Dispatch
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-5 p-3 bg-blue-50/50 dark:bg-blue-950/10 border border-blue-100/50 dark:border-blue-950 rounded-xl text-[10px] text-slate-500 dark:text-slate-400 leading-relaxed">
            🚑 <strong>Operational Note</strong>: Incoming trauma patient admissions utilize the automatic queueing scheduler to reserve pre-arranged critical bays before ETA strikes 0.
          </div>
        </div>

      </div>

      {/* Emergency Department Registry Queue */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 rounded-2xl shadow-xs p-5">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-850 gap-4">
          <div>
            <h3 className="font-display font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
              <UsersRound className="w-4.5 h-4.5 text-rose-500" />
              Live Emergency Triage Queue
            </h3>
            <p className="text-[11px] text-slate-400">Current active emergency department patients and telemetry.</p>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-ping" />
            <span className="text-[10px] font-bold text-rose-500 uppercase tracking-widest">Live Sync Enabled</span>
          </div>
        </div>

        <div className="overflow-x-auto pt-4">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-800 text-slate-400 dark:text-slate-500 font-bold">
                <th className="py-2.5 font-semibold">Patient Name</th>
                <th className="py-2.5 font-semibold">Age / Gender</th>
                <th className="py-2.5 font-semibold">Critical Condition</th>
                <th className="py-2.5 font-semibold">Triage Status</th>
                <th className="py-2.5 font-semibold">Bed Assignment</th>
                <th className="py-2.5 font-semibold">Admission Time</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {liveEmergencyPatients.map((patient, index) => {
                const isCritical = index % 3 === 0;
                return (
                  <tr key={patient.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-950/20 transition-colors">
                    <td className="py-3 font-bold text-slate-800 dark:text-slate-100">{patient.name}</td>
                    <td className="py-3 text-slate-500 dark:text-slate-400">{patient.age} y/o ({patient.gender})</td>
                    <td className="py-3">
                      <span className="text-slate-700 dark:text-slate-300 font-medium">{patient.condition}</span>
                    </td>
                    <td className="py-3">
                      <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md font-bold text-[9px] uppercase ${
                        isCritical 
                          ? "bg-rose-100 dark:bg-rose-950/40 text-rose-600" 
                          : "bg-amber-100 dark:bg-amber-950/40 text-amber-600"
                      }`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${isCritical ? "bg-rose-500" : "bg-amber-500"}`} />
                        {isCritical ? "Red (Critical)" : "Orange (Serious)"}
                      </span>
                    </td>
                    <td className="py-3 font-mono font-bold text-slate-600 dark:text-slate-400">
                      {patient.bedNumber || "Pending Clearance"}
                    </td>
                    <td className="py-3 text-slate-500 dark:text-slate-400">{patient.admissionDate}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
