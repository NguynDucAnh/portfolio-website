import { Component, Suspense, lazy, useCallback, useEffect, useState } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';
import { motion as Motion } from 'framer-motion';
import {
  ArrowUpRight,
  Box as BoxIcon,
  Monitor,
  Pause,
  Play,
  RotateCcw,
} from 'lucide-react';
import { useAppSettings } from '../../context/AppSettingsContext';
import { usePortfolioInteraction } from '../../context/PortfolioInteractionContext';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useInView } from '../../hooks/useInView';
import { UI_LABELS } from '../../data/portfolioData';

const HeroCanvas = lazy(() => import('./HeroCanvas'));

const STAGE_PROJECTS = [
  { id: 'harmonia-web', label: 'Harmonia-Web', meta: '350+ commits · Verovio' },
  { id: 'skillhub-monorepo', label: 'SkillHub', meta: 'Next.js 16 · NestJS 11' },
  { id: 'documind-ai', label: 'DocuMind', meta: 'React 19 · MUI 9 · AI' },
  { id: 'simplequiz-fullstack', label: 'SimpleQuiz', meta: 'MERN · JWT Auth' },
];

const CAMERA_PRESET_OPTIONS = [
  {
    id: 'studio',
    label: { en: 'Studio', vi: 'Studio' },
    tooltip: { en: 'Balanced 3/4 studio view', vi: 'Góc nhìn studio 3/4 cân bằng' },
  },
  {
    id: 'screen',
    label: { en: 'Screen', vi: 'Màn hình' },
    tooltip: { en: 'Close-up on interactive project screen', vi: 'Cận cảnh màn hình dự án tương tác' },
  },
  {
    id: 'wave',
    label: { en: 'Wave', vi: 'Sóng âm' },
    tooltip: { en: 'Low-angle focus on 3D acoustic waveform', vi: 'Góc thấp tập trung dải sóng âm 3D' },
  },
];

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
      spacing={2}
      sx={{
        alignItems: 'center',
        justifyContent: 'center',
        width: '100%',
        height: '100%',
      }}
    >
      <CircularProgress size={24} thickness={3} />
      <Typography variant="caption" color="textSecondary">
        {label}
      </Typography>
    </Stack>
  );
}

function LightweightFallbackCard({ isMobileMode, onEnable3D, onOpenCaseStudy, lang, t }) {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const accent = isDark ? theme.palette.primary.light : theme.palette.primary.main;

  return (
    <Stack
      spacing={2.5}
      sx={{
        alignItems: 'center',
        justifyContent: 'center',
        width: '100%',
        height: '100%',
        py: 2,
        textAlign: 'center',
      }}
    >
      {/* Clean architectural studio specimen preview (no fake macOS dots) */}
      <Box
        sx={{
          width: '100%',
          maxWidth: 368,
          borderRadius: 1.5,
          overflow: 'hidden',
          border: `1px solid ${theme.palette.divider}`,
          backgroundColor: theme.palette.background.paper,
          textAlign: 'left',
        }}
      >
        <Stack
          direction="row"
          sx={{
            alignItems: 'center',
            justifyContent: 'space-between',
            px: 2,
            py: 1.25,
            borderBottom: `1px solid ${theme.palette.divider}`,
          }}
        >
          <Typography
            variant="caption"
            sx={{
              fontFamily: '"JetBrains Mono", monospace',
              fontWeight: 600,
              color: accent,
              fontSize: '0.75rem',
            }}
          >
            DA. · @NguynDucAnh
          </Typography>
          <Typography
            variant="caption"
            sx={{
              fontFamily: '"JetBrains Mono", monospace',
              color: 'text.secondary',
              fontSize: '0.75rem',
            }}
          >
            HCMC · STUDIO
          </Typography>
        </Stack>

        <Stack spacing={1.25} sx={{ p: 2.25 }}>
          <Typography
            variant="subtitle2"
            sx={{
              fontFamily: '"Bricolage Grotesque", "Be Vietnam Pro", sans-serif',
              fontWeight: 600,
              fontSize: '0.96rem',
              color: 'text.primary',
            }}
          >
            Harmonia-Web · SkillHub · DocuMind
          </Typography>
          <Typography
            variant="caption"
            sx={{
              fontFamily: '"JetBrains Mono", monospace',
              color: 'text.secondary',
              lineHeight: 1.65,
              fontSize: '0.75rem',
            }}
          >
            React 19 · Strict TypeScript · Next.js 16 · Verovio · WaveSurfer.js · Three.js
          </Typography>
          {onOpenCaseStudy && (
            <Box sx={{ pt: 0.5 }}>
              <Box
                component="button"
                type="button"
                onClick={() => onOpenCaseStudy('harmonia-web')}
                className="editorial-trigger"
                sx={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 0.5,
                  minHeight: { xs: 44, md: 0 },
                  px: 1.25,
                  py: 0.5,
                  borderRadius: 1,
                  border: `1px solid ${isDark ? 'rgba(96, 165, 250, 0.32)' : 'rgba(37, 99, 235, 0.28)'}`,
                  backgroundColor: isDark ? 'rgba(59, 130, 246, 0.1)' : 'rgba(37, 99, 235, 0.06)',
                  color: accent,
                  fontFamily: '"JetBrains Mono", monospace',
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  '&:hover': {
                    backgroundColor: isDark ? 'rgba(59, 130, 246, 0.18)' : 'rgba(37, 99, 235, 0.12)',
                  },
                  '&:focus-visible': {
                    outline: `2px solid ${accent}`,
                    outlineOffset: 2,
                  },
                }}
              >
                <span>{lang === 'vi' ? 'Chi tiết Harmonia' : 'Case Study'}</span>
                <ArrowUpRight size={12} className="editorial-arrow" aria-hidden="true" />
              </Box>
            </Box>
          )}
        </Stack>
      </Box>

      {isMobileMode ? (
        <Stack spacing={1.25} sx={{ alignItems: 'center' }}>
          <Typography variant="caption" color="textSecondary" sx={{ maxWidth: 300 }}>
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
        <Stack spacing={0.75} sx={{ alignItems: 'center' }}>
          <Stack direction="row" spacing={1} sx={{ alignItems: 'center', color: 'text.primary' }}>
            <Monitor size={16} aria-hidden="true" />
            <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
              {t(UI_LABELS.scene3d.webglFallbackTitle)}
            </Typography>
          </Stack>
          <Typography variant="caption" color="textSecondary" sx={{ maxWidth: 300 }}>
            {t(UI_LABELS.scene3d.webglFallbackBody)}
          </Typography>
        </Stack>
      )}
    </Stack>
  );
}

/**
 * Borderless floating 3D Hero Stage:
 * Grounds the personalized Nguyen Duc Anh Studio Display & Harmonic Array
 * cleanly into the page canvas with zero enclosing box, zero neon clutter,
 * and a whisper-quiet editorial project switcher beneath.
 */
export default function HeroSceneStage() {
  const theme = useTheme();
  const { mode, lang, t } = useAppSettings();
  const { openProjectDrawer } = usePortfolioInteraction();
  const reducedMotion = useReducedMotion();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [stageRef, isInView] = useInView({ threshold: 0.05, once: false });

  const [webglAvailable, setWebglAvailable] = useState(() => detectWebGLSupport());
  const [mobileOptIn, setMobileOptIn] = useState(false);
  const [isTabVisible, setIsTabVisible] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const [resetSignal, setResetSignal] = useState(0);
  const [projectIdx, setProjectIdx] = useState(0);
  const [cameraPreset, setCameraPreset] = useState('studio');

  const handleCycleProject = useCallback(() => {
    setProjectIdx((prev) => (prev + 1) % STAGE_PROJECTS.length);
  }, []);

  const handleResetView = useCallback(() => {
    setCameraPreset('studio');
    setResetSignal((n) => n + 1);
  }, []);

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

  const activeProject = STAGE_PROJECTS[projectIdx % STAGE_PROJECTS.length];
  const accentColor = isDark ? theme.palette.primary.light : theme.palette.primary.main;

  return (
    <Box
      ref={stageRef}
      sx={{
        position: 'relative',
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Borderless 3D Canvas Viewport */}
      <Box
        sx={{
          position: 'relative',
          width: '100%',
          height: { xs: 340, sm: 410, md: 460, lg: 490 },
        }}
      >
        {shouldRender3D ? (
          <WebGLErrorBoundary
            fallback={
              <LightweightFallbackCard
                isMobileMode={false}
                onOpenCaseStudy={openProjectDrawer}
                lang={lang}
                t={t}
              />
            }
          >
            <Suspense fallback={<StageSkeleton label={t(UI_LABELS.scene3d.loading)} />}>
              <HeroCanvas
                active={isCanvasActive}
                isPaused={isPaused}
                reducedMotion={reducedMotion}
                resetSignal={resetSignal}
                themeMode={mode}
                projectIdx={projectIdx}
                cameraPreset={cameraPreset}
                onCycleProject={handleCycleProject}
                onOpenCaseStudy={openProjectDrawer}
                ariaLabel={t(UI_LABELS.scene3d.ariaLabel)}
                onContextLost={() => setWebglAvailable(false)}
              />
            </Suspense>
          </WebGLErrorBoundary>
        ) : (
          <LightweightFallbackCard
            isMobileMode={webglAvailable && shouldUseMobileLite}
            onEnable3D={() => setMobileOptIn(true)}
            onOpenCaseStudy={openProjectDrawer}
            lang={lang}
            t={t}
          />
        )}
      </Box>

      {/* Razor-clean hairline studio control strip: Project switcher + Case Study bridge + Camera presets */}
      {shouldRender3D && (
        <Stack
          spacing={1.15}
          sx={{
            pt: 1.35,
            mt: 0.25,
            borderTop: `1px solid ${theme.palette.divider}`,
          }}
        >
          {/* Row 1: Project switcher dots + active label + Case Study drawer trigger */}
          <Stack
            direction="row"
            spacing={1.25}
            sx={{
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <Stack direction="row" spacing={1.2} sx={{ alignItems: 'center', minWidth: 0 }}>
              <Stack
                direction="row"
                spacing={0.7}
                role="group"
                aria-label={lang === 'vi' ? 'Chọn dự án trên màn hình 3D' : 'Select project on 3D display'}
                sx={{ alignItems: 'center', flexShrink: 0 }}
              >
                {STAGE_PROJECTS.map((proj, idx) => {
                  const isSelected = idx === projectIdx;
                  return (
                    <Tooltip
                      key={proj.id}
                      title={`${proj.label} — ${proj.meta}`}
                      placement="top"
                    >
                      <Box
                        component="button"
                        type="button"
                        onClick={() => setProjectIdx(idx)}
                        aria-label={proj.label}
                        aria-pressed={isSelected}
                        sx={{
                          position: 'relative',
                          p: 0,
                          border: 'none',
                          cursor: 'pointer',
                          // 7px dot, finger-sized hit area
                          '&::before': { content: '""', position: 'absolute', inset: '-18px -3px' },
                          width: isSelected ? 20 : 7,
                          height: 7,
                          borderRadius: 4,
                          backgroundColor: isSelected
                            ? accentColor
                            : isDark
                              ? 'rgba(148, 163, 184, 0.34)'
                              : 'rgba(15, 23, 42, 0.2)',
                          transition:
                            'width 220ms cubic-bezier(0.16, 1, 0.3, 1), background-color 180ms ease',
                          '&:hover': {
                            backgroundColor: accentColor,
                          },
                          '&:focus-visible': {
                            outline: `2px solid ${accentColor}`,
                            outlineOffset: 3,
                          },
                        }}
                      />
                    </Tooltip>
                  );
                })}
              </Stack>

              <Typography
                variant="caption"
                noWrap
                sx={{
                  fontFamily: '"JetBrains Mono", monospace',
                  fontSize: '0.75rem',
                  color: 'text.primary',
                  fontWeight: 500,
                }}
              >
                {activeProject.label}
                <Box
                  component="span"
                  sx={{
                    color: 'text.secondary',
                    fontWeight: 400,
                    display: { xs: 'none', sm: 'inline' },
                  }}
                >
                  {` · ${activeProject.meta}`}
                </Box>
              </Typography>
            </Stack>

            <Box
              component="button"
              type="button"
              onClick={() => openProjectDrawer(activeProject.id)}
              aria-label={
                lang === 'vi'
                  ? `Mở chi tiết dự án ${activeProject.label}`
                  : `Open ${activeProject.label} case study`
              }
              className="editorial-trigger"
              sx={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 0.45,
                flexShrink: 0,
                minHeight: { xs: 44, md: 0 },
                px: 1.15,
                py: 0.45,
                borderRadius: 1,
                border: `1px solid ${
                  isDark ? 'rgba(96, 165, 250, 0.34)' : 'rgba(37, 99, 235, 0.28)'
                }`,
                backgroundColor: isDark
                  ? 'rgba(59, 130, 246, 0.1)'
                  : 'rgba(37, 99, 235, 0.06)',
                color: isDark ? '#93C5FD' : '#1D4ED8',
                fontFamily: '"JetBrains Mono", monospace',
                fontSize: '0.75rem',
                fontWeight: 600,
                lineHeight: 1.2,
                cursor: 'pointer',
                transition: 'background-color 180ms ease, border-color 180ms ease',
                '&:hover': {
                  backgroundColor: isDark
                    ? 'rgba(59, 130, 246, 0.18)'
                    : 'rgba(37, 99, 235, 0.12)',
                  borderColor: isDark
                    ? 'rgba(96, 165, 250, 0.56)'
                    : 'rgba(37, 99, 235, 0.48)',
                },
                '&:focus-visible': {
                  outline: `2px solid ${accentColor}`,
                  outlineOffset: 2,
                },
              }}
            >
              <span>{lang === 'vi' ? 'Chi tiết' : 'Case Study'}</span>
              <ArrowUpRight size={12} className="editorial-arrow" aria-hidden="true" />
            </Box>
          </Stack>

          {/* Row 2: Segmented camera presets (Studio / Screen / Wave) + Pause & Reset */}
          <Stack
            direction="row"
            spacing={1}
            sx={{
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <Stack
              direction="row"
              spacing={0.25}
              role="group"
              aria-label={lang === 'vi' ? 'Góc máy 3D' : '3D camera presets'}
              sx={{
                alignItems: 'center',
                p: '3px',
                borderRadius: 1.25,
                border: `1px solid ${theme.palette.divider}`,
                backgroundColor: isDark
                  ? 'rgba(255, 255, 255, 0.025)'
                  : 'rgba(15, 23, 42, 0.035)',
              }}
            >
              {CAMERA_PRESET_OPTIONS.map((preset) => {
                const isActive = cameraPreset === preset.id;
                return (
                  <Tooltip key={preset.id} title={t(preset.tooltip)} placement="bottom">
                    <Box
                      component="button"
                      type="button"
                      onClick={() => setCameraPreset(preset.id)}
                      aria-pressed={isActive}
                      sx={{
                        position: 'relative',
                        border: 'none',
                        background: 'transparent',
                        cursor: 'pointer',
                        minHeight: { xs: 44, md: 0 },
                        px: 1.2,
                        py: 0.45,
                        borderRadius: 0.9,
                        fontFamily: '"JetBrains Mono", monospace',
                        fontSize: '0.75rem',
                        fontWeight: isActive ? 600 : 500,
                        lineHeight: 1.2,
                        color: isActive
                          ? isDark
                            ? '#EFF6FF'
                            : '#1D4ED8'
                          : 'text.secondary',
                        transition: 'color 180ms ease',
                        '&:hover': {
                          color: isActive
                            ? isDark
                              ? '#EFF6FF'
                              : '#1D4ED8'
                            : 'text.primary',
                        },
                        '&:focus-visible': {
                          outline: `2px solid ${accentColor}`,
                          outlineOffset: 2,
                        },
                      }}
                    >
                      {isActive && (
                        <Motion.span
                          layoutId="camera-preset-pill"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                          style={{
                            position: 'absolute',
                            inset: 0,
                            borderRadius: 7,
                            backgroundColor: isDark
                              ? 'rgba(59, 130, 246, 0.2)'
                              : '#FFFFFF',
                            border: isDark
                              ? '1px solid rgba(96, 165, 250, 0.42)'
                              : '1px solid rgba(37, 99, 235, 0.26)',
                            boxShadow: isDark
                              ? 'none'
                              : '0 1px 2px rgba(15, 23, 42, 0.06)',
                            zIndex: 0,
                          }}
                        />
                      )}
                      <Box component="span" sx={{ position: 'relative', zIndex: 1 }}>
                        {t(preset.label)}
                      </Box>
                    </Box>
                  </Tooltip>
                );
              })}
            </Stack>

            <Stack direction="row" spacing={0.5} sx={{ alignItems: 'center', flexShrink: 0 }}>
              <Tooltip
                title={isPaused ? t(UI_LABELS.scene3d.playRotate) : t(UI_LABELS.scene3d.pauseRotate)}
              >
                <IconButton
                  size="small"
                  onClick={() => setIsPaused((prev) => !prev)}
                  aria-label={
                    isPaused ? t(UI_LABELS.scene3d.playRotate) : t(UI_LABELS.scene3d.pauseRotate)
                  }
                  sx={{
                    width: 28,
                    height: 28,
                    color: 'text.secondary',
                    border: `1px solid transparent`,
                    '&:hover': {
                      color: accentColor,
                      borderColor: theme.palette.divider,
                    },
                  }}
                >
                  {isPaused ? (
                    <Play size={13} aria-hidden="true" />
                  ) : (
                    <Pause size={13} aria-hidden="true" />
                  )}
                </IconButton>
              </Tooltip>

              <Tooltip title={t(UI_LABELS.scene3d.resetView)}>
                <IconButton
                  size="small"
                  onClick={handleResetView}
                  aria-label={t(UI_LABELS.scene3d.resetView)}
                  sx={{
                    width: 28,
                    height: 28,
                    color: 'text.secondary',
                    border: `1px solid transparent`,
                    '&:hover': {
                      color: accentColor,
                      borderColor: theme.palette.divider,
                    },
                  }}
                >
                  <RotateCcw size={13} aria-hidden="true" />
                </IconButton>
              </Tooltip>
            </Stack>
          </Stack>
        </Stack>
      )}
    </Box>
  );
}
