import { useEffect, useRef } from 'react';
import Box from '@mui/material/Box';
import { alpha, useTheme } from '@mui/material/styles';
import { useReducedMotion } from '../../hooks/useReducedMotion';

/**
 * Architectural interactive surface (exported as both SurfaceCard and SpotlightCard).
 * - Single elevation discipline: clean 1px hairline border over an opaque tinted surface
 *   (no decorative backdrop blur, no 3D wobble tilt, no zero-offset neon halos).
 * - Subtle pointer-tracked 1px hairline rim reaction on fine pointers for tactile feedback.
 */
export function SpotlightCard({
  children,
  interactive = true,
  spotlightColor,
  sx,
  onPointerMove,
  onPointerEnter,
  onPointerLeave,
  ...rest
}) {
  // Strip legacy tilt props so they are never forwarded to the DOM Box element
  const boxProps = { ...rest };
  delete boxProps.tilt;
  delete boxProps.maxTilt;
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const reducedMotion = useReducedMotion();

  const cardRef = useRef(null);
  const rafRef = useRef(0);

  useEffect(() => {
    return () => {
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const borderGlintColor =
    spotlightColor ||
    (isDark ? alpha(theme.palette.primary.light, 0.48) : alpha(theme.palette.primary.main, 0.38));

  const surfaceTintColor =
    spotlightColor ||
    (isDark ? alpha(theme.palette.primary.main, 0.055) : alpha(theme.palette.primary.main, 0.035));

  const handlePointerEnter = (event) => {
    onPointerEnter?.(event);
    if (!interactive || reducedMotion || event.pointerType === 'touch') return;
    const node = cardRef.current;
    if (!node) return;
    node.style.setProperty('--rim-opacity', '1');
  };

  const handlePointerMove = (event) => {
    onPointerMove?.(event);
    if (!interactive || reducedMotion || event.pointerType === 'touch') return;
    const node = cardRef.current;
    if (!node) return;

    const { clientX, clientY } = event;
    if (rafRef.current) window.cancelAnimationFrame(rafRef.current);

    rafRef.current = window.requestAnimationFrame(() => {
      rafRef.current = 0;
      const rect = node.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      const x = clientX - rect.left;
      const y = clientY - rect.top;
      node.style.setProperty('--mx', `${x.toFixed(1)}px`);
      node.style.setProperty('--my', `${y.toFixed(1)}px`);
      node.style.setProperty('--rim-opacity', '1');
    });
  };

  const handlePointerLeave = (event) => {
    onPointerLeave?.(event);
    const node = cardRef.current;
    if (!node) return;
    if (rafRef.current) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
    node.style.setProperty('--rim-opacity', '0');
  };

  const baseSx = {
    '--mx': '50%',
    '--my': '50%',
    '--rim-opacity': 0,
    position: 'relative',
    overflow: 'hidden',
    borderRadius: 1.5, // 12px consistent architectural radius
    border: '1px solid',
    borderColor: theme.palette.divider,
    backgroundColor: theme.palette.background.paper,
    transition: 'border-color 200ms ease, background-color 200ms ease',
    ...(interactive
      ? {
          '&:hover': {
            borderColor: isDark ? 'rgba(216, 226, 245, 0.16)' : 'rgba(15, 23, 42, 0.16)',
          },
          '&::before': {
            content: '""',
            position: 'absolute',
            inset: 0,
            borderRadius: 'inherit',
            pointerEvents: 'none',
            zIndex: 1,
            opacity: 'var(--rim-opacity)',
            transition: 'opacity 220ms ease',
            background: `radial-gradient(320px circle at var(--mx) var(--my), ${surfaceTintColor}, transparent 72%)`,
          },
          '&::after': {
            content: '""',
            position: 'absolute',
            inset: 0,
            padding: '1px',
            borderRadius: 'inherit',
            pointerEvents: 'none',
            zIndex: 2,
            opacity: 'var(--rim-opacity)',
            transition: 'opacity 220ms ease',
            background: `radial-gradient(240px circle at var(--mx) var(--my), ${borderGlintColor}, transparent 68%)`,
            mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
            WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
            maskComposite: 'exclude',
            WebkitMaskComposite: 'xor',
          },
        }
      : {}),
  };

  return (
    <Box
      ref={cardRef}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      sx={Array.isArray(sx) ? [baseSx, ...sx] : sx ? [baseSx, sx] : baseSx}
      {...boxProps}
    >
      {children}
    </Box>
  );
}

export const SurfaceCard = SpotlightCard;

export default SpotlightCard;
