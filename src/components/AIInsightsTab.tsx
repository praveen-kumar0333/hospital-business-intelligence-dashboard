import React, { useState } from "react";
import { 
  ResponsiveContainer, 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend 
} from "recharts";
import { AIInsights } from "../types";
import { BrainCircuit, Sparkles, AlertTriangle, CheckSquare, Square, RefreshCw, CheckCircle, Info } from "lucide-react";
import { motion } from "motion/react";

interface AIInsightsTabProps {
  insights: AIInsights | null;
  loading: boolean;
  onRefreshInsights: () => void;
}

export default function AIInsightsTab({ insights, loading, onRefreshInsights }: AIInsightsTabProps) {
  const [completedRecs, setCompletedRecs] = useState<Record<number, boolean>>({});

  const toggleRec = (index: number) => {
    setCompletedRecs({ ...completedRecs, [index]: !completedRecs[index] });
  };

  // Safe defaults if insights are null
  const hasInsights = !!insights;
  const isAnomaly = insights?.anomalyDetection.isAnomaly;
  const severity = insights?.anomalyDetection.severity || "low";
  const predictedLoad = insights?.predictedPatientLoad || [];
  const staffing = insights?.staffingRequirements || [];
  const recommendations = insights?.efficiencyRecommendations || [];
  const summary = insights?.executiveSummary || "Request an AI operational audit to generate predictions, check staffing constraints, and identify bottlenecks.";

  return (
    <div className="space-y-8">
      {/* Tab Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 no-print">
        <div>
          <h2 className="text-2xl font-bold font-display text-slate-800 dark:text-slate-100 flex items-center gap-2">
            <BrainCircuit className="w-6 h-6 text-blue-600 dark:text-blue-500" />
            Gemini AI-Powered Operational Insights
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Real-time forecasting, anomaly classification, and automated staffing audits driven by Gemini 2.5 Flash
          </p>
        </div>
        <button
          onClick={onRefreshInsights}
          disabled={loading}
          className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-4 py-2 text-xs font-bold rounded-xl shadow-lg shadow-indigo-500/10 disabled:opacity-50 active:scale-[0.98] transition cursor-pointer"
        >
          {loading ? (
            <>
              <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              Recalculating Models...
            </>
          ) : (
            <>
              <RefreshCw className="w-3.5 h-3.5" />
              Trigger Gemini Audit
            </>
          )}
        </button>
      </div>

      {loading ? (
        <div className="h-96 flex flex-col items-center justify-center text-center p-8 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl shadow-sm">
          <div className="relative mb-6">
            <div className="w-16 h-16 bg-blue-50 dark:bg-blue-950/20 rounded-2xl flex items-center justify-center text-blue-600 dark:text-blue-400 animate-pulse">
              <BrainCircuit className="w-8 h-8 text-blue-600 dark:text-blue-400 animate-spin" style={{ animationDuration: "12s" }} />
            </div>
            <Sparkles className="w-6 h-6 text-indigo-500 absolute -top-2 -right-2 animate-bounce" />
          </div>
          <h3 className="font-display font-bold text-base text-slate-800 dark:text-slate-100">
            Generating Intelligence Summary
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mt-1.5">
            Gemini is compiling hospital-wide bed occupancy profiles, matching emergency triage caseloads, and rendering 7-day predicted curves...
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          
          {/* Executive Summary Glow Panel */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-6 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl shadow-lg relative overflow-hidden text-white"
          >
            {/* Ambient glows */}
            <div className="absolute top-0 right-0 w-48 h-48 bg-teal-400/15 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-blue-500/10 rounded-full blur-2xl pointer-events-none" />

            <div className="flex items-start gap-4 relative">
              <div className="p-3 bg-white/10 rounded-xl">
                <Sparkles className="w-6 h-6 text-teal-300" />
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold tracking-widest text-teal-300">
                  AI Automated Executive Summary
                </span>
                <p className="font-display font-medium text-lg leading-relaxed mt-1">
                  {summary}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Anomaly Detection Status Box */}
          {hasInsights && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className={`p-5 rounded-2xl border flex gap-4 ${
                isAnomaly
                  ? severity === "high"
                    ? "bg-red-50/70 dark:bg-red-950/15 border-red-100 dark:border-red-900/30 text-red-900 dark:text-red-200"
                    : "bg-amber-50/70 dark:bg-amber-950/15 border-amber-100 dark:border-amber-900/30 text-amber-900 dark:text-amber-200"
                  : "bg-emerald-50/70 dark:bg-emerald-950/15 border-emerald-100 dark:border-emerald-900/30 text-emerald-900 dark:text-emerald-200"
              }`}
            >
              <div className="mt-1 flex-shrink-0">
                {isAnomaly ? (
                  <AlertTriangle className={`w-5 h-5 ${severity === "high" ? "text-red-600 dark:text-red-400" : "text-amber-500"}`} />
                ) : (
                  <CheckCircle className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                )}
              </div>
              <div>
                <h4 className="font-display font-bold text-sm">
                  {isAnomaly 
                    ? `Warning: Operational Anomaly Detected (Severity: ${severity.toUpperCase()})` 
                    : "Operational Status: Balanced"}
                </h4>
                <p className="text-xs leading-relaxed mt-1 opacity-90">
                  {insights.anomalyDetection.description}
                </p>
              </div>
            </motion.div>
          )}

          {/* Load Prediction Area */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Forecast graph */}
            <div className="lg:col-span-2 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-6 shadow-sm print-card">
              <h3 className="font-display font-bold text-sm text-slate-800 dark:text-slate-100 mb-4 flex items-center gap-2">
                <BrainCircuit className="w-4 h-4 text-blue-500" />
                Gemini 7-Day Patient Load Forecasting
              </h3>
              <div className="h-64">
                {predictedLoad.length === 0 ? (
                  <div className="h-full flex items-center justify-center text-slate-400 text-xs">
                    Generate an audit to plot predictions.
                  </div>
                ) : (
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={predictedLoad}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                      <XAxis dataKey="day" stroke="#94a3b8" fontSize={11} tickLine={false} />
                      <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                      <Tooltip contentStyle={{ borderRadius: "8px", fontSize: "11px" }} />
                      <Legend iconSize={10} wrapperStyle={{ fontSize: "11px" }} />
                      <Line type="monotone" dataKey="load" name="Predicted Admissions" stroke="#6366f1" strokeWidth={3} activeDot={{ r: 6 }} />
                    </LineChart>
                  </ResponsiveContainer>
                )}
              </div>
            </div>

            {/* AI efficiency recommendations */}
            <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-6 shadow-sm print-card flex flex-col justify-between">
              <div>
                <h3 className="font-display font-bold text-sm text-slate-800 dark:text-slate-100 mb-4">
                  Operational Action Items
                </h3>
                {recommendations.length === 0 ? (
                  <div className="h-40 flex items-center justify-center text-slate-400 text-xs">
                    No active recommendations generated yet.
                  </div>
                ) : (
                  <div className="space-y-3">
                    {recommendations.map((rec, idx) => (
                      <div 
                        key={idx}
                        onClick={() => toggleRec(idx)}
                        className={`p-3 rounded-xl border text-xs cursor-pointer flex gap-3 transition-colors ${
                          completedRecs[idx]
                            ? "bg-slate-50 dark:bg-slate-950 border-slate-100 dark:border-slate-900 text-slate-400 line-through decoration-slate-300 dark:decoration-slate-700"
                            : "bg-blue-50/30 dark:bg-blue-950/10 border-blue-500/10 hover:border-blue-500/25"
                        }`}
                      >
                        <div className="mt-0.5 flex-shrink-0">
                          {completedRecs[idx] ? (
                            <CheckSquare className="w-4.5 h-4.5 text-blue-600 dark:text-blue-400" />
                          ) : (
                            <Square className="w-4.5 h-4.5 text-slate-300" />
                          )}
                        </div>
                        <p className="leading-relaxed font-medium">{rec}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="mt-6 pt-3.5 border-t border-slate-100 dark:border-slate-800/40 text-[10px] text-slate-400 flex items-center gap-1">
                <Info className="w-3.5 h-3.5 text-blue-500" /> Recommendations are context-aware & non-binding
              </div>
            </div>

          </div>

          {/* Roster Optimization Staffing Table */}
          {hasInsights && (
            <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl shadow-sm p-6 print-card">
              <h3 className="font-display font-bold text-sm text-slate-800 dark:text-slate-100 mb-4">
                Staffing Alignment & Optimization Matrix
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-slate-100 dark:border-slate-800 text-slate-400 dark:text-slate-500 uppercase tracking-wider font-bold text-[10px]">
                      <th className="py-3 px-3">Department Name</th>
                      <th className="py-3 px-3">Current Staffing</th>
                      <th className="py-3 px-3">Recommended Staffing</th>
                      <th className="py-3 px-3">Discrepancy</th>
                      <th className="py-3 px-3">Model Analysis Reason</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800/40 text-slate-700 dark:text-slate-300">
                    {staffing.map((item, idx) => {
                      const discrepancy = item.recommended - item.current;
                      return (
                        <tr key={idx} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/10 transition-colors">
                          <td className="py-3 px-3 font-semibold text-slate-800 dark:text-slate-200">{item.department}</td>
                          <td className="py-3 px-3 font-mono font-bold text-slate-600 dark:text-slate-400">{item.current} Officers</td>
                          <td className="py-3 px-3 font-mono font-bold text-slate-800 dark:text-slate-100">{item.recommended} Officers</td>
                          <td className="py-3 px-3">
                            {discrepancy > 0 ? (
                              <span className="px-2 py-0.5 rounded-md bg-rose-50 dark:bg-rose-950/20 text-rose-600 dark:text-rose-400 font-bold font-mono">
                                +{discrepancy} Understaffed
                              </span>
                            ) : discrepancy < 0 ? (
                              <span className="px-2 py-0.5 rounded-md bg-amber-50 dark:bg-amber-950/20 text-amber-600 dark:text-amber-400 font-bold font-mono">
                                {discrepancy} Overstaffed
                              </span>
                            ) : (
                              <span className="px-2 py-0.5 rounded-md bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 font-bold font-mono">
                                Optimal
                              </span>
                            )}
                          </td>
                          <td className="py-3 px-3 text-slate-500 dark:text-slate-400 max-w-sm">{item.reason}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

        </div>
      )}

    </div>
  );
}
