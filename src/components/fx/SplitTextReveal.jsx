import { useEffect, useState } from 'react';
import Box from '@mui/material/Box';
import { useInView } from '../../hooks/useInView';
import { useReducedMotion } from '../../hooks/useReducedMotion';

/**
 * Masked word-level typographic reveal with exponential ease-out.
 * - Caps cumulative stagger at 240ms so longer bilingual (EN/VI) headlines remain brisk.
 * - Generous vertical bleed (0.14em top / 0.16em bottom) preserves stacked Vietnamese diacritics.
 * - Fails safe to visible under prefers-reduced-motion or immediate viewport mount.
 */
export function SplitTextReveal({
  text = '',
  delay = 0,
  stagger = 22,
  component = 'span',
  sx,
}) {
  const [inViewRef, inView] = useInView({ threshold: 0, once: true });
  const reducedMotion = useReducedMotion();
  const [viewportRevealed, setViewportRevealed] = useState(false);

  const safeText = text == null ? '' : String(text);
  const words = safeText.trim() ? safeText.split(/\s+/) : [];
  const isRevealed = reducedMotion || inView || viewportRevealed;

  useEffect(() => {
    if (reducedMotion || inView || viewportRevealed || typeof window === 'undefined') {
      return undefined;
    }

    const node = inViewRef.current;
    if (!node) return undefined;

    const rect = node.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      const rafId = window.requestAnimationFrame(() => {
        setViewportRevealed(true);
      });
      return () => window.cancelAnimationFrame(rafId);
    }

    return undefined;
  }, [inView, inViewRef, reducedMotion, safeText, viewportRevealed]);

  const effectiveStagger =
    words.length > 1 ? Math.min(stagger, Math.floor(240 / (words.length - 1))) : 0;

  const baseSx = {
    display: component === 'span' ? 'inline' : 'block',
  };

  return (
    <Box
      ref={component === 'span' ? undefined : inViewRef}
      component={component}
      sx={Array.isArray(sx) ? [baseSx, ...sx] : sx ? [baseSx, sx] : baseSx}
    >
      <span className="sr-only">{safeText}</span>
      <span aria-hidden="true">
        {words.map((word, index) => {
          const wordDelay = delay + index * effectiveStagger;
          return (
            <span
              key={index}
              ref={component === 'span' && index === 0 ? inViewRef : undefined}
              style={{
                display: 'inline-block',
                overflow: 'hidden',
                verticalAlign: 'bottom',
                paddingTop: '0.14em',
                marginTop: '-0.14em',
                paddingBottom: '0.16em',
                marginBottom: '-0.16em',
                marginRight: index < words.length - 1 ? '0.26em' : 0,
              }}
            >
              <span
                style={{
                  display: 'inline-block',
                  transform: isRevealed ? 'translate3d(0, 0, 0)' : 'translate3d(0, 108%, 0)',
                  opacity: isRevealed ? 1 : 0,
                  transition: reducedMotion
                    ? 'none'
                    : `transform 520ms cubic-bezier(0.16, 1, 0.3, 1) ${wordDelay}ms, opacity 420ms cubic-bezier(0.16, 1, 0.3, 1) ${wordDelay}ms`,
                }}
              >
                {word}
              </span>
            </span>
          );
        })}
      </span>
    </Box>
  );
}

export default SplitTextReveal;
