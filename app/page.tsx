"use client";

import dynamic from "next/dynamic";
import { useState, useCallback } from "react";
import { Sighting, ViewMode } from "@/types";
import { MOCK_SIGHTINGS } from "@/lib/data";
import SightingsFeed from "@/components/SightingsFeed";
import ReportModal from "@/components/ReportModal";
import Header from "@/components/Header";
import FAB from "@/components/FAB";

// MapView uses browser APIs — load client-side only
const MapView = dynamic(() => import("@/components/MapView"), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 flex items-center justify-center bg-[#0a0f0f]">
      <div className="flex flex-col items-center gap-3">
        <div
          className="w-12 h-12 rounded-full border-2 animate-spin"
          style={{ borderColor: "rgba(0,245,255,0.4)", borderTopColor: "transparent" }}
        />
        <p className="text-[#00f5ff] text-xs font-mono tracking-widest opacity-70">
          LOADING MAP...
        </p>
      </div>
    </div>
  ),
});

export default function Home() {
  const [sightings, setSightings] = useState<Sighting[]>(MOCK_SIGHTINGS);
  const [viewMode, setViewMode] = useState<ViewMode>("wildlife");
  const [modalOpen, setModalOpen] = useState(false);
  const [pendingLat, setPendingLat] = useState<number | undefined>();
  const [pendingLng, setPendingLng] = useState<number | undefined>();

  const handleMapClick = useCallback((lat: number, lng: number) => {
    setPendingLat(lat);
    setPendingLng(lng);
  }, []);

  const handleFABClick = () => {
    setPendingLat(undefined);
    setPendingLng(undefined);
    setModalOpen(true);
  };

  const handleSubmitSighting = useCallback(
    (data: Omit<Sighting, "id" | "timestamp">) => {
      const newSighting: Sighting = {
        ...data,
        id: `user-${Date.now()}`,
        timestamp: new Date(),
      };
      setSightings((prev) => [newSighting, ...prev]);
    },
    []
  );

  return (
    <main className="relative w-screen h-screen overflow-hidden bg-[#0a0f0f]">
      {/* Full-screen map */}
      <MapView
        sightings={sightings}
        viewMode={viewMode}
        onMapClick={handleMapClick}
      />

      {/* Header overlay */}
      <Header
        viewMode={viewMode}
        onViewChange={setViewMode}
        sightingCount={sightings.length}
      />

      {/* Glassmorphism sidebar feed */}
      <SightingsFeed sightings={sightings} viewMode={viewMode} />

      {/* Floating Action Button */}
      <FAB onClick={handleFABClick} />

      {/* Report Modal */}
      <ReportModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleSubmitSighting}
        prefilledLat={pendingLat}
        prefilledLng={pendingLng}
      />
    </main>
  );
}
