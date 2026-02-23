"use client";

import { motion } from "framer-motion";
import { TreePine, Heart } from "lucide-react";
import { ViewMode } from "@/types";

interface ViewToggleProps {
  mode: ViewMode;
  onChange: (mode: ViewMode) => void;
}

const MODES: { key: ViewMode; label: string; icon: React.ReactNode; color: string }[] = [
  {
    key: "wildlife",
    label: "Wildlife",
    icon: <TreePine size={13} />,
    color: "#00f5ff",
  },
  {
    key: "community",
    label: "Community",
    icon: <Heart size={13} />,
    color: "#fb923c",
  },
];

export default function ViewToggle({ mode, onChange }: ViewToggleProps) {
  return (
    <div
      className="flex items-center p-1 rounded-xl gap-1"
      style={{
        background: "rgba(5, 18, 20, 0.85)",
        border: "1px solid rgba(0,245,255,0.12)",
        backdropFilter: "blur(12px)",
      }}
    >
      {MODES.map((m) => {
        const isActive = mode === m.key;
        return (
          <button
            key={m.key}
            onClick={() => onChange(m.key)}
            className="relative flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors duration-200"
            style={{
              color: isActive ? m.color : "rgba(77,214,224,0.45)",
              zIndex: 1,
            }}
          >
            {isActive && (
              <motion.div
                layoutId="toggle-bg"
                className="absolute inset-0 rounded-lg"
                style={{
                  background: `${m.color}18`,
                  border: `1px solid ${m.color}40`,
                }}
                transition={{ type: "spring", duration: 0.35, bounce: 0.2 }}
              />
            )}
            <span className="relative z-10 flex items-center gap-1.5">
              {m.icon}
              {m.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
