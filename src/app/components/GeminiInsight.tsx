"use client";
import { motion } from "framer-motion";

export default function GeminiInsight() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.7 }}
      id="gemini"
      className="glass-card p-6 mb-6"
    >
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2">
          <div className="w-1 h-5 rounded-full bg-accent-purple"></div>
          <h3 className="font-semibold text-lg">Gemini Insight Engine</h3>
        </div>
        <span className="px-3 py-1 rounded-full text-[10px] font-bold bg-accent-purple/20 text-accent-purple border border-accent-purple/30">
          AI PREDICTIVE
        </span>
      </div>

      <div className="space-y-4">
        {/* Shelf-Life Reduction */}
        <div className="rounded-xl border border-border p-4" style={{ background: "rgba(17,24,39,0.5)" }}>
          <p className="text-[10px] text-text-muted uppercase tracking-wider mb-1">SHELF-LIFE REDUCTION</p>
          <div className="flex items-baseline gap-2">
            <p className="text-3xl font-bold text-accent-green">4.2%</p>
            <p className="text-xs text-text-secondary">vs 28% standard</p>
          </div>
        </div>

        {/* Contamination Risk */}
        <div className="rounded-xl border border-border p-4" style={{ background: "rgba(17,24,39,0.5)" }}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[10px] text-text-muted uppercase tracking-wider mb-1">CONTAMINATION RISK</p>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-accent-green"></span>
                <p className="text-2xl font-bold">Low</p>
              </div>
            </div>
            <p className="text-xs text-text-muted">Score: 0.12</p>
          </div>
        </div>

        {/* Economic Impact */}
        <div className="rounded-xl border border-border p-4" style={{ background: "rgba(17,24,39,0.5)" }}>
          <p className="text-[10px] text-text-muted uppercase tracking-wider mb-1">ECONOMIC IMPACT</p>
          <div className="flex items-baseline gap-2">
            <p className="text-3xl font-bold text-accent-green">₹17,200</p>
            <p className="text-xs text-text-secondary">saved / shipment</p>
          </div>
        </div>

        {/* AI Recommendation */}
        <div className="rounded-xl p-4" style={{ background: "linear-gradient(135deg, rgba(168,85,247,0.1), rgba(0,229,160,0.05))", border: "1px solid rgba(168,85,247,0.2)" }}>
          <div className="flex items-start gap-3">
            <span className="text-lg">🤖</span>
            <div>
              <p className="text-xs font-medium text-accent-purple mb-1">AI Recommendation</p>
              <p className="text-xs text-text-secondary leading-relaxed">
                Take the optimized AQI-aware route via Rohini → Dwarka → Gurugram bypass. 
                This adds ~7 min but preserves <span className="text-accent-green font-medium">96% freshness</span> vs 72% via standard route.
                Expected savings: <span className="text-accent-green font-medium">₹17,200 per shipment</span>.
              </p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
