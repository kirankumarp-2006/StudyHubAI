import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';
import { BookOpen, Sparkles as SparkleIcon } from 'lucide-react';
import { CanvasErrorBoundary, isWebGLAvailable, useReducedMotion } from './WebGLSupport';

// Floating stylized 3D book/notebook mesh
function FloatingBook({ position, rotation, color, accentColor, speed = 1.4 }) {
  const ref = useRef(null);
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y = rotation[1] + Math.sin(state.clock.elapsedTime * 0.55 * speed) * 0.25;
  });

  return (
    <Float speed={speed} rotationIntensity={0.35} floatIntensity={0.55}>
      <group ref={ref} position={position} rotation={rotation}>
        {/* Cover */}
        <mesh castShadow>
          <boxGeometry args={[0.95, 1.25, 0.18]} />
          <meshStandardMaterial color={color} metalness={0.35} roughness={0.32} />
        </mesh>
        {/* Pages inset */}
        <mesh position={[0.04, 0, 0]}>
          <boxGeometry args={[0.88, 1.15, 0.14]} />
          <meshStandardMaterial color="#E2E8F0" metalness={0.05} roughness={0.8} />
        </mesh>
        {/* Glowing spine strip */}
        <mesh position={[-0.45, 0, 0]}>
          <boxGeometry args={[0.08, 1.25, 0.19]} />
          <meshStandardMaterial color={accentColor} emissive={accentColor} emissiveIntensity={0.55} />
        </mesh>
      </group>
    </Float>
  );
}

// Central holographic AI knowledge core with orbital rings
function KnowledgeCore() {
  const groupRef = useRef(null);
  const ring1Ref = useRef(null);
  const ring2Ref = useRef(null);

  useFrame((state, delta) => {
    if (groupRef.current) {
      // Subtle mouse-responsive parallax
      groupRef.current.rotation.y += delta * 0.28;
      groupRef.current.rotation.x = state.pointer.y * 0.22;
      groupRef.current.position.x = state.pointer.x * 0.2;
    }
    if (ring1Ref.current) ring1Ref.current.rotation.z += delta * 0.45;
    if (ring2Ref.current) ring2Ref.current.rotation.x -= delta * 0.35;
  });

  return (
    <group ref={groupRef}>
      {/* Core crystal icosahedron */}
      <mesh>
        <icosahedronGeometry args={[0.88, 1]} />
        <meshStandardMaterial
          color="#8055F6"
          emissive="#6841DC"
          emissiveIntensity={0.65}
          metalness={0.7}
          roughness={0.18}
          wireframe={false}
        />
      </mesh>
      {/* Outer wireframe halo */}
      <mesh scale={1.18}>
        <icosahedronGeometry args={[0.88, 1]} />
        <meshBasicMaterial color="#25C8F5" wireframe transparent opacity={0.45} />
      </mesh>
      {/* Orbit Ring 1 */}
      <mesh ref={ring1Ref} rotation={[Math.PI / 2.6, 0.2, 0]}>
        <torusGeometry args={[1.55, 0.032, 16, 64]} />
        <meshStandardMaterial color="#25C8F5" emissive="#25C8F5" emissiveIntensity={0.9} />
      </mesh>
      {/* Orbit Ring 2 */}
      <mesh ref={ring2Ref} rotation={[Math.PI / 3.2, -0.7, 0.5]}>
        <torusGeometry args={[1.85, 0.02, 16, 64]} />
        <meshStandardMaterial color="#A78BFA" emissive="#8055F6" emissiveIntensity={0.75} />
      </mesh>
    </group>
  );
}

// Futuristic non-WebGL fallback (used if reduced motion or no WebGL)
const StaticHeroFallback = () => (
  <div
    style={{
      width: '100%',
      height: '220px',
      borderRadius: '20px',
      background: 'radial-gradient(circle at 50% 45%, rgba(128,85,246,0.32), rgba(37,200,245,0.12) 55%, transparent 78%)',
      border: '1px solid rgba(167,139,250,0.25)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '0.75rem',
      position: 'relative',
      overflow: 'hidden'
    }}
  >
    <div
      style={{
        width: '84px',
        height: '84px',
        borderRadius: '26px',
        background: 'var(--grad-ai)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: '0 0 40px rgba(128,85,246,0.45)',
        transform: 'rotate(-8deg)'
      }}
    >
      <BookOpen size={38} color="#fff" />
    </div>
    <span style={{ fontSize: '0.76rem', color: 'var(--cyan)', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
      <SparkleIcon size={13} /> StudyHub AI Space
    </span>
  </div>
);

export const HeroScene3D = ({ height = 220 }) => {
  const reducedMotion = useReducedMotion();
  const webglOk = useMemo(() => isWebGLAvailable(), []);

  if (reducedMotion || !webglOk) {
    return <StaticHeroFallback />;
  }

  return (
    <CanvasErrorBoundary fallback={<StaticHeroFallback />}>
      <div style={{ width: '100%', height: `${height}px`, borderRadius: '20px', overflow: 'hidden', position: 'relative' }}>
        <Canvas
          camera={{ position: [0, 0.2, 5.1], fov: 44 }}
          dpr={[1, 1.5]}
          gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
        >
          <ambientLight intensity={0.65} />
          <pointLight position={[5, 4, 5]} intensity={2.2} color="#25C8F5" />
          <pointLight position={[-5, -2, 4]} intensity={1.9} color="#8055F6" />

          <KnowledgeCore />

          <FloatingBook position={[-2.15, 0.35, -0.4]} rotation={[0.2, 0.5, -0.15]} color="#1B2540" accentColor="#25C8F5" speed={1.2} />
          <FloatingBook position={[2.1, -0.35, -0.3]} rotation={[-0.15, -0.45, 0.2]} color="#2E1A5E" accentColor="#A78BFA" speed={1.5} />

          <Sparkles count={42} scale={6} size={2.2} speed={0.35} color="#25C8F5" opacity={0.65} />
        </Canvas>
      </div>
    </CanvasErrorBoundary>
  );
};

export default HeroScene3D;
