"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { portfolioData } from "@/data/config";
import BorderGlow from "@/components/BorderGlow";
import SplashCursor from "@/components/SplashCursor";
import CircularGallery from "@/components/CircularGallery";
import FloatingLines from "@/components/FloatingLines";
import { DEFAULT_ACHIEVEMENTS_GALLERY } from "@/components/AchievementsModal";

export default function AchievementsPage() {
  const galleryItems = useMemo(() => {
    if (portfolioData.achievements && portfolioData.achievements.length > 0) {
      return portfolioData.achievements.map((ach) => ({
        image: ach.image || "/amd-hackathon.png",
        text: ach.title || "Milestone",
      }));
    }

    return DEFAULT_ACHIEVEMENTS_GALLERY;
  }, []);

  return (
    <main className="h-screen w-full bg-base-950 text-base-100 overflow-hidden relative flex flex-col selection:bg-accent-500/30">
      {/* FloatingLines Background */}
      <div className="fixed inset-0 z-0 opacity-25 pointer-events-none">
        <FloatingLines
          enabledWaves={["middle", "bottom"]}
          lineCount={[8, 12]}
          lineDistance={[8, 5]}
          bendRadius={4.5}
          bendStrength={-0.4}
          interactive={true}
          parallax={true}
        />
      </div>

      <SplashCursor
        RAINBOW_MODE={false}
        COLOR="#ffffff"
        BACK_COLOR={{ r: 0, g: 0, b: 0 }}
        DENSITY_DISSIPATION={4.5}
        VELOCITY_DISSIPATION={2.5}
      />

      {/* Back Button */}
      <div className="fixed top-8 left-8 z-50">
        <BorderGlow
          edgeSensitivity={30}
          glowColor="40 80 80"
          backgroundColor="transparent"
          borderRadius={0}
          glowRadius={40}
          glowIntensity={1.0}
          coneSpread={25}
          animated={true}
          colors={["#c084fc", "#f472b6", "#38bdf8"]}
        >
          <Link
            href="/"
            className="group flex items-center gap-2 px-6 py-3 bg-base-900/80 backdrop-blur-md border border-base-800 text-base-300 font-mono text-sm tracking-widest hover:text-accent-400 hover:border-accent-500/50 transition-all rounded-none"
          >
            <span className="opacity-70 group-hover:-translate-x-1 transition-transform">←</span>
            <span>Back To Origin</span>
          </Link>
        </BorderGlow>
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 pt-28 pb-10 flex flex-col flex-1 min-h-0">
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="text-center md:text-left mb-6 shrink-0"
        >
          <p className="font-mono text-xs tracking-[0.28em] text-sky-400 uppercase mb-3">
            Milestones {'//'} Drag or Scroll to Explore
          </p>
          <h1 className="text-3xl md:text-5xl font-heading font-black tracking-tight text-white uppercase">
            Achievements & <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-400 to-sky-400">Gallery</span>
          </h1>
        </motion.div>

        <div className="flex-1 w-full min-h-0 rounded-none border border-base-800/70 bg-base-900/30 backdrop-blur-sm relative overflow-hidden">
          <CircularGallery
            items={galleryItems}
            bend={3}
            textColor="#ffffff"
            borderRadius={0.05}
            scrollEase={0.04}
          />
        </div>
      </div>
    </main>
  );
}
