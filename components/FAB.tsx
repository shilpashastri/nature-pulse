"use client";

import { motion } from "framer-motion";
import { Plus } from "lucide-react";

interface FABProps {
  onClick: () => void;
}

export default function FAB({ onClick }: FABProps) {
  return (
    <motion.button
      onClick={onClick}
      className="absolute bottom-14 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 px-5 py-3 rounded-full font-bold text-sm tracking-wide"
      style={{
        background: "rgba(0,245,255,0.12)",
        border: "1.5px solid rgba(0,245,255,0.5)",
        color: "#00f5ff",
        boxShadow:
          "0 0 20px rgba(0,245,255,0.2), 0 0 60px rgba(0,245,255,0.08), 0 4px 20px rgba(0,0,0,0.5)",
        backdropFilter: "blur(12px)",
      }}
      whileHover={{
        scale: 1.05,
        boxShadow:
          "0 0 30px rgba(0,245,255,0.35), 0 0 80px rgba(0,245,255,0.15), 0 4px 20px rgba(0,0,0,0.5)",
      }}
      whileTap={{ scale: 0.96 }}
      initial={{ y: 40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.5, type: "spring", bounce: 0.4 }}
    >
      <Plus size={16} strokeWidth={2.5} />
      Report Sighting
    </motion.button>
  );
}
