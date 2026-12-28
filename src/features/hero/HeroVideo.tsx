"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface HeroVideoProps {
  /** Container ref of the hero section for IntersectionObserver pausing */
  sectionRef: React.RefObject<HTMLElement | null>;
}

/**
 * Single shared cinematic hero video player + single WebP poster.
 * Placed across breakpoints via CSS grid areas without duplicating DOM nodes.
 * Preserves playback across window resizes and respects manual pause state.
 */
export function HeroVideo({ sectionRef }: HeroVideoProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const userPausedRef = useRef(false);
  const prefersReduced = useReducedMotion();

  const [isVideoReady, setIsVideoReady] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isUserPaused, setIsUserPaused] = useState(false);
  const videoVariant = useSyncExternalStore(
    (cb) => {
      const mq = window.matchMedia("(max-width: 767px)");
      mq.addEventListener("change", cb);
      return () => mq.removeEventListener("change", cb);
    },
    () => (window.matchMedia("(max-width: 767px)").matches ? "mobile" : "desktop"),
    () => null
  );

  const attemptPlay = useCallback(() => {
    const video = videoRef.current;
    if (!video || userPausedRef.current || prefersReduced) return;
    if (document.hidden) return;

    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          setIsPlaying(true);
        })
        .catch(() => {
          setIsPlaying(false);
        });
    }
  }, [prefersReduced]);

  const pauseVideo = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    video.pause();
    setIsPlaying(false);
  }, []);

  // Sync with reduced-motion preference
  useEffect(() => {
    if (prefersReduced) {
      pauseVideo();
    } else if (!userPausedRef.current) {
      attemptPlay();
    }
  }, [prefersReduced, pauseVideo, attemptPlay]);

  // Pause when browser tab becomes hidden; respect manual pause on return
  useEffect(() => {
    const handleVisibility = () => {
      if (document.hidden) {
        pauseVideo();
      } else if (!userPausedRef.current && !prefersReduced) {
        attemptPlay();
      }
    };

    document.addEventListener("visibilitychange", handleVisibility);
    return () => document.removeEventListener("visibilitychange", handleVisibility);
  }, [attemptPlay, pauseVideo, prefersReduced]);

  // Pause when hero leaves viewport; respect manual pause when returning
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting) {
          if (!userPausedRef.current && !prefersReduced) {
            attemptPlay();
          }
        } else {
          pauseVideo();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, [sectionRef, attemptPlay, pauseVideo, prefersReduced]);

  const handleTogglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      userPausedRef.current = false;
      setIsUserPaused(false);
      const p = video.play();
      if (p !== undefined) {
        p.then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
      }
    } else {
      userPausedRef.current = true;
      setIsUserPaused(true);
      video.pause();
      setIsPlaying(false);
    }
  };

  return (
    <div className="relative h-full w-full overflow-hidden bg-[var(--hero-deep-navy)]">
      {/* Single Poster Image: immediately visible, stays visible if autoplay fails */}
      <picture>
        <source
          media="(max-width: 767px)"
          srcSet="/assets/posters/hero-poster-mobile.webp"
          type="image/webp"
        />
        <img
          src="/assets/posters/hero-poster.webp"
          alt="Baskin Robbins miniature ice cream chef preparing a Pistachio Crunch waffle cone"
          fetchPriority="high"
          className={`absolute inset-0 h-full w-full object-cover object-[70%_center] transition-opacity duration-500 ${
            isVideoReady && isPlaying && !prefersReduced
              ? "opacity-0"
              : "opacity-100"
          }`}
        />
      </picture>

      {/* Single Shared 10-second Video (mobile lightweight variant on <768px, 1080p on desktop) */}
      <video
        key={videoVariant ?? "pending"}
        ref={videoRef}
        poster={
          videoVariant === "mobile"
            ? "/assets/posters/hero-poster-mobile.webp"
            : "/assets/posters/hero-poster.webp"
        }
        autoPlay={Boolean(videoVariant) && !prefersReduced}
        muted
        loop
        playsInline
        preload="metadata"
        onLoadedData={() => setIsVideoReady(true)}
        onPlaying={() => {
          setIsVideoReady(true);
          setIsPlaying(true);
        }}
        onPause={() => setIsPlaying(false)}
        className={`absolute inset-0 h-full w-full object-cover object-[70%_center] transition-opacity duration-500 ${
          isVideoReady && !prefersReduced ? "opacity-100" : "opacity-0"
        }`}
      >
        {videoVariant === "mobile" && (
          <>
            <source src="/assets/videos/Hero-720p.webm" type="video/webm" />
            <source src="/assets/videos/Hero-720p.mp4" type="video/mp4" />
          </>
        )}
        {videoVariant === "desktop" && (
          <>
            <source src="/assets/videos/Hero-1080p.webm" type="video/webm" />
            <source src="/assets/videos/Hero-1080p.mp4" type="video/mp4" />
          </>
        )}
      </video>

      {/* Screen-reader / keyboard-only accessible motion toggle (no visible overlay) */}
      <button
        type="button"
        onClick={handleTogglePlayback}
        aria-label={isPlaying ? "Pause background hero video" : "Play background hero video"}
        aria-pressed={isUserPaused}
        className="sr-only focus:not-sr-only focus:fixed focus:top-24 focus:left-4 focus:z-50 focus:rounded-full focus:bg-[#020D29] focus:px-4 focus:py-2 focus:font-sans text-xs focus:font-bold focus:text-[#FFF3DF]"
      >
        {isPlaying ? "Pause background video" : "Play background video"}
      </button>
    </div>
  );
}
