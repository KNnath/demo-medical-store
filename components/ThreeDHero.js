"use client";

import React, { useMemo, useRef, useState } from "react";
import Image from "next/image";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Environment,
  Float,
  Lightformer,
  OrbitControls,
} from "@react-three/drei";
import * as THREE from "three";

const HELIX_HEIGHT = 2.5;
const HELIX_RADIUS = 0.56;
const HELIX_TURNS = 2.1;
const RUNG_COUNT = 18;
const CURVE_SAMPLES = 96;

function seededRandom(seed) {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

function HelixRung({ rung, hoveredRung, onHoverRung, pulseTimeRef }) {
  const nodeARef = useRef(null);
  const nodeBRef = useRef(null);
  const centerMatRef = useRef(null);
  const isHovered = hoveredRung === rung.id;

  useFrame((state, delta) => {
    const elapsed = state.clock.elapsedTime;
    const timeSincePulse = elapsed - pulseTimeRef.current;
    const wavePos = timeSincePulse * 14 - 2;
    const distFromWave = Math.abs(rung.id - wavePos);
    const waveBoost =
      timeSincePulse >= 0 && timeSincePulse < 2.2 && distFromWave < 2.5
        ? Math.cos((distFromWave / 2.5) * (Math.PI / 2))
        : 0;

    const targetScale = isHovered ? 1.42 : 1 + waveBoost * 0.35;
    const lerpSpeed = Math.min(1, delta * 10);

    if (nodeARef.current) {
      nodeARef.current.scale.setScalar(
        THREE.MathUtils.lerp(nodeARef.current.scale.x, targetScale, lerpSpeed)
      );
    }
    if (nodeBRef.current) {
      nodeBRef.current.scale.setScalar(
        THREE.MathUtils.lerp(nodeBRef.current.scale.x, targetScale, lerpSpeed)
      );
    }
    if (centerMatRef.current) {
      const targetEmissive = isHovered ? 1.8 : 0.45 + waveBoost * 1.4;
      centerMatRef.current.emissiveIntensity = THREE.MathUtils.lerp(
        centerMatRef.current.emissiveIntensity,
        targetEmissive,
        lerpSpeed
      );
    }
  });

  return (
    <group
      onPointerOver={(e) => {
        e.stopPropagation();
        onHoverRung(rung.id);
      }}
      onPointerOut={() => onHoverRung(null)}
    >
      <mesh position={rung.mid} quaternion={rung.quaternion}>
        <cylinderGeometry args={[0.014, 0.014, rung.length * 0.92, 16]} />
        <meshStandardMaterial
          color={isHovered ? "#176B4A" : "#CBD5CE"}
          roughness={0.28}
          metalness={0.72}
        />
      </mesh>

      <mesh position={rung.mid}>
        <sphereGeometry args={[0.03, 16, 16]} />
        <meshStandardMaterial
          ref={centerMatRef}
          color="#176B4A"
          emissive="#176B4A"
          emissiveIntensity={0.45}
          roughness={0.25}
          metalness={0.2}
        />
      </mesh>

      <mesh ref={nodeARef} position={rung.posA} castShadow>
        <sphereGeometry args={[0.064, 24, 24]} />
        <meshPhysicalMaterial
          color={rung.accentA ? "#C48A3A" : "#176B4A"}
          emissive={isHovered ? "#176B4A" : "#000000"}
          emissiveIntensity={isHovered ? 0.55 : 0}
          roughness={0.14}
          metalness={0.12}
          clearcoat={1.0}
          clearcoatRoughness={0.08}
          envMapIntensity={1.5}
        />
      </mesh>

      <mesh ref={nodeBRef} position={rung.posB} castShadow>
        <sphereGeometry args={[0.064, 24, 24]} />
        <meshPhysicalMaterial
          color="#F4F7F4"
          emissive={isHovered ? "#CFE5D8" : "#000000"}
          emissiveIntensity={isHovered ? 0.45 : 0}
          roughness={0.18}
          metalness={0.08}
          transmission={0.35}
          thickness={0.25}
          ior={1.48}
          clearcoat={0.9}
          envMapIntensity={1.4}
        />
      </mesh>
    </group>
  );
}

function BioHelix() {
  const helixRef = useRef(null);
  const pulseTimeRef = useRef(-10);
  const spinBoostRef = useRef(0);
  const [hovered, setHovered] = useState(false);
  const [hoveredRung, setHoveredRung] = useState(null);

  const { strandAGeo, strandBGeo, rungs } = useMemo(() => {
    const ptsA = [];
    const ptsB = [];

    for (let i = 0; i <= CURVE_SAMPLES; i++) {
      const t = i / CURVE_SAMPLES;
      const y = (t - 0.5) * HELIX_HEIGHT;
      const angle = t * Math.PI * 2 * HELIX_TURNS;

      ptsA.push(
        new THREE.Vector3(
          Math.cos(angle) * HELIX_RADIUS,
          y,
          Math.sin(angle) * HELIX_RADIUS
        )
      );
      ptsB.push(
        new THREE.Vector3(
          Math.cos(angle + Math.PI) * HELIX_RADIUS,
          y,
          Math.sin(angle + Math.PI) * HELIX_RADIUS
        )
      );
    }

    const curveA = new THREE.CatmullRomCurve3(ptsA);
    const curveB = new THREE.CatmullRomCurve3(ptsB);

    const tubeA = new THREE.TubeGeometry(curveA, 128, 0.032, 16, false);
    const tubeB = new THREE.TubeGeometry(curveB, 128, 0.032, 16, false);

    const basePairs = [];
    const up = new THREE.Vector3(0, 1, 0);

    for (let i = 0; i < RUNG_COUNT; i++) {
      const t = (i + 0.5) / RUNG_COUNT;
      const y = (t - 0.5) * HELIX_HEIGHT;
      const angle = t * Math.PI * 2 * HELIX_TURNS;

      const posA = new THREE.Vector3(
        Math.cos(angle) * HELIX_RADIUS,
        y,
        Math.sin(angle) * HELIX_RADIUS
      );
      const posB = new THREE.Vector3(
        Math.cos(angle + Math.PI) * HELIX_RADIUS,
        y,
        Math.sin(angle + Math.PI) * HELIX_RADIUS
      );

      const mid = new THREE.Vector3().addVectors(posA, posB).multiplyScalar(0.5);
      const dir = new THREE.Vector3().subVectors(posB, posA);
      const length = dir.length();
      const quat = new THREE.Quaternion().setFromUnitVectors(
        up,
        dir.clone().normalize()
      );

      basePairs.push({
        id: i,
        posA: posA.toArray(),
        posB: posB.toArray(),
        mid: mid.toArray(),
        quaternion: [quat.x, quat.y, quat.z, quat.w],
        length,
        accentA: i % 3 === 0,
      });
    }

    return { strandAGeo: tubeA, strandBGeo: tubeB, rungs: basePairs };
  }, []);

  useFrame((state, delta) => {
    if (!helixRef.current) return;
    spinBoostRef.current = THREE.MathUtils.lerp(
      spinBoostRef.current,
      0,
      Math.min(1, delta * 2.5)
    );
    const baseSpeed = hovered ? 0.36 : 0.22;
    helixRef.current.rotation.y += delta * (baseSpeed + spinBoostRef.current);

    const targetScale = hovered ? 1.035 : 1;
    helixRef.current.scale.setScalar(
      THREE.MathUtils.lerp(
        helixRef.current.scale.x,
        targetScale,
        Math.min(1, delta * 6)
      )
    );

    if (pulseTimeRef.current === -999) {
      pulseTimeRef.current = state.clock.elapsedTime;
    }
  });

  const triggerPulse = () => {
    pulseTimeRef.current = -999;
    spinBoostRef.current = 1.35;
  };

  return (
    <group
      ref={helixRef}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
      }}
      onPointerOut={() => {
        setHovered(false);
        setHoveredRung(null);
      }}
      onClick={(e) => {
        e.stopPropagation();
        triggerPulse();
      }}
    >
      <mesh geometry={strandAGeo} castShadow>
        <meshPhysicalMaterial
          color="#D6DFD9"
          roughness={0.2}
          metalness={0.78}
          clearcoat={0.7}
          clearcoatRoughness={0.12}
          envMapIntensity={1.5}
        />
      </mesh>

      <mesh geometry={strandBGeo} castShadow>
        <meshPhysicalMaterial
          color="#176B4A"
          roughness={0.14}
          metalness={0.15}
          transmission={0.48}
          thickness={0.35}
          ior={1.5}
          clearcoat={1.0}
          clearcoatRoughness={0.08}
          envMapIntensity={1.6}
        />
      </mesh>

      {rungs.map((rung) => (
        <HelixRung
          key={rung.id}
          rung={rung}
          hoveredRung={hoveredRung}
          onHoverRung={setHoveredRung}
          pulseTimeRef={pulseTimeRef}
        />
      ))}
    </group>
  );
}

function OrbitalRings() {
  const outerRef = useRef(null);
  const innerRef = useRef(null);

  useFrame((state, delta) => {
    const pointerTilt = state.pointer.x * 0.25;
    if (outerRef.current) {
      outerRef.current.rotation.z += delta * 0.16;
      outerRef.current.rotation.y = THREE.MathUtils.lerp(
        outerRef.current.rotation.y,
        0.35 + pointerTilt,
        0.04
      );
    }
    if (innerRef.current) {
      innerRef.current.rotation.z -= delta * 0.22;
      innerRef.current.rotation.y = THREE.MathUtils.lerp(
        innerRef.current.rotation.y,
        -0.4 - pointerTilt,
        0.04
      );
    }
  });

  return (
    <group>
      <group ref={outerRef} rotation={[1.15, 0.35, 0]}>
        <mesh>
          <torusGeometry args={[1.18, 0.008, 16, 120]} />
          <meshStandardMaterial
            color="#176B4A"
            roughness={0.3}
            metalness={0.65}
            transparent
            opacity={0.55}
          />
        </mesh>
      </group>

      <group ref={innerRef} rotation={[-1.05, -0.4, 0.3]}>
        <mesh>
          <torusGeometry args={[0.96, 0.006, 16, 120]} />
          <meshStandardMaterial
            color="#9BA8A0"
            roughness={0.25}
            metalness={0.8}
            transparent
            opacity={0.5}
          />
        </mesh>
      </group>
    </group>
  );
}

function BioParticleField({ count = 75 }) {
  const pointsRef = useRef(null);

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 0.9 + seededRandom(i * 3 + 1) * 1.1;
      const theta = seededRandom(i * 3 + 2) * Math.PI * 2;
      const y = (seededRandom(i * 3 + 3) - 0.5) * 2.8;

      arr[i * 3] = Math.cos(theta) * r;
      arr[i * 3 + 1] = y;
      arr[i * 3 + 2] = Math.sin(theta) * r;
    }
    return arr;
  }, [count]);

  useFrame((state, delta) => {
    if (!pointsRef.current) return;
    pointsRef.current.rotation.y -= delta * 0.06;
    pointsRef.current.position.x = THREE.MathUtils.lerp(
      pointsRef.current.position.x,
      state.pointer.x * 0.16,
      0.04
    );
    pointsRef.current.position.y = THREE.MathUtils.lerp(
      pointsRef.current.position.y,
      state.pointer.y * 0.12,
      0.04
    );
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color="#176B4A"
        size={0.026}
        sizeAttenuation
        transparent
        opacity={0.55}
      />
    </points>
  );
}

function SceneRig() {
  const groupRef = useRef(null);

  useFrame((state) => {
    if (!groupRef.current) return;
    const targetX = state.pointer.y * 0.22;
    const targetY = state.pointer.x * 0.38;
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      targetX,
      0.06
    );
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      targetY,
      0.06
    );
  });

  return (
    <group ref={groupRef} rotation={[0.08, 0, -0.22]}>
      <Float speed={1.5} rotationIntensity={0.08} floatIntensity={0.18}>
        <BioHelix />
        <OrbitalRings />
      </Float>
      <BioParticleField />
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
      camera={{ position: [0, 0, 3.6], fov: 36 }}
      gl={{
        antialias: true,
        alpha: true,
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.08,
        powerPreference: "high-performance",
      }}
      style={{ width: "100%", height: "100%", cursor: "grab" }}
    >
      <ambientLight intensity={0.45} color="#FFFDF9" />
      <directionalLight position={[3.5, 4.5, 3.5]} intensity={1.6} color="#FFF9F0" />
      <directionalLight position={[-3.5, -2.0, 2.0]} intensity={0.7} color="#CFE5D8" />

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
          intensity={2.4}
          position={[-3.4, 1.8, 1.6]}
          rotation={[0, 0.9, 0]}
          scale={[1.2, 5.0, 1]}
          color="#E8F3EC"
        />
        <Lightformer
          form="rect"
          intensity={1.6}
          position={[0, 5.0, 0]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[6, 6, 1]}
          color="#FFFDF8"
        />
      </Environment>

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        enableDamping
        dampingFactor={0.05}
        rotateSpeed={0.75}
      />

      <SceneRig />
    </Canvas>
  );
}
