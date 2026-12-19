"use client";

import React, { useEffect, useMemo } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { portfolioData } from "@/data/config";
import CircularGallery from "@/components/CircularGallery";
import BorderGlow from "@/components/BorderGlow";

export const DEFAULT_ACHIEVEMENTS_GALLERY = [
  { image: "/amd-hackathon.png", text: "Hackathons & AI" },
  { image: "/career.jpg", text: "Systems Engineering" },
  { image: "/aboutme.jpg", text: "Full-Stack Craft" },
  { image: "/github.jpg", text: "Open Source" },
  { image: "/linkedin.jpg", text: "Leadership" },
];

export default function AchievementsModal({ onClose }: { onClose: () => void }) {
  const galleryItems = useMemo(() => {
    if (portfolioData.achievements && portfolioData.achievements.length > 0) {
      return portfolioData.achievements.map((ach) => ({
        image: ach.image || "/amd-hackathon.png",
        text: ach.title || "Milestone",
      }));
    }
    return DEFAULT_ACHIEVEMENTS_GALLERY;
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-md p-4 sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Achievements and Gallery"
    >
      <motion.div
        initial={{ scale: 0.94, opacity: 0, y: 16 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.96, opacity: 0, y: 12 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-6xl h-[85vh] flex flex-col overflow-hidden bg-base-950/95 border border-base-800 shadow-[0_0_60px_rgba(139,92,246,0.25)] p-6 md:p-10"
      >
        {/* Top Bar */}
        <div className="flex items-start justify-between gap-4 mb-6 shrink-0">
          <div>
            <p className="font-mono text-xs tracking-[0.26em] text-sky-400 uppercase mb-2 flex items-center gap-2">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]" />
              <span>Boarding Pass Connected {'//'} Unlocked</span>
            </p>
            <h2 className="text-2xl md:text-4xl font-heading font-black tracking-tight text-white uppercase">
              Achievements &{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-400 to-sky-400">
                Gallery
              </span>
            </h2>
            <p className="text-base-400 font-mono text-xs md:text-sm mt-2">
              Drag or scroll horizontally to explore milestones, hackathons, and highlights.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <Link
              href="/achievements"
              className="hidden sm:inline-flex items-center px-3 py-2 border border-base-800 bg-base-900/70 text-base-300 hover:text-sky-400 hover:border-sky-400/50 font-mono text-xs tracking-widest uppercase transition-colors"
            >
              Full Page ↗
            </Link>
            <BorderGlow
              edgeSensitivity={25}
              glowColor="40 80 80"
              backgroundColor="transparent"
              borderRadius={0}
              glowRadius={20}
              glowIntensity={0.8}
              coneSpread={20}
              colors={["#c084fc", "#38bdf8"]}
            >
              <button
                type="button"
                onClick={onClose}
                aria-label="Close achievements gallery"
                className="px-4 py-2 bg-base-900/90 border border-base-800 text-base-200 hover:text-white font-mono text-xs tracking-widest uppercase transition-colors cursor-pointer"
              >
                Close ×
              </button>
            </BorderGlow>
          </div>
        </div>

        {/* Circular Gallery */}
        <div className="flex-1 w-full min-h-0 border border-base-800/80 bg-base-900/40 relative overflow-hidden">
          <CircularGallery
            items={galleryItems}
            bend={3}
            textColor="#ffffff"
            borderRadius={0.05}
            scrollEase={0.04}
          />
        </div>
      </motion.div>
    </motion.div>
  );
}
