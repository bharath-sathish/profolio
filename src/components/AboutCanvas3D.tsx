import { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Secondary 3D floating glass geometric visual for the About Me section.
 * Renders a layered refractive dodecahedron, glass shield ring, and floating orbs.
 */
export function AboutCanvas3D() {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    const scene = new THREE.Scene();
    const width = container.clientWidth || 440;
    const height = container.clientHeight || 440;

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    camera.position.set(0, 0.1, 6.8);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    container.appendChild(renderer.domElement);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envScene = new THREE.Scene();
    envScene.background = new THREE.Color(0xf2f8ff);
    const panelTop = new THREE.Mesh(
      new THREE.PlaneGeometry(14, 14),
      new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide }),
    );
    panelTop.position.set(0, 5, 4);
    panelTop.lookAt(0, 0, 0);
    envScene.add(panelTop);

    const panelSide = new THREE.Mesh(
      new THREE.PlaneGeometry(14, 14),
      new THREE.MeshBasicMaterial({ color: 0xbfdbfe, side: THREE.DoubleSide }),
    );
    panelSide.position.set(-6, -2, 3);
    panelSide.lookAt(0, 0, 0);
    envScene.add(panelSide);

    const envRT = pmremGenerator.fromScene(envScene, 0.04);
    scene.environment = envRT.texture;
    pmremGenerator.dispose();

    scene.add(new THREE.AmbientLight(0xffffff, 1.4));
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.0);
    keyLight.position.set(4, 6, 5);
    scene.add(keyLight);
    const blueLight = new THREE.DirectionalLight(0x93c5fd, 1.6);
    blueLight.position.set(-5, -4, 4);
    scene.add(blueLight);

    const group = new THREE.Group();
    scene.add(group);

    const clearGlass = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(0xeff6ff),
      metalness: 0.02,
      roughness: 0.08,
      transmission: 0.9,
      thickness: 1.4,
      ior: 1.46,
      clearcoat: 1,
      clearcoatRoughness: 0.05,
      iridescence: 0.4,
      attenuationColor: new THREE.Color(0x93c5fd),
      attenuationDistance: 2.8,
    });

    const blueGlass = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(0x93c5fd),
      metalness: 0.04,
      roughness: 0.14,
      transmission: 0.78,
      thickness: 1.0,
      ior: 1.5,
      clearcoat: 0.95,
    });

    const outerDodecaGeom = new THREE.DodecahedronGeometry(1.38, 0);
    const outerDodeca = new THREE.Mesh(outerDodecaGeom, clearGlass);
    group.add(outerDodeca);

    const innerSphereGeom = new THREE.SphereGeometry(0.68, 40, 40);
    const innerSphere = new THREE.Mesh(innerSphereGeom, blueGlass);
    group.add(innerSphere);

    const torusGeom = new THREE.TorusGeometry(1.92, 0.045, 24, 100);
    const torus = new THREE.Mesh(torusGeom, clearGlass);
    torus.rotation.x = Math.PI * 0.42;
    torus.rotation.y = -Math.PI * 0.18;
    group.add(torus);

    const satelliteGeom = new THREE.SphereGeometry(0.21, 24, 24);
    const sat1 = new THREE.Mesh(satelliteGeom, blueGlass);
    const sat2 = new THREE.Mesh(satelliteGeom, clearGlass);
    sat2.scale.setScalar(0.75);
    group.add(sat1, sat2);

    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const onMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
      const ny = ((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1;
      pointer.tx = Math.max(-1, Math.min(1, nx));
      pointer.ty = Math.max(-1, Math.min(1, ny));
    };
    const onLeave = () => {
      pointer.tx = 0;
      pointer.ty = 0;
    };
    container.addEventListener('pointermove', onMove, { passive: true });
    container.addEventListener('pointerleave', onLeave);

    const resizeObserver = new ResizeObserver(() => {
      const w = container.clientWidth || 440;
      const h = container.clientHeight || 440;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      pointer.x += (pointer.tx - pointer.x) * 0.06;
      pointer.y += (pointer.ty - pointer.y) * 0.06;

      if (!prefersReducedMotion) {
        outerDodeca.rotation.x = t * 0.2 + pointer.y * 0.3;
        outerDodeca.rotation.y = t * 0.28 + pointer.x * 0.35;

        torus.rotation.z = t * 0.22;
        group.position.y = Math.sin(t * 1.1) * 0.1;

        sat1.position.set(
          Math.cos(t * 0.65) * 1.95,
          Math.sin(t * 0.85) * 0.55,
          Math.sin(t * 0.65) * 1.35,
        );
        sat2.position.set(
          Math.cos(-t * 0.5 + 2.4) * 1.75,
          Math.cos(t * 0.7) * 0.6,
          Math.sin(-t * 0.5 + 2.4) * 1.4,
        );
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      container.removeEventListener('pointermove', onMove);
      container.removeEventListener('pointerleave', onLeave);
      outerDodecaGeom.dispose();
      innerSphereGeom.dispose();
      torusGeom.dispose();
      satelliteGeom.dispose();
      clearGlass.dispose();
      blueGlass.dispose();
      envRT.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef} className="about-canvas-3d" aria-hidden="true" />;
}

