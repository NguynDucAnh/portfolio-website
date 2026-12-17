import Box from '@mui/material/Box';
import { useTheme } from '@mui/material/styles';
import { motion as Motion, useScroll, useSpring, useTransform } from 'framer-motion';

/**
 * Fixed top 2px architectural scroll progress hairline.
 * Driven by Framer Motion useScroll + useSpring with zero React re-renders.
 */
export function ScrollProgressBar() {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  const { scrollYProgress, scrollY } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });
  const opacity = useTransform(scrollY, [0, 24], [0, 1]);

  return (
    <Box
      aria-hidden="true"
      sx={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: '2px',
        zIndex: 1400,
        pointerEvents: 'none',
      }}
    >
      <Motion.div
        style={{
          width: '100%',
          height: '100%',
          transformOrigin: 'left center',
          scaleX,
          opacity,
          willChange: 'transform, opacity',
          backgroundColor: isDark ? theme.palette.primary.light : theme.palette.primary.main,
        }}
      />
    </Box>
  );
}

export default ScrollProgressBar;
