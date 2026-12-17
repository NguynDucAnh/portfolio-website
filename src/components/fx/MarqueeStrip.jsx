import Box from '@mui/material/Box';
import { useTheme } from '@mui/material/styles';
import { useReducedMotion } from '../../hooks/useReducedMotion';

/**
 * Restrained horizontal ticker strip (retained for compatibility;
 * avoid duplicating static skill lists inside a marquee).
 */
export function MarqueeStrip({
  items = [],
  speed = 32,
  reverse = false,
  renderItem,
  sx,
}) {
  const theme = useTheme();
  const reducedMotion = useReducedMotion();

  if (!items || items.length === 0) return null;

  const repeatCount = items.length < 6 ? Math.ceil(8 / items.length) : 1;
  const trackItems =
    repeatCount > 1 ? Array.from({ length: repeatCount }, () => items).flat() : items;

  const renderDefaultItem = (item, idx) => (
    <Box
      key={idx}
      component="span"
      sx={{
        display: 'inline-flex',
        alignItems: 'center',
        px: 1.5,
        py: 0.65,
        borderRadius: 1,
        fontFamily: '"JetBrains Mono", ui-monospace, monospace',
        fontSize: '0.78rem',
        fontWeight: 500,
        whiteSpace: 'nowrap',
        color: 'text.secondary',
        border: `1px solid ${theme.palette.divider}`,
        backgroundColor: theme.palette.background.paper,
      }}
    >
      {typeof item === 'string' ? item : String(item?.label ?? item?.name ?? '')}
    </Box>
  );

  const renderFn = typeof renderItem === 'function' ? renderItem : renderDefaultItem;

  if (reducedMotion) {
    const reducedSx = {
      display: 'flex',
      flexWrap: 'wrap',
      alignItems: 'center',
      gap: 1,
    };
    return (
      <Box sx={Array.isArray(sx) ? [reducedSx, ...sx] : sx ? [reducedSx, sx] : reducedSx}>
        {items.map((item, idx) => (
          <Box key={idx} sx={{ display: 'inline-flex', flexShrink: 0 }}>
            {renderFn(item, idx)}
          </Box>
        ))}
      </Box>
    );
  }

  const baseSx = {
    position: 'relative',
    width: '100%',
    overflow: 'hidden',
    maskImage: 'linear-gradient(to right, transparent 0%, #000 6%, #000 94%, transparent 100%)',
    WebkitMaskImage:
      'linear-gradient(to right, transparent 0%, #000 6%, #000 94%, transparent 100%)',
    '&:hover .fx-marquee-track, &:focus-within .fx-marquee-track': {
      animationPlayState: 'paused',
    },
  };

  return (
    <Box sx={Array.isArray(sx) ? [baseSx, ...sx] : sx ? [baseSx, sx] : baseSx}>
      <Box
        className="fx-marquee-track"
        sx={{
          display: 'flex',
          width: 'max-content',
          animationDuration: `${speed}s`,
          animationDirection: reverse ? 'reverse' : 'normal',
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25, pr: 1.25, flexShrink: 0 }}>
          {trackItems.map((item, idx) => (
            <Box key={`a-${idx}`} sx={{ display: 'inline-flex', flexShrink: 0 }}>
              {renderFn(item, idx % items.length)}
            </Box>
          ))}
        </Box>
        <Box
          aria-hidden="true"
          sx={{ display: 'flex', alignItems: 'center', gap: 1.25, pr: 1.25, flexShrink: 0 }}
        >
          {trackItems.map((item, idx) => (
            <Box key={`b-${idx}`} sx={{ display: 'inline-flex', flexShrink: 0 }}>
              {renderFn(item, idx % items.length)}
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
}

export default MarqueeStrip;
