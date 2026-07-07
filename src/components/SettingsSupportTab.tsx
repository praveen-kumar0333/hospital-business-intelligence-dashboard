import React, { useState } from "react";
import { User, Shield, HelpCircle, HeartHandshake, Check, Info, Save, MessageSquare, Star, Database, HardDrive, RefreshCw } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface SettingsSupportTabProps {
  onTriggerGlobalAlert: (text: string, type: string) => void;
  userEmail: string;
}

export default function SettingsSupportTab({
  onTriggerGlobalAlert,
  userEmail
}: SettingsSupportTabProps) {
  // Hospital Profile Form State
  const [hospitalProfile, setHospitalProfile] = useState({
    name: "CareInsight Metropolitan Hospital",
    cmo: "Dr. Sarah Jenkins, MD",
    region: "Southeastern Sector Alpha",
    contactEmail: "director@careinsight-metropolitan.org"
  });

  // Diagnostic switches state
  const [diagnostics, setDiagnostics] = useState({
    autoAi: true,
    cloudSync: true,
    localCache: false,
    traumaSiren: true
  });

  // Administrative Feedback State
  const [feedback, setFeedback] = useState({
    category: "Dashboard Visuals",
    text: "",
    rating: 5
  });
  const [feedbackSuccess, setFeedbackSuccess] = useState(false);

  // Help Accordion State
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault();
    onTriggerGlobalAlert(`Hospital administrative profile updated: ${hospitalProfile.name}`, "info");
  };

  const handleFeedbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!feedback.text.trim()) return;
    setFeedbackSuccess(true);
    onTriggerGlobalAlert("Administrative feedback submitted to the clinical dev team.", "info");
    setTimeout(() => {
      setFeedback({ category: "Dashboard Visuals", text: "", rating: 5 });
      setFeedbackSuccess(false);
    }, 4000);
  };

  const toggleDiagnostic = (key: keyof typeof diagnostics) => {
    setDiagnostics(prev => {
      const next = { ...prev, [key]: !prev[key] };
      onTriggerGlobalAlert(`Toggled diagnostic setting: ${String(key).toUpperCase()} is now ${next[key] ? "ENABLED" : "DISABLED"}.`, "info");
      return next;
    });
  };

  const faqs = [
    {
      q: "How is the Patient Load prediction model calculated?",
      a: "Our AI model uses autoregressive seasonal clinical trend equations. By tracking historical outpatient consultations, weather conditions, and weekend trauma surges, Gemini predicts load indexes with 94.2% historical accuracy."
    },
    {
      q: "What defines an Anomaly Alert in the notifications hub?",
      a: "An alert is triggered whenever bed occupancy exceeds 85%, or daily emergency admissions exceed historical standard deviations by +2.5. Revenue drops below minimum clinic run-rates will also log financial milestones."
    },
    {
      q: "How can I export or audit hospital performance?",
      a: "Go to the Overview Tab. You will find one-click action buttons in the top right: Download PDF Performance Report, Export Excel Medical Registry, and Print Dashboard. The reports automatically query the active filtered state."
    },
    {
      q: "Can I manage or add custom doctor clinical rosters?",
      a: "Yes. Navigate to the Doctor Analytics tab, where administrators can add new specialists, modify phone entries, and monitor current consultant schedules."
    }
  ];

  return (
    <div className="space-y-6">
      
      {/* Page Title */}
      <div>
        <h2 className="text-2xl font-black font-display text-slate-900 dark:text-white tracking-tight flex items-center gap-2.5">
          <span className="p-2 bg-blue-50 dark:bg-blue-950/40 text-blue-600 rounded-xl inline-flex">
            <Shield className="w-5.5 h-5.5" />
          </span>
          System Settings & Help Center
        </h2>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
          Configure hospital node metadata, inspect clinical FAQ matrices, and provide engineering logs.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Profile & Diagnostics */}
        <div className="space-y-6 lg:col-span-7">
          
          {/* Profile Form */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 rounded-2xl shadow-xs p-5">
            <h3 className="font-display font-bold text-base text-slate-900 dark:text-white flex items-center gap-2 pb-4 border-b border-slate-100 dark:border-slate-850 mb-5">
              <User className="w-4.5 h-4.5 text-blue-500" />
              Hospital Registry Profile
            </h3>

            <form onSubmit={handleProfileSave} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase text-slate-400">Hospital Institution</label>
                  <input 
                    type="text" 
                    value={hospitalProfile.name}
                    onChange={e => setHospitalProfile({...hospitalProfile, name: e.target.value})}
                    className="w-full px-3.5 py-2 text-xs bg-slate-50 dark:bg-slate-950/45 border border-slate-200 dark:border-slate-800 rounded-xl focus:border-blue-500 focus:outline-none dark:text-slate-250 font-medium"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase text-slate-400">Chief Medical Officer (CMO)</label>
                  <input 
                    type="text" 
                    value={hospitalProfile.cmo}
                    onChange={e => setHospitalProfile({...hospitalProfile, cmo: e.target.value})}
                    className="w-full px-3.5 py-2 text-xs bg-slate-50 dark:bg-slate-950/45 border border-slate-200 dark:border-slate-800 rounded-xl focus:border-blue-500 focus:outline-none dark:text-slate-250 font-medium"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase text-slate-400">Sector Region</label>
                  <input 
                    type="text" 
                    value={hospitalProfile.region}
                    onChange={e => setHospitalProfile({...hospitalProfile, region: e.target.value})}
                    className="w-full px-3.5 py-2 text-xs bg-slate-50 dark:bg-slate-950/45 border border-slate-200 dark:border-slate-800 rounded-xl focus:border-blue-500 focus:outline-none dark:text-slate-250 font-medium"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase text-slate-400">Secure Dispatch Email</label>
                  <input 
                    type="email" 
                    value={hospitalProfile.contactEmail}
                    onChange={e => setHospitalProfile({...hospitalProfile, contactEmail: e.target.value})}
                    className="w-full px-3.5 py-2 text-xs bg-slate-50 dark:bg-slate-950/45 border border-slate-200 dark:border-slate-800 rounded-xl focus:border-blue-500 focus:outline-none dark:text-slate-250 font-medium"
                  />
                </div>
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 bg-blue-650 hover:bg-blue-700 text-white text-xs font-bold px-4 py-2 rounded-xl transition shadow-md hover:shadow-blue-500/10 cursor-pointer"
                >
                  <Save className="w-4 h-4" />
                  Save Node Configuration
                </button>
              </div>
            </form>
          </div>

          {/* Diagnostic switches */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 rounded-2xl shadow-xs p-5">
            <h3 className="font-display font-bold text-base text-slate-900 dark:text-white flex items-center gap-2 pb-4 border-b border-slate-100 dark:border-slate-850 mb-5">
              <Database className="w-4.5 h-4.5 text-blue-500" />
              Platform Diagnostics & Switches
            </h3>

            <div className="space-y-4">
              
              {/* Toggle 1 */}
              <div className="flex items-center justify-between p-3.5 bg-slate-50 dark:bg-slate-950/20 rounded-xl border border-slate-100/60 dark:border-slate-900">
                <div className="space-y-0.5">
                  <p className="text-xs font-bold text-slate-800 dark:text-slate-200">Continuous AI Retraining Loop</p>
                  <p className="text-[10px] text-slate-400">Optimize Gemini prognosis schemas every 4 hours.</p>
                </div>
                <button 
                  onClick={() => toggleDiagnostic("autoAi")}
                  className={`w-10 h-6 rounded-full p-1 transition-colors duration-250 ${diagnostics.autoAi ? "bg-blue-600" : "bg-slate-250 dark:bg-slate-800"}`}
                >
                  <div className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform duration-250 ${diagnostics.autoAi ? "translate-x-4" : "translate-x-0"}`} />
                </button>
              </div>

              {/* Toggle 2 */}
              <div className="flex items-center justify-between p-3.5 bg-slate-50 dark:bg-slate-950/20 rounded-xl border border-slate-100/60 dark:border-slate-900">
                <div className="space-y-0.5">
                  <p className="text-xs font-bold text-slate-800 dark:text-slate-200">Hospital-to-Cloud Backups</p>
                  <p className="text-[10px] text-slate-400">Automatically replicate medical rosters to Firestore nodes.</p>
                </div>
                <button 
                  onClick={() => toggleDiagnostic("cloudSync")}
                  className={`w-10 h-6 rounded-full p-1 transition-colors duration-250 ${diagnostics.cloudSync ? "bg-blue-600" : "bg-slate-250 dark:bg-slate-800"}`}
                >
                  <div className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform duration-250 ${diagnostics.cloudSync ? "translate-x-4" : "translate-x-0"}`} />
                </button>
              </div>

              {/* Toggle 3 */}
              <div className="flex items-center justify-between p-3.5 bg-slate-50 dark:bg-slate-950/20 rounded-xl border border-slate-100/60 dark:border-slate-900">
                <div className="space-y-0.5">
                  <p className="text-xs font-bold text-slate-800 dark:text-slate-200">Offline Fallback Local Cache</p>
                  <p className="text-[10px] text-slate-400">Pin static metrics lists if remote latency spikes.</p>
                </div>
                <button 
                  onClick={() => toggleDiagnostic("localCache")}
                  className={`w-10 h-6 rounded-full p-1 transition-colors duration-250 ${diagnostics.localCache ? "bg-blue-600" : "bg-slate-250 dark:bg-slate-800"}`}
                >
                  <div className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform duration-250 ${diagnostics.localCache ? "translate-x-4" : "translate-x-0"}`} />
                </button>
              </div>

            </div>
          </div>

        </div>

        {/* FAQ & Feedback Center */}
        <div className="space-y-6 lg:col-span-5">
          
          {/* FAQ Center */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 rounded-2xl shadow-xs p-5">
            <h3 className="font-display font-bold text-base text-slate-900 dark:text-white flex items-center gap-2 pb-4 border-b border-slate-100 dark:border-slate-850 mb-5">
              <HelpCircle className="w-4.5 h-4.5 text-blue-500" />
              Platform Help Desk FAQs
            </h3>

            <div className="space-y-2.5">
              {faqs.map((faq, idx) => {
                const isOpen = expandedFaq === idx;
                return (
                  <div 
                    key={idx}
                    className="border border-slate-100 dark:border-slate-850 rounded-xl overflow-hidden"
                  >
                    <button
                      onClick={() => setExpandedFaq(isOpen ? null : idx)}
                      className="w-full px-4 py-3 bg-slate-50/50 dark:bg-slate-950/20 text-left text-xs font-bold text-slate-700 dark:text-slate-350 flex justify-between items-center"
                    >
                      <span>{faq.q}</span>
                      <span className="text-slate-400 font-mono text-xs">{isOpen ? "−" : "+"}</span>
                    </button>
                    
                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          className="px-4 py-3 text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-850"
                        >
                          {faq.a}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Feedback Form */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 rounded-2xl shadow-xs p-5">
            <h3 className="font-display font-bold text-base text-slate-900 dark:text-white flex items-center gap-2 pb-4 border-b border-slate-100 dark:border-slate-850 mb-4">
              <MessageSquare className="w-4.5 h-4.5 text-blue-500" />
              Administrative Feedback
            </h3>

            <form onSubmit={handleFeedbackSubmit} className="space-y-3.5">
              <div className="space-y-1">
                <label className="text-[9px] font-black uppercase text-slate-400">Evaluation Category</label>
                <select 
                  value={feedback.category}
                  onChange={e => setFeedback({...feedback, category: e.target.value})}
                  className="w-full px-3 py-1.5 text-xs bg-slate-50 dark:bg-slate-950/45 border border-slate-200 dark:border-slate-800 rounded-xl focus:border-blue-500 focus:outline-none dark:text-slate-300 font-medium"
                >
                  <option value="Dashboard Visuals">Dashboard Visuals & Charts</option>
                  <option value="AI Prognosis Accuracy">AI Prognosis & Warnings</option>
                  <option value="Roster Registry Speed">Roster Sync & Performance</option>
                  <option value="Triage Layout">Emergency Triage Interfaces</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-[9px] font-black uppercase text-slate-400">System Rating</label>
                <div className="flex items-center gap-1.5">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      type="button"
                      key={star}
                      onClick={() => setFeedback({...feedback, rating: star})}
                      className="p-1 hover:scale-110 transition cursor-pointer"
                    >
                      <Star className={`w-4 h-4 ${star <= feedback.rating ? "text-amber-400 fill-amber-450" : "text-slate-300 dark:text-slate-700"}`} />
                    </button>
                  ))}
                  <span className="text-[10px] text-slate-400 font-mono font-bold ml-1">({feedback.rating}/5)</span>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[9px] font-black uppercase text-slate-400">Feature Requests or Defect Logs</label>
                <textarea
                  value={feedback.text}
                  onChange={e => setFeedback({...feedback, text: e.target.value})}
                  placeholder="e.g., Suggest adding more custom surgical revenue KPIs..."
                  rows={3}
                  className="w-full px-3 py-2 text-xs bg-slate-50 dark:bg-slate-950/45 border border-slate-200 dark:border-slate-800 rounded-xl focus:border-blue-500 focus:outline-none dark:text-slate-300 font-medium placeholder-slate-400"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-950 text-xs font-bold py-2 rounded-xl transition shadow-md cursor-pointer flex items-center justify-center gap-2"
              >
                {feedbackSuccess ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-500" />
                    Submitted Successfully
                  </>
                ) : "Submit System Review"}
              </button>
            </form>
          </div>

        </div>

      </div>

      {/* Platform Version Matrix Footer */}
      <div className="p-4 bg-slate-50 dark:bg-slate-950/20 border border-slate-200/40 dark:border-slate-850 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-blue-600/10 dark:bg-blue-500/10 flex items-center justify-center text-blue-600 dark:text-blue-400 font-bold text-xs">CI</div>
          <div>
            <p className="text-xs font-bold text-slate-800 dark:text-slate-200">CareInsight Enterprise Hub</p>
            <p className="text-[9px] text-slate-400 font-mono">NODE-HASH: CL-AISTUDIO-V2.6.4</p>
          </div>
        </div>

        <div className="flex items-center gap-6 text-[10px] text-slate-450 font-mono">
          <p>FRAMEWORK: <span className="font-bold text-slate-600 dark:text-slate-300">React 19 + Tailwind CSS 4</span></p>
          <p>COGNITION ENGINE: <span className="font-bold text-slate-600 dark:text-slate-300">Gemini 3.5 Flash</span></p>
        </div>
      </div>

    </div>
  );
}
