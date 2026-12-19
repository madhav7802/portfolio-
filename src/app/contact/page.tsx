"use client";

import React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { portfolioData } from "@/data/config";
import BorderGlow from "@/components/BorderGlow";
import SplashCursor from "@/components/SplashCursor";
import FloatingLines from "@/components/FloatingLines";

export default function ContactPage() {
  const channels = [
    {
      label: "Direct Email",
      value: portfolioData.email,
      href: `mailto:${portfolioData.email}`,
      action: "Send Message ↗",
      colors: ["#c084fc", "#f472b6", "#38bdf8"],
    },
    {
      label: "GitHub",
      value: portfolioData.github.replace("https://", ""),
      href: portfolioData.github,
      action: "View Repositories ↗",
      colors: ["#38bdf8", "#8b5cf6"],
    },
    {
      label: "LinkedIn",
      value: "Ojasvi Bhardwaj",
      href: portfolioData.linkedin,
      action: "Connect Profile ↗",
      colors: ["#f472b6", "#38bdf8"],
    },
  ];

  return (
    <main className="min-h-screen bg-base-950 text-base-100 overflow-x-hidden relative flex flex-col justify-center selection:bg-accent-500/30">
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

      <div className="max-w-5xl mx-auto px-6 py-32 relative z-10 w-full text-center">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="mb-16"
        >
          <p className="font-mono text-xs tracking-[0.28em] text-sky-400 uppercase mb-4">
            Signal Channel {'//'} Open For Collaboration
          </p>
          <h1 className="text-4xl md:text-6xl font-heading font-black tracking-tight text-white mb-6 uppercase">
            Let&apos;s <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-400 to-sky-400">Connect</span>
          </h1>
          <p className="text-base-400 font-mono text-sm md:text-base max-w-xl mx-auto tracking-widest leading-relaxed">
            Whether you have a question, a project in mind, or just want to say hi, my inbox is always open.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
          {channels.map((channel) => (
            <BorderGlow
              key={channel.label}
              edgeSensitivity={25}
              glowColor="40 80 80"
              backgroundColor="transparent"
              borderRadius={0}
              glowRadius={24}
              glowIntensity={0.75}
              coneSpread={20}
              animated={true}
              colors={channel.colors}
            >
              <a
                href={channel.href}
                target={channel.href.startsWith("http") ? "_blank" : undefined}
                rel={channel.href.startsWith("http") ? "noreferrer" : undefined}
                className="block p-6 bg-base-900/50 backdrop-blur-md border border-base-800/70 hover:bg-base-900/80 transition-colors h-full"
              >
                <span className="font-mono text-[11px] tracking-[0.22em] text-sky-400 uppercase block mb-3">
                  {channel.label}
                </span>
                <p className="font-heading font-bold text-white text-sm md:text-base break-words mb-6">
                  {channel.value}
                </p>
                <span className="font-mono text-xs text-accent-400 uppercase tracking-widest">
                  {channel.action}
                </span>
              </a>
            </BorderGlow>
          ))}
        </div>
      </div>
    </main>
  );
}
