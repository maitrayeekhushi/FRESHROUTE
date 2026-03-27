"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const notifications = [
  { id: 1, type: "critical", title: "Critical AQI Zone", desc: "TRK-002 entering Okhla Industrial — AQI 420", time: "2 min ago", color: "#ff4757" },
  { id: 2, type: "warning", title: "Freshness Dropping", desc: "TRK-005 below 60% freshness. Loss risk: ₹12,500", time: "5 min ago", color: "#ff8c42" },
  { id: 3, type: "success", title: "Route Optimized", desc: "TRK-001 rerouted. Freshness saved: +18%", time: "10 min ago", color: "#00e5a0" },
];

export default function Header({ onOpenSettings, onOpenHelp, onOpenProfile }: {
  onOpenSettings: () => void;
  onOpenHelp: () => void;
  onOpenProfile: () => void;
}) {
  const [showNotifications, setShowNotifications] = useState(false);

  return (
    <motion.header
      initial={{ y: -60 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="fixed top-0 left-[68px] right-0 h-[64px] flex items-center justify-between px-8 z-30"
      style={{ background: "rgba(10,14,26,0.9)", backdropFilter: "blur(20px)", borderBottom: "1px solid var(--color-border)" }}
    >
      {/* Left: Brand */}
      <div className="flex items-center gap-4">
        <div>
          <h1 className="text-lg font-bold gradient-text-green tracking-wide">FRESH-ROUTE</h1>
          <p className="text-[10px] text-text-muted tracking-[0.2em] -mt-1">VAYU-NET ENGINE</p>
        </div>
      </div>

      {/* Center: Status indicators */}
      <div className="flex items-center gap-6 text-sm">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-accent-green pulse-dot"></span>
          <span className="text-text-secondary">System Online</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-accent-green"></span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-accent-cyan">
            <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/>
          </svg>
          <span className="text-text-secondary">5 Active Trucks</span>
        </div>
        <motion.div
          animate={{ opacity: [1, 0.6, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex items-center gap-2 px-3 py-1 rounded-full border"
          style={{ borderColor: "var(--color-accent-red)", background: "rgba(255,71,87,0.1)" }}
        >
          <span className="w-2 h-2 rounded-full bg-accent-red"></span>
          <span className="text-accent-red text-xs font-semibold">3 Red Zones Active</span>
        </motion.div>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-3">
        {/* Notification Bell */}
        <div className="relative">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative p-2 rounded-lg hover:bg-bg-card transition-colors"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-text-secondary">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>
            </svg>
            <span className="absolute -top-1 -right-1 w-5 h-5 bg-accent-red text-white text-[10px] font-bold rounded-full flex items-center justify-center">3</span>
          </motion.button>

          <AnimatePresence>
            {showNotifications && (
              <motion.div
                initial={{ opacity: 0, y: -10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                className="absolute right-0 top-12 w-[360px] glass-card overflow-hidden"
                style={{ boxShadow: "0 20px 60px rgba(0,0,0,0.5)" }}
              >
                <div className="flex items-center justify-between p-4 border-b border-border">
                  <h3 className="font-semibold">Notifications</h3>
                  <button className="text-xs text-text-muted hover:text-accent-green transition-colors">Clear all</button>
                </div>
                {notifications.map((n) => (
                  <div key={n.id} className="notification-item">
                    <div className="flex items-start gap-3">
                      <span className="w-2.5 h-2.5 rounded-full mt-1.5 flex-shrink-0" style={{ background: n.color }}></span>
                      <div>
                        <p className="font-medium text-sm">{n.title}</p>
                        <p className="text-xs text-text-secondary mt-0.5">{n.desc}</p>
                        <p className="text-[10px] text-text-muted mt-1">{n.time}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Settings */}
        <motion.button
          whileHover={{ scale: 1.1, rotate: 30 }}
          whileTap={{ scale: 0.9 }}
          onClick={onOpenSettings}
          className="p-2 rounded-lg hover:bg-bg-card transition-colors"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-text-secondary">
            <circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/>
          </svg>
        </motion.button>

        {/* Hamburger / Profile */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={onOpenProfile}
          className="p-2 rounded-lg hover:bg-bg-card transition-colors"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-text-secondary">
            <line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>
          </svg>
        </motion.button>
      </div>
    </motion.header>
  );
}
