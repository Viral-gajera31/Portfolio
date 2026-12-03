'use client';

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

export function ThreeOrb() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || typeof window === 'undefined') return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' });
    } catch {
      setFallback(true);
      return;
    }

    const width = container.clientWidth || 360;
    const height = container.clientHeight || 360;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.z = 5.2;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);

    // Outer dark faceted core
    const icoGeo = new THREE.IcosahedronGeometry(1.55, 1);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x09101f,
      roughness: 0.35,
      metalness: 0.78,
      flatShading: true,
    });
    const coreMesh = new THREE.Mesh(icoGeo, coreMat);
    scene.add(coreMesh);

    // Cyan-indigo glowing wireframe cage
    const wireGeo = new THREE.IcosahedronGeometry(1.57, 1);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x00d4ff,
      wireframe: true,
      transparent: true,
      opacity: 0.24,
    });
    const wireMesh = new THREE.Mesh(wireGeo, wireMat);
    scene.add(wireMesh);

    // Inner glowing nucleus
    const innerGeo = new THREE.OctahedronGeometry(0.9, 0);
    const innerMat = new THREE.MeshBasicMaterial({
      color: 0x6366f1,
      wireframe: true,
      transparent: true,
      opacity: 0.35,
    });
    const innerMesh = new THREE.Mesh(innerGeo, innerMat);
    scene.add(innerMesh);

    // Dual inclined 3D gyroscope rings orbiting the core
    const ring1Geo = new THREE.TorusGeometry(2.05, 0.016, 12, 96);
    const ring1Mat = new THREE.MeshBasicMaterial({
      color: 0x00d4ff,
      transparent: true,
      opacity: 0.42,
    });
    const ring1Mesh = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1Mesh.rotation.x = Math.PI / 2.6;
    ring1Mesh.rotation.y = Math.PI / 5;
    scene.add(ring1Mesh);

    const ring2Geo = new THREE.TorusGeometry(2.32, 0.012, 12, 96);
    const ring2Mat = new THREE.MeshBasicMaterial({
      color: 0x6366f1,
      transparent: true,
      opacity: 0.3,
    });
    const ring2Mesh = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2Mesh.rotation.x = -Math.PI / 3;
    ring2Mesh.rotation.z = Math.PI / 4;
    scene.add(ring2Mesh);

    // Orbiting mini particles
    const orbitCount = 60;
    const orbitPositions = new Float32Array(orbitCount * 3);
    for (let i = 0; i < orbitCount; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 2.0 + Math.random() * 0.55;
      orbitPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      orbitPositions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      orbitPositions[i * 3 + 2] = r * Math.cos(phi);
    }
    const orbitGeo = new THREE.BufferGeometry();
    orbitGeo.setAttribute('position', new THREE.BufferAttribute(orbitPositions, 3));
    const orbitMat = new THREE.PointsMaterial({
      color: 0x38bdf8,
      size: 0.04,
      transparent: true,
      opacity: 0.75,
    });
    const orbitPoints = new THREE.Points(orbitGeo, orbitMat);
    scene.add(orbitPoints);

    // Lighting for cyan and indigo highlights
    const ambient = new THREE.AmbientLight(0x162038, 1.5);
    scene.add(ambient);

    const cyanLight = new THREE.PointLight(0x00d4ff, 12, 12);
    cyanLight.position.set(-2.5, 2.2, 2.8);
    scene.add(cyanLight);

    const indigoLight = new THREE.PointLight(0x6366f1, 10, 12);
    indigoLight.position.set(2.5, -1.8, 2.4);
    scene.add(indigoLight);

    let targetRotX = 0;
    let targetRotY = 0;
    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 0.8;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 0.8;
      targetRotY = nx;
      targetRotX = ny;
    };
    container.addEventListener('pointermove', onPointerMove, { passive: true });

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 360;
      const h = container.clientHeight || 360;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    let rafId = 0;
    const renderFrame = () => {
      if (!prefersReduced) {
        coreMesh.rotation.y += 0.004 + (targetRotY - coreMesh.rotation.y) * 0.02;
        coreMesh.rotation.x += 0.002 + (targetRotX - coreMesh.rotation.x) * 0.02;
        wireMesh.rotation.copy(coreMesh.rotation);
        innerMesh.rotation.y -= 0.006;
        innerMesh.rotation.z += 0.004;
        ring1Mesh.rotation.z += 0.0045;
        ring1Mesh.rotation.y += (targetRotY * 0.5 - ring1Mesh.rotation.y) * 0.025;
        ring2Mesh.rotation.y -= 0.0035;
        ring2Mesh.rotation.x += (targetRotX * 0.4 - ring2Mesh.rotation.x) * 0.025;
        orbitPoints.rotation.y -= 0.0025;
      }
      renderer.render(scene, camera);
      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      container.removeEventListener('pointermove', onPointerMove);
      icoGeo.dispose();
      coreMat.dispose();
      wireGeo.dispose();
      wireMat.dispose();
      innerGeo.dispose();
      innerMat.dispose();
      ring1Geo.dispose();
      ring1Mat.dispose();
      ring2Geo.dispose();
      ring2Mat.dispose();
      orbitGeo.dispose();
      orbitMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (fallback) {
    return (
      <div
        aria-hidden="true"
        className="w-72 h-72 sm:w-80 sm:h-80 mx-auto rounded-full border border-[#00D4FF]/30 bg-[radial-gradient(circle_at_35%_35%,rgba(0,212,255,0.28),rgba(99,102,241,0.12)_55%,rgba(8,11,18,0.9)_100%)] shadow-[0_0_50px_rgba(0,212,255,0.2)] animate-float-slow"
      />
    );
  }

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="relative w-full h-[300px] sm:h-[360px] flex items-center justify-center"
    />
  );
}
