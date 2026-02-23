"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, MapPin, Loader2, CheckCircle } from "lucide-react";
import { Category, Sighting } from "@/types";
import { CATEGORY_META } from "@/lib/data";

interface ReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (sighting: Omit<Sighting, "id" | "timestamp">) => void;
  prefilledLat?: number;
  prefilledLng?: number;
}

type Step = "category" | "location" | "details" | "success";

type CatEntry = [Category, (typeof CATEGORY_META)[Category]];

const ALL_CATEGORIES = Object.entries(CATEGORY_META) as CatEntry[];

const CATEGORY_GROUPS: { label: string; flag: string; entries: CatEntry[] }[] = [
  {
    label: "General",
    flag: "🌍",
    entries: ALL_CATEGORIES.filter(([, v]) => !v.region),
  },
  {
    label: "United States",
    flag: "🇺🇸",
    entries: ALL_CATEGORIES.filter(([, v]) => v.region === "US"),
  },
  {
    label: "India",
    flag: "🇮🇳",
    entries: ALL_CATEGORIES.filter(([, v]) => v.region === "India"),
  },
];

export default function ReportModal({
  isOpen,
  onClose,
  onSubmit,
  prefilledLat,
  prefilledLng,
}: ReportModalProps) {
  const [step, setStep] = useState<Step>("category");
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [lat, setLat] = useState<number | null>(prefilledLat ?? null);
  const [lng, setLng] = useState<number | null>(prefilledLng ?? null);
  const [description, setDescription] = useState("");
  const [locationName, setLocationName] = useState("");
  const [geoLoading, setGeoLoading] = useState(false);
  const [geoError, setGeoError] = useState("");

  // Reset on open
  useEffect(() => {
    if (isOpen) {
      setStep("category");
      setSelectedCategory(null);
      setLat(prefilledLat ?? null);
      setLng(prefilledLng ?? null);
      setDescription("");
      setLocationName("");
      setGeoError("");
    }
  }, [isOpen, prefilledLat, prefilledLng]);

  const handleGetLocation = () => {
    if (!navigator.geolocation) {
      setGeoError("Geolocation not supported by your browser.");
      return;
    }
    setGeoLoading(true);
    setGeoError("");
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLat(pos.coords.latitude);
        setLng(pos.coords.longitude);
        setGeoLoading(false);
      },
      (err) => {
        setGeoError(`Location error: ${err.message}`);
        setGeoLoading(false);
      },
      { timeout: 10000 }
    );
  };

  const handleSubmit = () => {
    if (!selectedCategory || lat === null || lng === null) return;
    onSubmit({
      category: selectedCategory,
      lat,
      lng,
      description: description.trim() || undefined,
      location: locationName.trim() || `${lat.toFixed(4)}, ${lng.toFixed(4)}`,
      reporter: "you",
    });
    setStep("success");
    setTimeout(() => {
      onClose();
    }, 1800);
  };

  const meta = selectedCategory ? CATEGORY_META[selectedCategory] : null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 20 }}
            transition={{ type: "spring", duration: 0.4, bounce: 0.2 }}
          >
            <div
              className="relative w-full max-w-md rounded-2xl overflow-hidden"
              style={{
                background: "rgba(5, 18, 20, 0.95)",
                border: "1px solid rgba(0, 245, 255, 0.2)",
                boxShadow: "0 0 40px rgba(0, 245, 255, 0.1), 0 20px 60px rgba(0,0,0,0.7)",
              }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div
                className="flex items-center justify-between px-6 py-4"
                style={{ borderBottom: "1px solid rgba(0,245,255,0.1)" }}
              >
                <div className="flex items-center gap-2">
                  <span className="text-[#00f5ff] text-sm font-mono font-semibold tracking-widest uppercase">
                    Report Sighting
                  </span>
                  {meta && (
                    <span
                      className="text-xs px-2 py-0.5 rounded-full font-medium"
                      style={{
                        background: `${meta.color}20`,
                        border: `1px solid ${meta.color}40`,
                        color: meta.color,
                      }}
                    >
                      {meta.emoji} {meta.label}
                    </span>
                  )}
                </div>
                <button
                  onClick={onClose}
                  className="text-[#4dd6e0] hover:text-[#00f5ff] transition-colors p-1 rounded-lg hover:bg-[#00f5ff10]"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Step indicator */}
              {step !== "success" && (
                <div className="flex gap-1.5 px-6 pt-4">
                  {(["category", "location", "details"] as Step[]).map((s, i) => (
                    <div
                      key={s}
                      className="h-0.5 flex-1 rounded-full transition-all duration-300"
                      style={{
                        background:
                          step === s
                            ? "#00f5ff"
                            : i < ["category", "location", "details"].indexOf(step)
                            ? "rgba(0,245,255,0.4)"
                            : "rgba(0,245,255,0.15)",
                      }}
                    />
                  ))}
                </div>
              )}

              <div className="p-6">
                {/* Step 1: Category */}
                {step === "category" && (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                  >
                    <p className="text-[#4dd6e0] text-sm mb-3 opacity-80">
                      What did you spot?
                    </p>
                    <div className="space-y-4 max-h-72 overflow-y-auto pr-1">
                      {CATEGORY_GROUPS.map((group) => (
                        <div key={group.label}>
                          <p className="text-[10px] font-mono tracking-widest uppercase text-[#4dd6e0] opacity-50 mb-2 flex items-center gap-1.5">
                            <span>{group.flag}</span>
                            <span>{group.label}</span>
                          </p>
                          <div className="grid grid-cols-4 gap-2">
                            {group.entries.map(([key, cat]) => (
                              <button
                                key={key}
                                onClick={() => {
                                  setSelectedCategory(key);
                                  setStep("location");
                                }}
                                className="flex flex-col items-center gap-1.5 p-2.5 rounded-xl transition-all duration-200"
                                style={{
                                  background: "rgba(0,245,255,0.04)",
                                  border: `1px solid rgba(0,245,255,0.12)`,
                                }}
                                onMouseEnter={(e) => {
                                  (e.currentTarget as HTMLButtonElement).style.background = `${cat.color}15`;
                                  (e.currentTarget as HTMLButtonElement).style.borderColor = `${cat.color}50`;
                                }}
                                onMouseLeave={(e) => {
                                  (e.currentTarget as HTMLButtonElement).style.background = "rgba(0,245,255,0.04)";
                                  (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(0,245,255,0.12)";
                                }}
                              >
                                <span className="text-xl">{cat.emoji}</span>
                                <span
                                  className="text-[10px] font-medium text-center leading-tight"
                                  style={{ color: cat.color }}
                                >
                                  {cat.label}
                                </span>
                              </button>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* Step 2: Location */}
                {step === "location" && (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-4"
                  >
                    <p className="text-[#4dd6e0] text-sm opacity-80">
                      Pin the location
                    </p>

                    <button
                      onClick={handleGetLocation}
                      disabled={geoLoading}
                      className="w-full flex items-center justify-center gap-2 py-3 rounded-xl font-medium text-sm transition-all duration-200 disabled:opacity-50"
                      style={{
                        background: "rgba(0,245,255,0.08)",
                        border: "1px solid rgba(0,245,255,0.25)",
                        color: "#00f5ff",
                      }}
                    >
                      {geoLoading ? (
                        <Loader2 size={16} className="animate-spin" />
                      ) : (
                        <MapPin size={16} />
                      )}
                      {geoLoading ? "Locating..." : "Use My Current Location"}
                    </button>

                    {geoError && (
                      <p className="text-red-400 text-xs">{geoError}</p>
                    )}

                    {lat !== null && lng !== null && (
                      <div
                        className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs"
                        style={{
                          background: "rgba(0,245,255,0.06)",
                          border: "1px solid rgba(0,245,255,0.15)",
                          color: "#4dd6e0",
                        }}
                      >
                        <MapPin size={12} className="text-[#00f5ff]" />
                        <span>
                          {lat.toFixed(5)}, {lng.toFixed(5)}
                        </span>
                      </div>
                    )}

                    <div>
                      <label className="text-xs text-[#4dd6e0] opacity-70 mb-1 block">
                        Location Name (optional)
                      </label>
                      <input
                        type="text"
                        value={locationName}
                        onChange={(e) => setLocationName(e.target.value)}
                        placeholder="e.g. Golden Gardens Park"
                        className="w-full px-3 py-2 rounded-lg text-sm outline-none transition-all"
                        style={{
                          background: "rgba(0,245,255,0.05)",
                          border: "1px solid rgba(0,245,255,0.15)",
                          color: "#e0f7f7",
                        }}
                        onFocus={(e) =>
                          (e.target.style.borderColor = "rgba(0,245,255,0.4)")
                        }
                        onBlur={(e) =>
                          (e.target.style.borderColor = "rgba(0,245,255,0.15)")
                        }
                      />
                    </div>

                    <div className="flex gap-2 pt-2">
                      <button
                        onClick={() => setStep("category")}
                        className="flex-1 py-2.5 rounded-xl text-sm transition-colors"
                        style={{
                          background: "rgba(255,255,255,0.04)",
                          border: "1px solid rgba(255,255,255,0.1)",
                          color: "#4dd6e0",
                        }}
                      >
                        Back
                      </button>
                      <button
                        onClick={() => setStep("details")}
                        disabled={lat === null || lng === null}
                        className="flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all disabled:opacity-40"
                        style={{
                          background: "rgba(0,245,255,0.15)",
                          border: "1px solid rgba(0,245,255,0.35)",
                          color: "#00f5ff",
                        }}
                      >
                        Continue
                      </button>
                    </div>
                  </motion.div>
                )}

                {/* Step 3: Details */}
                {step === "details" && (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-4"
                  >
                    <p className="text-[#4dd6e0] text-sm opacity-80">
                      Any details to share?
                    </p>
                    <textarea
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder="Describe what you saw — behaviour, count, direction..."
                      rows={4}
                      className="w-full px-3 py-2.5 rounded-xl text-sm outline-none resize-none transition-all"
                      style={{
                        background: "rgba(0,245,255,0.05)",
                        border: "1px solid rgba(0,245,255,0.15)",
                        color: "#e0f7f7",
                      }}
                      onFocus={(e) =>
                        (e.target.style.borderColor = "rgba(0,245,255,0.4)")
                      }
                      onBlur={(e) =>
                        (e.target.style.borderColor = "rgba(0,245,255,0.15)")
                      }
                    />
                    <div className="flex gap-2">
                      <button
                        onClick={() => setStep("location")}
                        className="flex-1 py-2.5 rounded-xl text-sm transition-colors"
                        style={{
                          background: "rgba(255,255,255,0.04)",
                          border: "1px solid rgba(255,255,255,0.1)",
                          color: "#4dd6e0",
                        }}
                      >
                        Back
                      </button>
                      <button
                        onClick={handleSubmit}
                        className="flex-1 py-2.5 rounded-xl text-sm font-bold tracking-wide transition-all neon-pulse"
                        style={{
                          background: "rgba(0,245,255,0.15)",
                          border: "1px solid rgba(0,245,255,0.5)",
                          color: "#00f5ff",
                        }}
                      >
                        Submit Sighting
                      </button>
                    </div>
                  </motion.div>
                )}

                {/* Success */}
                {step === "success" && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center gap-4 py-4"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", delay: 0.1, bounce: 0.5 }}
                    >
                      <CheckCircle size={52} className="text-[#00f5ff]" />
                    </motion.div>
                    <p className="text-[#00f5ff] font-semibold text-lg">
                      Sighting Reported!
                    </p>
                    <p className="text-[#4dd6e0] text-sm opacity-70 text-center">
                      Your {meta?.emoji} {meta?.label} sighting is now live on
                      the map.
                    </p>
                  </motion.div>
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
