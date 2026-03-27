"use client";
import { motion } from "framer-motion";

const icons = [
  { id: "dashboard", label: "Dashboard", section: "hero", svg: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>
  )},
  { id: "routes", label: "Routes", section: "map", svg: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 3v12"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 0 1-9 9"/></svg>
  )},
  { id: "trucks", label: "Fleet", section: "fleet", svg: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="1" y="3" width="15" height="13" rx="2"/><path d="M16 8h4l3 5v5h-7V8z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>
  )},
  { id: "aqi", label: "AQI Zones", section: "aqi-zones", svg: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
  )},
  { id: "freshness", label: "Freshness", section: "freshness", svg: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>
  )},
  { id: "gemini", label: "Gemini AI", section: "gemini", svg: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>
  )},
  { id: "analytics", label: "Analytics", section: "analytics", svg: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 20V10"/><path d="M12 20V4"/><path d="M6 20v-6"/></svg>
  )},
];

export default function Sidebar({ activeSection, onNavigate }: { activeSection: string; onNavigate: (section: string) => void }) {
  return (
    <motion.aside
      initial={{ x: -80 }}
      animate={{ x: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="fixed left-0 top-0 h-screen w-[68px] flex flex-col items-center py-6 z-40"
      style={{ background: "linear-gradient(180deg, rgba(10,14,26,0.98), rgba(17,24,39,0.95))", borderRight: "1px solid var(--color-border)" }}
    >
      {/* Logo */}
      <motion.div
        whileHover={{ scale: 1.1, rotate: 10 }}
        className="w-10 h-10 rounded-xl flex items-center justify-center mb-8 cursor-pointer"
        style={{ background: "linear-gradient(135deg, #00e5a0, #00d4ff)" }}
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#0a0e1a" strokeWidth="2.5">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z"/>
          <path d="M8 12l3 3 5-5"/>
        </svg>
      </motion.div>

      {/* Nav Icons */}
      <div className="flex flex-col gap-2 flex-1">
        {icons.map((icon) => (
          <motion.button
            key={icon.id}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onNavigate(icon.section)}
            className={`sidebar-icon ${activeSection === icon.section ? "active" : ""}`}
            title={icon.label}
          >
            {icon.svg}
          </motion.button>
        ))}
      </div>

      {/* Next.js Logo at bottom */}
      <div className="mt-auto opacity-40 text-xs font-bold" style={{ writingMode: "vertical-rl" }}>
        FR v2.0
      </div>
    </motion.aside>
  );
}
