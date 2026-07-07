import React, { useState } from "react";
import { 
  ResponsiveContainer, 
  ComposedChart, 
  AreaChart, 
  Area, 
  Bar, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  PieChart, 
  Pie, 
  Cell 
} from "recharts";
import { RevenueData } from "../types";
import { CircleDollarSign, TrendingUp, TrendingDown, ArrowUpRight, DollarSign, Receipt, Plus } from "lucide-react";
import { motion } from "motion/react";

interface RevenueAnalyticsTabProps {
  dailyRevenue: RevenueData[];
  monthlyRevenue: RevenueData[];
}

export default function RevenueAnalyticsTab({ dailyRevenue, monthlyRevenue }: RevenueAnalyticsTabProps) {
  const [showInvoiceModal, setShowInvoiceModal] = useState(false);
  const [invoices, setInvoices] = useState([
    { id: "inv-9021", patientName: "William Davis", amount: 480, department: "Emergency", date: "2026-07-06", status: "Paid" },
    { id: "inv-9022", patientName: "John Miller", amount: 12500, department: "Cardiology", date: "2026-07-05", status: "Paid" },
    { id: "inv-9023", patientName: "Emma Thompson", amount: 1200, department: "Pediatrics", date: "2026-07-05", status: "Pending" },
    { id: "inv-9024", patientName: "Arthur Shelby", amount: 150, department: "Cardiology", date: "2026-07-06", status: "Paid" },
    { id: "inv-9025", patientName: "David Kross", amount: 4300, department: "Orthopedics", date: "2026-07-04", status: "Pending" },
  ]);

  const [invPatient, setInvPatient] = useState("");
  const [invDept, setInvDept] = useState("Cardiology");
  const [invAmount, setInvAmount] = useState("");

  const handleCreateInvoice = (e: React.FormEvent) => {
    e.preventDefault();
    if (!invPatient || !invAmount) return;

    const newInvoice = {
      id: "inv-" + Math.floor(Math.random() * 1000 + 9000),
      patientName: invPatient,
      amount: parseFloat(invAmount) || 100,
      department: invDept,
      date: new Date().toISOString().split("T")[0],
      status: "Pending"
    };

    setInvoices([newInvoice, ...invoices]);
    setInvPatient("");
    setInvAmount("");
    setShowInvoiceModal(false);
  };

  const handleMarkPaid = (id: string) => {
    setInvoices(invoices.map(inv => inv.id === id ? { ...inv, status: "Paid" } : inv));
  };

  // Compute stats
  const totalRevenueYTD = monthlyRevenue.reduce((acc, curr) => acc + curr.revenue, 0);
  const totalExpenseYTD = monthlyRevenue.reduce((acc, curr) => acc + curr.expense, 0);
  const totalProfitYTD = monthlyRevenue.reduce((acc, curr) => acc + curr.profit, 0);
  const profitMarginYTD = totalRevenueYTD > 0 ? Math.round((totalProfitYTD / totalRevenueYTD) * 100) : 0;

  // Expense categories structure
  const expenseCategories = [
    { name: "Staff Salaries", value: Math.round(totalExpenseYTD * 0.55), color: "#2563eb" },
    { name: "Medical Supplies", value: Math.round(totalExpenseYTD * 0.22), color: "#0d9488" },
    { name: "Facility Utilities", value: Math.round(totalExpenseYTD * 0.11), color: "#f59e0b" },
    { name: "Administrative Ops", value: Math.round(totalExpenseYTD * 0.08), color: "#6366f1" },
    { name: "Tech Infrastructure", value: Math.round(totalExpenseYTD * 0.04), color: "#db2777" },
  ];

  const formatCurrency = (val: number) => `$${val.toLocaleString()}`;

  return (
    <div className="space-y-8">
      {/* Tab Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 no-print">
        <div>
          <h2 className="text-2xl font-bold font-display text-slate-800 dark:text-slate-100">
            Revenue & Financial Dashboard
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            YTD cash flow analysis, expense categorization, and active invoice tracking
          </p>
        </div>
        <button
          onClick={() => setShowInvoiceModal(true)}
          className="flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white px-3.5 py-2 text-xs font-bold rounded-lg shadow-lg shadow-blue-500/10 cursor-pointer"
        >
          <Plus className="w-4 h-4" /> Issue Patient Bill
        </button>
      </div>

      {/* Financial KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-5 no-print">
        
        <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-5 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Total YTD Revenue</p>
            <h3 className="text-2xl font-bold font-display text-slate-800 dark:text-slate-100 mt-1">
              {formatCurrency(totalRevenueYTD)}
            </h3>
          </div>
          <div className="p-3 bg-blue-50 dark:bg-blue-950/20 text-blue-600 rounded-xl">
            <DollarSign className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-5 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Total YTD Expenses</p>
            <h3 className="text-2xl font-bold font-display text-slate-800 dark:text-slate-100 mt-1 text-rose-600">
              {formatCurrency(totalExpenseYTD)}
            </h3>
          </div>
          <div className="p-3 bg-rose-50 dark:bg-rose-950/20 text-rose-600 rounded-xl">
            <TrendingDown className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-5 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Net Operating Profit</p>
            <h3 className="text-2xl font-bold font-display text-emerald-600 dark:text-emerald-400 mt-1">
              {formatCurrency(totalProfitYTD)}
            </h3>
          </div>
          <div className="p-3 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 rounded-xl">
            <TrendingUp className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-5 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Profit Margin</p>
            <h3 className="text-2xl font-bold font-display text-slate-800 dark:text-slate-100 mt-1">
              {profitMarginYTD}%
            </h3>
          </div>
          <div className="p-3 bg-indigo-50 dark:bg-indigo-950/20 text-indigo-600 rounded-xl">
            <ArrowUpRight className="w-5 h-5" />
          </div>
        </div>

      </div>

      {/* Financial Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Monthly Composed Chart */}
        <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-6 shadow-sm print-card">
          <h3 className="font-display font-bold text-sm text-slate-800 dark:text-slate-100 mb-4">
            Monthly Revenue, Expenses & Net Profit (YTD)
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={monthlyRevenue}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="period" stroke="#94a3b8" fontSize={11} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip formatter={(value) => formatCurrency(Number(value))} contentStyle={{ borderRadius: "8px", fontSize: "11px" }} />
                <Legend iconSize={10} wrapperStyle={{ fontSize: "11px" }} />
                <Bar dataKey="revenue" name="Revenue" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                <Bar dataKey="expense" name="Expense" fill="#94a3b8" radius={[4, 4, 0, 0]} opacity={0.6} />
                <Line type="monotone" dataKey="profit" name="Net Profit" stroke="#10b981" strokeWidth={3} dot={{ r: 4 }} />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Daily Cash Flow Area Chart */}
        <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-6 shadow-sm print-card">
          <h3 className="font-display font-bold text-sm text-slate-800 dark:text-slate-100 mb-4">
            Daily Operational Revenue Trend (Current Week)
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={dailyRevenue}>
                <defs>
                  <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="period" stroke="#94a3b8" fontSize={11} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip formatter={(value) => formatCurrency(Number(value))} contentStyle={{ borderRadius: "8px", fontSize: "11px" }} />
                <Area type="monotone" dataKey="revenue" name="Daily Revenue" stroke="#10b981" strokeWidth={2.5} fillOpacity={1} fill="url(#revGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Expenses pie chart */}
        <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-6 shadow-sm print-card">
          <h3 className="font-display font-bold text-sm text-slate-800 dark:text-slate-100 mb-4">
            Operational Expenses Breakdown Structure
          </h3>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <div className="w-48 h-48">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={expenseCategories}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={75}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {expenseCategories.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => formatCurrency(Number(value))} contentStyle={{ fontSize: "11px" }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-1.5 text-xs">
              {expenseCategories.map((entry) => (
                <div key={entry.name} className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: entry.color }} />
                  <span className="font-semibold text-slate-700 dark:text-slate-300">{entry.name}:</span>
                  <span className="font-mono text-slate-500 font-medium">
                    {formatCurrency(entry.value)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Invoices list */}
        <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-6 shadow-sm print-card">
          <h3 className="font-display font-bold text-sm text-slate-800 dark:text-slate-100 mb-4 flex items-center gap-2">
            <Receipt className="w-4 h-4 text-blue-600" /> Recent Billing Ledgers
          </h3>
          <div className="overflow-y-auto max-h-48 text-xs space-y-2 pr-1">
            {invoices.map((inv) => (
              <div 
                key={inv.id} 
                className="p-3 bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-900 rounded-xl flex items-center justify-between"
              >
                <div>
                  <p className="font-semibold text-slate-800 dark:text-slate-200">{inv.patientName}</p>
                  <p className="text-[10px] text-slate-400">{inv.id} &bull; {inv.department} &bull; {inv.date}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-mono font-bold text-slate-800 dark:text-slate-100">
                    {formatCurrency(inv.amount)}
                  </span>
                  {inv.status === "Paid" ? (
                    <span className="px-2 py-0.5 rounded-md bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 font-bold text-[9px] uppercase tracking-wider">
                      Paid
                    </span>
                  ) : (
                    <button
                      onClick={() => handleMarkPaid(inv.id)}
                      className="px-2.5 py-1 bg-amber-600 hover:bg-amber-700 text-white rounded-lg text-[9px] font-bold uppercase tracking-wider cursor-pointer"
                    >
                      Collect
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Bill creation Modal */}
      {showInvoiceModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 no-print">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl w-full max-w-md shadow-2xl p-6"
          >
            <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-100 dark:border-slate-800">
              <h3 className="font-display font-bold text-lg text-slate-800 dark:text-slate-100 flex items-center gap-2">
                <Receipt className="w-5 h-5 text-blue-600" />
                Issue Patient Statement
              </h3>
              <button 
                onClick={() => setShowInvoiceModal(false)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 font-bold text-sm cursor-pointer"
              >
                &times;
              </button>
            </div>

            <form onSubmit={handleCreateInvoice} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500">Patient Full Name</label>
                <input
                  type="text"
                  required
                  value={invPatient}
                  onChange={(e) => setInvPatient(e.target.value)}
                  placeholder="Diana Prince"
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 text-slate-850 dark:text-slate-100"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500">Department</label>
                  <select
                    value={invDept}
                    onChange={(e) => setInvDept(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 text-slate-850 dark:text-slate-100"
                  >
                    <option value="Cardiology">Cardiology</option>
                    <option value="Pediatrics">Pediatrics</option>
                    <option value="Emergency">Emergency</option>
                    <option value="Neurology">Neurology</option>
                    <option value="Oncology">Oncology</option>
                    <option value="Orthopedics">Orthopedics</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500">Bill Amount ($)</label>
                  <input
                    type="number"
                    required
                    value={invAmount}
                    onChange={(e) => setInvAmount(e.target.value)}
                    placeholder="E.g., 450"
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 text-slate-850 dark:text-slate-100"
                  />
                </div>
              </div>

              <div className="pt-2 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowInvoiceModal(false)}
                  className="px-4 py-2 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold shadow-lg shadow-blue-500/20 cursor-pointer"
                >
                  Confirm & Issue
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}

    </div>
  );
}
