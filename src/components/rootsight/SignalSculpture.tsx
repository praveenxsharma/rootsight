"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import styles from "./rootsight.module.css";

/** A real, locally rendered 3D object. No video, external textures, or tracking. */
export default function SignalSculpture({ paused }: { paused: boolean }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(paused);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "low-power" });
    } catch {
      return; // The CSS sculpture stays visible when WebGL is unavailable.
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 50);
    camera.position.set(0, 0.1, 8.7);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.7));
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.3;
    renderer.domElement.setAttribute("aria-hidden", "true");
    container.appendChild(renderer.domElement);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const room = new RoomEnvironment();
    const environment = pmrem.fromScene(room, 0.04);
    scene.environment = environment.texture;
    room.dispose();
    pmrem.dispose();

    const sculpture = new THREE.Group();
    scene.add(sculpture);

    // A continuous, intertwined form: complexity resolved into one connected system.
    const geometry = new THREE.TorusKnotGeometry(1.27, 0.38, 220, 36, 2, 3);
    const material = new THREE.MeshPhysicalMaterial({
      color: 0xc9d4bb,
      metalness: 0.94,
      roughness: 0.19,
      clearcoat: 1,
      clearcoatRoughness: 0.12,
      envMapIntensity: 1.5,
    });
    const knot = new THREE.Mesh(geometry, material);
    sculpture.add(knot);

    const wireMaterial = new THREE.MeshBasicMaterial({
      color: 0xcbfb75,
      wireframe: true,
      transparent: true,
      opacity: 0.075,
    });
    const wire = new THREE.Mesh(geometry, wireMaterial);
    wire.scale.setScalar(1.004);
    sculpture.add(wire);

    const coreGeometry = new THREE.IcosahedronGeometry(0.38, 1);
    const coreMaterial = new THREE.MeshStandardMaterial({
      color: 0xd1ff78,
      emissive: 0xb7f04c,
      emissiveIntensity: 1.2,
      metalness: 0.3,
      roughness: 0.25,
    });
    const core = new THREE.Mesh(coreGeometry, coreMaterial);
    sculpture.add(core);

    const orbit = new THREE.Group();
    const orbitGeometry = new THREE.TorusGeometry(2.14, 0.008, 6, 160);
    const orbitMaterial = new THREE.MeshBasicMaterial({ color: 0xa4b789, transparent: true, opacity: 0.3 });
    orbit.add(new THREE.Mesh(orbitGeometry, orbitMaterial));
    orbit.rotation.set(1.05, 0.2, -0.35);
    scene.add(orbit);

    const satelliteGeometry = new THREE.SphereGeometry(0.052, 12, 12);
    const satelliteMaterial = new THREE.MeshBasicMaterial({ color: 0xd2ff85 });
    const satellite = new THREE.Mesh(satelliteGeometry, satelliteMaterial);
    orbit.add(satellite);

    const key = new THREE.DirectionalLight(0xf4ffe5, 3.2);
    key.position.set(-3, 5, 5);
    scene.add(key);
    const rim = new THREE.PointLight(0xc4ff59, 28, 15, 2);
    rim.position.set(2.3, -0.5, 2);
    scene.add(rim);
    const fill = new THREE.PointLight(0xeaf7ff, 14, 15, 2);
    fill.position.set(-3, -1, 2);
    scene.add(fill);

    const pointer = new THREE.Vector2();
    const onPointerMove = (event: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointer.set((event.clientX - rect.left) / rect.width - 0.5, (event.clientY - rect.top) / rect.height - 0.5);
    };
    const onPointerLeave = () => pointer.set(0, 0);
    container.addEventListener("pointermove", onPointerMove);
    container.addEventListener("pointerleave", onPointerLeave);

    const resize = () => {
      const { width, height } = container.getBoundingClientRect();
      if (!width || !height) return;
      renderer.setSize(width, height);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.render(scene, camera);
    };
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);
    resize();

    let visible = true;
    let frame = 0;
    let elapsed = 0;
    let lastTime = 0;
    let lastPaused = false;
    const visibilityObserver = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; });
    visibilityObserver.observe(container);

    const animate = (time: number) => {
      frame = requestAnimationFrame(animate);
      const delta = Math.min((time - lastTime) / 1000, 0.05);
      lastTime = time;
      if (!visible || document.hidden) return;
      const isPaused = pausedRef.current;
      if (isPaused && lastPaused) return;
      lastPaused = isPaused;
      if (!isPaused) elapsed += delta;

      sculpture.rotation.x = THREE.MathUtils.lerp(sculpture.rotation.x, 0.35 + (isPaused ? 0 : pointer.y * 0.35), 0.035);
      sculpture.rotation.y = elapsed * 0.11 + (isPaused ? 0 : pointer.x * 0.35);
      sculpture.rotation.z = -0.3 + Math.sin(elapsed * 0.2) * 0.09;
      sculpture.position.y = Math.sin(elapsed * 0.6) * 0.07;
      core.rotation.y = -elapsed * 0.4;
      satellite.position.set(Math.cos(elapsed * 0.35) * 2.14, Math.sin(elapsed * 0.35) * 2.14, 0);
      renderer.render(scene, camera);
    };
    frame = requestAnimationFrame(animate);
    setReady(true);

    const onContextLost = (event: Event) => {
      event.preventDefault();
      cancelAnimationFrame(frame);
      setReady(false);
    };
    renderer.domElement.addEventListener("webglcontextlost", onContextLost);

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      container.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerleave", onPointerLeave);
      renderer.domElement.removeEventListener("webglcontextlost", onContextLost);
      geometry.dispose();
      material.dispose();
      wireMaterial.dispose();
      coreGeometry.dispose();
      coreMaterial.dispose();
      orbitGeometry.dispose();
      orbitMaterial.dispose();
      satelliteGeometry.dispose();
      satelliteMaterial.dispose();
      environment.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return (
    <div className={styles.sculpture} ref={containerRef} data-ready={ready}>
      <div className={styles.sculptureFallback} aria-hidden="true"><i /><i /><i /></div>
    </div>
  );
}
