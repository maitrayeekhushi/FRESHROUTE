"use client";
import { motion } from "framer-motion";

const stats = [
  {
    label: "ACTIVE FLEET",
    value: "5 Trucks",
    sub: "3 in-transit · 2 alerts",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--color-accent-green)" strokeWidth="2">
        <rect x="1" y="3" width="15" height="13" rx="2"/><path d="M16 8h4l3 5v5h-7V8z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>
      </svg>
    ),
    color: "#00e5a0",
  },
  {
    label: "AVG FLEET AQI",
    value: "186",
    sub: "↓ 23% from yesterday",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--color-accent-orange)" strokeWidth="2">
        <path d="M22 12h-4l-3 9L9 3l-3 9H2"/>
      </svg>
    ),
    color: "#ff8c42",
  },
  {
    label: "AVG FRESHNESS",
    value: "81.2%",
    sub: "+12% with Fresh-Route",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--color-accent-green)" strokeWidth="2">
        <path d="M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z"/><path d="M12 6v6l4 2"/>
      </svg>
    ),
    color: "#00e5a0",
  },
  {
    label: "TODAY'S SAVINGS",
    value: "₹52,400",
    sub: "vs. standard routing",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--color-accent-green)" strokeWidth="2">
        <line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
      </svg>
    ),
    color: "#00e5a0",
  },
];

export default function StatsGrid() {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {stats.map((stat, i) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1, duration: 0.5 }}
          className="glass-card stat-card"
        >
          <div className="flex items-center justify-between mb-3">
            <p className="text-[10px] text-text-muted uppercase tracking-wider font-medium">{stat.label}</p>
            <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: `${stat.color}15` }}>
              {stat.icon}
            </div>
          </div>
          <p className="text-2xl font-bold" style={{ color: stat.color }}>{stat.value}</p>
          <p className="text-xs text-text-secondary mt-1">{stat.sub}</p>
        </motion.div>
      ))}
    </div>
  );
}
