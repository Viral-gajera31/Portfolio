'use client';

import React, { useRef, useState } from 'react';

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string;
  enableTilt?: boolean;
}

/**
 * Interactive high-tech glass card with pointer/touch 3D perspective tilt,
 * tactile press Z-push, cursor-tracking radial spotlight, and specular sheen.
 */
export function SpotlightCard({
  children,
  className = '',
  spotlightColor = 'rgba(0, 212, 255, 0.14)',
  enableTilt = false,
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);
  const [isPressed, setIsPressed] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, active: false });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setPos({ x, y });
    setOpacity(1);

    if (
      enableTilt &&
      typeof window !== 'undefined' &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      const finePointer = window.matchMedia('(pointer: fine)').matches;
      if (finePointer || e.pointerType === 'touch' || e.pointerType === 'pen') {
        const nx = (x / Math.max(rect.width, 1) - 0.5) * 2;
        const ny = (y / Math.max(rect.height, 1) - 0.5) * 2;
        setTilt({
          rx: Number((-ny * 6.5).toFixed(2)),
          ry: Number((nx * 6.5).toFixed(2)),
          active: true,
        });
      }
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    setIsPressed(true);
    handlePointerMove(e);
  };

  const handlePointerUp = () => {
    setIsPressed(false);
  };

  const handlePointerLeave = () => {
    setOpacity(0);
    setIsPressed(false);
    if (enableTilt) {
      setTilt({ rx: 0, ry: 0, active: false });
    }
  };

  const scaleFactor = isPressed ? 0.985 : tilt.active ? 1.012 : 1;

  const transformStyle: React.CSSProperties | undefined =
    enableTilt || isPressed
      ? {
          transform: `perspective(1100px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) scale3d(${scaleFactor}, ${scaleFactor}, ${scaleFactor})`,
          transformStyle: 'preserve-3d',
          transition:
            tilt.active || isPressed
              ? 'transform 0.14s cubic-bezier(0.22, 1, 0.36, 1)'
              : 'transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)',
        }
      : undefined;

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onPointerLeave={handlePointerLeave}
      style={transformStyle}
      className={`relative overflow-hidden ${className}`}
    >
      {/* Interactive radial spotlight tracking cursor & touch */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px transition-opacity duration-300"
        style={{
          opacity,
          background: `radial-gradient(520px circle at ${pos.x}px ${pos.y}px, ${spotlightColor}, transparent 42%)`,
        }}
      />

      {/* Specular diagonal reflection on 3D tilt */}
      {enableTilt && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: tilt.active ? 0.52 : 0,
            background: `linear-gradient(${115 + tilt.ry * 4}deg, transparent 22%, rgba(255,255,255,0.06) 49%, transparent 74%)`,
          }}
        />
      )}

      {/* Subtle top-edge highlight rim when hovered/pressed */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
        style={{
          opacity: opacity ? 0.65 : 0,
          boxShadow: 'inset 0 1px 0 0 rgba(0, 212, 255, 0.18)',
        }}
      />

      <div className="relative z-10 [transform-style:preserve-3d]">{children}</div>
    </div>
  );
}
