"use client";
import { useState } from "react";
import { motion } from "framer-motion";

const locationOptions = [
  "Azadpur Mandi, Delhi",
  "Okhla Industrial, Delhi",
  "Karol Bagh, Delhi",
  "Connaught Place, Delhi",
  "Ghaziabad, UP",
  "Faridabad, Haryana",
  "Gurugram, Haryana",
  "Noida Sector 18, UP",
  "Rohini, Delhi",
  "Dwarka, Delhi",
];

const cargoTypes = [
  "Fresh Produce (High Priority)",
  "Dairy Products",
  "Frozen Goods",
  "Fresh Flowers",
  "Pharmaceuticals",
  "General Perishables",
];

export default function LocationInput({
  origin,
  destination,
  cargo,
  onOriginChange,
  onDestinationChange,
  onCargoChange,
  onCalculate,
}: {
  origin: string;
  destination: string;
  cargo: string;
  onOriginChange: (v: string) => void;
  onDestinationChange: (v: string) => void;
  onCargoChange: (v: string) => void;
  onCalculate: () => void;
}) {
  const [step, setStep] = useState<"origin" | "destination" | "ready">(origin ? (destination ? "ready" : "destination") : "origin");
  const [inputMode, setInputMode] = useState<"gps" | "manual" | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = locationOptions.filter((l) =>
    l.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleGPS = () => {
    if (step === "origin") {
      onOriginChange("Azadpur Mandi, Delhi");
      setStep("destination");
    } else {
      onDestinationChange("South Delhi, Delhi");
      setStep("ready");
    }
    setInputMode(null);
    setSearchQuery("");
  };

  const handleSelect = (loc: string) => {
    if (step === "origin") {
      onOriginChange(loc);
      setStep("destination");
    } else {
      onDestinationChange(loc);
      setStep("ready");
    }
    setInputMode(null);
    setSearchQuery("");
  };

  if (step === "ready" && origin && destination) {
    return (
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card p-5 mb-6"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-3">
              <span className="w-3 h-3 rounded-full bg-accent-green"></span>
              <div>
                <p className="text-[10px] text-text-muted uppercase tracking-wider">Origin</p>
                <p className="font-semibold text-sm">{origin}</p>
              </div>
            </div>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-text-muted">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
            <div className="flex items-center gap-3">
              <span className="w-3 h-3 rounded-full bg-accent-red"></span>
              <div>
                <p className="text-[10px] text-text-muted uppercase tracking-wider">Destination</p>
                <p className="font-semibold text-sm">{destination}</p>
              </div>
            </div>
            <div className="ml-4 px-3 py-1 rounded-lg text-xs font-medium" style={{ background: "rgba(0,229,160,0.1)", color: "var(--color-accent-green)" }}>
              🚛 {cargo}
            </div>
          </div>
          <div className="flex gap-2">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => { setStep("origin"); onOriginChange(""); onDestinationChange(""); }}
              className="px-4 py-2 rounded-lg text-xs font-medium border border-border hover:border-text-muted transition-colors text-text-secondary"
            >
              Change
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onCalculate}
              className="px-5 py-2 rounded-lg text-xs font-bold text-bg-primary"
              style={{ background: "linear-gradient(135deg, #00e5a0, #00d4ff)" }}
            >
              🔄 Calculate Route
            </motion.button>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card p-6 mb-6"
    >
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "linear-gradient(135deg, rgba(0,229,160,0.2), rgba(0,212,255,0.2))" }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--color-accent-green)" strokeWidth="2">
            <polygon points="3 11 22 2 13 21 11 13 3 11"/>
          </svg>
        </div>
        <div>
          <h3 className="font-semibold">{step === "origin" ? "Where are you?" : "Where to?"}</h3>
          <p className="text-xs text-text-muted">{step === "origin" ? "Choose how to set your starting point" : "Set your delivery destination"}</p>
        </div>
        <div className="ml-auto flex gap-1">
          <div className="w-8 h-1 rounded-full" style={{ background: "var(--color-accent-cyan)" }}></div>
          <div className="w-8 h-1 rounded-full" style={{ background: step === "destination" ? "var(--color-accent-cyan)" : "var(--color-border)" }}></div>
        </div>
      </div>

      {!inputMode ? (
        <div className="grid grid-cols-2 gap-3">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleGPS}
            className="flex items-center gap-3 p-4 rounded-xl border border-border hover:border-accent-green transition-all"
            style={{ background: "rgba(0,229,160,0.05)" }}
          >
            <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: "rgba(0,229,160,0.15)" }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--color-accent-green)" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="3"/><line x1="12" y1="2" x2="12" y2="6"/><line x1="12" y1="18" x2="12" y2="22"/><line x1="2" y1="12" x2="6" y2="12"/><line x1="18" y1="12" x2="22" y2="12"/>
              </svg>
            </div>
            <div className="text-left">
              <p className="font-semibold text-sm">Enable Location</p>
              <p className="text-[10px] text-text-muted">Auto-detect via GPS</p>
            </div>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setInputMode("manual")}
            className="flex items-center gap-3 p-4 rounded-xl border border-border hover:border-accent-cyan transition-all"
            style={{ background: "rgba(0,212,255,0.05)" }}
          >
            <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: "rgba(0,212,255,0.15)" }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--color-accent-cyan)" strokeWidth="2">
                <rect x="2" y="3" width="20" height="18" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>
              </svg>
            </div>
            <div className="text-left">
              <p className="font-semibold text-sm">Type Location</p>
              <p className="text-[10px] text-text-muted">Enter manually</p>
            </div>
          </motion.button>
        </div>
      ) : (
        <div>
          <input
            type="text"
            autoFocus
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={step === "origin" ? "Search origin location..." : "Search destination..."}
            className="w-full px-4 py-3 rounded-xl border border-border bg-bg-secondary text-sm focus:outline-none focus:border-accent-green transition-colors mb-2"
          />
          <div className="max-h-[180px] overflow-y-auto">
            {filtered.map((loc) => (
              <button
                key={loc}
                onClick={() => handleSelect(loc)}
                className="w-full text-left px-4 py-2.5 rounded-lg text-sm hover:bg-bg-card-hover transition-colors flex items-center gap-2"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--color-text-muted)" strokeWidth="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
                </svg>
                {loc}
              </button>
            ))}
          </div>
          <button onClick={() => { setInputMode(null); setSearchQuery(""); }} className="text-xs text-text-muted mt-2 hover:text-text-secondary">
            ← Back to options
          </button>
        </div>
      )}

      {step !== "origin" && (
        <div className="mt-4">
          <label className="text-[10px] text-text-muted uppercase tracking-wider block mb-1">Cargo Type</label>
          <select
            value={cargo}
            onChange={(e) => onCargoChange(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl border border-border bg-bg-secondary text-sm focus:outline-none focus:border-accent-green transition-colors appearance-none cursor-pointer"
          >
            {cargoTypes.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
      )}
    </motion.div>
  );
}
