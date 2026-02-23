"use client";

import { Activity } from "lucide-react";
import ViewToggle from "./ViewToggle";
import { ViewMode } from "@/types";

interface HeaderProps {
  viewMode: ViewMode;
  onViewChange: (mode: ViewMode) => void;
  sightingCount: number;
}

export default function Header({ viewMode, onViewChange, sightingCount }: HeaderProps) {
  return (
    <header
      className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between px-5 py-3"
      style={{
        background:
          "linear-gradient(to bottom, rgba(5,18,20,0.92) 0%, rgba(5,18,20,0.0) 100%)",
        pointerEvents: "none",
      }}
    >
      {/* Logo */}
      <div className="flex items-center gap-2.5" style={{ pointerEvents: "auto" }}>
        <div
          className="w-8 h-8 rounded-lg flex items-center justify-center neon-pulse"
          style={{
            background: "rgba(0,245,255,0.12)",
            border: "1px solid rgba(0,245,255,0.35)",
          }}
        >
          <Activity size={16} className="text-[#00f5ff]" />
        </div>
        <div>
          <h1 className="text-sm font-bold text-[#00f5ff] tracking-wider leading-none font-mono">
            NATURE PULSE
          </h1>
          <p className="text-[10px] text-[#4dd6e0] opacity-50 tracking-widest leading-none mt-0.5">
            {sightingCount} LIVE SIGHTINGS
          </p>
        </div>
      </div>

      {/* Toggle */}
      <div style={{ pointerEvents: "auto" }}>
        <ViewToggle mode={viewMode} onChange={onViewChange} />
      </div>
    </header>
  );
}
