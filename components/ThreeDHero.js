"use client";

import React, { useMemo, useRef, useState } from "react";
import Image from "next/image";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";

/**
 * Generates a high-resolution, print-sharp pharmaceutical paper label texture.
 */
function createLabelTexture({
  brand,
  title,
  subtitle,
  dosage,
  bg = "#FAFBF8",
  accent = "#176B4A",
}) {
  if (typeof document === "undefined") return null;
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  const ctx = canvas.getContext("2d");

  // Matte cotton paper base
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 1024, 1024);

  // Subtle paper fiber grain
  for (let i = 0; i < 6000; i++) {
    const x = Math.random() * 1024;
    const y = Math.random() * 1024;
    ctx.fillStyle = i % 2 === 0 ? "rgba(23,37,31,0.022)" : "rgba(255,255,255,0.04)";
    ctx.fillRect(x, y, 2, 2);
  }

  // Outer fine editorial rule
  ctx.strokeStyle = "#D8DFD9";
  ctx.lineWidth = 3;
  ctx.strokeRect(36, 36, 952, 952);

  // Brand header
  ctx.fillStyle = accent;
  ctx.fillRect(76, 86, 64, 5);

  ctx.fillStyle = accent;
  ctx.font = "600 26px 'Inter', -apple-system, sans-serif";
  ctx.fillText(brand, 76, 146);

  // Horizontal divider
  ctx.strokeStyle = "#E4EAE5";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(76, 184);
  ctx.lineTo(948, 184);
  ctx.stroke();

  // Main formulation title
  ctx.fillStyle = "#17251F";
  ctx.font = "600 84px 'Plus Jakarta Sans', -apple-system, sans-serif";
  ctx.fillText(title, 76, 360);

  // Subtitle
  ctx.fillStyle = "#5B6660";
  ctx.font = "400 34px 'Inter', -apple-system, sans-serif";
  ctx.fillText(subtitle, 76, 430);

  // Dosage badge box
  ctx.strokeStyle = accent;
  ctx.lineWidth = 2.5;
  ctx.strokeRect(76, 510, 360, 74);
  ctx.fillStyle = accent;
  ctx.font = "600 26px 'Inter', -apple-system, sans-serif";
  ctx.fillText(dosage, 102, 557);

  // Bottom clinical footer
  ctx.strokeStyle = "#E4EAE5";
  ctx.beginPath();
  ctx.moveTo(76, 820);
  ctx.lineTo(948, 820);
  ctx.stroke();

  ctx.fillStyle = "#78827C";
  ctx.font = "500 22px monospace";
  ctx.fillText("BATCH VA-0426   |   NABL ASSAYED   |   30 ML", 76, 885);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

/**
 * Smooth LatheGeometry profile for a classic European apothecary amber bottle.
 */
function useApothecaryBottleGeometry() {
  return useMemo(() => {
    const pts = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.36, 0.0),
      new THREE.Vector2(0.41, 0.03),
      new THREE.Vector2(0.425, 0.08),
      new THREE.Vector2(0.425, 0.96),
      new THREE.Vector2(0.41, 1.04),
      new THREE.Vector2(0.34, 1.13),
      new THREE.Vector2(0.22, 1.21),
      new THREE.Vector2(0.165, 1.26),
      new THREE.Vector2(0.165, 1.41),
      new THREE.Vector2(0.18, 1.425),
      new THREE.Vector2(0.165, 1.44),
      new THREE.Vector2(0.135, 1.44),
      new THREE.Vector2(0.135, 1.26),
    ];
    return new THREE.LatheGeometry(pts, 72);
  }, []);
}

/**
 * Smooth LatheGeometry profile for a heavy-base frosted glass serum dropper bottle.
 */
function useSerumBottleGeometry() {
  return useMemo(() => {
    const pts = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.24, 0.0),
      new THREE.Vector2(0.275, 0.025),
      new THREE.Vector2(0.28, 0.07),
      new THREE.Vector2(0.28, 0.68),
      new THREE.Vector2(0.265, 0.74),
      new THREE.Vector2(0.21, 0.80),
      new THREE.Vector2(0.13, 0.84),
      new THREE.Vector2(0.125, 0.94),
      new THREE.Vector2(0.095, 0.94),
      new THREE.Vector2(0.095, 0.78),
    ];
    return new THREE.LatheGeometry(pts, 64);
  }, []);
}

/**
 * Smooth LatheGeometry profile for a matte ceramic/glass supplement jar.
 */
function useSupplementJarGeometry() {
  return useMemo(() => {
    const pts = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.42, 0.0),
      new THREE.Vector2(0.465, 0.025),
      new THREE.Vector2(0.48, 0.07),
      new THREE.Vector2(0.48, 0.78),
      new THREE.Vector2(0.47, 0.82),
      new THREE.Vector2(0.44, 0.84),
      new THREE.Vector2(0.44, 0.88),
      new THREE.Vector2(0.0, 0.88),
    ];
    return new THREE.LatheGeometry(pts, 72);
  }, []);
}

function AmberApothecaryBottle({ position = [-0.62, 0, 0.14], rotation = [0, 0.36, 0] }) {
  const bottleGeo = useApothecaryBottleGeometry();
  const labelTex = useMemo(
    () =>
      createLabelTexture({
        brand: "VERVE APOTHECARY",
        title: "D3 + K2",
        subtitle: "Liposomal Cholecalciferol",
        dosage: "2000 IU  ·  MCT CARRIER",
      }),
    []
  );

  // Subtle vertical ribs on the screw cap
  const ribs = useMemo(() => Array.from({ length: 32 }, (_, i) => (i / 32) * Math.PI * 2), []);

  return (
    <group position={position} rotation={rotation}>
      {/* Realistic Amber Glass Vessel */}
      <mesh geometry={bottleGeo} castShadow receiveShadow>
        <meshPhysicalMaterial
          color="#5C2808"
          attenuationColor="#451903"
          attenuationDistance={0.45}
          roughness={0.07}
          metalness={0.0}
          transmission={0.62}
          thickness={0.55}
          ior={1.52}
          clearcoat={1.0}
          clearcoatRoughness={0.05}
          envMapIntensity={1.65}
        />
      </mesh>

      {/* Inner Golden Oil Liquid Core (adds depth & realism through glass) */}
      <mesh position={[0, 0.44, 0]}>
        <cylinderGeometry args={[0.375, 0.375, 0.72, 48]} />
        <meshPhysicalMaterial
          color="#A86416"
          roughness={0.12}
          transmission={0.45}
          ior={1.45}
          thickness={0.4}
        />
      </mesh>

      {/* Tamper-Evident Brushed Collar Ring */}
      <mesh position={[0, 1.32, 0]} castShadow>
        <cylinderGeometry args={[0.182, 0.185, 0.045, 48]} />
        <meshStandardMaterial color="#C8D0CA" roughness={0.28} metalness={0.82} />
      </mesh>

      {/* Matte Forest Green Ribbed Screw Cap */}
      <group position={[0, 1.46, 0]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.185, 0.188, 0.24, 48]} />
          <meshStandardMaterial color="#155D40" roughness={0.48} metalness={0.04} />
        </mesh>
        <mesh position={[0, 0.12, 0]}>
          <cylinderGeometry args={[0.175, 0.185, 0.02, 48]} />
          <meshStandardMaterial color="#155D40" roughness={0.45} metalness={0.04} />
        </mesh>
        {ribs.map((angle, idx) => (
          <mesh
            key={idx}
            position={[Math.cos(angle) * 0.186, 0, Math.sin(angle) * 0.186]}
            rotation={[0, -angle, 0]}
          >
            <boxGeometry args={[0.008, 0.21, 0.012]} />
            <meshStandardMaterial color="#114D35" roughness={0.52} />
          </mesh>
        ))}
      </group>

      {/* Matte Cotton Wrap Label */}
      {labelTex && (
        <mesh position={[0, 0.52, 0]} rotation={[0, -Math.PI / 2, 0]}>
          <cylinderGeometry args={[0.4275, 0.4275, 0.68, 64, 1, true, -1.5, 3.0]} />
          <meshStandardMaterial
            map={labelTex}
            roughness={0.86}
            metalness={0.0}
            envMapIntensity={0.65}
          />
        </mesh>
      )}
    </group>
  );
}

function ClinicalJar({ position = [0.58, 0, -0.2], rotation = [0, -0.44, 0] }) {
  const jarGeo = useSupplementJarGeometry();
  const labelTex = useMemo(
    () =>
      createLabelTexture({
        brand: "VERVE CLINICAL",
        title: "CALMA",
        subtitle: "Magnesium Bisglycinate",
        dosage: "400 MG  ·  90 CAPSULES",
        bg: "#FFFFFF",
      }),
    []
  );

  return (
    <group position={position} rotation={rotation}>
      {/* Matte Porcelain / Opal Glass Jar */}
      <mesh geometry={jarGeo} castShadow receiveShadow>
        <meshPhysicalMaterial
          color="#F3F5F1"
          roughness={0.34}
          metalness={0.0}
          clearcoat={0.25}
          clearcoatRoughness={0.28}
          envMapIntensity={1.05}
        />
      </mesh>

      {/* Brushed Champagne/Silver Trim Ring */}
      <mesh position={[0, 0.855, 0]}>
        <cylinderGeometry args={[0.472, 0.472, 0.025, 64]} />
        <meshStandardMaterial color="#D5DDD7" roughness={0.24} metalness={0.8} />
      </mesh>

      {/* Matte Forest Green Screw Lid with Bevel */}
      <mesh position={[0, 0.945, 0]} castShadow>
        <cylinderGeometry args={[0.486, 0.488, 0.16, 64]} />
        <meshStandardMaterial color="#155D40" roughness={0.44} metalness={0.05} />
      </mesh>
      <mesh position={[0, 1.028, 0]}>
        <cylinderGeometry args={[0.47, 0.486, 0.02, 64]} />
        <meshStandardMaterial color="#155D40" roughness={0.42} metalness={0.05} />
      </mesh>

      {/* Crisp Clinical Label */}
      {labelTex && (
        <mesh position={[0, 0.43, 0]} rotation={[0, -Math.PI / 2, 0]}>
          <cylinderGeometry args={[0.4825, 0.4825, 0.56, 64, 1, true, -1.35, 2.7]} />
          <meshStandardMaterial
            map={labelTex}
            roughness={0.85}
            metalness={0.0}
            envMapIntensity={0.65}
          />
        </mesh>
      )}
    </group>
  );
}

function SerumDropperBottle({ position = [0.08, 0, 0.58], rotation = [0, 0.18, 0] }) {
  const serumGeo = useSerumBottleGeometry();
  const labelTex = useMemo(
    () =>
      createLabelTexture({
        brand: "VERVE DERMA",
        title: "B5 + ZN",
        subtitle: "10% Niacinamide Serum",
        dosage: "PH 5.5  ·  BARRIER CARE",
        bg: "#F8FAF7",
      }),
    []
  );

  return (
    <group position={position} rotation={rotation}>
      {/* Frosted Optical Glass Dropper Bottle */}
      <mesh geometry={serumGeo} castShadow receiveShadow>
        <meshPhysicalMaterial
          color="#EDF2EE"
          attenuationColor="#DCE6DF"
          attenuationDistance={0.65}
          roughness={0.28}
          metalness={0.0}
          transmission={0.78}
          thickness={0.42}
          ior={1.5}
          clearcoat={0.45}
          clearcoatRoughness={0.18}
          envMapIntensity={1.5}
        />
      </mesh>

      {/* Translucent Serum Liquid Inside */}
      <mesh position={[0, 0.34, 0]}>
        <cylinderGeometry args={[0.24, 0.24, 0.48, 40]} />
        <meshPhysicalMaterial
          color="#E5ECE6"
          roughness={0.15}
          transmission={0.65}
          ior={1.36}
          thickness={0.3}
        />
      </mesh>

      {/* Internal Glass Pipette Stem visible through frosted glass */}
      <mesh position={[0, 0.45, 0]}>
        <cylinderGeometry args={[0.022, 0.016, 0.62, 20]} />
        <meshPhysicalMaterial color="#FFFFFF" transmission={0.85} roughness={0.08} ior={1.5} />
      </mesh>

      {/* Brushed Aluminum Dropper Collar */}
      <mesh position={[0, 0.96, 0]} castShadow>
        <cylinderGeometry args={[0.145, 0.152, 0.17, 48]} />
        <meshStandardMaterial color="#CFD6D1" roughness={0.22} metalness={0.88} />
      </mesh>

      {/* Matte Silicone Pipette Bulb */}
      <mesh position={[0, 1.13, 0]} castShadow>
        <capsuleGeometry args={[0.092, 0.15, 16, 32]} />
        <meshStandardMaterial color="#FFFFFF" roughness={0.62} metalness={0.0} />
      </mesh>

      {/* Minimalist Wrap Label */}
      {labelTex && (
        <mesh position={[0, 0.38, 0]} rotation={[0, -Math.PI / 2, 0]}>
          <cylinderGeometry args={[0.282, 0.282, 0.44, 48, 1, true, -1.4, 2.8]} />
          <meshStandardMaterial
            map={labelTex}
            roughness={0.86}
            metalness={0.0}
            envMapIntensity={0.65}
          />
        </mesh>
      )}
    </group>
  );
}

function SceneRig() {
  const groupRef = useRef(null);

  useFrame((state) => {
    if (!groupRef.current) return;
    const targetX = state.pointer.y * 0.06;
    const targetY = state.pointer.x * 0.18;
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetX, 0.04);
    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetY, 0.04);
  });

  return (
    <group ref={groupRef} position={[0, -0.62, 0]}>
      {/* Matte Limestone Architectural Plinth */}
      <mesh position={[0, -0.065, 0]} receiveShadow>
        <cylinderGeometry args={[1.68, 1.72, 0.13, 72]} />
        <meshStandardMaterial color="#EAEFEA" roughness={0.88} metalness={0.02} />
      </mesh>

      <AmberApothecaryBottle />
      <ClinicalJar />
      <SerumDropperBottle />

      <ContactShadows
        position={[0, 0.002, 0]}
        opacity={0.42}
        scale={4.2}
        blur={1.85}
        far={2.2}
        color="#17251F"
      />
    </group>
  );
}

function checkWebGLSupport() {
  if (typeof document === "undefined") return true;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      canvas.getContext("webgl2") ||
        canvas.getContext("webgl") ||
        canvas.getContext("experimental-webgl")
    );
  } catch {
    return false;
  }
}

export default function ThreeDHero({ fallbackSrc = "/images/hero-fallback.jpg" }) {
  const [webglSupported] = useState(checkWebGLSupport);

  if (!webglSupported) {
    return (
      <Image
        src={fallbackSrc}
        alt="Verve Apothecary curated pharmaceutical formulations"
        fill
        priority
        sizes="(max-width: 960px) 100vw, 50vw"
        style={{ objectFit: "cover" }}
      />
    );
  }

  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      camera={{ position: [0.18, 0.62, 3.35], fov: 33 }}
      gl={{
        antialias: true,
        alpha: true,
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.05,
        powerPreference: "high-performance",
      }}
      style={{ width: "100%", height: "100%" }}
    >
      <ambientLight intensity={0.22} color="#FFFDF9" />
      <directionalLight
        position={[3.8, 5.5, 3.5]}
        intensity={1.5}
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0004}
        color="#FFF9F0"
      />
      <directionalLight position={[-3.5, 2.2, -1.5]} intensity={0.55} color="#DCEAE0" />

      {/* Studio Softbox Reflections for Crisp Glass Highlights */}
      <Environment resolution={256}>
        <Lightformer
          form="rect"
          intensity={3.2}
          position={[3.2, 2.2, 2.0]}
          rotation={[0, -0.8, 0]}
          scale={[1.4, 5.5, 1]}
          color="#FFFFFF"
        />
        <Lightformer
          form="rect"
          intensity={2.2}
          position={[-3.4, 1.8, 1.6]}
          rotation={[0, 0.9, 0]}
          scale={[1.1, 5.0, 1]}
          color="#F3F7F4"
        />
        <Lightformer
          form="rect"
          intensity={1.4}
          position={[0, 5.0, 0]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[6, 6, 1]}
          color="#FFFDF8"
        />
      </Environment>

      <SceneRig />
    </Canvas>
  );
}
