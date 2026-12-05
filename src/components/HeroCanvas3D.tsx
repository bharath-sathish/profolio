import { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Interactive 3D refractive glass sculpture for the Hero section.
 * Features a multi-part crystal torus-knot & octahedral core surrounded by
 * orbiting translucent glass spheres and soft studio pastel-blue lighting.
 */
export function HeroCanvas3D() {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    const scene = new THREE.Scene();

    const width = container.clientWidth || 560;
    const height = container.clientHeight || 560;

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    camera.position.set(0, 0.15, 7.6);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    // Procedural bright pastel-sky studio environment texture for realistic glass reflections
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envScene = new THREE.Scene();
    envScene.background = new THREE.Color(0xf4f9ff);

    const envLight1 = new THREE.Mesh(
      new THREE.PlaneGeometry(16, 16),
      new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide }),
    );
    envLight1.position.set(0, 6, 4);
    envLight1.lookAt(0, 0, 0);
    envScene.add(envLight1);

    const envLight2 = new THREE.Mesh(
      new THREE.PlaneGeometry(14, 14),
      new THREE.MeshBasicMaterial({ color: 0x93c5fd, side: THREE.DoubleSide }),
    );
    envLight2.position.set(-7, -2, 3);
    envLight2.lookAt(0, 0, 0);
    envScene.add(envLight2);

    const envLight3 = new THREE.Mesh(
      new THREE.PlaneGeometry(14, 14),
      new THREE.MeshBasicMaterial({ color: 0xdbeafe, side: THREE.DoubleSide }),
    );
    envLight3.position.set(7, 2, -2);
    envLight3.lookAt(0, 0, 0);
    envScene.add(envLight3);

    const envRT = pmremGenerator.fromScene(envScene, 0.04);
    scene.environment = envRT.texture;
    pmremGenerator.dispose();

    // Studio Lighting
    const ambient = new THREE.AmbientLight(0xffffff, 1.35);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
    keyLight.position.set(5, 7, 6);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0x93c5fd, 1.8);
    fillLight.position.set(-6, -3, 5);
    scene.add(fillLight);

    const rimLight = new THREE.PointLight(0x60a5fa, 3.2, 18);
    rimLight.position.set(2.5, 3, -3.5);
    scene.add(rimLight);

    // Master sculpture group
    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // Physical Glass Material — crystal clear with subtle pastel blue tint
    const mainGlassMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(0xeef6ff),
      metalness: 0.02,
      roughness: 0.06,
      transmission: 0.92,
      thickness: 1.6,
      ior: 1.48,
      reflectivity: 0.92,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      iridescence: 0.55,
      iridescenceIOR: 1.32,
      attenuationColor: new THREE.Color(0x93c5fd),
      attenuationDistance: 3.2,
      transparent: true,
      opacity: 0.96,
    });

    const frostedGlassMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(0xdbeafe),
      metalness: 0.04,
      roughness: 0.22,
      transmission: 0.8,
      thickness: 0.9,
      ior: 1.42,
      clearcoat: 0.85,
      clearcoatRoughness: 0.12,
      transparent: true,
      opacity: 0.9,
    });

    const coreAccentMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(0x60a5fa),
      emissive: new THREE.Color(0x3b82f6),
      emissiveIntensity: 0.22,
      metalness: 0.05,
      roughness: 0.12,
      transmission: 0.72,
      thickness: 1.2,
      ior: 1.52,
      clearcoat: 1.0,
    });

    // Central sculptural twisted glass torus knot
    const knotGeom = new THREE.TorusKnotGeometry(1.18, 0.34, 180, 36, 2, 3);
    const knotMesh = new THREE.Mesh(knotGeom, mainGlassMat);
    rootGroup.add(knotMesh);

    // Inner faceted crystal core
    const coreGeom = new THREE.IcosahedronGeometry(0.56, 0);
    const coreMesh = new THREE.Mesh(coreGeom, coreAccentMat);
    rootGroup.add(coreMesh);

    // Outer delicate glass halo rings
    const ring1Geom = new THREE.TorusGeometry(2.05, 0.032, 24, 120);
    const ring1Mesh = new THREE.Mesh(ring1Geom, frostedGlassMat);
    ring1Mesh.rotation.x = Math.PI * 0.38;
    ring1Mesh.rotation.y = Math.PI * 0.14;
    rootGroup.add(ring1Mesh);

    const ring2Geom = new THREE.TorusGeometry(2.42, 0.02, 20, 120);
    const ring2Mesh = new THREE.Mesh(ring2Geom, frostedGlassMat);
    ring2Mesh.rotation.x = -Math.PI * 0.28;
    ring2Mesh.rotation.y = -Math.PI * 0.32;
    rootGroup.add(ring2Mesh);

    // Orbiting translucent glass spheres & prisms
    interface OrbitBody {
      mesh: THREE.Mesh;
      radius: number;
      speed: number;
      phase: number;
      yAmp: number;
      tilt: number;
    }

    const orbitBodies: OrbitBody[] = [];
    const sphereConfigs = [
      { size: 0.28, radius: 2.35, speed: 0.42, phase: 0.4, yAmp: 0.45, tilt: 0.35, prism: false },
      { size: 0.19, radius: 2.7, speed: -0.34, phase: 2.1, yAmp: 0.65, tilt: -0.42, prism: false },
      { size: 0.23, radius: 2.1, speed: 0.5, phase: 4.0, yAmp: 0.55, tilt: 0.58, prism: true },
      { size: 0.14, radius: 2.9, speed: 0.28, phase: 5.2, yAmp: 0.35, tilt: -0.22, prism: false },
      { size: 0.17, radius: 2.45, speed: -0.45, phase: 1.3, yAmp: 0.5, tilt: 0.25, prism: true },
    ];

    const sharedSphereGeom = new THREE.SphereGeometry(1, 32, 32);
    const sharedPrismGeom = new THREE.OctahedronGeometry(1, 0);

    sphereConfigs.forEach((cfg, idx) => {
      const mesh = new THREE.Mesh(
        cfg.prism ? sharedPrismGeom : sharedSphereGeom,
        idx % 2 === 0 ? mainGlassMat : frostedGlassMat,
      );
      mesh.scale.setScalar(cfg.size);
      rootGroup.add(mesh);
      orbitBodies.push({
        mesh,
        radius: cfg.radius,
        speed: cfg.speed,
        phase: cfg.phase,
        yAmp: cfg.yAmp,
        tilt: cfg.tilt,
      });
    });

    // Pointer parallax state
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };

    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
      const ny = ((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1;
      pointer.targetX = Math.max(-1, Math.min(1, nx));
      pointer.targetY = Math.max(-1, Math.min(1, ny));
    };

    const handlePointerLeave = () => {
      pointer.targetX = 0;
      pointer.targetY = 0;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    container.addEventListener('pointerleave', handlePointerLeave);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 560;
      const h = container.clientHeight || 560;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      pointer.x += (pointer.targetX - pointer.x) * 0.05;
      pointer.y += (pointer.targetY - pointer.y) * 0.05;

      if (!prefersReducedMotion) {
        knotMesh.rotation.x = t * 0.22 + pointer.y * 0.32;
        knotMesh.rotation.y = t * 0.34 + pointer.x * 0.42;

        coreMesh.rotation.x = -t * 0.4;
        coreMesh.rotation.y = t * 0.48;

        ring1Mesh.rotation.z = t * 0.18;
        ring2Mesh.rotation.z = -t * 0.14;

        rootGroup.position.y = Math.sin(t * 0.9) * 0.12;
        rootGroup.rotation.y = pointer.x * 0.22;
        rootGroup.rotation.x = -pointer.y * 0.16;

        for (const body of orbitBodies) {
          const angle = t * body.speed + body.phase;
          body.mesh.position.x = Math.cos(angle) * body.radius;
          body.mesh.position.z = Math.sin(angle) * body.radius * 0.72;
          body.mesh.position.y =
            Math.sin(angle * 1.3) * body.yAmp + Math.cos(angle) * body.tilt;
          body.mesh.rotation.x = t * 0.6;
          body.mesh.rotation.y = t * 0.5;
        }
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);
      container.removeEventListener('pointerleave', handlePointerLeave);
      knotGeom.dispose();
      coreGeom.dispose();
      ring1Geom.dispose();
      ring2Geom.dispose();
      sharedSphereGeom.dispose();
      sharedPrismGeom.dispose();
      mainGlassMat.dispose();
      frostedGlassMat.dispose();
      coreAccentMat.dispose();
      envRT.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef} className="hero-canvas-3d" aria-hidden="true" />;
}

