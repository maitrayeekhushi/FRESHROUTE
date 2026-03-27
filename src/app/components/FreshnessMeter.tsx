"use client";
import { motion } from "framer-motion";

function CircularGauge({ value, maxValue, size, color, label }: { value: number; maxValue: number; size: number; color: string; label: string }) {
  const radius = (size - 12) / 2;
  const circumference = 2 * Math.PI * radius;
  const progress = (value / maxValue) * circumference;

  return (
    <div className="flex flex-col items-center">
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="rgba(42,48,66,0.5)" strokeWidth="8" />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: circumference - progress }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
          style={{ filter: `drop-shadow(0 0 6px ${color}40)` }}
        />
        <text x={size / 2} y={size / 2 - 2} textAnchor="middle" fill="white" fontSize="22" fontWeight="bold">{value}%</text>
        <text x={size / 2} y={size / 2 + 16} textAnchor="middle" fill="#94a3b8" fontSize="9">vs 72% std</text>
      </svg>
      <p className="text-xs text-text-secondary mt-2">{label}</p>
    </div>
  );
}

export default function FreshnessMeter() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6 }}
      id="freshness"
      className="glass-card p-6 mb-6"
    >
      <div className="flex items-center gap-2 mb-6">
        <div className="w-1 h-5 rounded-full bg-accent-green"></div>
        <h3 className="font-semibold text-lg">Freshness Meter</h3>
      </div>

      <div className="flex items-center justify-center gap-8 mb-6">
        <CircularGauge value={96} maxValue={100} size={130} color="#00e5a0" label="Optimized" />
        <CircularGauge value={72} maxValue={100} size={130} color="#ff8c42" label="Standard" />
      </div>

      <div className="text-center mb-6">
        <p className="text-[10px] text-text-muted uppercase tracking-widest mb-1">FRESHNESS ADVANTAGE</p>
        <p className="text-3xl font-bold gradient-text-green">+24%</p>
      </div>

      {/* Freshness timeline */}
      <div className="space-y-3">
        <p className="text-xs text-text-muted uppercase tracking-wider">Freshness over Route</p>
        <div className="flex items-end gap-1 h-16">
          {[100, 99, 98, 97, 97, 96, 96, 95, 95, 94, 94, 93, 93, 92, 92].map((v, i) => (
            <motion.div
              key={i}
              initial={{ height: 0 }}
              animate={{ height: `${v - 80}%` }}
              transition={{ delay: 0.8 + i * 0.05, duration: 0.5 }}
              className="flex-1 rounded-t"
              style={{
                background: v > 95 ? "#00e5a0" : v > 90 ? "#00d4ff" : "#ff8c42",
                minHeight: "4px",
                height: `${(v - 80) * 5}%`,
              }}
            />
          ))}
        </div>
        <div className="flex justify-between text-[10px] text-text-muted">
          <span>Start</span>
          <span>Mid</span>
          <span>End</span>
        </div>
      </div>
    </motion.div>
  );
}
