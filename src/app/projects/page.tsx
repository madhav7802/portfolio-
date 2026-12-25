"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { useGitHubProjects } from "@/hooks/useGitHubProjects";
import BorderGlow from "@/components/BorderGlow";
import SplashCursor from "@/components/SplashCursor";
import ChromaGrid from "@/components/ChromaGrid";
import FloatingLines from "@/components/FloatingLines";

const CARD_THEMES = [
  { border: "#8b5cf6", grad: "linear-gradient(145deg, rgba(139,92,246,0.28), #09090b)" },
  { border: "#38bdf8", grad: "linear-gradient(210deg, rgba(56,189,248,0.28), #09090b)" },
  { border: "#f472b6", grad: "linear-gradient(165deg, rgba(244,114,182,0.28), #09090b)" },
  { border: "#10b981", grad: "linear-gradient(195deg, rgba(16,185,129,0.28), #09090b)" },
];

export default function ProjectsPage() {
  const projects = useGitHubProjects();

  const gridItems = useMemo(
    () =>
      projects.map((p, i) => {
        const theme = CARD_THEMES[i % CARD_THEMES.length];
        return {
          image: p.image,
          title: p.title,
          subtitle: p.description,
          handle: p.tags.slice(0, 2).join(" · "),
          borderColor: theme.border,
          gradient: theme.grad,
          url: p.liveUrl || p.link,
        };
      }),
    [projects]
  );

  return (
    <main className="min-h-screen bg-base-950 text-base-100 overflow-x-hidden relative selection:bg-accent-500/30">
      {/* FloatingLines Background */}
      <div className="fixed inset-0 z-0 opacity-35 pointer-events-none">
        <FloatingLines
          enabledWaves={["top", "middle", "bottom"]}
          lineCount={[8, 12, 16]}
          lineDistance={[8, 6, 4]}
          bendRadius={5.0}
          bendStrength={-0.5}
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

      <div className="max-w-6xl mx-auto px-6 py-32 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-16 text-center"
        >
          <p className="font-mono text-xs tracking-[0.28em] text-sky-400 uppercase mb-4">
            Selected Works {'//'} Systems & Interfaces
          </p>
          <h1 className="text-4xl md:text-6xl font-heading font-black tracking-tight text-white mb-6 uppercase">
            Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-400 to-sky-400">Projects</span>
          </h1>
          <p className="text-base-400 font-mono text-sm md:text-base max-w-2xl mx-auto tracking-widest leading-relaxed">
            A deeper dive into the scalable web applications, design systems, and interactive experiences I build.
          </p>
        </motion.div>

        <div className="w-full relative min-h-[420px]">
          <ChromaGrid
            items={gridItems}
            radius={300}
            damping={0.45}
            fadeOut={0.6}
            ease="power3.out"
          />
        </div>
      </div>
    </main>
  );
}
