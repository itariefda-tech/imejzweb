"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { Volume2, VolumeX, X } from "lucide-react";

type WidgetPhase = "idle" | "entering" | "visible" | "fading-out" | "hidden";

interface CinematicVideoWidgetProps {
  heroRef: React.RefObject<HTMLElement | null>;
  videoSrc?: string;
  posterSrc?: string;
  className?: string;
}

const REPLAY_DELAY_MS = 5000;
const FADE_OUT_FAILSAFE_MS = 800;

export function CinematicVideoWidget({
  heroRef,
  videoSrc = "/videos/hero-web-imejz.mp4",
  posterSrc = "/images/kitchen/Kitchenset-030.webp",
  className = "",
}: CinematicVideoWidgetProps) {
  const [phase, setPhase] = useState<WidgetPhase>("idle");
  const [isMuted, setIsMuted] = useState(true);

  const shellRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const phaseRef = useRef<WidgetPhase>("idle");
  const isInViewRef = useRef(false);
  const dismissedRef = useRef(false);
  const isMutedRef = useRef(true);

  const raf1Ref = useRef<number | null>(null);
  const raf2Ref = useRef<number | null>(null);
  const replayTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const fadeTokenRef = useRef(0);

  const updatePhase = useCallback((next: WidgetPhase) => {
    phaseRef.current = next;
    setPhase(next);
  }, []);

  const clearScheduledWork = useCallback(() => {
    if (raf1Ref.current !== null) {
      cancelAnimationFrame(raf1Ref.current);
      raf1Ref.current = null;
    }
    if (raf2Ref.current !== null) {
      cancelAnimationFrame(raf2Ref.current);
      raf2Ref.current = null;
    }
    if (replayTimerRef.current !== null) {
      clearTimeout(replayTimerRef.current);
      replayTimerRef.current = null;
    }
  }, []);

  const playVideo = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = isMutedRef.current;
    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        // Fallback: jika browser memblokir autoplay saat unmuted, paksa muted lalu play ulang
        if (!video.muted) {
          video.muted = true;
          isMutedRef.current = true;
          setIsMuted(true);
          video.play().catch(() => {});
        }
      });
    }
  }, []);

  const startCycle = useCallback(() => {
    if (dismissedRef.current) return;
    clearScheduledWork();
    fadeTokenRef.current += 1;

    updatePhase("entering");

    raf1Ref.current = requestAnimationFrame(() => {
      raf2Ref.current = requestAnimationFrame(() => {
        if (dismissedRef.current) return;
        updatePhase("visible");
        playVideo();
      });
    });
  }, [clearScheduledWork, playVideo, updatePhase]);

  const startFadeOut = useCallback(
    async (shouldReplay: boolean) => {
      if (phaseRef.current === "fading-out" || phaseRef.current === "hidden") {
        return;
      }

      clearScheduledWork();
      const token = ++fadeTokenRef.current;
      updatePhase("fading-out");

      const shellEl = shellRef.current;
      if (shellEl) {
        const animations = shellEl.getAnimations();
        if (animations.length > 0) {
          await Promise.race([
            Promise.allSettled(animations.map((anim) => anim.finished)),
            new Promise((resolve) => setTimeout(resolve, FADE_OUT_FAILSAFE_MS)),
          ]);
        }
      }

      if (token !== fadeTokenRef.current) return;

      updatePhase("hidden");

      if (shouldReplay && !dismissedRef.current) {
        replayTimerRef.current = setTimeout(() => {
          replayTimerRef.current = null;
          if (dismissedRef.current) return;

          const video = videoRef.current;
          if (video) {
            video.currentTime = 0;
          }

          if (isInViewRef.current) {
            startCycle();
          } else {
            updatePhase("idle");
          }
        }, REPLAY_DELAY_MS);
      }
    },
    [clearScheduledWork, startCycle, updatePhase]
  );

  useEffect(() => {
    const target = heroRef.current;
    if (!target) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;

        isInViewRef.current = entry.isIntersecting;

        if (
          entry.isIntersecting &&
          !dismissedRef.current &&
          phaseRef.current === "idle"
        ) {
          startCycle();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(target);

    return () => {
      observer.disconnect();
      clearScheduledWork();
      fadeTokenRef.current += 1;
    };
  }, [heroRef, startCycle, clearScheduledWork]);

  const handleVideoEnded = () => {
    startFadeOut(true);
  };

  const handleClose = () => {
    dismissedRef.current = true;
    const video = videoRef.current;
    if (video) {
      video.pause();
    }
    startFadeOut(false);
  };

  const handleToggleMute = () => {
    const nextMuted = !isMuted;
    isMutedRef.current = nextMuted;
    setIsMuted(nextMuted);
    if (videoRef.current) {
      videoRef.current.muted = nextMuted;
    }
  };

  const isHidden = phase === "idle" || phase === "hidden";
  const shellStateClass =
    phase === "visible"
      ? "is-visible"
      : phase === "fading-out"
        ? "is-fading-out"
        : "";

  return (
    <aside
      ref={shellRef}
      hidden={isHidden}
      aria-label="Preview video karya imejz furniture"
      className={`cinematic-widget-shell ${shellStateClass} ${className}`}
    >
      <div className="cinematic-widget-float">
        <div className="cinematic-widget-card-3d rounded-2xl border border-[#3E2A1E]/15 bg-[#FAF8F5]/80 p-2.5 shadow-[0_24px_54px_-14px_rgba(62,42,30,0.28),0_8px_20px_-6px_rgba(158,107,67,0.18)] ring-1 ring-white/70 backdrop-blur-md">
          {/* Header mini ala mockup device */}
          <div className="mb-2 flex items-center justify-between px-1">
            <div className="flex items-center gap-2">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-[#9E6B43]"
              />
              <span className="text-[11px] font-semibold tracking-wide text-[#3E2A1E]/85 uppercase">
                ImejZ Showcase
              </span>
            </div>

            <button
              type="button"
              onClick={handleClose}
              aria-label="Tutup widget video"
              className="inline-flex h-6 w-6 items-center justify-center rounded-full text-[#3E2A1E]/70 transition-colors hover:bg-[#3E2A1E]/10 hover:text-[#3E2A1E]"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          {/* Container Video 16:9 */}
          <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-[#3E2A1E]/15">
            <video
              ref={videoRef}
              src={videoSrc}
              poster={posterSrc}
              muted={isMuted}
              playsInline
              preload="metadata"
              onEnded={handleVideoEnded}
              className="h-full w-full object-cover"
            />

            {/* Tombol Mute / Unmute */}
            <button
              type="button"
              onClick={handleToggleMute}
              aria-label={isMuted ? "Aktifkan suara video" : "Bisukan suara video"}
              className="absolute right-2.5 bottom-2.5 inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#3E2A1E]/70 text-[#FAF8F5] shadow-sm backdrop-blur-sm transition-colors hover:bg-[#3E2A1E]/90"
            >
              {isMuted ? (
                <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}
