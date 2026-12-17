import { useEffect, useRef } from 'react';
import Box from '@mui/material/Box';
import { useReducedMotion } from '../../hooks/useReducedMotion';

/**
 * Tactile micro-pull wrapper for key primary controls.
 * Intentionally restrained (max 6px travel, exponential ease-out settle) so controls
 * feel responsive without sliding away from the user's pointer.
 */
export function Magnetic({ children, strength = 0.16, sx }) {
  const reducedMotion = useReducedMotion();
  const wrapperRef = useRef(null);
  const rafRef = useRef(0);

  useEffect(() => {
    return () => {
      if (rafRef.current) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const handlePointerMove = (event) => {
    if (reducedMotion || event.pointerType === 'touch') return;
    const node = wrapperRef.current;
    if (!node) return;

    const { clientX, clientY } = event;
    if (rafRef.current) window.cancelAnimationFrame(rafRef.current);

    rafRef.current = window.requestAnimationFrame(() => {
      rafRef.current = 0;
      const rect = node.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      const offsetX = clientX - (rect.left + rect.width / 2);
      const offsetY = clientY - (rect.top + rect.height / 2);
      const maxPull = 6;
      const clampedStrength = Math.min(0.2, Math.max(0.05, strength));
      const tx = Math.max(-maxPull, Math.min(maxPull, offsetX * clampedStrength));
      const ty = Math.max(-maxPull, Math.min(maxPull, offsetY * clampedStrength));

      node.style.transition = 'transform 120ms cubic-bezier(0.16, 1, 0.3, 1)';
      node.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0)`;
    });
  };

  const handlePointerReset = () => {
    const node = wrapperRef.current;
    if (!node) return;
    if (rafRef.current) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
    node.style.transition = 'transform 340ms cubic-bezier(0.16, 1, 0.3, 1)';
    node.style.transform = 'translate3d(0px, 0px, 0px)';
  };

  const baseSx = {
    display: 'inline-flex',
  };

  return (
    <Box
      ref={wrapperRef}
      data-magnetic="true"
      onPointerMove={reducedMotion ? undefined : handlePointerMove}
      onPointerLeave={reducedMotion ? undefined : handlePointerReset}
      onPointerCancel={reducedMotion ? undefined : handlePointerReset}
      sx={Array.isArray(sx) ? [baseSx, ...sx] : sx ? [baseSx, sx] : baseSx}
    >
      {children}
    </Box>
  );
}

export default Magnetic;
