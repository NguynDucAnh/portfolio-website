import { Suspense, useEffect, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import {
  ContactShadows,
  Environment,
  Lightformer,
  OrbitControls,
  PerformanceMonitor,
} from '@react-three/drei';
import LaptopModel from './LaptopModel';

const DEFAULT_CAMERA_POS = [1.9, 1.28, 3.45];

function SceneControls({ controlsRef, autoRotate, resetSignal }) {
  useEffect(() => {
    if (resetSignal > 0 && controlsRef.current) {
      controlsRef.current.reset();
    }
  }, [resetSignal, controlsRef]);

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enablePan={false}
      enableZoom={false}
      enableDamping
      dampingFactor={0.065}
      minPolarAngle={Math.PI / 5}
      maxPolarAngle={Math.PI / 2.02}
      autoRotate={autoRotate}
      autoRotateSpeed={0.72}
    />
  );
}

export default function HeroCanvas({
  active,
  isPaused,
  reducedMotion,
  resetSignal,
  themeMode,
  ariaLabel,
  onContextLost,
}) {
  const [dpr, setDpr] = useState([1, 2]);
  const controlsRef = useRef(null);
  const cleanupRef = useRef(null);

  useEffect(() => {
    return () => {
      if (cleanupRef.current) cleanupRef.current();
    };
  }, []);

  const isDark = themeMode === 'dark';
  const shouldAnimate = active && !isPaused && !reducedMotion;

  return (
    <Canvas
      shadows="percentage"
      dpr={dpr}
      frameloop={active ? 'always' : 'demand'}
      camera={{ position: DEFAULT_CAMERA_POS, fov: 36, near: 0.1, far: 40 }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      }}
      onCreated={({ gl }) => {
        const canvasEl = gl.domElement;
        canvasEl.setAttribute('role', 'img');
        canvasEl.setAttribute('aria-label', ariaLabel);

        const handleContextLost = (event) => {
          event.preventDefault();
          if (onContextLost) onContextLost();
        };
        canvasEl.addEventListener('webglcontextlost', handleContextLost, false);
        cleanupRef.current = () => {
          canvasEl.removeEventListener('webglcontextlost', handleContextLost, false);
        };
      }}
      style={{ width: '100%', height: '100%', touchAction: 'pan-y' }}
    >
      <PerformanceMonitor
        onDecline={() => setDpr(1)}
        onIncline={() => setDpr([1, 2])}
        flipflops={3}
        onFallback={() => setDpr(1)}
      />

      {/* Apple-studio inspired crisp key + cool cobalt rim lighting */}
      <ambientLight intensity={isDark ? 0.5 : 0.78} />
      <hemisphereLight
        args={[isDark ? '#DBEAFE' : '#FFFFFF', isDark ? '#05070C' : '#E2E8F0', isDark ? 0.55 : 0.65]}
      />
      <directionalLight
        position={[3.6, 5.4, 4.0]}
        intensity={isDark ? 1.85 : 2.15}
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0004}
      />
      <pointLight
        position={[-3.2, 1.8, -2.4]}
        intensity={isDark ? 3.8 : 1.8}
        color={isDark ? '#3B82F6' : '#60A5FA'}
      />

      <Environment resolution={256}>
        <Lightformer
          form="rect"
          intensity={isDark ? 2.4 : 2.6}
          position={[0, 4.5, 3]}
          scale={[7, 2.5, 1]}
          color="#EFF6FF"
        />
        <Lightformer
          form="ring"
          intensity={isDark ? 1.8 : 1.1}
          position={[-4, 2, -2]}
          scale={3.2}
          color="#3B82F6"
        />
        <Lightformer
          form="rect"
          intensity={1.1}
          position={[4, 1.2, -2]}
          scale={[4, 2, 1]}
          color="#93C5FD"
        />
      </Environment>

      <Suspense fallback={null}>
        <LaptopModel
          reducedMotion={reducedMotion}
          isPaused={isPaused}
          themeMode={themeMode}
        />
        <ContactShadows
          position={[0, -0.78, 0]}
          opacity={isDark ? 0.52 : 0.24}
          scale={5.4}
          blur={2.8}
          far={2.6}
          frames={1}
        />
      </Suspense>

      <SceneControls
        controlsRef={controlsRef}
        autoRotate={shouldAnimate}
        resetSignal={resetSignal}
      />
    </Canvas>
  );
}
