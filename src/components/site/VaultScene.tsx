/**
 * VaultScene — the 3D hero object (React Three Fiber, browser‑only).
 * A metallic vault "dial" made of concentric rotating rings, a glassy liquid core
 * (MeshDistortMaterial = liquid motion) and floating document tiles orbiting it.
 * The whole group tilts toward the mouse pointer for a real 3D parallax feel.
 * Loaded lazily from VaultSceneLazy so it never runs during server rendering.
 */
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, MeshDistortMaterial, RoundedBox } from "@react-three/drei";
import { useRef } from "react";
import type { Group, Mesh } from "three";

// Palette (Three needs literal colours; these mirror the tokens in styles.css)
const INK = "#0b0b0b";
const GRAPHITE = "#3a3a3a";
const STONE = "#c9c4b8";
const IVORY = "#fffdf8";

function Ring({ radius, speed, tilt, color }: { radius: number; speed: number; tilt: number; color: string }) {
  const ref = useRef<Mesh>(null);
  useFrame((_, dt) => { if (ref.current) ref.current.rotation.z += dt * speed; });
  return (
    <mesh ref={ref} rotation={[tilt, 0, 0]}>
      <torusGeometry args={[radius, 0.06, 32, 160]} />
      <meshStandardMaterial color={color} metalness={0.9} roughness={0.25} />
    </mesh>
  );
}

function Dial() {
  const group = useRef<Group>(null);
  useFrame((state) => {
    if (!group.current) return;
    // ease toward the pointer position → interactive tilt
    group.current.rotation.y += (state.pointer.x * 0.5 - group.current.rotation.y) * 0.05;
    group.current.rotation.x += (-state.pointer.y * 0.3 - group.current.rotation.x) * 0.05;
  });
  return (
    <group ref={group}>
      <Ring radius={1.9} speed={0.15} tilt={0} color={GRAPHITE} />
      <Ring radius={1.55} speed={-0.3} tilt={0.3} color={STONE} />
      <Ring radius={1.2} speed={0.45} tilt={-0.4} color={INK} />
      {/* Liquid core — distorts continuously */}
      <mesh>
        <sphereGeometry args={[0.75, 64, 64]} />
        <MeshDistortMaterial color={IVORY} distort={0.45} speed={2} metalness={0.6} roughness={0.1} />
      </mesh>
      {/* Floating case-file tiles */}
      {[0, 1, 2, 3, 4].map((i) => {
        const a = (i / 5) * Math.PI * 2;
        return (
          <Float key={i} speed={1.5 + i * 0.2} rotationIntensity={1.2} floatIntensity={1.5}>
            <RoundedBox args={[0.45, 0.6, 0.04]} radius={0.04} position={[Math.cos(a) * 2.6, Math.sin(a) * 1.4, Math.sin(a) * 0.8]}>
              <meshStandardMaterial color={i % 2 ? STONE : IVORY} metalness={0.2} roughness={0.4} />
            </RoundedBox>
          </Float>
        );
      })}
    </group>
  );
}

export default function VaultScene() {
  return (
    <Canvas camera={{ position: [0, 0, 6.5], fov: 45 }} dpr={[1, 2]} gl={{ antialias: true, alpha: true }}>
      <ambientLight intensity={0.6} />
      <directionalLight position={[4, 5, 3]} intensity={1.6} />
      <Environment preset="studio" />
      <Dial />
    </Canvas>
  );
}
