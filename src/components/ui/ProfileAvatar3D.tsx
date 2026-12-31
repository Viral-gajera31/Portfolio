'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { useReducedMotion } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';

interface ProfileAvatar3DProps {
  src?: string;
  name: string;
  size?: 'md' | 'hero';
}

/**
 * Circular 3D Pixar-style video avatar with Hero-only audio:
 * - Attempts unmuted autoplay on landing; falls back to muted playback if blocked
 *   by browser autoplay policy and unlocks audio on first page interaction.
 * - Automatically mutes/pauses when scrolled away from Hero, and resumes with
 *   sound when scrolling back to Hero (unless explicitly muted by the user).
 */
export function ProfileAvatar3D({
  src = '/images/viral-avatar-poster.jpg',
  name,
  size = 'md',
}: ProfileAvatar3DProps) {
  const prefersReduced = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const muteButtonRef = useRef<HTMLButtonElement>(null);

  const inViewRef = useRef(true);
  const userWantedSoundRef = useRef(true);
  const audioUnlockedRef = useRef(false);

  const [isMuted, setIsMuted] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const isHero = size === 'hero';
  const stageSizeClass = isHero
    ? 'w-56 h-56 sm:w-64 sm:h-64'
    : 'w-44 h-44 sm:w-48 sm:h-48';
  const orbSizeClass = isHero
    ? 'w-48 h-48 sm:w-56 sm:h-56'
    : 'w-40 h-40 sm:w-44 sm:h-44';
  const buttonPosClass = isHero
    ? 'bottom-1 right-1 sm:bottom-2 sm:right-2 w-9 h-9'
    : '-bottom-1 -right-1 w-8 h-8';

  const syncPlaybackForHero = useCallback(async () => {
    const video = videoRef.current;
    if (!video || prefersReduced) return false;

    if (!inViewRef.current) {
      video.muted = true;
      video.pause();
      setIsMuted(true);
      return false;
    }

    if (userWantedSoundRef.current) {
      video.muted = false;
      video.volume = 1;
      try {
        await video.play();
        audioUnlockedRef.current = true;
        setIsMuted(false);
        return true;
      } catch {
        // Browser blocked unmuted autoplay before first user gesture; fall back to muted playback
      }
    }

    video.muted = true;
    setIsMuted(true);
    try {
      await video.play();
    } catch {
      // Ignore if playback cannot start yet
    }
    return false;
  }, [prefersReduced]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || prefersReduced) return;

    const removeUnlockListeners = () => {
      window.removeEventListener('click', handleFirstInteraction, true);
      window.removeEventListener('touchend', handleFirstInteraction, true);
      window.removeEventListener('keydown', handleFirstInteraction, true);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = Boolean(entries[0]?.isIntersecting);
        inViewRef.current = visible;
        void syncPlaybackForHero();
      },
      { threshold: 0.15 }
    );

    observer.observe(container);

    const handleFirstInteraction = (e: Event) => {
      if (muteButtonRef.current && e.target instanceof Node && muteButtonRef.current.contains(e.target)) {
        return;
      }
      if (!userWantedSoundRef.current || audioUnlockedRef.current) {
        removeUnlockListeners();
        return;
      }
      if (inViewRef.current) {
        void syncPlaybackForHero().then((unlocked) => {
          if (unlocked) {
            removeUnlockListeners();
          }
        });
      }
    };

    window.addEventListener('click', handleFirstInteraction, { capture: true, passive: true });
    window.addEventListener('touchend', handleFirstInteraction, { capture: true, passive: true });
    window.addEventListener('keydown', handleFirstInteraction, { capture: true, passive: true });

    return () => {
      observer.disconnect();
      removeUnlockListeners();
    };
  }, [prefersReduced, syncPlaybackForHero]);

  const toggleSound = () => {
    const video = videoRef.current;
    if (!video) return;

    const nextMuted = !isMuted;
    userWantedSoundRef.current = !nextMuted;
    video.muted = nextMuted;
    if (!nextMuted) {
      video.volume = 1;
      audioUnlockedRef.current = true;
    }
    setIsMuted(nextMuted);

    if (!nextMuted && inViewRef.current) {
      void video.play().catch(() => {
        video.muted = true;
        userWantedSoundRef.current = false;
        setIsMuted(true);
      });
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReduced || e.pointerType !== 'mouse') return;
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5;
    const ny = (e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5;
    setTilt({
      rx: Number((-ny * 14).toFixed(2)),
      ry: Number((nx * 16).toFixed(2)),
    });
  };

  const handlePointerLeave = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`relative flex flex-col items-center [perspective:950px] ${
        isHero ? 'mb-3.5' : 'mb-5'
      }`}
    >
      <div
        className={`group relative ${stageSizeClass} flex items-center justify-center transition-transform duration-200 ease-out`}
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateZ(26px)`,
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Dashed Orbital Halo */}
        <div aria-hidden="true" className="absolute inset-0">
          <div className="w-full h-full rounded-full border border-dashed border-[#00D4FF]/35 animate-orbit-spin" />
        </div>

        {/* Circular 3D Portrait Video Frame */}
        <div
          className={`relative ${orbSizeClass} rounded-full p-[3px] bg-[conic-gradient(from_0deg,#00D4FF,#38BDF8,#6366F1,#00D4FF)] shadow-[0_0_36px_rgba(0,212,255,0.3)] group-hover:shadow-[0_0_50px_rgba(0,212,255,0.5)] transition-shadow duration-500`}
        >
          <div className="relative w-full h-full rounded-full overflow-hidden bg-[#080B12]">
            {prefersReduced ? (
              <Image
                src={src}
                alt={`${name} 3D portrait`}
                fill
                sizes={isHero ? '224px' : '176px'}
                priority
                className="object-cover object-center"
              />
            ) : (
              <video
                ref={videoRef}
                src="/videos/viral-avatar.mp4"
                poster={src}
                loop
                playsInline
                preload="auto"
                aria-label={`${name} animated 3D avatar`}
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[128%] max-w-none aspect-video object-cover contrast-[1.12] brightness-[0.92] saturate-[1.06] [mask-image:linear-gradient(to_bottom,transparent_0%,black_20%,black_80%,transparent_100%)]"
              />
            )}

            {/* Subtle edge vignette melting dark studio edge into #080B12 */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-[2]"
              style={{
                background:
                  'radial-gradient(circle at 50% 48%, rgba(8, 11, 18, 0) 52%, rgba(8, 11, 18, 0.42) 78%, rgba(8, 11, 18, 0.88) 100%)',
              }}
            />
          </div>

          {/* Sound Mute / Unmute Toggle */}
          {!prefersReduced && (
            <button
              ref={muteButtonRef}
              type="button"
              onClick={toggleSound}
              aria-label={isMuted ? 'Unmute avatar audio' : 'Mute avatar audio'}
              title={isMuted ? 'Unmute voice' : 'Mute voice'}
              className={`absolute ${buttonPosClass} z-20 rounded-full border flex items-center justify-center shadow-[0_4px_14px_rgba(0,0,0,0.6)] transition-colors ${
                !isMuted
                  ? 'border-[#10B981]/70 bg-[#0A1813] text-[#34D399]'
                  : 'border-[#00D4FF]/55 bg-[#0D1117] text-[#00D4FF] hover:border-[#00D4FF]'
              }`}
            >
              {isMuted ? (
                <VolumeX className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Volume2 className="w-4 h-4" aria-hidden="true" />
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
