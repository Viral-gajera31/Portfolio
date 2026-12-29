'use client';

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface OrbitPill {
  label: string;
  accent: string;
  radiusX: number;
  radiusY: number;
  radiusZ: number;
  tilt: number;
  speed: number;
  phase: number;
}

const ORBIT_PILLS: OrbitPill[] = [
  { label: 'React.js', accent: '#00D4FF', radiusX: 185, radiusY: 82, radiusZ: 140, tilt: 0.42, speed: 0.28, phase: 0.0 },
  { label: 'Next.js', accent: '#38BDF8', radiusX: 195, radiusY: 94, radiusZ: 145, tilt: -0.46, speed: 0.28, phase: 0.785 },
  { label: 'TypeScript', accent: '#6366F1', radiusX: 188, radiusY: 86, radiusZ: 138, tilt: 0.34, speed: 0.28, phase: 1.57 },
  { label: 'Python', accent: '#10B981', radiusX: 198, radiusY: 76, radiusZ: 148, tilt: -0.34, speed: 0.28, phase: 2.356 },
  { label: 'MySQL', accent: '#38BDF8', radiusX: 182, radiusY: 96, radiusZ: 135, tilt: 0.5, speed: 0.28, phase: 3.141 },
  { label: 'MongoDB', accent: '#10B981', radiusX: 194, radiusY: 80, radiusZ: 144, tilt: -0.48, speed: 0.28, phase: 3.927 },
  { label: 'Node.js', accent: '#00D4FF', radiusX: 186, radiusY: 88, radiusZ: 136, tilt: 0.26, speed: 0.28, phase: 4.712 },
  { label: 'AI & ML', accent: '#818CF8', radiusX: 192, radiusY: 92, radiusZ: 142, tilt: -0.28, speed: 0.28, phase: 5.498 },
];

function createMachinedRingGeometry(
  innerR: number,
  outerR: number,
  depth: number,
  bevelSize = 0.032
): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  shape.absarc(0, 0, outerR, 0, Math.PI * 2, false);

  const hole = new THREE.Path();
  hole.absarc(0, 0, innerR, 0, Math.PI * 2, true);
  shape.holes.push(hole);

  const geom = new THREE.ExtrudeGeometry(shape, {
    depth,
    curveSegments: 72,
    bevelEnabled: true,
    bevelThickness: bevelSize,
    bevelSize,
    bevelSegments: 4,
  });
  geom.center();
  return geom;
}

export function HeroShowcase3D() {
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasWrapRef = useRef<HTMLDivElement>(null);
  const pillRefs = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    const container = canvasWrapRef.current;
    const stage = stageRef.current;
    if (!container || !stage) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const getSize = () => ({
      w: Math.max(container.clientWidth, 260),
      h: Math.max(container.clientHeight, 260),
    });

    const { w: initW, h: initH } = getSize();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.setSize(initW, initH);
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, initW / initH, 0.1, 100);
    camera.position.set(0, 0.1, 7.6);

    // Precision Studio Lighting Rig
    const ambientLight = new THREE.AmbientLight(0xd4e8ff, 0.68);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.9);
    keyLight.position.set(-4.5, 6, 6);
    scene.add(keyLight);

    const cyanKey = new THREE.PointLight(0x00d4ff, 26, 20, 1.4);
    cyanKey.position.set(4.5, 3, 4.5);
    scene.add(cyanKey);

    const indigoFill = new THREE.PointLight(0x6366f1, 22, 20, 1.4);
    indigoFill.position.set(-4.5, -3.5, 3);
    scene.add(indigoFill);

    const emeraldRim = new THREE.PointLight(0x10b981, 14, 18, 1.5);
    emeraldRim.position.set(0, -4.5, -2.5);
    scene.add(emeraldRim);

    // Master 3D Precision Gyroscope & Sapphire Core Assembly
    const gyroMaster = new THREE.Group();
    scene.add(gyroMaster);

    // Materials: Anodized Obsidian-Titanium, Glossy Cyan, Royal Indigo, Sapphire Core
    const outerRingMat = new THREE.MeshPhysicalMaterial({
      color: 0x111c33,
      emissive: 0x041326,
      emissiveIntensity: 0.45,
      metalness: 0.72,
      roughness: 0.2,
      clearcoat: 0.88,
      clearcoatRoughness: 0.14,
    });

    const cyanRingMat = new THREE.MeshPhysicalMaterial({
      color: 0x0ea5e9,
      emissive: 0x005c80,
      emissiveIntensity: 0.35,
      metalness: 0.32,
      roughness: 0.18,
      clearcoat: 0.92,
      clearcoatRoughness: 0.1,
    });

    const indigoRingMat = new THREE.MeshPhysicalMaterial({
      color: 0x6366f1,
      emissive: 0x252473,
      emissiveIntensity: 0.4,
      metalness: 0.35,
      roughness: 0.18,
      clearcoat: 0.92,
      clearcoatRoughness: 0.1,
    });

    const coreGemMat = new THREE.MeshPhysicalMaterial({
      color: 0x38bdf8,
      emissive: 0x0096c7,
      emissiveIntensity: 0.55,
      metalness: 0.15,
      roughness: 0.08,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
      flatShading: true,
    });

    const trimGlowMat = new THREE.MeshBasicMaterial({
      color: 0x00d4ff,
      transparent: true,
      opacity: 0.65,
    });

    const pivotAccentMat = new THREE.MeshStandardMaterial({
      color: 0x10b981,
      emissive: 0x10b981,
      emissiveIntensity: 0.8,
      metalness: 0.5,
      roughness: 0.2,
    });

    // 1. Outer Heavy Beveled Titanium Ring + Glowing Cyan Trim
    const outerGimbal = new THREE.Group();
    const outerRingGeom = createMachinedRingGeometry(1.42, 1.72, 0.2, 0.032);
    const outerRingMesh = new THREE.Mesh(outerRingGeom, outerRingMat);
    const outerTrimGeom = new THREE.TorusGeometry(1.74, 0.014, 12, 96);
    const outerTrim = new THREE.Mesh(outerTrimGeom, trimGlowMat);
    outerGimbal.add(outerRingMesh, outerTrim);

    // Emerald pivot pins on outer ring
    const pinGeom = new THREE.CylinderGeometry(0.055, 0.055, 0.18, 16);
    const pinTop = new THREE.Mesh(pinGeom, pivotAccentMat);
    pinTop.position.set(0, 1.38, 0);
    const pinBottom = new THREE.Mesh(pinGeom, pivotAccentMat);
    pinBottom.position.set(0, -1.38, 0);
    outerGimbal.add(pinTop, pinBottom);
    outerGimbal.rotation.set(0.45, -0.35, 0.22);
    gyroMaster.add(outerGimbal);

    // 2. Middle Glossy Cyan Ring
    const midGimbal = new THREE.Group();
    const midRingGeom = createMachinedRingGeometry(1.06, 1.32, 0.18, 0.03);
    const midRingMesh = new THREE.Mesh(midRingGeom, cyanRingMat);
    midGimbal.add(midRingMesh);

    const pinLeft = new THREE.Mesh(pinGeom, pivotAccentMat);
    pinLeft.rotation.z = Math.PI / 2;
    pinLeft.position.set(-1.02, 0, 0);
    const pinRight = new THREE.Mesh(pinGeom, pivotAccentMat);
    pinRight.rotation.z = Math.PI / 2;
    pinRight.position.set(1.02, 0, 0);
    midGimbal.add(pinLeft, pinRight);
    midGimbal.rotation.set(-0.62, 0.58, 0.15);
    gyroMaster.add(midGimbal);

    // 3. Inner Royal Indigo Ring
    const innerGimbal = new THREE.Group();
    const innerRingGeom = createMachinedRingGeometry(0.72, 0.94, 0.16, 0.026);
    const innerRingMesh = new THREE.Mesh(innerRingGeom, indigoRingMat);
    innerGimbal.add(innerRingMesh);
    innerGimbal.rotation.set(0.85, 0.25, -0.4);
    gyroMaster.add(innerGimbal);

    // 4. Center Levitating Faceted Sapphire Octahedron Crystal + Subtle Core Halo
    const crystalGeom = new THREE.OctahedronGeometry(0.5, 0);
    const crystalMesh = new THREE.Mesh(crystalGeom, coreGemMat);
    gyroMaster.add(crystalMesh);

    const crystalWireGeom = new THREE.EdgesGeometry(crystalGeom);
    const crystalWireMat = new THREE.LineBasicMaterial({
      color: 0xe0f7ff,
      transparent: true,
      opacity: 0.55,
    });
    const crystalWire = new THREE.LineSegments(crystalWireGeom, crystalWireMat);
    crystalMesh.add(crystalWire);

    // Interactive Drag-to-Spin + Hover Parallax + Click Pulse State
    let isDragging = false;
    let prevPointerX = 0;
    let prevPointerY = 0;
    let velRotY = 0;
    let velRotX = 0;
    let userRotY = -0.3;
    let userRotX = 0.2;
    let hoverX = 0;
    let hoverY = 0;
    let targetHoverX = 0;
    let targetHoverY = 0;
    let spinBoost = 0;

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      prevPointerX = e.clientX;
      prevPointerY = e.clientY;
      spinBoost = 1;
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = stage.getBoundingClientRect();
      targetHoverX = ((e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5) * 2;
      targetHoverY = ((e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5) * 2;

      if (isDragging) {
        const dx = e.clientX - prevPointerX;
        const dy = e.clientY - prevPointerY;
        prevPointerX = e.clientX;
        prevPointerY = e.clientY;
        velRotY = dx * 0.012;
        velRotX = dy * 0.012;
        userRotY += velRotY;
        userRotX += velRotX;
      }
    };

    const onPointerUp = () => {
      isDragging = false;
    };

    const onPointerCancel = () => {
      isDragging = false;
      targetHoverX = 0;
      targetHoverY = 0;
    };

    const onResize = () => {
      if (!renderer) return;
      const { w, h } = getSize();
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(w, h);
    };

    stage.addEventListener('pointerdown', onPointerDown, { passive: true });
    stage.addEventListener('pointerleave', onPointerCancel, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });
    window.addEventListener('pointercancel', onPointerCancel, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      const elapsed = clock.getElapsedTime();

      if (!prefersReduced) {
        if (!isDragging) {
          userRotY += velRotY + 0.003;
          userRotX += velRotX;
          velRotY *= 0.94;
          velRotX *= 0.94;
        }
        hoverX += (targetHoverX - hoverX) * 0.07;
        hoverY += (targetHoverY - hoverY) * 0.07;
        spinBoost *= 0.94;

        gyroMaster.rotation.y = userRotY + hoverX * 0.26;
        gyroMaster.rotation.x = THREE.MathUtils.clamp(
          userRotX + hoverY * 0.2,
          -1.25,
          1.25
        );
        gyroMaster.position.y = Math.sin(elapsed * 1.15) * 0.085;

        const boostMult = 1 + spinBoost * 3.2;

        // Precision synchronized 3-axis gimbal motion
        outerGimbal.rotation.y += 0.0055 * boostMult;
        outerGimbal.rotation.x = 0.45 + Math.sin(elapsed * 0.55) * 0.25;

        midGimbal.rotation.x += 0.0085 * boostMult;
        midGimbal.rotation.z -= 0.0045 * boostMult;

        innerGimbal.rotation.y -= 0.011 * boostMult;
        innerGimbal.rotation.z += 0.0065 * boostMult;

        crystalMesh.rotation.y = -elapsed * 0.9;
        crystalMesh.rotation.x = Math.sin(elapsed * 1.3) * 0.25;
        crystalMesh.scale.setScalar(1 + spinBoost * 0.16);
      }

      // Update 3D-projected orbiting tech stack pills (front vs back depth sorting)
      const isCompact = stage.clientWidth < 440;
      const scaleXMult = isCompact ? 0.56 : 1;
      const scaleYMult = isCompact ? 1.02 : 1;

      ORBIT_PILLS.forEach((pill, i) => {
        const el = pillRefs.current[i];
        if (!el) return;

        const angle = (prefersReduced ? 0 : elapsed * pill.speed) + pill.phase;
        const rawX = Math.cos(angle) * pill.radiusX * scaleXMult;
        const rawZ = Math.sin(angle) * pill.radiusZ * scaleXMult;
        const rawY =
          (Math.sin(angle * 1.2 + pill.tilt) * pill.radiusY +
            Math.cos(angle) * pill.tilt * 36) *
          scaleYMult;

        const maxZ = pill.radiusZ * scaleXMult;
        const depthNorm = (rawZ / Math.max(maxZ, 1) + 1) * 0.5;
        const pillScale =
          (isCompact ? 0.72 : 0.8) + depthNorm * (isCompact ? 0.2 : 0.26);
        const pillOpacity = 0.34 + depthNorm * 0.66;

        el.style.transform = `translate3d(${rawX.toFixed(1)}px, ${rawY.toFixed(1)}px, 0) scale(${pillScale.toFixed(3)})`;
        el.style.opacity = pillOpacity.toFixed(2);
        el.style.zIndex = depthNorm >= 0.48 ? '20' : '1';
      });

      renderer?.render(scene, camera);

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(animate);
      }
    };

    animate();

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      stage.removeEventListener('pointerdown', onPointerDown);
      stage.removeEventListener('pointerleave', onPointerCancel);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerCancel);
      window.removeEventListener('resize', onResize);

      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh || obj instanceof THREE.LineSegments) {
          obj.geometry?.dispose();
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose());
          } else {
            obj.material?.dispose();
          }
        }
      });

      if (renderer) {
        renderer.dispose();
        if (renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
      }
    };
  }, []);

  return (
    <div
      ref={stageRef}
      aria-label="Interactive 3D Precision Gyroscope showcase — drag to rotate"
      className="relative w-full h-[310px] sm:h-[380px] flex items-center justify-center select-none touch-pan-y cursor-grab active:cursor-grabbing"
    >
      {/* Subtle Ambient Radial Glow Behind 3D Gyroscope */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute w-72 h-72 rounded-full bg-[radial-gradient(circle,rgba(0,212,255,0.18)_0%,rgba(99,102,241,0.1)_45%,transparent_72%)] blur-2xl"
      />

      {/* WebGL 3D Canvas Sits at z-10 so Back Orbiting Pills Pass Behind & Front Pills Pass Over */}
      <div ref={canvasWrapRef} className="relative z-10 w-full h-full" />

      {/* 3D Depth-Projected Orbiting Tech Pills */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        {ORBIT_PILLS.map((pill, idx) => (
          <div
            key={pill.label}
            ref={(el) => {
              pillRefs.current[idx] = el;
            }}
            className="absolute will-change-transform inline-flex items-center gap-1.5 sm:gap-2 px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-full border border-white/15 bg-[#0A101C]/90 backdrop-blur-md shadow-[0_6px_20px_rgba(0,0,0,0.45)]"
          >
            <span
              aria-hidden="true"
              className="w-1.5 h-1.5 rounded-full shrink-0"
              style={{
                backgroundColor: pill.accent,
                boxShadow: `0 0 8px ${pill.accent}`,
              }}
            />
            <span className="text-[11px] sm:text-xs font-medium text-[#F0F6FF] whitespace-nowrap">
              {pill.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
