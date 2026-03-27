"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const routeStops = [
  { name: "Azadpur Mandi", zone: "Start", aqi: 45, freshness: 100 },
  { name: "Rohini Bypass", zone: "Green Zone", aqi: 55, freshness: 99 },
  { name: "Dwarka Expressway", zone: "Green Zone", aqi: 68, freshness: 98 },
  { name: "Gurugram Bypass", zone: "Green Zone", aqi: 70, freshness: 97 },
  { name: "Faridabad Rd", zone: "Green Zone", aqi: 45, freshness: 98 },
  { name: "South Delhi", zone: "Delivered", aqi: 58, freshness: 96 },
];

export default function SimulationPanel({ active, onToggle }: { active: boolean; onToggle: () => void }) {
  const [progress, setProgress] = useState(0);
  const [activeStop, setActiveStop] = useState(0);

  useEffect(() => {
    if (!active) { setProgress(0); setActiveStop(0); return; }
    const interval = setInterval(() => {
      setProgress((p) => {
        const next = p + 0.5;
        const stopIdx = Math.min(Math.floor((next / 100) * routeStops.length), routeStops.length - 1);
        setActiveStop(stopIdx);
        if (next >= 100) {
          clearInterval(interval);
          return 100;
        }
        return next;
      });
    }, 200);
    return () => clearInterval(interval);
  }, [active]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.8 }}
      id="analytics"
      className="glass-card p-6 mb-6"
    >
      <div className="flex items-center justify-between mb-5">
        <h3 className="font-semibold text-lg">Route Simulation</h3>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onToggle}
          className="px-4 py-2 rounded-lg text-xs font-bold"
          style={{
            background: active ? "rgba(255,71,87,0.15)" : "linear-gradient(135deg, #00e5a0, #00d4ff)",
            color: active ? "#ff4757" : "#0a0e1a",
            border: active ? "1px solid rgba(255,71,87,0.3)" : "none",
          }}
        >
          {active ? "⏹ Stop" : "▶ Start Simulation"}
        </motion.button>
      </div>

      {/* Progress bar */}
      <div className="mb-5">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs text-text-muted">Route Progress</span>
          <span className="text-xs font-bold text-accent-green">{Math.round(progress)}%</span>
        </div>
        <div className="progress-bar-track">
          <div className="progress-bar-fill" style={{ width: `${progress}%` }}></div>
        </div>
      </div>

      {/* Route Stops */}
      <div className="space-y-0">
        {routeStops.map((stop, i) => (
          <div
            key={stop.name}
            className={`route-node ${i === activeStop && active ? "active" : ""} ${i === 0 ? "start" : ""} ${stop.zone === "Delivered" ? "delivered" : ""}`}
          >
            <div className="node-dot"></div>
            <div className="flex items-center justify-between">
              <div>
                <p className={`font-medium text-sm ${i === activeStop && active ? "text-accent-green" : ""}`}>{stop.name}</p>
                <p className="text-[10px] text-text-muted">{stop.zone} {stop.zone === "Delivered" ? "📦" : ""}</p>
              </div>
              <div className="flex items-center gap-4 text-xs">
                <span className={stop.aqi > 100 ? "text-accent-red" : "text-text-muted"}>AQI {stop.aqi}</span>
                <span className="text-accent-green">🍃 {stop.freshness}%</span>
              </div>
            </div>
            {i === activeStop && active && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mt-2 flex items-center gap-2"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--color-accent-green)" strokeWidth="2">
                  <rect x="1" y="3" width="15" height="13" rx="2"/><path d="M16 8h4l3 5v5h-7V8z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>
                </svg>
                <span className="text-[10px] text-accent-green font-medium">Truck is here</span>
              </motion.div>
            )}
          </div>
        ))}
      </div>

      {/* Bottom stats */}
      {active && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-3 gap-3 mt-5"
        >
          <div className="rounded-xl border border-border p-3 text-center" style={{ background: "rgba(0,229,160,0.05)" }}>
            <p className="text-lg font-bold text-accent-green">{routeStops[activeStop]?.freshness || 96}%</p>
            <p className="text-[10px] text-text-muted">Freshness</p>
          </div>
          <div className="rounded-xl border border-border p-3 text-center" style={{ background: "rgba(0,212,255,0.05)" }}>
            <p className="text-lg font-bold text-accent-cyan">{routeStops[activeStop]?.aqi || 55}</p>
            <p className="text-[10px] text-text-muted">Current AQI</p>
          </div>
          <div className="rounded-xl border border-border p-3 text-center" style={{ background: "rgba(0,229,160,0.05)" }}>
            <p className="text-lg font-bold text-accent-green">₹{(16400 + Math.round(progress * 12)).toLocaleString()}</p>
            <p className="text-[10px] text-text-muted">Est. Profit</p>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}
