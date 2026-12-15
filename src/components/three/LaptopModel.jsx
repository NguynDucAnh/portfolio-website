import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { Center, useGLTF } from '@react-three/drei';
import { SITE_CONFIG } from '../../data/portfolioData';

const SCREEN_THEMES = [
  {
    name: 'cobalt',
    bg: '#050B18',
    accent: '#60A5FA',
    secondary: '#93C5FD',
    highlight: '#38BDF8',
    bar: '#2563EB',
  },
  {
    name: 'ice',
    bg: '#060E1F',
    accent: '#38BDF8',
    secondary: '#E2E8F0',
    highlight: '#34D399',
    bar: '#0284C7',
  },
  {
    name: 'midnight',
    bg: '#090915',
    accent: '#818CF8',
    secondary: '#93C5FD',
    highlight: '#60A5FA',
    bar: '#4F46E5',
  },
];

function buildScreenTexture(palette) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 384;
  const ctx = canvas.getContext('2d');

  // Deep obsidian-cobalt editorial terminal backdrop
  const grad = ctx.createLinearGradient(0, 0, 512, 384);
  grad.addColorStop(0, palette.bg);
  grad.addColorStop(1, '#02040A');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 384);

  // Subtle top bar
  ctx.fillStyle = 'rgba(255, 255, 255, 0.05)';
  ctx.fillRect(0, 0, 512, 40);

  const dots = ['#F87171', '#FBBF24', '#34D399'];
  dots.forEach((color, idx) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(24 + idx * 18, 20, 5, 0, Math.PI * 2);
    ctx.fill();
  });

  ctx.fillStyle = 'rgba(241, 245, 249, 0.72)';
  ctx.font = '600 14px monospace';
  ctx.fillText('NguyenDucAnh.tsx — Frontend Studio', 88, 25);

  const lines = [
    { text: 'const profile = {', color: palette.accent },
    { text: '  engineer: "Nguyen Duc Anh",', color: '#F1F5F9' },
    { text: '  craft: "Editorial UI & 3D Web",', color: palette.highlight },
    { text: '  stack: ["React 19", "MUI", "R3F"],', color: palette.secondary },
    { text: '  performance: "60fps / 347KB GLB",', color: '#93C5FD' },
    { text: '};', color: palette.accent },
    { text: '', color: '#E2E8F0' },
    { text: 'export function Experience() {', color: palette.secondary },
    { text: '  return <PrecisionInterface />;', color: palette.highlight },
    { text: '}', color: palette.secondary },
  ];

  ctx.font = '500 16.5px monospace';
  lines.forEach((line, i) => {
    ctx.fillStyle = 'rgba(148, 163, 184, 0.38)';
    ctx.fillText(String(i + 1).padStart(2, '0'), 18, 80 + i * 26);
    ctx.fillStyle = line.color;
    ctx.fillText(line.text, 54, 80 + i * 26);
  });

  // Clean bottom bar
  ctx.fillStyle = palette.bar;
  ctx.fillRect(0, 356, 512, 28);
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '600 12.5px monospace';
  ctx.fillText('● INTERACTIVE  |  DRAG 360°  |  CLICK TO CYCLE THEME', 18, 374);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.flipY = true;
  texture.anisotropy = 4;
  texture.needsUpdate = true;
  return texture;
}

export default function LaptopModel({ reducedMotion, isPaused, themeMode }) {
  const groupRef = useRef(null);
  const [screenThemeIdx, setScreenThemeIdx] = useState(0);
  const [hovered, setHovered] = useState(false);

  const { scene } = useGLTF(SITE_CONFIG.model3d.path);
  const clonedScene = useMemo(() => scene.clone(true), [scene]);

  const activePalette = SCREEN_THEMES[screenThemeIdx];
  const screenTexture = useMemo(() => buildScreenTexture(activePalette), [activePalette]);

  useEffect(() => {
    return () => {
      screenTexture.dispose();
    };
  }, [screenTexture]);

  useEffect(() => {
    let customScreenMaterial = null;
    let customScreenGeometry = null;

    clonedScene.traverse((child) => {
      if (!child.isMesh) return;
      child.castShadow = true;
      child.receiveShadow = true;

      if (child.material && child.material.name === 'classic_laptop_screen') {
        const geo = child.geometry.clone();
        geo.computeBoundingBox();
        const { min, max } = geo.boundingBox;
        const width = Math.max(max.x - min.x, 1e-5);
        const height = Math.max(max.y - min.y, 1e-5);
        const posAttr = geo.attributes.position;
        const uvs = new Float32Array(posAttr.count * 2);

        for (let i = 0; i < posAttr.count; i += 1) {
          uvs[i * 2] = (posAttr.getX(i) - min.x) / width;
          uvs[i * 2 + 1] = (posAttr.getY(i) - min.y) / height;
        }
        geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
        child.geometry = geo;
        customScreenGeometry = geo;

        customScreenMaterial = new THREE.MeshStandardMaterial({
          name: 'classic_laptop_screen',
          map: screenTexture,
          emissiveMap: screenTexture,
          emissive: new THREE.Color('#ffffff'),
          emissiveIntensity: themeMode === 'dark' ? 0.92 : 0.72,
          roughness: 0.2,
          metalness: 0.06,
        });
        child.material = customScreenMaterial;
      }
    });

    return () => {
      if (customScreenMaterial) customScreenMaterial.dispose();
      if (customScreenGeometry) customScreenGeometry.dispose();
    };
  }, [clonedScene, screenTexture, themeMode]);

  useEffect(() => {
    document.body.style.cursor = hovered ? 'grab' : 'auto';
    return () => {
      document.body.style.cursor = 'auto';
    };
  }, [hovered]);

  const floatTime = useRef(0);
  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const dt = Math.min(delta, 0.05);

    if (!reducedMotion && !isPaused) {
      floatTime.current += dt;
      const targetY = 0.22 + Math.sin(floatTime.current * 1.15) * 0.048;
      groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, targetY, 0.07);

      const targetTiltX = state.pointer.y * 0.065;
      const targetTiltZ = -state.pointer.x * 0.05;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetTiltX, 0.05);
      groupRef.current.rotation.z = THREE.MathUtils.lerp(groupRef.current.rotation.z, targetTiltZ, 0.05);
    }
  });

  const handleClick = (event) => {
    event.stopPropagation();
    setScreenThemeIdx((prev) => (prev + 1) % SCREEN_THEMES.length);
  };

  return (
    <group ref={groupRef} position={[0, 0.22, 0]}>
      <Center>
        <primitive
          object={clonedScene}
          scale={2.56}
          rotation={[0.04, -0.32, 0]}
          onClick={handleClick}
          onPointerOver={(e) => {
            e.stopPropagation();
            setHovered(true);
          }}
          onPointerOut={() => setHovered(false)}
        />
      </Center>
    </group>
  );
}

useGLTF.preload(SITE_CONFIG.model3d.path);
