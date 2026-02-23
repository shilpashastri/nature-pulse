"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Radio, Wifi } from "lucide-react";
import { Sighting, ViewMode } from "@/types";
import { CATEGORY_META, timeAgo } from "@/lib/data";

interface SightingsFeedProps {
  sightings: Sighting[];
  viewMode: ViewMode;
}

export default function SightingsFeed({ sightings, viewMode }: SightingsFeedProps) {
  const filtered = sightings
    .filter((s) => {
      const vm = CATEGORY_META[s.category].viewMode;
      if (viewMode === "wildlife") return vm === "wildlife" || vm === "both";
      if (viewMode === "community") return vm === "community" || vm === "both";
      return true;
    })
    .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());

  return (
    <aside
      className="absolute top-4 right-4 bottom-4 z-20 w-72 flex flex-col rounded-2xl overflow-hidden"
      style={{
        background: "rgba(5, 18, 20, 0.72)",
        border: "1px solid rgba(0, 245, 255, 0.12)",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        boxShadow: "0 8px 40px rgba(0,0,0,0.5), inset 0 1px 0 rgba(0,245,255,0.08)",
      }}
    >
      {/* Header */}
      <div
        className="px-4 py-3 flex items-center justify-between shrink-0"
        style={{ borderBottom: "1px solid rgba(0,245,255,0.08)" }}
      >
        <div className="flex items-center gap-2">
          <Radio size={14} className="text-[#00f5ff]" />
          <span className="text-[#00f5ff] text-xs font-mono font-bold tracking-widest uppercase">
            Live Feed
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <span
            className="inline-block w-1.5 h-1.5 rounded-full bg-[#00f5ff]"
            style={{ animation: "neon-pulse 2s ease-in-out infinite" }}
          />
          <span className="text-[#4dd6e0] text-xs opacity-60">
            {filtered.length} active
          </span>
        </div>
      </div>

      {/* Feed list */}
      <div className="flex-1 overflow-y-auto px-2 py-2 space-y-1.5">
        <AnimatePresence initial={false}>
          {filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-40 gap-3 opacity-40">
              <Wifi size={28} className="text-[#00f5ff]" />
              <p className="text-[#4dd6e0] text-xs text-center">
                No sightings in this view.
                <br />
                Be the first to report!
              </p>
            </div>
          ) : (
            filtered.map((s, i) => {
              const meta = CATEGORY_META[s.category];
              return (
                <motion.div
                  key={s.id}
                  initial={{ opacity: 0, y: -12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ delay: i * 0.03 }}
                  className="group px-3 py-2.5 rounded-xl cursor-pointer transition-all duration-200"
                  style={{
                    background: "rgba(0,245,255,0.03)",
                    border: "1px solid rgba(0,245,255,0.07)",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLDivElement).style.background = `${meta.color}0d`;
                    (e.currentTarget as HTMLDivElement).style.borderColor = `${meta.color}30`;
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLDivElement).style.background = "rgba(0,245,255,0.03)";
                    (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(0,245,255,0.07)";
                  }}
                >
                  <div className="flex items-start gap-2.5">
                    <div
                      className="shrink-0 w-8 h-8 rounded-lg flex items-center justify-center text-base mt-0.5"
                      style={{
                        background: `${meta.color}18`,
                        border: `1px solid ${meta.color}35`,
                      }}
                    >
                      {meta.emoji}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-1 mb-0.5">
                        <span
                          className="text-xs font-semibold truncate"
                          style={{ color: meta.color }}
                        >
                          {meta.label}
                        </span>
                        <span className="text-[10px] text-[#4dd6e0] opacity-50 shrink-0">
                          {timeAgo(s.timestamp)}
                        </span>
                      </div>
                      {s.description && (
                        <p className="text-[#b0d8d8] text-xs leading-snug line-clamp-2 mb-1">
                          {s.description}
                        </p>
                      )}
                      {s.location && (
                        <div className="flex items-center gap-1">
                          <span className="text-[10px] opacity-50">📍</span>
                          <span className="text-[10px] text-[#4dd6e0] opacity-60 truncate">
                            {s.location}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })
          )}
        </AnimatePresence>
      </div>

      {/* Footer */}
      <div
        className="px-4 py-2.5 shrink-0 flex items-center justify-center"
        style={{ borderTop: "1px solid rgba(0,245,255,0.08)" }}
      >
        <span className="text-[10px] text-[#4dd6e0] opacity-40 font-mono tracking-wider">
          NATURE PULSE v1.0 • LIVE
        </span>
      </div>
    </aside>
  );
}
