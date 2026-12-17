import Box from '@mui/material/Box';
import { useTheme } from '@mui/material/styles';

/**
 * Quiet architectural studio horizon wash.
 * Replaces drifting neon aurora blobs and dot-grids with a single static,
 * low-contrast cobalt falloff at the top edge so typography and the 3D centerpiece lead.
 */
export function AmbientMeshBg() {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  return (
    <Box
      aria-hidden="true"
      sx={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        overflow: 'hidden',
        pointerEvents: 'none',
        userSelect: 'none',
      }}
    >
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          background: isDark
            ? 'radial-gradient(ellipse 78% 42% at 62% -12%, rgba(59, 130, 246, 0.085) 0%, rgba(37, 99, 235, 0.025) 46%, rgba(11, 14, 20, 0) 76%)'
            : 'radial-gradient(ellipse 78% 42% at 62% -12%, rgba(29, 78, 216, 0.05) 0%, rgba(37, 99, 235, 0.015) 46%, rgba(247, 248, 251, 0) 76%)',
        }}
      />
    </Box>
  );
}

export default AmbientMeshBg;
