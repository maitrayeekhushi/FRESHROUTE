"use client";
import { useState, useRef } from "react";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import LocationInput from "./components/LocationInput";
import StatsGrid from "./components/StatsGrid";
import AQIMap from "./components/AQIMap";
import FleetTracker from "./components/FleetTracker";
import RouteComparison from "./components/RouteComparison";
import FreshnessMeter from "./components/FreshnessMeter";
import GeminiInsight from "./components/GeminiInsight";
import SimulationPanel from "./components/SimulationPanel";
import { SettingsModal, HelpModal, ProfileDrawer } from "./components/Modals";
import { motion } from "framer-motion";

export default function Dashboard() {
  const [activeSection, setActiveSection] = useState("hero");
  const [origin, setOrigin] = useState("");
  const [destination, setDestination] = useState("");
  const [cargo, setCargo] = useState("Fresh Produce (High Priority)");
  const [simulationActive, setSimulationActive] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const mainRef = useRef<HTMLDivElement>(null);

  const handleNavigate = (section: string) => {
    setActiveSection(section);
    const el = document.getElementById(section);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleCalculate = () => {
    setSimulationActive(true);
  };

  return (
    <div className="min-h-screen flex">
      <Sidebar activeSection={activeSection} onNavigate={handleNavigate} />

      <div className="flex-1 ml-[68px]">
        <Header
          onOpenSettings={() => setSettingsOpen(true)}
          onOpenHelp={() => setHelpOpen(true)}
          onOpenProfile={() => setProfileOpen(true)}
        />

        <main ref={mainRef} className="pt-[80px] px-8 pb-12 max-w-[1400px] mx-auto">
          {/* Hero Section */}
          <section id="hero" className="mb-6">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="flex items-end justify-between mb-6"
            >
              <div>
                <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
                <p className="text-text-secondary text-sm mt-1">
                  Real-time AQI-optimized routing for perishable goods — Delhi NCR
                </p>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <span className="w-2 h-2 rounded-full bg-accent-green pulse-dot"></span>
                <span className="text-text-muted">Live · Updated 15s ago</span>
              </div>
            </motion.div>

            {/* Location Input */}
            <LocationInput
              origin={origin}
              destination={destination}
              cargo={cargo}
              onOriginChange={setOrigin}
              onDestinationChange={setDestination}
              onCargoChange={setCargo}
              onCalculate={handleCalculate}
            />

            {/* Stats */}
            <StatsGrid />
          </section>

          {/* Map Section */}
          <section id="map">
            <AQIMap simulationActive={simulationActive} />
          </section>

          {/* Route Comparison & Freshness */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <RouteComparison />
              <FleetTracker />
            </div>
            <div>
              <FreshnessMeter />
              <GeminiInsight />
            </div>
          </div>

          {/* Simulation */}
          <SimulationPanel
            active={simulationActive}
            onToggle={() => setSimulationActive(!simulationActive)}
          />

          {/* Footer */}
          <footer className="text-center py-8 mt-8 border-t border-border">
            <p className="text-xs text-text-muted">
              Fresh-Route Engine v2.0 · Vayu-Net · Powered by A* Routing + Gemini 2.5 AI
            </p>
            <p className="text-[10px] text-text-muted mt-1">
              Built with Next.js · Tailwind CSS · Framer Motion
            </p>
          </footer>
        </main>
      </div>

      {/* Modals */}
      <SettingsModal open={settingsOpen} onClose={() => setSettingsOpen(false)} />
      <HelpModal open={helpOpen} onClose={() => setHelpOpen(false)} />
      <ProfileDrawer open={profileOpen} onClose={() => setProfileOpen(false)} />
    </div>
  );
}
