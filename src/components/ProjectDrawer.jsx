import { useCallback, useEffect, useMemo, useState } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Divider from '@mui/material/Divider';
import Drawer from '@mui/material/Drawer';
import Grid from '@mui/material/Grid';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import { alpha, useTheme } from '@mui/material/styles';
import { AnimatePresence, motion as Motion } from 'framer-motion';
import {
  ArrowUpRight,
  Briefcase,
  Calendar,
  ChevronLeft,
  ChevronRight,
  GitBranch,
  Layers,
  Server,
  Sparkles,
  X,
} from 'lucide-react';
import { GitHubIcon } from './BrandIcons';
import { useAppSettings } from '../context/AppSettingsContext';
import { usePortfolioInteraction } from '../context/PortfolioInteractionContext';
import { PROJECTS_CONTENT } from '../data/portfolioData';
import ProjectMicroDemo from './ProjectMicroDemo';

const DRAWER_COPY = {
  prevProject: { en: 'Previous project (←)', vi: 'Dự án trước (←)' },
  nextProject: { en: 'Next project (→)', vi: 'Dự án kế tiếp (→)' },
  closeDrawer: { en: 'Close case study (Esc)', vi: 'Đóng chi tiết dự án (Esc)' },
  yearAndScope: { en: 'Year & Track', vi: 'Năm & Phạm vi' },
  repository: { en: 'Repository', vi: 'Kho mã nguồn' },
  techStack: { en: 'Tech Stack', vi: 'Công nghệ sử dụng' },
  techFilterHint: {
    en: 'Click a technology to filter related projects',
    vi: 'Nhấn công nghệ để lọc các dự án liên quan',
  },
  githubSource: { en: 'GitHub Source', vi: 'Mã nguồn GitHub' },
  backendRepo: { en: 'Backend Repo', vi: 'Repo Backend' },
  categoryLabels: {
    frontend: { en: 'Frontend / UI', vi: 'Frontend / UI' },
    fullstack: { en: 'Full-Stack', vi: 'Full-Stack' },
  },
};

const listVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.065,
      delayChildren: 0.05,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: 'spring',
      stiffness: 380,
      damping: 32,
    },
  },
};

export default function ProjectDrawer() {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const accentColor = isDark ? theme.palette.primary.light : theme.palette.primary.main;
  const subtleSurface = isDark ? '#171E2C' : '#EEF2F8';
  const borderStrong = isDark ? 'rgba(216, 226, 245, 0.17)' : 'rgba(15, 23, 42, 0.16)';

  const { t } = useAppSettings();
  const {
    selectedProjectId,
    openProjectDrawer,
    closeProjectDrawer,
    activeSkill,
    selectSkillAndScroll,
    commandOpen,
  } = usePortfolioInteraction();

  const projects = PROJECTS_CONTENT.items;
  const isOpen = Boolean(selectedProjectId);

  const [lastProjectId, setLastProjectId] = useState(projects[0]?.id ?? null);

  useEffect(() => {
    if (selectedProjectId) {
      setLastProjectId(selectedProjectId);
    }
  }, [selectedProjectId]);

  const activeId = selectedProjectId || lastProjectId;

  const projectIndex = useMemo(() => {
    const idx = projects.findIndex((item) => item.id === activeId);
    return idx >= 0 ? idx : 0;
  }, [activeId, projects]);

  const project = projects[projectIndex] || projects[0];

  const handleNavigate = useCallback(
    (delta) => {
      if (!projects.length) return;
      const nextIndex = (projectIndex + delta + projects.length) % projects.length;
      openProjectDrawer(projects[nextIndex].id);
    },
    [openProjectDrawer, projectIndex, projects],
  );

  // Allow Left/Right arrow navigation across case studies while drawer is open
  useEffect(() => {
    if (!isOpen || commandOpen) return undefined;

    const handleKeyDown = (event) => {
      const tag = document.activeElement?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || document.activeElement?.isContentEditable) {
        return;
      }
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        handleNavigate(-1);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        handleNavigate(1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [commandOpen, handleNavigate, isOpen]);

  const handleTechClick = (tech) => {
    closeProjectDrawer();
    selectSkillAndScroll(tech);
  };

  if (!project) return null;

  const highlights = t(project.highlights) || [];
  const categoryLabel =
    DRAWER_COPY.categoryLabels[project.category]
      ? t(DRAWER_COPY.categoryLabels[project.category])
      : project.category;

  return (
    <Drawer
      anchor="right"
      open={isOpen}
      onClose={closeProjectDrawer}
      slotProps={{
        backdrop: {
          sx: {
            backgroundColor: isDark ? 'rgba(6, 9, 15, 0.68)' : 'rgba(15, 23, 42, 0.34)',
            backdropFilter: 'blur(10px)',
            WebkitBackdropFilter: 'blur(10px)',
          },
        },
        paper: {
          sx: {
            width: { xs: '100%', sm: 580, md: 640 },
            maxWidth: '100vw',
            backgroundImage: 'none',
            backgroundColor: theme.palette.background.paper,
            borderLeft: `1px solid ${borderStrong}`,
            display: 'flex',
            flexDirection: 'column',
            boxShadow: isDark
              ? '-24px 0 64px -20px rgba(0, 0, 0, 0.8)'
              : '-20px 0 56px -18px rgba(15, 23, 42, 0.16)',
          },
        },
      }}
    >
      {/* Top Cobalt Accent Strip */}
      <Box
        aria-hidden="true"
        sx={{
          height: 2,
          width: '100%',
          flexShrink: 0,
          background: `linear-gradient(90deg, ${project.accent || accentColor} 0%, ${alpha(
            accentColor,
            0.25,
          )} 100%)`,
        }}
      />

      {/* Sticky Top Control Bar */}
      <Stack
        direction="row"
        spacing={1}
        sx={{
          alignItems: 'center',
          justifyContent: 'space-between',
          px: { xs: 2, sm: 3 },
          py: 1.5,
          borderBottom: `1px solid ${theme.palette.divider}`,
          backgroundColor: isDark ? 'rgba(18, 23, 34, 0.92)' : 'rgba(255, 255, 255, 0.94)',
          backdropFilter: 'blur(12px)',
          flexShrink: 0,
        }}
      >
        {/* Prev / Next Navigation + Counter */}
        <Stack direction="row" spacing={0.75} sx={{ alignItems: 'center', minWidth: 0 }}>
          <Stack
            direction="row"
            spacing={0.5}
            sx={{
              alignItems: 'center',
              p: '2px',
              borderRadius: '10px',
              border: `1px solid ${theme.palette.divider}`,
              backgroundColor: subtleSurface,
            }}
          >
            <Tooltip title={t(DRAWER_COPY.prevProject)}>
              <IconButton
                size="small"
                onClick={() => handleNavigate(-1)}
                aria-label={t(DRAWER_COPY.prevProject)}
                sx={{
                  width: { xs: 44, md: 28 },
                  height: { xs: 44, md: 28 },
                  minWidth: 28,
                  minHeight: 28,
                  borderRadius: '7px',
                }}
              >
                <ChevronLeft size={16} aria-hidden="true" />
              </IconButton>
            </Tooltip>
            <Typography
              variant="caption"
              sx={{
                px: 0.75,
                fontSize: '0.75rem',
                fontWeight: 600,
                color: 'text.secondary',
                fontVariantNumeric: 'tabular-nums',
                userSelect: 'none',
              }}
            >
              {String(projectIndex + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
            </Typography>
            <Tooltip title={t(DRAWER_COPY.nextProject)}>
              <IconButton
                size="small"
                onClick={() => handleNavigate(1)}
                aria-label={t(DRAWER_COPY.nextProject)}
                sx={{
                  width: { xs: 44, md: 28 },
                  height: { xs: 44, md: 28 },
                  minWidth: 28,
                  minHeight: 28,
                  borderRadius: '7px',
                }}
              >
                <ChevronRight size={16} aria-hidden="true" />
              </IconButton>
            </Tooltip>
          </Stack>

          <Stack
            direction="row"
            spacing={0.75}
            sx={{
              display: { xs: 'none', sm: 'inline-flex' },
              alignItems: 'center',
              minWidth: 0,
              pl: 0.75,
            }}
          >
            <GitBranch size={13} color={accentColor} aria-hidden="true" style={{ flexShrink: 0 }} />
            <Typography
              variant="caption"
              noWrap
              sx={{
                fontSize: '0.75rem',
                color: 'text.secondary',
                maxWidth: 260,
              }}
            >
              {project.repoFullName}
            </Typography>
          </Stack>
        </Stack>

        {/* Close Button */}
        <Stack direction="row" spacing={1} sx={{ alignItems: 'center', flexShrink: 0 }}>
          <Box
            component="kbd"
            sx={{
              display: { xs: 'none', sm: 'inline-flex' },
              alignItems: 'center',
              height: 22,
              px: 0.75,
              borderRadius: '6px',
              fontFamily: '"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace',
              fontSize: '0.75rem',
              color: 'text.secondary',
              border: `1px solid ${theme.palette.divider}`,
              backgroundColor: subtleSurface,
            }}
          >
            ESC
          </Box>
          <Tooltip title={t(DRAWER_COPY.closeDrawer)}>
            <IconButton
              onClick={closeProjectDrawer}
              aria-label={t(DRAWER_COPY.closeDrawer)}
              sx={{
                width: { xs: 44, md: 34 },
                height: { xs: 44, md: 34 },
                minWidth: 34,
                minHeight: 34,
                border: `1px solid ${theme.palette.divider}`,
                color: 'text.secondary',
                '&:hover': {
                  color: 'text.primary',
                  borderColor: borderStrong,
                },
              }}
            >
              <X size={16} aria-hidden="true" />
            </IconButton>
          </Tooltip>
        </Stack>
      </Stack>

      {/* Scrollable Case Study Content */}
      <Box
        sx={{
          flex: 1,
          overflowY: 'auto',
          px: { xs: 2.25, sm: 3.5 },
          py: { xs: 2.5, sm: 3.25 },
        }}
      >
        <AnimatePresence mode="wait" initial={false}>
          <Motion.div
            key={project.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          >
            <Stack spacing={3}>
              {/* Header Badges & Verified Stats */}
              <Stack spacing={1.5}>
                <Stack
                  direction="row"
                  spacing={1}
                  useFlexGap
                  sx={{ alignItems: 'center', flexWrap: 'wrap', rowGap: 0.75 }}
                >
                  <Box
                    sx={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 0.75,
                      px: 1.1,
                      py: 0.35,
                      borderRadius: '7px',
                      backgroundColor: alpha(
                        project.accent || theme.palette.primary.main,
                        isDark ? 0.16 : 0.1,
                      ),
                      border: `1px solid ${alpha(
                        project.accent || accentColor,
                        isDark ? 0.35 : 0.24,
                      )}`,
                    }}
                  >
                    <Box
                      component="span"
                      sx={{
                        width: 6,
                        height: 6,
                        borderRadius: '50%',
                        backgroundColor: project.accent || accentColor,
                      }}
                    />
                    <Typography
                      variant="caption"
                      sx={{
                        fontSize: '0.75rem',
                        fontWeight: 600,
                        color: isDark ? theme.palette.primary.light : theme.palette.primary.main,
                      }}
                    >
                      {categoryLabel}
                    </Typography>
                  </Box>

                  <Typography
                    variant="caption"
                    sx={{
                      px: 1.1,
                      py: 0.35,
                      borderRadius: '7px',
                      border: `1px solid ${theme.palette.divider}`,
                      backgroundColor: subtleSurface,
                      color: 'text.secondary',
                      fontSize: '0.75rem',
                    }}
                  >
                    {t(project.stats)}
                  </Typography>
                </Stack>

                <Typography
                  variant="h4"
                  component="h2"
                  sx={{
                    fontSize: { xs: '1.42rem', sm: '1.68rem' },
                    lineHeight: 1.18,
                    letterSpacing: '-0.024em',
                    color: 'text.primary',
                  }}
                >
                  {t(project.title)}
                </Typography>

                <Typography
                  variant="body1"
                  sx={{
                    color: 'text.secondary',
                    fontSize: '0.96rem',
                    lineHeight: 1.66,
                  }}
                >
                  {t(project.tagline)}
                </Typography>

                {/* Mobile Repo Slug */}
                <Stack
                  direction="row"
                  spacing={0.75}
                  sx={{
                    display: { xs: 'inline-flex', sm: 'none' },
                    alignItems: 'center',
                  }}
                >
                  <GitBranch size={13} color={accentColor} aria-hidden="true" />
                  <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.75rem' }}>
                    {project.repoFullName}
                  </Typography>
                </Stack>
              </Stack>

              {/* Metadata Grid (MUI 9.6 Grid size API) */}
              <Grid container spacing={1.5}>
                <Grid size={{ xs: 12, sm: 7 }}>
                  <Box
                    sx={{
                      height: '100%',
                      p: 1.75,
                      borderRadius: '12px',
                      border: `1px solid ${theme.palette.divider}`,
                      backgroundColor: isDark ? '#0F141F' : '#F8FAFD',
                    }}
                  >
                    <Stack direction="row" spacing={0.75} sx={{ alignItems: 'center', mb: 0.6 }}>
                      <Briefcase size={13} color={accentColor} aria-hidden="true" />
                      <Typography
                        variant="overline"
                        sx={{ fontSize: '0.75rem', color: 'text.secondary' }}
                      >
                        {t(PROJECTS_CONTENT.labels.role)}
                      </Typography>
                    </Stack>
                    <Typography variant="body2" sx={{ fontWeight: 600, color: 'text.primary' }}>
                      {t(project.role)}
                    </Typography>
                  </Box>
                </Grid>

                <Grid size={{ xs: 12, sm: 5 }}>
                  <Box
                    sx={{
                      height: '100%',
                      p: 1.75,
                      borderRadius: '12px',
                      border: `1px solid ${theme.palette.divider}`,
                      backgroundColor: isDark ? '#0F141F' : '#F8FAFD',
                    }}
                  >
                    <Stack direction="row" spacing={0.75} sx={{ alignItems: 'center', mb: 0.6 }}>
                      <Calendar size={13} color={accentColor} aria-hidden="true" />
                      <Typography
                        variant="overline"
                        sx={{ fontSize: '0.75rem', color: 'text.secondary' }}
                      >
                        {t(DRAWER_COPY.yearAndScope)}
                      </Typography>
                    </Stack>
                    <Typography
                      variant="body2"
                      sx={{
                        fontWeight: 600,
                        color: 'text.primary',
                        fontVariantNumeric: 'tabular-nums',
                      }}
                    >
                      {project.year} · {categoryLabel}
                    </Typography>
                  </Box>
                </Grid>
              </Grid>

              {/* Problem Statement */}
              <Box
                sx={{
                  p: 2.25,
                  borderRadius: '12px',
                  border: `1px solid ${theme.palette.divider}`,
                  borderLeft: `3px solid ${project.accent || accentColor}`,
                  backgroundColor: isDark ? 'rgba(23, 30, 44, 0.55)' : '#F8FAFD',
                }}
              >
                <Typography
                  variant="overline"
                  sx={{
                    display: 'block',
                    fontSize: '0.75rem',
                    color: accentColor,
                    mb: 0.75,
                  }}
                >
                  {t(PROJECTS_CONTENT.labels.problem)}
                </Typography>
                <Typography
                  variant="body2"
                  sx={{ color: 'text.primary', lineHeight: 1.68, fontSize: '0.93rem' }}
                >
                  {t(project.problem)}
                </Typography>
              </Box>

              <ProjectMicroDemo projectId={project.id} />

              {/* Technical Highlights — Staggered Framer Motion List */}
              <Box>
                <Stack direction="row" spacing={0.85} sx={{ alignItems: 'center', mb: 1.5 }}>
                  <Sparkles size={14} color={accentColor} aria-hidden="true" />
                  <Typography
                    variant="overline"
                    sx={{ fontSize: '0.75rem', color: 'text.secondary' }}
                  >
                    {t(PROJECTS_CONTENT.labels.highlights)}
                  </Typography>
                </Stack>

                <Motion.div
                  variants={listVariants}
                  initial="hidden"
                  animate="visible"
                  style={{ display: 'flex', flexDirection: 'column', gap: 10 }}
                >
                  {highlights.map((highlight, idx) => (
                    <Motion.div key={`${project.id}-hl-${idx}`} variants={itemVariants}>
                      <Stack
                        direction="row"
                        spacing={1.5}
                        sx={{
                          alignItems: 'flex-start',
                          p: 1.6,
                          borderRadius: '11px',
                          border: `1px solid ${theme.palette.divider}`,
                          backgroundColor: isDark ? '#0F141F' : '#FFFFFF',
                        }}
                      >
                        <Typography
                          variant="caption"
                          sx={{
                            flexShrink: 0,
                            mt: 0.15,
                            px: 0.75,
                            py: 0.2,
                            borderRadius: '6px',
                            fontSize: '0.75rem',
                            fontWeight: 600,
                            color: accentColor,
                            backgroundColor: alpha(
                              theme.palette.primary.main,
                              isDark ? 0.14 : 0.08,
                            ),
                          }}
                        >
                          {String(idx + 1).padStart(2, '0')}
                        </Typography>
                        <Typography
                          variant="body2"
                          sx={{
                            color: 'text.primary',
                            lineHeight: 1.66,
                            fontSize: '0.91rem',
                          }}
                        >
                          {highlight}
                        </Typography>
                      </Stack>
                    </Motion.div>
                  ))}
                </Motion.div>
              </Box>

              <Divider />

              {/* Interactive Tech Stack Cross-Linking Chips */}
              <Box>
                <Stack
                  direction="row"
                  sx={{
                    alignItems: 'baseline',
                    justifyContent: 'space-between',
                    flexWrap: 'wrap',
                    gap: 1,
                    mb: 1.35,
                  }}
                >
                  <Stack direction="row" spacing={0.85} sx={{ alignItems: 'center' }}>
                    <Layers size={14} color={accentColor} aria-hidden="true" />
                    <Typography
                      variant="overline"
                      sx={{ fontSize: '0.75rem', color: 'text.secondary' }}
                    >
                      {t(DRAWER_COPY.techStack)}
                    </Typography>
                  </Stack>
                  <Typography variant="caption" sx={{ fontSize: '0.75rem', color: 'text.secondary' }}>
                    {t(DRAWER_COPY.techFilterHint)}
                  </Typography>
                </Stack>

                <Stack direction="row" sx={{ flexWrap: 'wrap', gap: 0.9 }}>
                  {project.techStack.map((tech) => {
                    const isMatched =
                      Boolean(activeSkill) &&
                      (tech.toLowerCase().includes(activeSkill.toLowerCase()) ||
                        activeSkill.toLowerCase().includes(tech.toLowerCase()));

                    return (
                      <Chip
                        key={tech}
                        label={tech}
                        clickable
                        variant="outlined"
                        onClick={() => handleTechClick(tech)}
                        aria-pressed={isMatched}
                        sx={{
                          height: { xs: 44, md: 30 },
                          fontSize: '0.76rem',
                          borderColor: isMatched ? accentColor : theme.palette.divider,
                          backgroundColor: isMatched
                            ? alpha(theme.palette.primary.main, isDark ? 0.2 : 0.12)
                            : subtleSurface,
                          color: isMatched ? accentColor : 'text.primary',
                          '&:hover': {
                            borderColor: accentColor,
                            color: accentColor,
                            backgroundColor: alpha(
                              theme.palette.primary.main,
                              isDark ? 0.16 : 0.09,
                            ),
                          },
                        }}
                      />
                    );
                  })}
                </Stack>
              </Box>
            </Stack>
          </Motion.div>
        </AnimatePresence>
      </Box>

      {/* Sticky Footer Action Bar */}
      <Box
        sx={{
          px: { xs: 2.25, sm: 3.5 },
          py: 2,
          borderTop: `1px solid ${theme.palette.divider}`,
          backgroundColor: isDark ? 'rgba(11, 14, 20, 0.88)' : 'rgba(247, 248, 251, 0.94)',
          backdropFilter: 'blur(12px)',
          flexShrink: 0,
        }}
      >
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.25}>
          {project.demoUrl ? (
            <Button
              component="a"
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="contained"
              endIcon={<ArrowUpRight size={16} aria-hidden="true" />}
              sx={{ flex: 1 }}
            >
              {t(PROJECTS_CONTENT.labels.liveDemo)}
            </Button>
          ) : null}

          {project.githubUrl ? (
            <Button
              component="a"
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant={project.demoUrl ? 'outlined' : 'contained'}
              startIcon={<GitHubIcon size={16} aria-hidden="true" />}
              endIcon={<ArrowUpRight size={15} aria-hidden="true" />}
              sx={{ flex: 1 }}
            >
              {t(DRAWER_COPY.githubSource)}
            </Button>
          ) : null}

          {project.secondaryGithubUrl ? (
            <Button
              component="a"
              href={project.secondaryGithubUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="outlined"
              startIcon={<Server size={15} aria-hidden="true" />}
              endIcon={<ArrowUpRight size={15} aria-hidden="true" />}
              sx={{ flex: 1 }}
            >
              {t(DRAWER_COPY.backendRepo)}
            </Button>
          ) : null}
        </Stack>
      </Box>
    </Drawer>
  );
}
