import { Suspense, useCallback, useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import {
  ContactShadows,
  Environment,
  Lightformer,
  OrbitControls,
  PerformanceMonitor,
} from '@react-three/drei';
import HeroModel from './HeroModel';

const CAMERA_PRESETS = {
  studio: {
    position: [1.55, 0.72, 3.85],
    target: [0, -0.05, 0],
  },
  screen: {
    position: [0.08, 0.14, 3.05],
    target: [0.04, 0.04, 0],
  },
  wave: {
    position: [1.75, -0.12, 2.75],
    target: [0.45, -0.35, 0.2],
  },
};

function SceneControls({
  controlsRef,
  autoRotate,
  cameraPreset,
  resetSignal,
  reducedMotion,
}) {
  const { camera, invalidate } = useThree();
  const targetPosRef = useRef(new THREE.Vector3(...CAMERA_PRESETS.studio.position));
  const targetLookRef = useRef(new THREE.Vector3(...CAMERA_PRESETS.studio.target));
  const isTransitioningRef = useRef(false);
  const didMountRef = useRef(false);

  const allowAutoRotate = autoRotate && cameraPreset === 'studio';

  // Initialize OrbitControls target on mount to match the default 'studio' preset
  useEffect(() => {
    const controls = controlsRef.current;
    if (!controls) return;
    controls.target.set(...CAMERA_PRESETS.studio.target);
    controls.update();
  }, [controlsRef]);

  // Trigger smooth camera & target transition whenever cameraPreset or resetSignal changes
  useEffect(() => {
    if (!didMountRef.current) {
      didMountRef.current = true;
      return;
    }
    const preset = CAMERA_PRESETS[cameraPreset] || CAMERA_PRESETS.studio;
    targetPosRef.current.set(...preset.position);
    targetLookRef.current.set(...preset.target);

    const controls = controlsRef.current;
    if (reducedMotion) {
      camera.position.copy(targetPosRef.current);
      if (controls) {
        controls.target.copy(targetLookRef.current);
        controls.update();
      }
      isTransitioningRef.current = false;
      invalidate();
      return;
    }

    isTransitioningRef.current = true;
    invalidate();
  }, [cameraPreset, resetSignal, reducedMotion, camera, controlsRef, invalidate]);

  // Cancel any active preset flight immediately when the user grabs OrbitControls
  const handleControlStart = useCallback(() => {
    isTransitioningRef.current = false;
    if (controlsRef.current) {
      controlsRef.current.autoRotate = allowAutoRotate;
    }
  }, [allowAutoRotate, controlsRef]);

  useFrame((_, delta) => {
    if (!isTransitioningRef.current || !controlsRef.current) return;

    const controls = controlsRef.current;
    const dt = Math.min(delta, 0.05);
    const alpha = 1 - Math.exp(-6.5 * dt);

    // Pause autoRotate during transition so OrbitControls never fights the camera flight
    controls.autoRotate = false;
    camera.position.lerp(targetPosRef.current, alpha);
    controls.target.lerp(targetLookRef.current, alpha);
    controls.update();

    if (
      camera.position.distanceToSquared(targetPosRef.current) < 0.00025 &&
      controls.target.distanceToSquared(targetLookRef.current) < 0.00025
    ) {
      camera.position.copy(targetPosRef.current);
      controls.target.copy(targetLookRef.current);
      controls.autoRotate = allowAutoRotate;
      controls.update();
      isTransitioningRef.current = false;
    }
  });

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enablePan={false}
      enableZoom={false}
      enableDamping
      dampingFactor={0.065}
      minPolarAngle={Math.PI / 5}
      maxPolarAngle={Math.PI / 1.98}
      autoRotate={allowAutoRotate}
      autoRotateSpeed={0.5}
      onStart={handleControlStart}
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
  projectIdx = 0,
  cameraPreset = 'studio',
  onCycleProject,
  onOpenCaseStudy,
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
      camera={{ position: CAMERA_PRESETS.studio.position, fov: 36, near: 0.1, far: 40 }}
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

      {/* Architectural studio lighting: crisp key, neutral hemisphere fill, refined cobalt rim */}
      <ambientLight intensity={isDark ? 0.45 : 0.72} />
      <hemisphereLight
        args={[isDark ? '#E2ECF9' : '#FFFFFF', isDark ? '#0B0E14' : '#DCE4F0', isDark ? 0.55 : 0.7]}
      />
      <directionalLight
        position={[3.8, 5.2, 4.4]}
        intensity={isDark ? 1.8 : 2.1}
        color="#F8FAFC"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0004}
      />
      <directionalLight
        position={[-3.6, 2.0, -2.8]}
        intensity={isDark ? 1.35 : 0.85}
        color={isDark ? '#60A5FA' : '#3B82F6'}
      />

      {/* 0 KB procedural studio reflections via Lightformers */}
      <Environment resolution={256}>
        <Lightformer
          form="rect"
          intensity={isDark ? 2.5 : 2.8}
          position={[0, 4.8, 3.2]}
          scale={[8, 2.4, 1]}
          color="#F1F5FB"
        />
        <Lightformer
          form="rect"
          intensity={isDark ? 1.6 : 1.2}
          position={[-4.5, 1.8, 1.5]}
          rotation={[0, Math.PI / 3, 0]}
          scale={[4.5, 3, 1]}
          color="#3B82F6"
        />
        <Lightformer
          form="rect"
          intensity={isDark ? 1.2 : 1.5}
          position={[4.6, 1.4, -1.6]}
          rotation={[0, -Math.PI / 2.6, 0]}
          scale={[4.5, 2.4, 1]}
          color="#DBEAFE"
        />
        <Lightformer
          form="rect"
          intensity={0.75}
          position={[0, -3.5, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
          scale={[8, 8, 1]}
          color={isDark ? '#171E2C' : '#E2E8F0'}
        />
      </Environment>

      <Suspense fallback={null}>
        <HeroModel
          active={active}
          reducedMotion={reducedMotion}
          isPaused={isPaused}
          themeMode={themeMode}
          projectIdx={projectIdx}
          onCycleProject={onCycleProject}
          onOpenCaseStudy={onOpenCaseStudy}
        />

        <ContactShadows
          position={[0, -0.76, 0]}
          opacity={isDark ? 0.5 : 0.22}
          scale={4.2}
          blur={2.4}
          far={2.4}
          frames={1}
        />
      </Suspense>

      <SceneControls
        controlsRef={controlsRef}
        autoRotate={shouldAnimate}
        cameraPreset={cameraPreset}
        resetSignal={resetSignal}
        reducedMotion={reducedMotion}
      />
    </Canvas>
  );
}
