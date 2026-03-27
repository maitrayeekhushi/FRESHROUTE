"use client";
import { motion } from "framer-motion";

export default function RouteComparison() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 }}
      id="aqi-zones"
      className="glass-card p-6 mb-6"
    >
      <h3 className="font-semibold text-lg mb-5">A* Engine — Route Comparison</h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Standard Route */}
        <div className="rounded-xl border border-border p-5" style={{ background: "rgba(255,71,87,0.03)" }}>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <span className="font-semibold text-sm">Standard Route</span>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-accent-red/20 text-accent-red border border-accent-red/30">
                HIGH RISK
              </span>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4 mb-4">
            <div>
              <p className="text-2xl font-bold text-accent-red">22.4</p>
              <p className="text-[10px] text-text-muted">km</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-accent-orange">350</p>
              <p className="text-[10px] text-text-muted">Avg AQI</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-accent-orange">72%</p>
              <p className="text-[10px] text-text-muted">Freshness</p>
            </div>
          </div>
          <div className="space-y-2 text-xs text-text-secondary">
            <div className="flex items-center justify-between">
              <span>⏱ Est. Time</span><span className="text-text-primary">34 min</span>
            </div>
            <div className="flex items-center justify-between">
              <span>💀 Spoilage Risk</span><span className="text-accent-red">28%</span>
            </div>
            <div className="flex items-center justify-between">
              <span>💰 Potential Loss</span><span className="text-accent-red">₹18,400</span>
            </div>
          </div>
        </div>

        {/* Optimized Route */}
        <div className="rounded-xl border border-border p-5" style={{ background: "rgba(0,229,160,0.03)", borderColor: "rgba(0,229,160,0.2)" }}>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <span className="font-semibold text-sm">Optimized Route</span>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-accent-green/20 text-accent-green border border-accent-green/30">
                SAFE
              </span>
            </div>
            <span className="text-[10px] text-accent-green font-medium">✨ RECOMMENDED</span>
          </div>
          <div className="grid grid-cols-3 gap-4 mb-4">
            <div>
              <p className="text-2xl font-bold text-accent-green">26.1</p>
              <p className="text-[10px] text-text-muted">km</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-accent-green">80</p>
              <p className="text-[10px] text-text-muted">Avg AQI</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-accent-green">96%</p>
              <p className="text-[10px] text-text-muted">Freshness</p>
            </div>
          </div>
          <div className="space-y-2 text-xs text-text-secondary">
            <div className="flex items-center justify-between">
              <span>⏱ Est. Time</span><span className="text-text-primary">41 min (+7min)</span>
            </div>
            <div className="flex items-center justify-between">
              <span>💀 Spoilage Risk</span><span className="text-accent-green">4.2%</span>
            </div>
            <div className="flex items-center justify-between">
              <span>💰 Savings</span><span className="text-accent-green">₹17,200</span>
            </div>
          </div>
        </div>
      </div>

      {/* Advantage bar */}
      <div className="mt-4 p-4 rounded-xl border border-accent-green/20" style={{ background: "rgba(0,229,160,0.05)" }}>
        <div className="flex items-center justify-between text-sm">
          <span className="text-text-secondary">Fresh-Route Advantage</span>
          <div className="flex items-center gap-4">
            <span className="text-accent-green font-bold">+24% Freshness</span>
            <span className="text-accent-green font-bold">₹17,200 Saved</span>
            <span className="text-accent-orange text-xs">+7min travel time</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
