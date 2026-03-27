"use client";
import { motion, AnimatePresence } from "framer-motion";

export function SettingsModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center"
          style={{ background: "rgba(0,0,0,0.6)", backdropFilter: "blur(8px)" }}
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 20 }}
            className="glass-card p-8 w-[480px] max-h-[80vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold">Settings</h2>
              <button onClick={onClose} className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-bg-card-hover transition-colors">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
              </button>
            </div>

            <div className="space-y-5">
              <div>
                <label className="text-xs text-text-muted uppercase tracking-wider block mb-2">Region</label>
                <select className="w-full px-4 py-2.5 rounded-xl border border-border bg-bg-secondary text-sm focus:outline-none focus:border-accent-green">
                  <option>Delhi NCR, India</option>
                  <option>Mumbai, India</option>
                  <option>Bangalore, India</option>
                </select>
              </div>

              <div>
                <label className="text-xs text-text-muted uppercase tracking-wider block mb-2">AQI Data Source</label>
                <select className="w-full px-4 py-2.5 rounded-xl border border-border bg-bg-secondary text-sm focus:outline-none focus:border-accent-green">
                  <option>CPCB (India)</option>
                  <option>OpenAQ</option>
                  <option>IQAir</option>
                </select>
              </div>

              <div>
                <label className="text-xs text-text-muted uppercase tracking-wider block mb-2">Refresh Interval</label>
                <select className="w-full px-4 py-2.5 rounded-xl border border-border bg-bg-secondary text-sm focus:outline-none focus:border-accent-green">
                  <option>Every 15 seconds</option>
                  <option>Every 30 seconds</option>
                  <option>Every 1 minute</option>
                  <option>Every 5 minutes</option>
                </select>
              </div>

              <div className="flex items-center justify-between p-4 rounded-xl border border-border">
                <div>
                  <p className="text-sm font-medium">Dark Mode</p>
                  <p className="text-xs text-text-muted">Always enabled</p>
                </div>
                <div className="w-10 h-6 rounded-full bg-accent-green relative cursor-pointer">
                  <div className="w-4 h-4 rounded-full bg-white absolute right-1 top-1"></div>
                </div>
              </div>

              <div className="flex items-center justify-between p-4 rounded-xl border border-border">
                <div>
                  <p className="text-sm font-medium">Sound Alerts</p>
                  <p className="text-xs text-text-muted">For critical AQI zones</p>
                </div>
                <div className="w-10 h-6 rounded-full bg-bg-secondary relative cursor-pointer border border-border">
                  <div className="w-4 h-4 rounded-full bg-text-muted absolute left-1 top-1"></div>
                </div>
              </div>

              <div className="flex items-center justify-between p-4 rounded-xl border border-border">
                <div>
                  <p className="text-sm font-medium">Gemini AI Predictions</p>
                  <p className="text-xs text-text-muted">AI-powered freshness insights</p>
                </div>
                <div className="w-10 h-6 rounded-full bg-accent-green relative cursor-pointer">
                  <div className="w-4 h-4 rounded-full bg-white absolute right-1 top-1"></div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function HelpModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center"
          style={{ background: "rgba(0,0,0,0.6)", backdropFilter: "blur(8px)" }}
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 20 }}
            className="glass-card p-8 w-[520px] max-h-[80vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold">Help & Documentation</h2>
              <button onClick={onClose} className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-bg-card-hover transition-colors">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
              </button>
            </div>

            <div className="space-y-4">
              <div className="rounded-xl border border-border p-4">
                <h4 className="font-medium text-sm mb-1">🗺️ AQI Heatmap</h4>
                <p className="text-xs text-text-secondary">Interactive map showing real-time Air Quality Index across Delhi NCR. Red zones indicate hazardous AQI (&gt;300), orange zones are moderate (101-300), and green zones are safe (&lt;100).</p>
              </div>
              <div className="rounded-xl border border-border p-4">
                <h4 className="font-medium text-sm mb-1">🧭 Route Optimization</h4>
                <p className="text-xs text-text-secondary">The A* routing engine calculates two paths: the shortest distance route and the AQI-optimized route. The engine weights 40% distance + 60% AQI exposure to find the freshest route.</p>
              </div>
              <div className="rounded-xl border border-border p-4">
                <h4 className="font-medium text-sm mb-1">🤖 Gemini AI Predictions</h4>
                <p className="text-xs text-text-secondary">Google Gemini 2.5 AI analyzes route conditions to predict shelf-life reduction, contamination risk, and economic impact for each shipment.</p>
              </div>
              <div className="rounded-xl border border-border p-4">
                <h4 className="font-medium text-sm mb-1">🚛 Fleet Tracking</h4>
                <p className="text-xs text-text-secondary">Monitor all active trucks in real-time. Track speed, AQI exposure, and cargo freshness for each vehicle in the fleet.</p>
              </div>
              <div className="rounded-xl border border-border p-4">
                <h4 className="font-medium text-sm mb-1">📊 Simulation</h4>
                <p className="text-xs text-text-secondary">Run route simulations to visualize truck movement along the optimized path. Watch freshness and profit metrics update in real-time.</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function ProfileDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40"
            style={{ background: "rgba(0,0,0,0.4)" }}
            onClick={onClose}
          />
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-screen w-[400px] z-50 p-6"
            style={{ background: "var(--color-bg-primary)", borderLeft: "1px solid var(--color-border)" }}
          >
            <div className="flex items-center justify-between mb-8">
              <div></div>
              <div className="flex items-center gap-3">
                <button className="p-2 rounded-lg hover:bg-bg-card transition-colors">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-text-secondary">
                    <circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>
                  </svg>
                </button>
                <button onClick={onClose} className="p-2 rounded-lg hover:bg-bg-card transition-colors">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                  </svg>
                </button>
              </div>
            </div>

            {/* Profile Info */}
            <div className="glass-card p-5 mb-5">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-xl flex items-center justify-center" style={{ background: "linear-gradient(135deg, rgba(0,229,160,0.2), rgba(0,212,255,0.2))" }}>
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--color-accent-green)" strokeWidth="2">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold text-lg">Khushi Maitrayee</h3>
                  <p className="text-xs text-text-muted">Fleet Operations Manager</p>
                </div>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="ml-auto text-text-muted">
                  <path d="M9 18l6-6-6-6"/>
                </svg>
              </div>
            </div>

            {/* Location */}
            <div className="glass-card p-5 mb-5">
              <p className="text-[10px] text-text-muted uppercase tracking-wider mb-3">📍 LOCATION</p>
              <div className="space-y-3">
                <div>
                  <p className="text-[10px] text-accent-red uppercase tracking-wider">CURRENT</p>
                  <p className="font-medium text-sm">Not set</p>
                </div>
                <div>
                  <p className="text-[10px] text-accent-green uppercase tracking-wider">DESTINATION</p>
                  <p className="font-medium text-sm">Not set</p>
                </div>
              </div>
              <p className="text-xs text-text-muted mt-3">State: Delhi NCR, India</p>
            </div>

            {/* Sign Out */}
            <button className="flex items-center gap-3 px-5 py-4 w-full text-left hover:bg-bg-card rounded-xl transition-colors">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-text-muted">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>
              </svg>
              <span className="text-sm text-text-secondary">Sign Out</span>
            </button>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
