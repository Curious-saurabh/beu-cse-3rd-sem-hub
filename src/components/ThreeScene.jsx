import { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Interactive scroll-linked & pointer-reactive Three.js 3D Knowledge Constellation.
 * Morphs camera orbit, ring angles, and accent lighting smoothly as the student
 * scrolls through the 10-year BEU CSE 3rd Sem Archive and individual subject chapters.
 */
export default function ThreeScene({ accentColor = '#2BB5A0' }) {
  const mountRef = useRef(null);
  const accentRef = useRef(accentColor);

  useEffect(() => {
    accentRef.current = accentColor;
  }, [accentColor]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      // Graceful fallback if WebGL is unavailable on a device
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0b0e11, 0.045);

    const camera = new THREE.PerspectiveCamera(
      46,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.set(0, 0.8, 12.5);

    // Subtle warm-key & cool-rim architectural lighting
    const ambient = new THREE.AmbientLight(0xf1ede4, 0.45);
    scene.add(ambient);

    const keyLight = new THREE.PointLight(0xe85d2f, 22, 40);
    keyLight.position.set(6, 5, 7);
    scene.add(keyLight);

    const accentLight = new THREE.PointLight(new THREE.Color(accentRef.current), 26, 45);
    accentLight.position.set(-7, -3, 6);
    scene.add(accentLight);

    // Main Root Group shifted slightly right on desktop to frame hero typography
    const worldGroup = new THREE.Group();
    scene.add(worldGroup);

    // 1. Core Architectural Polyhedron (Outer Wireframe Icosahedron + Inner Octa Core)
    const coreGroup = new THREE.Group();
    worldGroup.add(coreGroup);

    const outerGeo = new THREE.IcosahedronGeometry(2.6, 1);
    const outerWire = new THREE.WireframeGeometry(outerGeo);
    const outerMat = new THREE.LineBasicMaterial({
      color: new THREE.Color(accentRef.current),
      transparent: true,
      opacity: 0.44,
    });
    const outerMesh = new THREE.LineSegments(outerWire, outerMat);
    coreGroup.add(outerMesh);

    const innerGeo = new THREE.OctahedronGeometry(1.25, 0);
    const innerMat = new THREE.MeshStandardMaterial({
      color: 0x161d25,
      emissive: 0xe85d2f,
      emissiveIntensity: 0.32,
      metalness: 0.72,
      roughness: 0.28,
      flatShading: true,
    });
    const innerMesh = new THREE.Mesh(innerGeo, innerMat);
    coreGroup.add(innerMesh);

    // 2. Concentric Precision Gyro Rings (representing syllabus units & exam layers)
    const ringMatA = new THREE.MeshBasicMaterial({
      color: 0xf1ede4,
      transparent: true,
      opacity: 0.14,
      wireframe: false,
    });
    const ringA = new THREE.Mesh(new THREE.TorusGeometry(3.85, 0.018, 8, 120), ringMatA);
    ringA.rotation.x = Math.PI * 0.38;
    coreGroup.add(ringA);

    const ringB = new THREE.Mesh(
      new THREE.TorusGeometry(4.75, 0.014, 8, 120),
      new THREE.MeshBasicMaterial({
        color: new THREE.Color(accentRef.current),
        transparent: true,
        opacity: 0.26,
      })
    );
    ringB.rotation.x = Math.PI * 0.62;
    ringB.rotation.y = Math.PI * 0.18;
    coreGroup.add(ringB);

    // 3. 7 Orbiting Subject Beacons (DE, DSA, Java, DMGT, OS, UHV, IKS)
    const subjectColors = [0x2bb5a0, 0xe85d2f, 0xd9a441, 0x4f9cf9, 0x38b2ac, 0x82b366, 0xc99a5b];
    const beacons = [];
    const beaconGeo = new THREE.OctahedronGeometry(0.22, 0);

    for (let i = 0; i < subjectColors.length; i++) {
      const mat = new THREE.MeshStandardMaterial({
        color: subjectColors[i],
        emissive: subjectColors[i],
        emissiveIntensity: 0.55,
        metalness: 0.5,
        roughness: 0.3,
        flatShading: true,
      });
      const mesh = new THREE.Mesh(beaconGeo, mat);
      const angle = (i / subjectColors.length) * Math.PI * 2;
      const radius = 3.85 + (i % 2) * 0.9;
      beacons.push({ mesh, angle, radius, speed: 0.16 + i * 0.015, yOff: (i % 3 - 1) * 0.85 });
      worldGroup.add(mesh);
    }

    // 4. 10-Year Archive Monolith Bar Ring (2015 → 2025 frequency pillars)
    const pillarsGroup = new THREE.Group();
    const pillarHeights = [0.6, 0.8, 0.5, 0.9, 1.25, 1.0, 0.75, 1.4, 1.55, 1.8, 2.15];
    const pillarGeo = new THREE.BoxGeometry(0.11, 1, 0.11);
    pillarHeights.forEach((h, idx) => {
      const ang = (idx / pillarHeights.length) * Math.PI * 2;
      const r = 6.2;
      const mat = new THREE.MeshStandardMaterial({
        color: idx >= 8 ? 0xe85d2f : 0x2bb5a0,
        transparent: true,
        opacity: 0.28,
        roughness: 0.35,
        metalness: 0.55,
      });
      const bar = new THREE.Mesh(pillarGeo, mat);
      bar.scale.y = h;
      bar.position.set(Math.cos(ang) * r, -2.2 + h * 0.5, Math.sin(ang) * r);
      pillarsGroup.add(bar);
    });
    worldGroup.add(pillarsGroup);

    // 5. Sparse Floating Coordinate Dust (crisp, minimal, depth cue only)
    const count = window.innerWidth < 768 ? 160 : 320;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 30;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 18 - 4;
    }
    const ptsGeo = new THREE.BufferGeometry();
    ptsGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const ptsMat = new THREE.PointsMaterial({
      color: 0xf1ede4,
      size: 0.045,
      transparent: true,
      opacity: 0.24,
    });
    const points = new THREE.Points(ptsGeo, ptsMat);
    scene.add(points);

    // Scroll & Pointer state
    let scrollProgress = 0;
    let targetScroll = 0;
    let pointerX = 0;
    let pointerY = 0;
    let targetPointerX = 0;
    let targetPointerY = 0;

    const updateScroll = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      targetScroll = window.scrollY / max;
    };

    const onPointerMove = (e) => {
      targetPointerX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetPointerY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    };

    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('resize', onResize);
    updateScroll();

    const targetColor = new THREE.Color(accentRef.current);
    const currentColor = new THREE.Color(accentRef.current);
    const clock = new THREE.Clock();
    let rafId = 0;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      // Smooth damped interpolation
      scrollProgress += (targetScroll - scrollProgress) * 0.06;
      pointerX += (targetPointerX - pointerX) * 0.05;
      pointerY += (targetPointerY - pointerY) * 0.05;

      // Smooth accent color transition tied to scrolled subject chapter
      targetColor.set(accentRef.current);
      currentColor.lerp(targetColor, 0.04);
      outerMat.color.copy(currentColor);
      ringB.material.color.copy(currentColor);
      accentLight.color.copy(currentColor);

      // Offset hero sculpture to right on desktop, centered softly on mobile
      const desktopOffset = window.innerWidth >= 980 ? 3.2 - Math.sin(scrollProgress * Math.PI) * 5.2 : 0;
      worldGroup.position.x += (desktopOffset - worldGroup.position.x) * 0.04;
      worldGroup.position.y = Math.sin(scrollProgress * Math.PI * 2) * 0.6;

      // Camera choreographed glide across scroll depth
      const camZ = 12.5 - Math.sin(scrollProgress * Math.PI * 1.3) * 2.2;
      camera.position.z += (camZ - camera.position.z) * 0.05;
      camera.position.x += (pointerX * 0.85 - camera.position.x) * 0.05;
      camera.position.y += (-pointerY * 0.55 + 0.55 - scrollProgress * 1.2 - camera.position.y) * 0.05;
      camera.lookAt(worldGroup.position.x * 0.28, worldGroup.position.y * 0.35, 0);

      if (!prefersReduced) {
        coreGroup.rotation.y = t * 0.14 + scrollProgress * Math.PI * 2.4;
        coreGroup.rotation.x = Math.sin(t * 0.22) * 0.16 + scrollProgress * Math.PI * 0.75;
        innerMesh.rotation.y = -t * 0.36;
        innerMesh.rotation.z = t * 0.24;

        ringA.rotation.z = t * 0.08 + scrollProgress * 1.8;
        ringB.rotation.z = -t * 0.11 - scrollProgress * 2.1;

        pillarsGroup.rotation.y = -t * 0.06 + scrollProgress * Math.PI * 1.6;
        pillarsGroup.position.y = Math.sin(scrollProgress * Math.PI) * 0.9;

        beacons.forEach((b, idx) => {
          const a = b.angle + t * b.speed + scrollProgress * 2.8;
          b.mesh.position.set(
            Math.cos(a) * b.radius,
            Math.sin(t * 0.55 + idx) * 0.45 + b.yOff,
            Math.sin(a) * b.radius
          );
          b.mesh.rotation.x = t * 0.6;
          b.mesh.rotation.y = t * 0.4;
        });

        points.rotation.y = t * 0.015 + scrollProgress * 0.35;
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      outerGeo.dispose();
      outerWire.dispose();
      outerMat.dispose();
      innerGeo.dispose();
      innerMat.dispose();
      ringA.geometry.dispose();
      ringMatA.dispose();
      ringB.geometry.dispose();
      ringB.material.dispose();
      beaconGeo.dispose();
      beacons.forEach((b) => b.mesh.material.dispose());
      pillarGeo.dispose();
      ptsGeo.dispose();
      ptsMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div className="three-canvas-wrap" ref={mountRef} aria-hidden="true" />;
}
