import React from "react";
import { motion } from "motion/react";
import { ArrowUpRight, ArrowDownRight, LucideIcon } from "lucide-react";

interface MetricCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  change?: {
    value: string | number;
    isPositive: boolean;
  };
  color: "blue" | "teal" | "amber" | "indigo" | "rose" | "emerald";
  description?: string;
  onClick?: () => void;
}

export default function MetricCard({
  title,
  value,
  icon: Icon,
  change,
  color,
  description,
  onClick
}: MetricCardProps) {
  const colorMap = {
    blue: {
      bg: "bg-blue-50 dark:bg-blue-950/20",
      border: "border-blue-100 dark:border-blue-900/50",
      text: "text-blue-600 dark:text-blue-400",
      iconBg: "bg-blue-600 text-white shadow-blue-500/20",
      pulse: "bg-blue-500/10",
      hover: "hover:border-blue-300 dark:hover:border-blue-800"
    },
    teal: {
      bg: "bg-teal-50 dark:bg-teal-950/20",
      border: "border-teal-100 dark:border-teal-900/50",
      text: "text-teal-600 dark:text-teal-400",
      iconBg: "bg-teal-600 text-white shadow-teal-500/20",
      pulse: "bg-teal-500/10",
      hover: "hover:border-teal-300 dark:hover:border-teal-800"
    },
    amber: {
      bg: "bg-amber-50 dark:bg-amber-950/20",
      border: "border-amber-100 dark:border-amber-900/50",
      text: "text-amber-600 dark:text-amber-400",
      iconBg: "bg-amber-500 text-white shadow-amber-500/20",
      pulse: "bg-amber-500/10",
      hover: "hover:border-amber-300 dark:hover:border-amber-800"
    },
    indigo: {
      bg: "bg-indigo-50 dark:bg-indigo-950/20",
      border: "border-indigo-100 dark:border-indigo-900/50",
      text: "text-indigo-600 dark:text-indigo-400",
      iconBg: "bg-indigo-600 text-white shadow-indigo-500/20",
      pulse: "bg-indigo-500/10",
      hover: "hover:border-indigo-300 dark:hover:border-indigo-800"
    },
    rose: {
      bg: "bg-rose-50 dark:bg-rose-950/20",
      border: "border-rose-100 dark:border-rose-900/50",
      text: "text-rose-600 dark:text-rose-400",
      iconBg: "bg-rose-600 text-white shadow-rose-500/20",
      pulse: "bg-rose-500/10",
      hover: "hover:border-rose-300 dark:hover:border-rose-800"
    },
    emerald: {
      bg: "bg-emerald-50 dark:bg-emerald-950/20",
      border: "border-emerald-100 dark:border-emerald-900/50",
      text: "text-emerald-600 dark:text-emerald-400",
      iconBg: "bg-emerald-600 text-white shadow-emerald-500/20",
      pulse: "bg-emerald-500/10",
      hover: "hover:border-emerald-300 dark:hover:border-emerald-800"
    }
  };

  const style = colorMap[color];

  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.01 }}
      transition={{ type: "spring", stiffness: 300 }}
      onClick={onClick}
      className={`p-6 bg-white dark:bg-slate-900 border rounded-2xl ${style.border} ${style.hover} shadow-sm transition-all duration-300 relative overflow-hidden group cursor-pointer`}
    >
      {/* Decorative background grid/ring effect */}
      <div className={`absolute -right-6 -bottom-6 w-24 h-24 rounded-full ${style.pulse} group-hover:scale-125 transition-transform duration-500`} />

      <div className="flex items-start justify-between">
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            {title}
          </p>
          <h3 className="text-3xl font-bold font-display text-slate-800 dark:text-slate-100 tracking-tight">
            {value}
          </h3>
        </div>
        <div className={`p-3 rounded-xl shadow-lg ${style.iconBg} transform group-hover:scale-110 transition-transform`}>
          <Icon className="w-5 h-5" />
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between text-xs">
        {change ? (
          <div className="flex items-center gap-1">
            <span
              className={`flex items-center font-bold px-1.5 py-0.5 rounded-full ${
                change.isPositive
                  ? "bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400"
                  : "bg-rose-50 dark:bg-rose-950/30 text-rose-600 dark:text-rose-400"
              }`}
            >
              {change.isPositive ? (
                <ArrowUpRight className="w-3.5 h-3.5" />
              ) : (
                <ArrowDownRight className="w-3.5 h-3.5" />
              )}
              {change.value}
            </span>
            <span className="text-slate-400 dark:text-slate-500">vs last week</span>
          </div>
        ) : (
          <span className="text-slate-400 dark:text-slate-500 truncate max-w-[200px]">
            {description}
          </span>
        )}
      </div>
    </motion.div>
  );
}
