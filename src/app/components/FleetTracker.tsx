"use client";
import { motion } from "framer-motion";

const trucks = [
  { id: "TRK-001", status: "In Transit", cargo: "Fresh Produce", speed: 45, aqi: 55, freshness: 94, zone: "Green Zone", color: "#00e5a0" },
  { id: "TRK-002", status: "In Transit", cargo: "Dairy Products", speed: 25, aqi: 420, freshness: 68, zone: "Red Zone", color: "#ff4757" },
  { id: "TRK-003", status: "In Transit", cargo: "Fresh Flowers", speed: 38, aqi: 180, freshness: 82, zone: "Orange Zone", color: "#ff8c42" },
  { id: "TRK-004", status: "Idle", cargo: "Frozen Goods", speed: 0, aqi: 45, freshness: 97, zone: "Depot", color: "#00d4ff" },
  { id: "TRK-005", status: "Alert", cargo: "Pharmaceuticals", speed: 30, aqi: 350, freshness: 56, zone: "Red Zone", color: "#ff4757" },
];

function getStatusColor(status: string) {
  switch (status) {
    case "In Transit": return "#00e5a0";
    case "Idle": return "#00d4ff";
    case "Alert": return "#ff4757";
    default: return "#94a3b8";
  }
}

export default function FleetTracker() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
      id="fleet"
      className="glass-card p-6 mb-6"
    >
      <div className="flex items-center justify-between mb-5">
        <h3 className="font-semibold text-lg">Fleet Tracker</h3>
        <div className="flex items-center gap-2 text-xs text-text-muted">
          <span className="w-2 h-2 rounded-full bg-accent-green pulse-dot"></span>
          <span>Live</span>
          <span>·</span>
          <span>5 vehicles</span>
        </div>
      </div>

      <div className="space-y-3">
        {trucks.map((truck, i) => (
          <motion.div
            key={truck.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 + i * 0.08 }}
            className="flex items-center gap-4 p-4 rounded-xl border border-border hover:border-border/80 transition-all group"
            style={{ background: "rgba(17,24,39,0.5)" }}
          >
            {/* Truck icon */}
            <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: `${truck.color}15` }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={truck.color} strokeWidth="2">
                <rect x="1" y="3" width="15" height="13" rx="2"/><path d="M16 8h4l3 5v5h-7V8z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>
              </svg>
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-sm">{truck.id}</span>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-medium border" style={{ color: getStatusColor(truck.status), borderColor: `${getStatusColor(truck.status)}40`, background: `${getStatusColor(truck.status)}10` }}>
                  ◎ {truck.status}
                </span>
              </div>
              <div className="flex items-center gap-1 mt-0.5">
                <span className="text-xs text-text-muted">🚛</span>
                <span className="text-xs text-text-secondary">{truck.cargo}</span>
              </div>
            </div>

            {/* Metrics */}
            <div className="flex items-center gap-6 text-xs">
              <div className="text-center">
                <p className="text-text-muted">⏱ {truck.speed} km/h</p>
              </div>
              <div className="text-center">
                <p style={{ color: truck.aqi > 300 ? "#ff4757" : truck.aqi > 100 ? "#ff8c42" : "#00e5a0" }}>
                  ≋ AQI {truck.aqi}
                </p>
              </div>
              <div className="text-center">
                <p style={{ color: truck.freshness > 80 ? "#00e5a0" : truck.freshness > 60 ? "#ff8c42" : "#ff4757" }}>
                  🍃 {truck.freshness}%
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
