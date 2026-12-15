import { Component, Suspense, lazy, useEffect, useState } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import useMediaQuery from '@mui/material/useMediaQuery';
import { alpha, useTheme } from '@mui/material/styles';
import { Box as BoxIcon, Laptop, Pause, Play, RotateCcw } from 'lucide-react';
import { useAppSettings } from '../../context/AppSettingsContext';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useInView } from '../../hooks/useInView';
import { UI_LABELS } from '../../data/portfolioData';

const HeroCanvas = lazy(() => import('./HeroCanvas'));

function detectWebGLSupport() {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl')),
    );
  } catch {
    return false;
  }
}

class WebGLErrorBoundary extends Component {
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

function StageSkeleton({ label }) {
  return (
    <Stack
      alignItems="center"
      justifyContent="center"
      spacing={2}
      sx={{ width: '100%', height: '100%' }}
    >
      <CircularProgress size={26} thickness={3} />
      <Typography variant="caption" color="text.secondary">
        {label}
      </Typography>
    </Stack>
  );
}

function LightweightFallbackCard({ isMobileMode, onEnable3D, t }) {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  return (
    <Stack
      alignItems="center"
      justifyContent="center"
      spacing={2.5}
      sx={{
        width: '100%',
        height: '100%',
        py: 3,
        textAlign: 'center',
      }}
    >
      <Box
        sx={{
          width: '100%',
          maxWidth: 360,
          borderRadius: 3.5,
          overflow: 'hidden',
          border: `1px solid ${theme.palette.divider}`,
          backgroundColor: isDark ? '#080D1A' : '#0B1222',
          boxShadow: `0 24px 54px -22px ${alpha(theme.palette.primary.main, 0.35)}`,
          textAlign: 'left',
        }}
      >
        <Stack
          direction="row"
          alignItems="center"
          spacing={0.85}
          sx={{
            px: 2,
            py: 1.25,
            borderBottom: '1px solid rgba(255,255,255,0.07)',
          }}
        >
          <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: '#F87171' }} />
          <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: '#FBBF24' }} />
          <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: '#34D399' }} />
          <Typography
            variant="caption"
            sx={{ ml: 1, color: 'rgba(241,245,249,0.65)', fontSize: '0.72rem' }}
          >
            NguyenDucAnh.tsx
          </Typography>
        </Stack>
        <Box sx={{ p: 2.5, fontFamily: '"JetBrains Mono", monospace', fontSize: '0.78rem', lineHeight: 1.75 }}>
          <Box sx={{ color: '#60A5FA' }}>const profile = {'{'}</Box>
          <Box sx={{ pl: 2, color: '#F1F5F9' }}>engineer: &quot;Nguyen Duc Anh&quot;,</Box>
          <Box sx={{ pl: 2, color: '#38BDF8' }}>craft: &quot;Editorial UI &amp; 3D Web&quot;,</Box>
          <Box sx={{ pl: 2, color: '#93C5FD' }}>stack: [&quot;React 19&quot;, &quot;MUI&quot;, &quot;R3F&quot;]</Box>
          <Box sx={{ color: '#60A5FA' }}>{'};'}</Box>
        </Box>
      </Box>

      {isMobileMode ? (
        <Stack spacing={1.25} alignItems="center">
          <Typography variant="caption" color="text.secondary" sx={{ maxWidth: 300 }}>
            {t(UI_LABELS.scene3d.mobileNotice)}
          </Typography>
          <Button
            variant="outlined"
            size="small"
            startIcon={<BoxIcon size={15} aria-hidden="true" />}
            onClick={onEnable3D}
          >
            {t(UI_LABELS.scene3d.enable3dMobile)}
          </Button>
        </Stack>
      ) : (
        <Stack spacing={0.75} alignItems="center">
          <Stack direction="row" spacing={1} alignItems="center" color="text.primary">
            <Laptop size={17} aria-hidden="true" />
            <Typography variant="subtitle2" fontWeight={600}>
              {t(UI_LABELS.scene3d.webglFallbackTitle)}
            </Typography>
          </Stack>
          <Typography variant="caption" color="text.secondary" sx={{ maxWidth: 300 }}>
            {t(UI_LABELS.scene3d.webglFallbackBody)}
          </Typography>
        </Stack>
      )}
    </Stack>
  );
}

/**
 * Seamless, borderless 3D stage: the laptop floats freely over a soft ambient
 * cobalt spotlight that dissolves naturally into the page canvas — zero enclosing box.
 */
export default function HeroSceneStage() {
  const theme = useTheme();
  const { mode, t } = useAppSettings();
  const reducedMotion = useReducedMotion();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [stageRef, isInView] = useInView({ threshold: 0.05, once: false });

  const [webglAvailable, setWebglAvailable] = useState(() => detectWebGLSupport());
  const [mobileOptIn, setMobileOptIn] = useState(false);
  const [isTabVisible, setIsTabVisible] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const [resetSignal, setResetSignal] = useState(0);

  useEffect(() => {
    const handleVisibility = () => {
      setIsTabVisible(!document.hidden);
    };
    document.addEventListener('visibilitychange', handleVisibility);
    return () => document.removeEventListener('visibilitychange', handleVisibility);
  }, []);

  const isSaveData =
    typeof navigator !== 'undefined' &&
    Boolean(navigator.connection && navigator.connection.saveData);

  const shouldUseMobileLite = (isMobile || isSaveData) && !mobileOptIn;
  const shouldRender3D = webglAvailable && !shouldUseMobileLite;
  const isCanvasActive = shouldRender3D && isInView && isTabVisible;
  const isDark = mode === 'dark';

  return (
    <Box
      ref={stageRef}
      sx={{
        position: 'relative',
        width: '100%',
        height: { xs: 360, sm: 440, md: 520, lg: 580 },
      }}
    >
      {/* Soft borderless ambient cobalt halo behind the floating 3D laptop */}
      <Box
        aria-hidden="true"
        sx={{
          position: 'absolute',
          inset: '-6%',
          pointerEvents: 'none',
          background: isDark
            ? 'radial-gradient(circle at 52% 48%, rgba(37, 99, 235, 0.24) 0%, rgba(59, 130, 246, 0.08) 38%, rgba(5, 7, 12, 0) 68%)'
            : 'radial-gradient(circle at 52% 48%, rgba(37, 99, 235, 0.14) 0%, rgba(96, 165, 250, 0.06) 40%, rgba(250, 250, 252, 0) 68%)',
          filter: 'blur(24px)',
        }}
      />

      {/* Seamless 3D Canvas or Fallback */}
      <Box sx={{ position: 'relative', width: '100%', height: '100%', zIndex: 1 }}>
        {shouldRender3D ? (
          <WebGLErrorBoundary
            fallback={<LightweightFallbackCard isMobileMode={false} t={t} />}
          >
            <Suspense fallback={<StageSkeleton label={t(UI_LABELS.scene3d.loading)} />}>
              <HeroCanvas
                active={isCanvasActive}
                isPaused={isPaused}
                reducedMotion={reducedMotion}
                resetSignal={resetSignal}
                themeMode={mode}
                ariaLabel={t(UI_LABELS.scene3d.ariaLabel)}
                onContextLost={() => setWebglAvailable(false)}
              />
            </Suspense>
          </WebGLErrorBoundary>
        ) : (
          <LightweightFallbackCard
            isMobileMode={webglAvailable && shouldUseMobileLite}
            onEnable3D={() => setMobileOptIn(true)}
            t={t}
          />
        )}
      </Box>

      {/* Whisper-quiet floating control pill anchored cleanly beneath the laptop */}
      {shouldRender3D && (
        <Stack
          direction="row"
          alignItems="center"
          justifyContent="center"
          spacing={1.25}
          sx={{
            position: 'absolute',
            left: '50%',
            bottom: { xs: 4, md: 10 },
            transform: 'translateX(-50%)',
            zIndex: 2,
            px: 1.75,
            py: 0.5,
            borderRadius: 999,
            backdropFilter: 'blur(12px)',
            backgroundColor: isDark
              ? alpha('#0B0F19', 0.65)
              : alpha('#FFFFFF', 0.78),
            border: `1px solid ${theme.palette.divider}`,
            whiteSpace: 'nowrap',
          }}
        >
          <Typography
            variant="caption"
            color="text.secondary"
            sx={{ fontSize: '0.72rem', pr: 0.5 }}
          >
            {t(UI_LABELS.scene3d.dragHint)}
          </Typography>

          <Box sx={{ width: 1, height: 14, bgcolor: 'divider' }} />

          <Tooltip title={isPaused ? t(UI_LABELS.scene3d.playRotate) : t(UI_LABELS.scene3d.pauseRotate)}>
            <IconButton
              size="small"
              onClick={() => setIsPaused((prev) => !prev)}
              aria-label={isPaused ? t(UI_LABELS.scene3d.playRotate) : t(UI_LABELS.scene3d.pauseRotate)}
              sx={{ minWidth: 28, minHeight: 28, p: 0.5, color: 'text.secondary', '&:hover': { color: 'primary.light' } }}
            >
              {isPaused ? <Play size={13} aria-hidden="true" /> : <Pause size={13} aria-hidden="true" />}
            </IconButton>
          </Tooltip>

          <Tooltip title={t(UI_LABELS.scene3d.resetView)}>
            <IconButton
              size="small"
              onClick={() => setResetSignal((n) => n + 1)}
              aria-label={t(UI_LABELS.scene3d.resetView)}
              sx={{ minWidth: 28, minHeight: 28, p: 0.5, color: 'text.secondary', '&:hover': { color: 'primary.light' } }}
            >
              <RotateCcw size={13} aria-hidden="true" />
            </IconButton>
          </Tooltip>
        </Stack>
      )}
    </Box>
  );
}
