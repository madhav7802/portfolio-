"use client";

import { useEffect, useRef, useCallback } from "react";
import dynamic from "next/dynamic";
import type { Application, SPEObject } from "@splinetool/runtime";
import BorderGlow from "@/components/BorderGlow";
import TrueFocus from "@/components/TrueFocus";

const BOARDING_PASS_GROUP_ID = "a0577b66-6032-4885-8e6a-0ae45743c0cd";
// From scene.splinecode: State z ≈ -81.41 -> State 2 (connected) z ≈ -45.42 (~36 units)
const CONNECTED_Z_THRESHOLD = -47.0;
const MIN_CONNECTED_TRAVEL = 33.5;

const SplineFallback = () => (
  <div className="w-full h-full bg-gradient-to-br from-base-950 via-black to-base-900" />
);

const Spline = dynamic(() => import("@splinetool/react-spline"), {
  ssr: false,
  loading: SplineFallback,
});

export default function Hero({
  onDiscover,
  onOpenAchievements,
  isAchievementsOpen = false,
}: {
  onDiscover?: () => void;
  onOpenAchievements?: () => void;
  isAchievementsOpen?: boolean;
}) {
  const splineRef = useRef<Application | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const boardingGroupRef = useRef<SPEObject | null>(null);
  const initialStateRef = useRef<string | number | undefined>(undefined);
  const initialPosRef = useRef<{ x: number; y: number; z: number } | null>(null);
  const wasConnectedRef = useRef(false);
  const isTransitioningInRef = useRef(false);
  const openTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const checkRafRef = useRef<number | null>(null);
  const ignoreUntilRef = useRef(0);
  const onOpenAchievementsRef = useRef(onOpenAchievements);
  const isAchievementsOpenRef = useRef(isAchievementsOpen);
  const prevOpenRef = useRef(isAchievementsOpen);

  useEffect(() => {
    onOpenAchievementsRef.current = onOpenAchievements;
  }, [onOpenAchievements]);

  useEffect(() => {
    isAchievementsOpenRef.current = isAchievementsOpen;
    // When the Achievements modal closes, reset the Boarding Pass with a short cooldown so it doesn't bounce back open
    if (prevOpenRef.current && !isAchievementsOpen) {
      ignoreUntilRef.current = performance.now() + 900;
      wasConnectedRef.current = false;
      isTransitioningInRef.current = false;
      if (openTimerRef.current) {
        clearTimeout(openTimerRef.current);
        openTimerRef.current = null;
      }
      const group = boardingGroupRef.current;
      if (group) {
        group.state = initialStateRef.current ?? "Base State";
      }
    }
    prevOpenRef.current = isAchievementsOpen;
  }, [isAchievementsOpen]);

  const checkBoardingPassConnection = useCallback(() => {
    if (isAchievementsOpenRef.current || performance.now() < ignoreUntilRef.current) return;
    const group = boardingGroupRef.current;
    if (!group) return;

    const initPos = initialPosRef.current;
    const movedDistance = initPos
      ? Math.hypot(
          group.position.x - initPos.x,
          group.position.y - initPos.y,
          group.position.z - initPos.z
        )
      : 0;

    // Detect when the user started connecting the Boarding Pass (press or slide)
    if (
      !isTransitioningInRef.current &&
      (group.state === "State 2" ||
        (group.state !== undefined && group.state !== initialStateRef.current) ||
        movedDistance > 2)
    ) {
      isTransitioningInRef.current = true;
    }

    // Wait until the Boarding Pass physically finishes sliding all the way to the card
    const isFullyConnected =
      movedDistance >= MIN_CONNECTED_TRAVEL || group.position.z >= CONNECTED_Z_THRESHOLD;

    if (isFullyConnected && !wasConnectedRef.current) {
      wasConnectedRef.current = true;
      isTransitioningInRef.current = false;
      if (!openTimerRef.current) {
        openTimerRef.current = setTimeout(() => {
          openTimerRef.current = null;
          onOpenAchievementsRef.current?.();
        }, 350);
      }
    }
  }, []);

  const handlePointerRelease = useCallback(() => {
    // If the user clicked quickly and released before the 1s slide finished, smoothly finish connecting to State 2
    if (
      isAchievementsOpenRef.current ||
      performance.now() < ignoreUntilRef.current ||
      wasConnectedRef.current ||
      !isTransitioningInRef.current
    ) {
      return;
    }
    const group = boardingGroupRef.current;
    if (group && group.position.z < CONNECTED_Z_THRESHOLD) {
      group.transition({ to: "State 2", duration: 700 }).play();
    }
  }, []);

  const scheduleConnectionCheck = useCallback(() => {
    checkBoardingPassConnection();
    if (checkRafRef.current !== null) {
      cancelAnimationFrame(checkRafRef.current);
    }
    checkRafRef.current = requestAnimationFrame(() => {
      checkRafRef.current = null;
      checkBoardingPassConnection();
    });
  }, [checkBoardingPassConnection]);

  useEffect(() => {
    const handleVisibilityChange = () => {
      const app = splineRef.current;
      if (!app) return;
      if (document.hidden) {
        app.stop();
      } else {
        app.play();
      }
    };

    const handleResize = () => {
      const app = splineRef.current;
      const container = containerRef.current;
      if (!app || !container) return;
      app.setSize(container.clientWidth, container.clientHeight);
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    window.addEventListener("resize", handleResize, { passive: true });
    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("resize", handleResize);
      if (openTimerRef.current) {
        clearTimeout(openTimerRef.current);
        openTimerRef.current = null;
      }
      if (checkRafRef.current !== null) {
        cancelAnimationFrame(checkRafRef.current);
        checkRafRef.current = null;
      }
      if (splineRef.current) {
        splineRef.current.removeEventListener("rendered", checkBoardingPassConnection);
      }
      splineRef.current = null;
      boardingGroupRef.current = null;
    };
  }, [checkBoardingPassConnection]);

  return (
    <section className="relative w-full h-screen overflow-hidden bg-black text-white">
      {/* Background Spline 3D Model */}
      <div
        ref={containerRef}
        className="absolute inset-0 z-0"
        style={{
          clipPath: 'polygon(0 0, 100% 0, 100% calc(100% - 60px), calc(100% - 160px) calc(100% - 60px), calc(100% - 160px) 100%, 0 100%)'
        }}
        onPointerDown={scheduleConnectionCheck}
        onPointerUp={() => {
          scheduleConnectionCheck();
          handlePointerRelease();
        }}
        onWheelCapture={(e) => {
          e.stopPropagation();
        }}
      >
        <Spline
          scene="https://prod.spline.design/4TEPwiQ6kgOYvssv/scene.splinecode"
          className="w-full h-full"
          renderOnDemand={true}
          onSplineMouseDown={scheduleConnectionCheck}
          onSplineMouseUp={() => {
            scheduleConnectionCheck();
            handlePointerRelease();
          }}
          onLoad={(app) => {
            splineRef.current = app;
            const internalApp = app as Application & {
              _renderer?: { setPixelRatio?: (ratio: number) => void };
            };
            internalApp._renderer?.setPixelRatio?.(1);
            const container = containerRef.current;
            if (container && container.clientWidth > 1 && container.clientHeight > 0) {
              const w = container.clientWidth;
              const h = container.clientHeight;
              // Toggle size by 1px so Spline's internal setSize guard updates backing buffers to 1x DPR
              app.setSize(w - 1, h);
              app.setSize(w, h);
            }
            const group =
              app.findObjectByName("Group 3") ??
              app.findObjectById(BOARDING_PASS_GROUP_ID) ??
              null;
            boardingGroupRef.current = group;
            initialStateRef.current = group?.state;
            initialPosRef.current = group ? { ...group.position } : null;
            wasConnectedRef.current = false;
            isTransitioningInRef.current = false;
            app.addEventListener("rendered", checkBoardingPassConnection);
            if (document.hidden) {
              app.stop();
            }
          }}
        >
          <SplineFallback />
        </Spline>
      </div>

      {/* Boarding Pass Hint Pill */}
      <div
        className="hidden lg:inline-flex items-center gap-2.5 absolute top-8 right-8 z-20 px-3.5 py-2 bg-base-950/85 border border-white/10 font-mono text-[11px] tracking-[0.2em] text-base-300 uppercase pointer-events-none"
        aria-hidden="true"
      >
        <span className="inline-block h-1.5 w-1.5 rounded-full bg-amber-400 shadow-[0_0_10px_#fbbf24]" />
        <span>Connect Boarding Pass · Achievements</span>
      </div>

      {/* Atmospheric Edge Vignette for Contrast */}
      <div
        className="absolute inset-0 z-10 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 50% 45%, transparent 45%, rgba(0, 0, 0, 0.55) 100%), linear-gradient(to bottom, rgba(0,0,0,0.45) 0%, transparent 22%, transparent 72%, rgba(0,0,0,0.75) 100%)",
        }}
        aria-hidden="true"
      />

      {/* Animated Portfolio Name (TrueFocus) */}
      <div className="absolute top-6 left-6 md:top-8 md:left-8 z-20 pointer-events-none max-w-[calc(100vw-3rem)] sm:max-w-[58vw] font-heading font-black tracking-tight">
        <div className="mb-3 flex items-center gap-2 font-mono text-[10px] md:text-xs tracking-[0.26em] text-accent-300/90 uppercase">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-sky-400 shadow-[0_0_10px_#38bdf8]" />
          <span>Interactive Engineering Portfolio</span>
        </div>
        <TrueFocus 
          sentence="OJASVI BHARDWAJ'S PORTFOLIO"
          manualMode={false}
          blurAmount={5}
          borderColor="#ffffff"
          glowColor="rgba(255, 255, 255, 0.4)"
          animationDuration={0.5}
          pauseBetweenAnimations={1.4}
        />
      </div>

      {/* Button Overlay Layer */}
      <div className="absolute bottom-24 left-1/2 -translate-x-1/2 z-20">
        <BorderGlow
          edgeSensitivity={30}
          glowColor="40 80 80"
          backgroundColor="transparent"
          borderRadius={0}
          glowRadius={40}
          glowIntensity={1.0}
          coneSpread={25}
          animated={true}
          colors={['#c084fc', '#f472b6', '#38bdf8']}
        >
          {/* Futuristic Button */}
          <button 
            onClick={onDiscover}
            className="relative group w-fit inline-flex items-center justify-center bg-transparent text-xs font-mono uppercase tracking-widest px-8 py-4 transition-colors hover:text-accent-300"
          >
            <span className="relative z-10">Discover The Arc</span>
            
            {/* Custom borders for the sci-fi look */}
            {/* Top-Right Bracket */}
            <span className="absolute top-0 right-0 w-8 h-[1px] bg-white/40 group-hover:bg-accent-500 transition-colors" />
            <span className="absolute top-0 right-0 w-[1px] h-4 bg-white/40 group-hover:bg-accent-500 transition-colors" />
            
            {/* Bottom-Left Bracket */}
            <span className="absolute bottom-0 left-0 w-12 h-[1px] bg-white/40 group-hover:bg-accent-500 transition-colors" />
            <span className="absolute bottom-0 left-0 w-[1px] h-4 bg-white/40 group-hover:bg-accent-500 transition-colors" />
          </button>
        </BorderGlow>
      </div>
    </section>
  );
}
