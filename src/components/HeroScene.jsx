import React, { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';

class WebGLErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function GeometricCore({ theme }) {
  const outerRef = useRef(null);
  const innerRef = useRef(null);
  const ringARef = useRef(null);
  const ringBRef = useRef(null);

  const colors = useMemo(
    () =>
      theme === 'dark'
        ? {
            primary: '#10b981',
            secondary: '#38bdf8',
            core: '#0c1f1a',
            wire: '#34d399',
            ring: '#3f3f46',
          }
        : {
            primary: '#059669',
            secondary: '#0284c7',
            core: '#d1fae5',
            wire: '#047857',
            ring: '#a1a1aa',
          },
    [theme]
  );

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (outerRef.current) {
      outerRef.current.rotation.y += delta * 0.24;
      outerRef.current.rotation.x = Math.sin(t * 0.35) * 0.2 + state.pointer.y * 0.18;
      outerRef.current.rotation.z = state.pointer.x * 0.12;
    }
    if (innerRef.current) {
      innerRef.current.rotation.y -= delta * 0.38;
      innerRef.current.rotation.x += delta * 0.2;
    }
    if (ringARef.current) {
      ringARef.current.rotation.z += delta * 0.22;
    }
    if (ringBRef.current) {
      ringBRef.current.rotation.z -= delta * 0.16;
    }
  });

  return (
    <Float speed={1.9} rotationIntensity={0.2} floatIntensity={0.45}>
      <group>
        {/* Inner glowing icosahedron */}
        <mesh ref={innerRef}>
          <icosahedronGeometry args={[1.05, 0]} />
          <meshStandardMaterial
            color={colors.core}
            emissive={colors.primary}
            emissiveIntensity={theme === 'dark' ? 0.5 : 0.22}
            roughness={0.28}
            metalness={0.65}
          />
        </mesh>

        {/* Outer precision wireframe shell */}
        <mesh ref={outerRef}>
          <icosahedronGeometry args={[1.65, 1]} />
          <meshBasicMaterial
            color={colors.wire}
            wireframe
            transparent
            opacity={theme === 'dark' ? 0.42 : 0.36}
          />
        </mesh>

        {/* Orbital Ring A */}
        <group rotation={[Math.PI / 2.6, 0.35, 0]}>
          <mesh ref={ringARef}>
            <torusGeometry args={[2.25, 0.018, 12, 96]} />
            <meshBasicMaterial color={colors.primary} transparent opacity={0.55} />
            <mesh position={[2.25, 0, 0]}>
              <sphereGeometry args={[0.075, 16, 16]} />
              <meshBasicMaterial color={colors.wire} />
            </mesh>
          </mesh>
        </group>

        {/* Orbital Ring B */}
        <group rotation={[-Math.PI / 3.1, -0.5, 0.2]}>
          <mesh ref={ringBRef}>
            <torusGeometry args={[2.6, 0.012, 12, 96]} />
            <meshBasicMaterial color={colors.secondary} transparent opacity={0.42} />
            <mesh position={[-2.6, 0, 0]}>
              <sphereGeometry args={[0.06, 16, 16]} />
              <meshBasicMaterial color={colors.secondary} />
            </mesh>
          </mesh>
        </group>

        <Sparkles
          count={28}
          scale={5.4}
          size={1.7}
          speed={0.3}
          opacity={theme === 'dark' ? 0.5 : 0.32}
          color={colors.primary}
        />
      </group>
    </Float>
  );
}

function FallbackVisual() {
  return (
    <div className="hero-fallback" aria-hidden="true">
      <div className="hero-fallback__orb">MERN · UI/UX</div>
    </div>
  );
}

export default function HeroScene({ theme }) {
  return (
    <WebGLErrorBoundary fallback={<FallbackVisual />}>
      <div className="hero-visual__canvas" aria-hidden="true">
        <Canvas
          camera={{ position: [0, 0, 6.2], fov: 42 }}
          dpr={[1, 1.8]}
          gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
        >
          <ambientLight intensity={theme === 'dark' ? 0.55 : 0.9} />
          <directionalLight position={[4, 5, 4]} intensity={1.3} color="#ffffff" />
          <pointLight position={[-4, -2, -3]} intensity={1.2} color="#10b981" />
          <pointLight position={[3, 2, -2]} intensity={0.9} color="#38bdf8" />
          <GeometricCore theme={theme} />
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
