"use client";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

// Simulated Delhi NCR AQI data points
const aqiPoints = [
  { name: "Azadpur Mandi", x: 340, y: 80, aqi: 45, zone: "green" },
  { name: "Rohini", x: 220, y: 150, aqi: 55, zone: "green" },
  { name: "Karol Bagh", x: 380, y: 220, aqi: 170, zone: "orange" },
  { name: "Connaught Place", x: 450, y: 260, aqi: 190, zone: "orange" },
  { name: "Anand Vihar", x: 620, y: 200, aqi: 420, zone: "red" },
  { name: "Okhla Industrial", x: 520, y: 380, aqi: 380, zone: "red" },
  { name: "South Delhi", x: 400, y: 440, aqi: 140, zone: "orange" },
  { name: "Dwarka", x: 180, y: 320, aqi: 60, zone: "green" },
  { name: "Gurugram", x: 240, y: 400, aqi: 70, zone: "green" },
  { name: "Noida", x: 650, y: 320, aqi: 210, zone: "red" },
  { name: "Faridabad", x: 560, y: 450, aqi: 150, zone: "orange" },
  { name: "Vasant Kunj", x: 300, y: 380, aqi: 80, zone: "green" },
  { name: "Lajpat Nagar", x: 500, y: 310, aqi: 200, zone: "orange" },
];

// Route paths
const optimizedRoute = [
  { x: 340, y: 80 },  // Azadpur
  { x: 220, y: 150 }, // Rohini
  { x: 180, y: 320 }, // Dwarka
  { x: 240, y: 400 }, // Gurugram
  { x: 300, y: 380 }, // Vasant Kunj
  { x: 400, y: 440 }, // South Delhi
];

const standardRoute = [
  { x: 340, y: 80 },  // Azadpur
  { x: 380, y: 220 }, // Karol Bagh
  { x: 450, y: 260 }, // Connaught Place
  { x: 520, y: 380 }, // Okhla Industrial
  { x: 400, y: 440 }, // South Delhi
];

function getZoneColor(zone: string) {
  switch (zone) {
    case "green": return "#00e5a0";
    case "orange": return "#ff8c42";
    case "red": return "#ff4757";
    default: return "#94a3b8";
  }
}

function createPathD(points: { x: number; y: number }[]) {
  if (points.length < 2) return "";
  let d = `M ${points[0].x} ${points[0].y}`;
  for (let i = 1; i < points.length; i++) {
    const prev = points[i - 1];
    const curr = points[i];
    const cx = (prev.x + curr.x) / 2;
    const cy = (prev.y + curr.y) / 2;
    d += ` Q ${prev.x + (curr.x - prev.x) * 0.3} ${prev.y + (curr.y - prev.y) * 0.1}, ${cx} ${cy}`;
  }
  const last = points[points.length - 1];
  d += ` L ${last.x} ${last.y}`;
  return d;
}

export default function AQIMap({ simulationActive }: { simulationActive: boolean }) {
  const [truckPos, setTruckPos] = useState(0);
  const animRef = useRef<number>(0);

  useEffect(() => {
    if (!simulationActive) { setTruckPos(0); return; }
    let pos = 0;
    const tick = () => {
      pos += 0.003;
      if (pos > 1) pos = 0;
      setTruckPos(pos);
      animRef.current = requestAnimationFrame(tick);
    };
    animRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animRef.current);
  }, [simulationActive]);

  const getTruckPosition = (t: number) => {
    const route = optimizedRoute;
    const totalSegments = route.length - 1;
    const segIndex = Math.min(Math.floor(t * totalSegments), totalSegments - 1);
    const segT = (t * totalSegments) - segIndex;
    const p1 = route[segIndex];
    const p2 = route[segIndex + 1];
    return {
      x: p1.x + (p2.x - p1.x) * segT,
      y: p1.y + (p2.y - p1.y) * segT,
    };
  };

  const truck = getTruckPosition(truckPos);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.3 }}
      id="map"
      className="glass-card p-6 mb-6 relative overflow-hidden"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--color-accent-cyan)" strokeWidth="2">
            <polygon points="3 11 22 2 13 21 11 13 3 11"/>
          </svg>
          <h3 className="font-semibold">Delhi NCR — Live AQI Map</h3>
        </div>
        <div className="flex items-center gap-4 text-xs">
          <div className="flex items-center gap-2">
            <div className="w-4 h-0.5 bg-accent-red rounded-full"></div>
            <span className="text-text-muted">Standard (Shortest)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-0.5 bg-accent-green rounded-full" style={{ borderTop: "2px dashed var(--color-accent-green)" }}></div>
            <span className="text-text-muted">Fresh-Route (Clean)</span>
          </div>
        </div>
      </div>

      <svg viewBox="0 0 800 500" className="w-full" style={{ filter: "drop-shadow(0 0 40px rgba(0,0,0,0.3))" }}>
        {/* Background grid */}
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(42,48,66,0.3)" strokeWidth="0.5" />
          </pattern>
          <radialGradient id="redGlow">
            <stop offset="0%" stopColor="rgba(255,71,87,0.3)" />
            <stop offset="100%" stopColor="transparent" />
          </radialGradient>
          <radialGradient id="orangeGlow">
            <stop offset="0%" stopColor="rgba(255,140,66,0.15)" />
            <stop offset="100%" stopColor="transparent" />
          </radialGradient>
        </defs>
        <rect width="800" height="500" fill="url(#grid)" />

        {/* AQI zone heat circles */}
        {aqiPoints.filter(p => p.zone === "red").map((p) => (
          <circle key={p.name + "heat"} cx={p.x} cy={p.y} r="80" fill="url(#redGlow)" />
        ))}
        {aqiPoints.filter(p => p.zone === "orange").map((p) => (
          <circle key={p.name + "heat"} cx={p.x} cy={p.y} r="60" fill="url(#orangeGlow)" />
        ))}

        {/* Standard Route (red) */}
        <path d={createPathD(standardRoute)} fill="none" stroke="#ff4757" strokeWidth="3" strokeOpacity="0.6" />
        
        {/* Optimized Route (green dashed) */}
        <path d={createPathD(optimizedRoute)} fill="none" stroke="#00e5a0" strokeWidth="3" strokeDasharray="8 6" strokeOpacity="0.9" />

        {/* Route waypoint markers */}
        {optimizedRoute.map((p, i) => (
          <g key={"wp" + i}>
            <circle cx={p.x} cy={p.y} r="12" fill="rgba(0,229,160,0.2)" stroke="#00e5a0" strokeWidth="1.5" />
            <text x={p.x} y={p.y + 4} textAnchor="middle" fontSize="9" fill="#00e5a0" fontWeight="bold">{i + 1}</text>
          </g>
        ))}

        {/* AQI points */}
        {aqiPoints.map((p) => (
          <g key={p.name}>
            <circle cx={p.x} cy={p.y} r="5" fill={getZoneColor(p.zone)} opacity="0.9" />
            <text x={p.x + 10} y={p.y - 8} fontSize="10" fill="#94a3b8" fontFamily="Inter">{p.name}</text>
            <text x={p.x + 10} y={p.y + 4} fontSize="9" fill={getZoneColor(p.zone)} fontWeight="bold" fontFamily="Inter">{p.aqi}</text>
          </g>
        ))}

        {/* Truck marker */}
        {simulationActive && (
          <g>
            <circle cx={truck.x} cy={truck.y} r="18" fill="rgba(0,229,160,0.15)" />
            <circle cx={truck.x} cy={truck.y} r="8" fill="#00e5a0" />
            <text x={truck.x} y={truck.y + 3} textAnchor="middle" fontSize="8" fill="#0a0e1a" fontWeight="bold">🚛</text>
          </g>
        )}

        {/* Start / End markers */}
        <g>
          <circle cx={340} cy={80} r="14" fill="rgba(0,229,160,0.2)" stroke="#00e5a0" strokeWidth="2" />
          <text x={340} y={84} textAnchor="middle" fontSize="12" fill="#00e5a0" fontWeight="bold">A</text>
        </g>
        <g>
          <circle cx={400} cy={440} r="14" fill="rgba(0,212,255,0.2)" stroke="#00d4ff" strokeWidth="2" />
          <text x={400} y={444} textAnchor="middle" fontSize="12" fill="#00d4ff" fontWeight="bold">B</text>
        </g>
      </svg>

      {/* AQI Zone labels at bottom */}
      <div className="flex items-center gap-6 mt-4 text-xs text-text-muted">
        <div className="flex items-center gap-2">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
          <span>AQI ZONES</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-accent-green"></span>
          <span>Good (0-100)</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-accent-orange"></span>
          <span>Moderate (101-300)</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-accent-red"></span>
          <span>Hazardous (300+)</span>
        </div>
      </div>
    </motion.div>
  );
}
