"use client";

import React, { useRef, useMemo, useState, useSyncExternalStore } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import LeafSceneFallback from "./LeafSceneFallback";

type LeafTheme = "forest" | "gold" | "tender" | "neem";

// Generate a high-resolution, procedural botanical leaf texture
function generateLeafTexture(theme: LeafTheme): THREE.CanvasTexture {
  if (typeof document === "undefined") {
    return new THREE.CanvasTexture({} as HTMLCanvasElement);
  }

  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 1024;
  const ctx = canvas.getContext("2d");
  if (!ctx) return new THREE.CanvasTexture(canvas);

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Palette definitions matching brand colors
  const palettes = {
    forest: {
      base: "#214B35",
      midrib: "#153424",
      veins: "#C49A5A",
      highlight: "#2E6A49",
      margin: "#2C6346",
    },
    gold: {
      base: "#C49A5A",
      midrib: "#8C6A32",
      veins: "#FFF3DC",
      highlight: "#D9B377",
      margin: "#B38744",
    },
    tender: {
      base: "#2B6847",
      midrib: "#1A462F",
      veins: "#D9B87F",
      highlight: "#3F825C",
      margin: "#387856",
    },
    neem: {
      base: "#1B3E2D",
      midrib: "#10291D",
      veins: "#B6A476",
      highlight: "#265940",
      margin: "#214C36",
    },
  };

  const p = palettes[theme];

  // Draw Leaf Blade Path
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(256, 960); // stem base
  ctx.bezierCurveTo(40, 720, 20, 320, 256, 80); // left curve to apex tip
  ctx.bezierCurveTo(492, 320, 472, 720, 256, 960); // right curve back to stem
  ctx.closePath();

  // Leaf Base Gradient
  const grad = ctx.createRadialGradient(256, 480, 20, 256, 480, 420);
  grad.addColorStop(0, p.highlight);
  grad.addColorStop(0.5, p.base);
  grad.addColorStop(0.9, p.midrib);
  grad.addColorStop(1, p.margin);

  ctx.fillStyle = grad;
  ctx.fill();

  // Subtle leaf boundary outline
  ctx.lineWidth = 3;
  ctx.strokeStyle = p.veins;
  ctx.globalAlpha = 0.4;
  ctx.stroke();

  // Central Midrib Vein
  ctx.globalAlpha = 0.9;
  ctx.beginPath();
  ctx.moveTo(256, 970);
  ctx.quadraticCurveTo(254, 520, 256, 85);
  ctx.lineWidth = 7;
  ctx.strokeStyle = p.midrib;
  ctx.stroke();

  // Golden vein core
  ctx.beginPath();
  ctx.moveTo(256, 970);
  ctx.quadraticCurveTo(255, 520, 256, 90);
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = p.veins;
  ctx.stroke();

  // Lateral Branching Veins (8 pairs radiating from midrib)
  ctx.lineWidth = 1.6;
  ctx.strokeStyle = p.veins;
  ctx.globalAlpha = 0.55;

  for (let i = 0; i < 9; i++) {
    const yOrigin = 850 - i * 85;
    const curveLift = 40 + i * 4;

    // Left vein
    ctx.beginPath();
    ctx.moveTo(256, yOrigin);
    ctx.quadraticCurveTo(150, yOrigin - curveLift, 70 + i * 14, yOrigin - curveLift * 1.5);
    ctx.stroke();

    // Right vein
    ctx.beginPath();
    ctx.moveTo(256, yOrigin);
    ctx.quadraticCurveTo(362, yOrigin - curveLift, 442 - i * 14, yOrigin - curveLift * 1.5);
    ctx.stroke();
  }

  ctx.restore();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.ClampToEdgeWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  return texture;
}

// Procedurally curved 3D leaf geometry with natural dihedral and spine curvature
function createCurvedLeafGeometry(width: number, height: number): THREE.BufferGeometry {
  const geo = new THREE.PlaneGeometry(width, height, 32, 48);
  const pos = geo.attributes.position;

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);

    const normX = x / (width * 0.5); // -1 to 1
    const normY = (y + height * 0.5) / height; // 0 (stem) to 1 (tip)

    // V-shaped dihedral fold along the central midrib
    const fold = -Math.sin(Math.abs(normX) * Math.PI * 0.5) * 0.18;

    // Gentle S-curve longitudinal bending from base to tip
    const bend = Math.sin(normY * Math.PI) * 0.22 - Math.pow(normY, 2) * 0.12;

    // Subtle edge flutter
    const flutter = Math.sin(normY * 18 + normX * 4) * Math.abs(normX) * 0.03;

    pos.setZ(i, fold + bend + flutter);
  }

  geo.computeVertexNormals();
  return geo;
}

// Single Botanical 3D Leaf with independent floating motion
function RealisticLeaf({
  position,
  rotation,
  scale = 1,
  theme = "forest",
  speed = 1,
  driftFactor = 1,
}: {
  position: [number, number, number];
  rotation: [number, number, number];
  scale?: number;
  theme?: LeafTheme;
  speed?: number;
  driftFactor?: number;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const [initX, initY, initZ] = position;
  const [rotX, rotY, rotZ] = rotation;

  const texture = useMemo(() => generateLeafTexture(theme), [theme]);
  const geometry = useMemo(() => createCurvedLeafGeometry(1.6, 3.2), []);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime() * speed;

    // Organic continuous floating motion
    groupRef.current.position.y = initY + Math.sin(t * 0.8) * 0.16 * driftFactor;
    groupRef.current.position.x = initX + Math.cos(t * 0.6) * 0.08 * driftFactor;
    groupRef.current.position.z = initZ + Math.sin(t * 0.4) * 0.06 * driftFactor;

    // 3D rotation sway
    groupRef.current.rotation.x = rotX + Math.sin(t * 0.7) * 0.12;
    groupRef.current.rotation.y = rotY + Math.cos(t * 0.5) * 0.18;
    groupRef.current.rotation.z = rotZ + Math.sin(t * 0.9) * 0.08;
  });

  return (
    <group ref={groupRef} position={position} rotation={rotation} scale={scale}>
      {/* Curved Leaf Blade */}
      <mesh geometry={geometry} castShadow receiveShadow>
        <meshStandardMaterial
          map={texture}
          transparent
          roughness={0.32}
          metalness={theme === "gold" ? 0.35 : 0.08}
          side={THREE.DoubleSide}
          alphaTest={0.05}
        />
      </mesh>

      {/* Central Curved Stem */}
      <mesh position={[0, -1.6, 0.02]} rotation={[0.1, 0, 0]}>
        <cylinderGeometry args={[0.022, 0.035, 1.2, 10]} />
        <meshStandardMaterial
          color={theme === "gold" ? "#A3793D" : "#1B3E2D"}
          roughness={0.5}
          metalness={0.2}
        />
      </mesh>
    </group>
  );
}

// Golden Spores / Dew Motes drifting through 3D space
function BotanicalMotes({ count = 35 }: { count?: number }) {
  const pointsRef = useRef<THREE.Points>(null);

  const [positions, phases] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const ph = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      // Deterministic pseudo-random generation to avoid render impurity
      const pseudoRand1 = ((i * 127.1 + 311.7) % 1000) / 1000;
      const pseudoRand2 = ((i * 269.5 + 183.3) % 1000) / 1000;
      const pseudoRand3 = ((i * 419.2 + 371.9) % 1000) / 1000;
      const pseudoRand4 = ((i * 531.8 + 246.1) % 1000) / 1000;

      pos[i * 3] = (pseudoRand1 - 0.5) * 7;
      pos[i * 3 + 1] = (pseudoRand2 - 0.5) * 5;
      pos[i * 3 + 2] = (pseudoRand3 - 0.5) * 4;
      ph[i] = pseudoRand4 * Math.PI * 2;
    }
    return [pos, ph];
  }, [count]);

  useFrame((state) => {
    if (!pointsRef.current) return;
    const t = state.clock.getElapsedTime();
    const pos = pointsRef.current.geometry.attributes.position;
    for (let i = 0; i < count; i++) {
      const idx = i * 3 + 1;
      pos.array[idx] += Math.sin(t * 0.5 + phases[i]) * 0.003;
    }
    pos.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.06}
        color="#C49A5A"
        transparent
        opacity={0.7}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

// Parallax Controller with Mouse & Touch drag interaction
function BotanicalSceneContent({ mouse }: { mouse: { x: number; y: number } }) {
  const sceneRef = useRef<THREE.Group>(null);

  useFrame(() => {
    if (!sceneRef.current) return;
    // Smooth pointer parallax tilt
    sceneRef.current.rotation.y = THREE.MathUtils.lerp(
      sceneRef.current.rotation.y,
      mouse.x * 0.38,
      0.05
    );
    sceneRef.current.rotation.x = THREE.MathUtils.lerp(
      sceneRef.current.rotation.x,
      -mouse.y * 0.28,
      0.05
    );
  });

  return (
    <group ref={sceneRef}>
      {/* 1. Hero Centerpiece Leaf - Forest Green */}
      <RealisticLeaf
        position={[0.2, 0.1, 0.4]}
        rotation={[0.15, -0.25, 0.1]}
        scale={1.25}
        theme="forest"
        speed={0.85}
        driftFactor={1.0}
      />

      {/* 2. Herbal Gold Accent Leaf - Floating Foreground Right */}
      <RealisticLeaf
        position={[1.8, -0.6, 0.8]}
        rotation={[-0.3, 0.6, 0.35]}
        scale={0.95}
        theme="gold"
        speed={1.1}
        driftFactor={1.2}
      />

      {/* 3. Tender Green Holy Basil Leaf - Midground Left */}
      <RealisticLeaf
        position={[-1.7, 0.6, 0.1]}
        rotation={[0.35, -0.5, -0.3]}
        scale={0.88}
        theme="tender"
        speed={0.9}
        driftFactor={0.9}
      />

      {/* 4. Slender Neem Leaf - Deep Background Left */}
      <RealisticLeaf
        position={[-1.9, -1.1, -1.2]}
        rotation={[-0.4, 0.4, 0.6]}
        scale={0.72}
        theme="neem"
        speed={0.7}
        driftFactor={0.7}
      />

      {/* 5. Delicate Floating Leaflet - Upper Right Depth */}
      <RealisticLeaf
        position={[1.5, 1.3, -0.8]}
        rotation={[0.5, -0.4, -0.2]}
        scale={0.65}
        theme="tender"
        speed={1.0}
        driftFactor={0.8}
      />

      {/* 6. Soft Background Drifter - Far Depth Center */}
      <RealisticLeaf
        position={[-0.4, 1.5, -2.0]}
        rotation={[0.2, 0.8, -0.5]}
        scale={0.55}
        theme="forest"
        speed={0.6}
        driftFactor={0.5}
      />

      {/* Ambient Botanical Pollen / Spores */}
      <BotanicalMotes count={40} />

      {/* Lighting Architecture */}
      <ambientLight intensity={1.1} color="#FFFBF2" />
      <directionalLight
        position={[5, 6, 4]}
        intensity={2.2}
        color="#FFF6E5"
        castShadow
      />
      <directionalLight
        position={[-4, -3, -2]}
        intensity={0.6}
        color="#214B35"
      />
      <pointLight
        position={[0, 0, 3]}
        intensity={0.9}
        color="#C49A5A"
      />
    </group>
  );
}

// Error Boundary for WebGL canvas
class ThreeErrorBoundary extends React.Component<
  { children: React.ReactNode; fallback: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode; fallback: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: Error) {
    console.warn("R3F 3D Leaf scene encountered an error; using fallback:", error);
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

const emptySubscribe = () => () => {};

function checkWebGL(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return !!(
      canvas.getContext("webgl") || canvas.getContext("experimental-webgl")
    );
  } catch {
    return false;
  }
}

export default function LeafScene3D({ className = "" }: { className?: string }) {
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const reducedMotion = useSyncExternalStore(
    (onStoreChange) => {
      if (typeof window === "undefined") return () => {};
      const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
      mql.addEventListener("change", onStoreChange);
      return () => mql.removeEventListener("change", onStoreChange);
    },
    () =>
      typeof window !== "undefined"
        ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
        : false,
    () => false
  );

  const webGLAvailable = useSyncExternalStore(
    emptySubscribe,
    checkWebGL,
    () => true
  );

  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [isInteracting, setIsInteracting] = useState(false);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
    setMouse({ x, y });
  };

  if (!isClient) {
    return <LeafSceneFallback className={className} staticOnly={true} />;
  }

  if (!webGLAvailable || reducedMotion) {
    return <LeafSceneFallback className={className} staticOnly={reducedMotion} />;
  }

  return (
    <div
      onPointerDown={() => setIsInteracting(true)}
      onPointerUp={() => setIsInteracting(false)}
      onPointerMove={handlePointerMove}
      className={`relative w-full aspect-[4/3] sm:aspect-[16/11] rounded-2xl overflow-hidden bg-gradient-to-br from-[#214B35]/12 via-[#F7F4EB] to-[#C49A5A]/18 border border-[#C49A5A]/35 shadow-inner cursor-grab active:cursor-grabbing select-none ${className}`}
      aria-label="Real Interactive 3D Botanical Leaf Space"
      role="region"
    >
      <ThreeErrorBoundary
        fallback={<LeafSceneFallback className={className} staticOnly={false} />}
      >
        <Canvas
          camera={{ position: [0, 0, 4.8], fov: 44 }}
          dpr={[1, 2]}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: "high-performance",
          }}
          className="w-full h-full"
        >
          <BotanicalSceneContent mouse={mouse} />
        </Canvas>
      </ThreeErrorBoundary>

      {/* Floating 3D Interaction Badge */}
      <div className="pointer-events-none absolute bottom-4 left-4 right-4 flex items-center justify-between p-3 rounded-xl bg-[#0D2218]/80 backdrop-blur-md border border-[#C49A5A]/30 text-[#F7F4EB]">
        <div className="flex items-center gap-2">
          <span
            className={`w-2 h-2 rounded-full ${
              isInteracting ? "bg-[#C49A5A] scale-125" : "bg-[#2D6548] animate-pulse"
            } transition-all`}
          />
          <div>
            <p className="text-[10px] font-sans uppercase tracking-widest text-[#C49A5A] font-semibold">
              Live Three.js Render
            </p>
            <p className="font-serif text-xs font-medium">
              3D Botanical Leaf Space &bull; Move cursor to tilt
            </p>
          </div>
        </div>
        <span className="text-[10px] font-sans text-[#F7F4EB]/80 bg-[#214B35] px-2 py-0.5 rounded-full border border-[#C49A5A]/40 hidden sm:inline-block">
          Interactive
        </span>
      </div>
    </div>
  );
}
