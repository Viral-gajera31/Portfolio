'use client';

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

const SPACE_PALETTE = [
  '#FFFFFF',
  '#E2EEFF',
  '#E2EEFF',
  '#00D4FF',
  '#38BDF8',
  '#818CF8',
  '#6366F1',
  '#34D399',
];

const STAR_VERTEX_SHADER = `
  attribute float aSize;
  attribute float aPhase;
  attribute vec3 aColor;
  uniform float uTime;
  uniform float uPixelRatio;

  varying vec3 vColor;
  varying float vTwinkle;

  void main() {
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mvPos;

    float depthScale = clamp(120.0 / max(-mvPos.z, 20.0), 0.55, 2.2);
    gl_PointSize = aSize * uPixelRatio * depthScale;

    vColor = aColor;
    vTwinkle = 0.72 + 0.28 * sin(uTime * 1.35 + aPhase);
  }
`;

const STAR_FRAGMENT_SHADER = `
  varying vec3 vColor;
  varying float vTwinkle;

  void main() {
    vec2 uv = gl_PointCoord - 0.5;
    float d = length(uv) * 2.0;
    if (d > 1.0) discard;

    // Sharp pinpoint star core with whisper-soft cosmic halo
    float core = exp(-d * d * 5.2);
    float glow = pow(1.0 - d, 2.6) * 0.42;
    float alpha = clamp((core + glow) * vTwinkle, 0.0, 1.0);

    gl_FragColor = vec4(vColor, alpha * 0.9);
  }
`;

export function HeroParticles() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [webglUnsupported, setWebglUnsupported] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || typeof window === 'undefined') return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.innerWidth < 768;
    const starCount = prefersReduced ? 80 : isMobile ? 130 : 280;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: 'low-power',
      });
    } catch {
      setWebglUnsupported(true);
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / Math.max(window.innerHeight, 1),
      0.1,
      1000
    );
    camera.position.set(0, 0, 120);
    camera.lookAt(0, 0, 0);

    renderer.setPixelRatio(dpr);
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);

    const basePositions = new Float32Array(starCount * 3);
    const renderPositions = new Float32Array(starCount * 3);
    const colors = new Float32Array(starCount * 3);
    const sizes = new Float32Array(starCount);
    const phases = new Float32Array(starCount);
    const velocities = new Float32Array(starCount * 3);
    const depthFactors = new Float32Array(starCount);
    const cursorNudge = new Float32Array(starCount * 2);

    const halfWidth = isMobile ? 75 : 145;
    const halfHeight = 82;

    for (let i = 0; i < starCount; i++) {
      const idx = i * 3;
      const x = (Math.random() - 0.5) * halfWidth * 2;
      const y = (Math.random() - 0.5) * halfHeight * 2;
      const z = (Math.random() - 0.5) * 90;

      basePositions[idx] = x;
      basePositions[idx + 1] = y;
      basePositions[idx + 2] = z;

      renderPositions[idx] = x;
      renderPositions[idx + 1] = y;
      renderPositions[idx + 2] = z;

      const angle = Math.random() * Math.PI * 2;
      const speed = 0.018 + Math.random() * 0.032;
      velocities[idx] = Math.cos(angle) * speed;
      velocities[idx + 1] = Math.sin(angle) * speed;
      velocities[idx + 2] = (Math.random() - 0.5) * 0.015;

      depthFactors[i] = 0.35 + ((z + 45) / 90) * 1.0;

      // Multi-scale cosmic stars (mostly pinpoint micro stars + occasional bright star)
      const isHeroStar = Math.random() > 0.84;
      sizes[i] = isHeroStar ? 4.2 + Math.random() * 2.2 : 1.9 + Math.random() * 1.9;
      phases[i] = Math.random() * Math.PI * 2;

      const color = new THREE.Color(SPACE_PALETTE[i % SPACE_PALETTE.length]);
      colors[idx] = color.r;
      colors[idx + 1] = color.g;
      colors[idx + 2] = color.b;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(renderPositions, 3));
    geometry.setAttribute('aColor', new THREE.BufferAttribute(colors, 3));
    geometry.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
    geometry.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));

    const uniforms = {
      uTime: { value: 0 },
      uPixelRatio: { value: dpr },
    };

    const material = new THREE.ShaderMaterial({
      uniforms,
      vertexShader: STAR_VERTEX_SHADER,
      fragmentShader: STAR_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const stars = new THREE.Points(geometry, material);
    scene.add(stars);

    // Cursor + Scroll tracking across the entire page
    let targetNormX = 0;
    let targetNormY = 0;
    let smoothNormX = 0;
    let smoothNormY = 0;
    let pointerWorldX = 9999;
    let pointerWorldY = 9999;
    let cursorVelX = 0;
    let cursorVelY = 0;
    let pointerActive = false;
    let lastScrollY = window.scrollY;
    let scrollVelocity = 0;

    const onScroll = () => {
      const currentY = window.scrollY;
      const delta = currentY - lastScrollY;
      lastScrollY = currentY;
      scrollVelocity = THREE.MathUtils.clamp(scrollVelocity + delta * 0.045, -4, 4);
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    const onPointerMove = (e: PointerEvent) => {
      const w = Math.max(window.innerWidth, 1);
      const h = Math.max(window.innerHeight, 1);
      const ndcX = (e.clientX / w) * 2 - 1;
      const ndcY = -(e.clientY / h) * 2 + 1;

      targetNormX = ndcX;
      targetNormY = ndcY;

      const visibleHeight = 2 * Math.tan((60 * Math.PI) / 360) * 120;
      const visibleWidth = visibleHeight * (w / h);
      const nextWorldX = (ndcX * visibleWidth) / 2;
      const nextWorldY = (ndcY * visibleHeight) / 2;

      if (pointerActive) {
        cursorVelX = THREE.MathUtils.clamp(nextWorldX - pointerWorldX, -4.5, 4.5);
        cursorVelY = THREE.MathUtils.clamp(nextWorldY - pointerWorldY, -4.5, 4.5);
      }

      pointerWorldX = nextWorldX;
      pointerWorldY = nextWorldY;
      pointerActive = true;
    };

    const onPointerLeave = () => {
      pointerActive = false;
      targetNormX = 0;
      targetNormY = 0;
      cursorVelX = 0;
      cursorVelY = 0;
    };

    if (!prefersReduced) {
      window.addEventListener('pointermove', onPointerMove, { passive: true });
      document.addEventListener('mouseleave', onPointerLeave);
    }

    const onResize = () => {
      if (!container) return;
      const w = Math.max(window.innerWidth, 1);
      const h = Math.max(window.innerHeight, 1);
      const nextDpr = Math.min(window.devicePixelRatio || 1, 2);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(nextDpr);
      renderer.setSize(w, h);
      uniforms.uPixelRatio.value = nextDpr;
    };
    window.addEventListener('resize', onResize);

    let rafId = 0;
    const clock = new THREE.Clock();
    const wakeRadius = 36;
    const wakeRadiusSq = wakeRadius * wakeRadius;

    const animate = () => {
      if (!prefersReduced) {
        uniforms.uTime.value = clock.getElapsedTime();

        smoothNormX += (targetNormX - smoothNormX) * 0.08;
        smoothNormY += (targetNormY - smoothNormY) * 0.08;
        scrollVelocity *= 0.88;
        cursorVelX *= 0.88;
        cursorVelY *= 0.88;

        // Smooth 3D cosmic depth tilt directly on cursor movement
        camera.position.x = smoothNormX * 8;
        camera.position.y = smoothNormY * 6;
        camera.position.z = 120;
        camera.lookAt(0, 0, -10);

        const posAttr = geometry.getAttribute('position') as THREE.BufferAttribute;
        const arr = posAttr.array as Float32Array;

        for (let i = 0; i < starCount; i++) {
          const idx = i * 3;
          const nIdx = i * 2;
          const depth = depthFactors[i];

          basePositions[idx] += velocities[idx];
          basePositions[idx + 1] += velocities[idx + 1] + scrollVelocity * 0.16 * depth;
          basePositions[idx + 2] += velocities[idx + 2];

          if (basePositions[idx] > halfWidth) basePositions[idx] = -halfWidth;
          else if (basePositions[idx] < -halfWidth) basePositions[idx] = halfWidth;

          if (basePositions[idx + 1] > halfHeight) basePositions[idx + 1] = -halfHeight;
          else if (basePositions[idx + 1] < -halfHeight) basePositions[idx + 1] = halfHeight;

          if (basePositions[idx + 2] > 45 || basePositions[idx + 2] < -45) {
            velocities[idx + 2] *= -1;
          }

          if (pointerActive) {
            const dx = basePositions[idx] - pointerWorldX;
            const dy = basePositions[idx + 1] - pointerWorldY;
            const distSq = dx * dx + dy * dy;
            if (distSq < wakeRadiusSq && distSq > 0.001) {
              const dist = Math.sqrt(distSq);
              const falloff = 1 - dist / wakeRadius;
              // Gentle gravitational swirl/push as cursor glides through space stars
              cursorNudge[nIdx] += (cursorVelX * 0.55 + (dx / dist) * 0.45) * falloff;
              cursorNudge[nIdx + 1] += (cursorVelY * 0.55 + (dy / dist) * 0.45) * falloff;
            }
          }

          cursorNudge[nIdx] *= 0.92;
          cursorNudge[nIdx + 1] *= 0.92;

          arr[idx] = basePositions[idx] + smoothNormX * 12 * depth + cursorNudge[nIdx];
          arr[idx + 1] = basePositions[idx + 1] + smoothNormY * 9 * depth + cursorNudge[nIdx + 1];
          arr[idx + 2] = basePositions[idx + 2];
        }
        posAttr.needsUpdate = true;
      }

      renderer.render(scene, camera);
      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(animate);
      }
    };

    animate();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('mouseleave', onPointerLeave);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (webglUnsupported) {
    return (
      <div
        aria-hidden="true"
        className="fixed inset-0 z-[1] pointer-events-none bg-[radial-gradient(circle_at_30%_35%,rgba(0,212,255,0.12),transparent_45%),radial-gradient(circle_at_75%_60%,rgba(99,102,241,0.12),transparent_45%)]"
      />
    );
  }

  return <div ref={containerRef} aria-hidden="true" className="fixed inset-0 z-[1] pointer-events-none" />;
}
