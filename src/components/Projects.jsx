import { useEffect, useMemo, useState } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { alpha, useTheme } from '@mui/material/styles';
import { AnimatePresence, motion as Motion } from 'framer-motion';
import { ArrowUpRight, Pause, Play, X } from 'lucide-react';
import { GitHubIcon } from './BrandIcons';
import { useAppSettings } from '../context/AppSettingsContext';
import { usePortfolioInteraction } from '../context/PortfolioInteractionContext';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { PROJECTS_CONTENT } from '../data/portfolioData';
import SectionHeader from './SectionHeader';
import { SurfaceCard } from './fx';

const WAVEFORM_BARS_28 = [
  16, 26, 38, 22, 46, 62, 34, 52, 74, 44, 28, 66, 80, 50,
  36, 58, 72, 42, 26, 54, 68, 38, 48, 64, 36, 44, 28, 18,
];

const STAFF_NOTE_Y = [62, 48, 34, 48, 20, 34, 48, 62];
const HARMONIA_BASE_DURATION_SEC = 12;

const SKILL_ALIASES = {
  'typescript (strict)': ['typescript'],
  'react 19': ['react 19', 'react'],
  'next.js 16': ['next.js', 'nextjs'],
  'javascript (es6+)': ['javascript', 'es6'],
  'html5 & css3': ['html5', 'css3'],
  'material-ui (mui)': ['material-ui', 'mui'],
  'ant design 6': ['ant design'],
  'tailwind css': ['tailwind'],
  'three.js & r3f': ['three.js', 'react three fiber', 'r3f'],
  recharts: ['recharts'],
  'verovio & wavesurfer.js': ['verovio', 'wavesurfer'],
  'tanstack query 5': ['tanstack query'],
  'redux toolkit': ['redux toolkit', 'redux'],
  'react router': ['react router'],
  signalr: ['signalr'],
  'nestjs & express': ['nestjs', 'express'],
  'postgresql (prisma) & mongodb': ['postgresql', 'prisma', 'mongodb', 'mongoose'],
  vite: ['vite'],
  'vitest & testing library': ['vitest', 'testing library'],
  'playwright (e2e)': ['playwright'],
  'pnpm & turborepo': ['pnpm', 'turborepo'],
  'git & github prs': ['prs', 'pull request'],
  'vercel & oxlint / eslint': ['vercel', 'eslint', 'oxlint'],
};

function escapeRegExp(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function getSkillTokens(skillLabel) {
  const normalized = String(skillLabel || '')
    .trim()
    .toLowerCase();
  if (!normalized) return [];
  if (SKILL_ALIASES[normalized]) return SKILL_ALIASES[normalized];

  return normalized
    .split(/[&,/|]+/)
    .map((part) =>
      part
        .replace(/\([^)]*\)/g, ' ')
        .replace(/\b\d+(?:\.\d+)*\b/g, ' ')
        .replace(/\s+/g, ' ')
        .trim(),
    )
    .filter((token) => token.length >= 2);
}

function textMatchesSkill(text, skillLabel) {
  const tokens = getSkillTokens(skillLabel);
  if (tokens.length === 0) return false;
  const hay = String(text || '').toLowerCase();

  return tokens.some((token) => {
    const pattern = new RegExp(`(^|[^a-z0-9])${escapeRegExp(token)}($|[^a-z0-9])`, 'i');
    return pattern.test(hay);
  });
}

function projectMatchesSkill(project, skillLabel) {
  const corpus = [
    ...(project.techStack || []),
    project.tagline?.en || '',
    project.stats?.en || '',
    ...(project.highlights?.en || []),
  ].join(' ');
  return textMatchesSkill(corpus, skillLabel);
}

function formatTimecode(seconds) {
  const safe = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

const PILL_SPRING = {
  type: 'spring',
  stiffness: 440,
  damping: 32,
};

const CARD_SPRING = {
  type: 'spring',
  stiffness: 260,
  damping: 26,
  mass: 0.9,
};

/** Play button, waveform and seek bar: a small taste of Harmonia's practice room. */
function HarmoniaPracticeDemo() {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const { lang } = useAppSettings();
  const reducedMotion = useReducedMotion();

  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0.32);

  useEffect(() => {
    if (!isPlaying) return undefined;

    if (reducedMotion) {
      const intervalId = window.setInterval(() => {
        setProgress((prev) => (prev + 0.25 / HARMONIA_BASE_DURATION_SEC) % 1);
      }, 250);
      return () => window.clearInterval(intervalId);
    }

    let lastTime = performance.now();
    let rafId = window.requestAnimationFrame(function tick(now) {
      const deltaSec = Math.min(0.1, (now - lastTime) / 1000);
      lastTime = now;
      setProgress((prev) => (prev + deltaSec / HARMONIA_BASE_DURATION_SEC) % 1);
      rafId = window.requestAnimationFrame(tick);
    });
    return () => window.cancelAnimationFrame(rafId);
  }, [isPlaying, reducedMotion]);

  const accentHex = isDark ? '#60A5FA' : '#1D4ED8';
  const staffLineColor = isDark ? 'rgba(216, 226, 245, 0.14)' : 'rgba(15, 23, 42, 0.13)';
  const playheadX = 12 + progress * 336;
  const activeNoteY = STAFF_NOTE_Y[Math.min(7, Math.floor(progress * 8))];
  const PlayIcon = isPlaying ? Pause : Play;

  let playLabel = lang === 'vi' ? 'Phát thử phòng tập Harmonia' : 'Play Harmonia practice room';
  if (isPlaying) {
    playLabel = lang === 'vi' ? 'Tạm dừng phòng tập Harmonia' : 'Pause Harmonia practice room';
  }

  return (
    <Box
      sx={{
        height: '100%',
        borderRadius: '10px',
        border: `1px solid ${theme.palette.divider}`,
        backgroundColor: isDark ? '#0D121C' : '#F3F6FC',
        p: { xs: 2, sm: 2.75 },
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        gap: 1.75,
      }}
    >
      <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center' }}>
        <Box
          component="button"
          type="button"
          onClick={() => setIsPlaying((prev) => !prev)}
          aria-label={playLabel}
          sx={{
            width: 44,
            height: 44,
            p: 0,
            flexShrink: 0,
            borderRadius: '10px',
            display: 'grid',
            placeItems: 'center',
            cursor: 'pointer',
            border: `1px solid ${accentHex}`,
            backgroundColor: isPlaying ? accentHex : alpha(accentHex, 0.12),
            color: isPlaying ? theme.palette.background.paper : accentHex,
            transition: 'background-color 180ms ease, color 180ms ease',
            '&:focus-visible': {
              outline: `2px solid ${accentHex}`,
              outlineOffset: 2,
            },
          }}
        >
          <PlayIcon size={17} aria-hidden="true" />
        </Box>
        <Box>
          <Typography variant="subtitle2" color="textPrimary">
            {lang === 'vi' ? 'Phòng luyện tập' : 'Practice room'}
          </Typography>
          <Typography variant="caption" color="textSecondary">
            {formatTimecode(progress * HARMONIA_BASE_DURATION_SEC)} /{' '}
            {formatTimecode(HARMONIA_BASE_DURATION_SEC)}
          </Typography>
        </Box>
      </Stack>

      <Box
        component="svg"
        viewBox="0 0 360 98"
        preserveAspectRatio="none"
        fill="none"
        aria-hidden="true"
        sx={{ display: 'block', width: '100%', height: 98 }}
      >
        {[21, 35, 49, 63, 77].map((y) => (
          <line key={y} x1="0" y1={y} x2="360" y2={y} stroke={staffLineColor} strokeWidth="1" />
        ))}

        {WAVEFORM_BARS_28.map((baseHeight, i) => {
          const x = 12 + i * 12.1;
          const barCenter = x + 2.4;
          const distance = Math.abs(barCenter - playheadX);
          const isNearPlayhead = distance < 22;
          const pulse =
            isPlaying && !reducedMotion && isNearPlayhead ? 1 + (1 - distance / 22) * 0.24 : 1;
          const barHeight = Math.min(82, baseHeight * pulse);
          let opacity = isDark ? 0.26 : 0.22;
          if (isNearPlayhead) opacity = 1;
          else if (barCenter <= playheadX) opacity = 0.7;

          return (
            <rect
              key={i}
              x={x}
              y={(98 - barHeight) / 2}
              width="4.8"
              height={barHeight}
              rx="2.4"
              fill={alpha(accentHex, opacity)}
            />
          );
        })}

        <line x1={playheadX} y1="8" x2={playheadX} y2="90" stroke={accentHex} strokeWidth="1.75" />
        <circle cx={playheadX} cy={activeNoteY} r="4.2" fill={accentHex} />
      </Box>

      <Box
        component="input"
        type="range"
        min={0}
        max={100}
        value={Math.round(progress * 100)}
        onChange={(event) => setProgress(Number(event.target.value) / 100)}
        aria-label={lang === 'vi' ? 'Vị trí phát' : 'Playback position'}
        sx={{ width: '100%', height: { xs: 44, md: 24 }, m: 0, accentColor: accentHex, cursor: 'pointer' }}
      />
    </Box>
  );
}

function ProjectCard({ project, featured = false }) {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const { lang, t } = useAppSettings();
  const { activeSkill, openProjectDrawer } = usePortfolioInteraction();
  const { labels } = PROJECTS_CONTENT;
  const accentColor = isDark ? 'primary.light' : 'primary.main';
  const accentHex = isDark ? theme.palette.primary.light : theme.palette.primary.main;

  const isMatch = (tech) => Boolean(activeSkill) && textMatchesSkill(tech, activeSkill);
  // Four main technologies, plus whichever one the visitor is filtering by
  const visibleTech = project.techStack.filter((tech, idx) => idx < 4 || isMatch(tech));

  const content = (
    <Stack sx={{ height: '100%', alignItems: 'flex-start' }}>
      {featured && (
        <Typography variant="subtitle2" sx={{ color: accentColor, mb: 0.75 }}>
          {lang === 'vi' ? 'Dự án trọng tâm' : 'Flagship project'}
        </Typography>
      )}
      <Typography
        variant={featured ? 'h3' : 'h5'}
        component="h3"
        color="textPrimary"
        onClick={() => openProjectDrawer(project.id)}
        sx={{
          ...(featured && { fontSize: { xs: '1.5rem', sm: '1.85rem' } }),
          cursor: 'pointer',
          transition: 'color 180ms ease',
          '&:hover': { color: accentColor },
        }}
      >
        {t(project.title)}
      </Typography>
      <Typography variant="body2" color="textSecondary" sx={{ mt: 0.5 }}>
        {t(project.role).replace(/\s*\([^)]*\)$/, '')}
      </Typography>
      <Typography variant="body1" color="textPrimary" sx={{ mt: 1.5, maxWidth: '52ch' }}>
        {t(project.summary)}
      </Typography>
      <Typography variant="caption" sx={{ mt: 1.5, color: accentColor }}>
        {t(project.stats)}
      </Typography>

      <Stack direction="row" useFlexGap sx={{ flexWrap: 'wrap', gap: 0.75, mt: 1.5, mb: 2.5 }}>
        {visibleTech.map((tech) => (
          <Box
            key={tech}
            sx={{
              px: 1.1,
              py: 0.4,
              borderRadius: '6px',
              fontSize: '0.78rem',
              fontWeight: isMatch(tech) ? 600 : 400,
              color: isMatch(tech) ? accentColor : 'text.secondary',
              backgroundColor: isMatch(tech)
                ? alpha(accentHex, isDark ? 0.16 : 0.1)
                : isDark
                  ? '#171E2C'
                  : '#EEF2F8',
            }}
          >
            {tech}
          </Box>
        ))}
      </Stack>

      <Stack direction="row" useFlexGap sx={{ flexWrap: 'wrap', gap: 1, mt: 'auto' }}>
        {project.demoUrl && (
          <Button
            component="a"
            href={project.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            size="small"
            variant="contained"
            className="editorial-trigger"
            endIcon={<ArrowUpRight size={15} className="editorial-arrow" aria-hidden="true" />}
            sx={{ minHeight: 44 }}
          >
            {t(labels.liveDemo)}
          </Button>
        )}
        <Button
          size="small"
          variant="outlined"
          onClick={() => openProjectDrawer(project.id)}
          sx={{ minHeight: 44 }}
        >
          {t(labels.viewDetails)}
        </Button>
        <Button
          component="a"
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          size="small"
          variant="text"
          startIcon={<GitHubIcon size={15} />}
          sx={{ minHeight: 44, px: 1 }}
        >
          {t(labels.sourceCode)}
        </Button>
      </Stack>
    </Stack>
  );

  return (
    <SurfaceCard
      interactive
      sx={{
        height: '100%',
        borderRadius: '12px',
        p: featured ? { xs: 2.5, sm: 3.75, md: 4.5 } : { xs: 2.5, sm: 3.25 },
      }}
    >
      {featured ? (
        <Grid container spacing={{ xs: 3, md: 5 }}>
          <Grid size={{ xs: 12, md: 7 }}>{content}</Grid>
          <Grid size={{ xs: 12, md: 5 }}>
            <HarmoniaPracticeDemo />
          </Grid>
        </Grid>
      ) : (
        content
      )}
    </SurfaceCard>
  );
}

/**
 * Interactive Product Studio Project Showcase:
 * - Segmented Category Filter with sliding Cobalt Framer Motion indicator
 * - Smart Skill <-> Project Cross-Filter bar linked to Skills.jsx & Command Palette
 * - Compact cards; Harmonia is featured with a small practice-room demo
 * - Opens global slide-over ProjectDrawer via PortfolioInteractionContext
 */
export default function Projects() {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const { lang, t } = useAppSettings();
  const { activeSkill, setActiveSkill } = usePortfolioInteraction();

  // Reset category back to 'all' cleanly whenever a new skill is selected
  const [categoryState, setCategoryState] = useState({ value: 'all', forSkill: null });
  const activeFilter = categoryState.forSkill === activeSkill ? categoryState.value : 'all';

  const handleSelectCategory = (filterId) => {
    setCategoryState({ value: filterId, forSkill: activeSkill });
  };

  const skillMatchedProjects = useMemo(() => {
    if (!activeSkill) return PROJECTS_CONTENT.items;
    return PROJECTS_CONTENT.items.filter((project) => projectMatchesSkill(project, activeSkill));
  }, [activeSkill]);

  const visibleProjects = useMemo(() => {
    if (activeFilter === 'all') return skillMatchedProjects;
    return skillMatchedProjects.filter((project) => project.category === activeFilter);
  }, [skillMatchedProjects, activeFilter]);

  const flagshipProject = visibleProjects.find((p) => p.id === 'harmonia-web') || null;
  const gridProjects = flagshipProject
    ? visibleProjects.filter((p) => p.id !== flagshipProject.id)
    : visibleProjects;

  const getFilterCount = (filterId) =>
    filterId === 'all'
      ? skillMatchedProjects.length
      : skillMatchedProjects.filter((p) => p.category === filterId).length;

  const accentColor = isDark ? 'primary.light' : 'primary.main';
  const accentHex = isDark ? theme.palette.primary.light : theme.palette.primary.main;
  const subtleSurface = isDark ? '#171E2C' : '#EEF2F8';
  const cobaltTintBg = alpha(accentHex, isDark ? 0.16 : 0.1);
  const cobaltBorder = alpha(accentHex, isDark ? 0.52 : 0.38);

  const filteredByLabel = lang === 'vi' ? 'Đang lọc theo kỹ năng:' : 'Filtered by skill:';
  const clearFilterLabel = lang === 'vi' ? 'Xóa bộ lọc' : 'Clear';

  const formatMatchCount = (count) => {
    if (lang === 'vi') return `${count} dự án`;
    return `${count} ${count === 1 ? 'match' : 'matches'}`;
  };

  return (
    <Box
      id="projects"
      component="section"
      sx={{
        py: { xs: 7, md: 13 },
        borderTop: `1px solid ${theme.palette.divider}`,
      }}
    >
      <Container maxWidth="lg">
        {/* Header + Sliding Cobalt Segmented Category Filter */}
        <Stack
          direction={{ xs: 'column', md: 'row' }}
          spacing={3}
          sx={{
            justifyContent: 'space-between',
            alignItems: { md: 'flex-end' },
            mb: { xs: 4, md: 5 },
          }}
        >
          <Box sx={{ '& > div': { mb: 0 } }}>
            <SectionHeader
              index={PROJECTS_CONTENT.sectionIndex}
              title={t(PROJECTS_CONTENT.title)}
              subtitle={t(PROJECTS_CONTENT.subtitle)}
            />
          </Box>

          <Stack
            direction="row"
            spacing={0.5}
            useFlexGap
            role="group"
            aria-label={lang === 'vi' ? 'Lọc dự án theo danh mục' : 'Filter projects by category'}
            sx={{
              flexWrap: 'wrap',
              flexShrink: 0,
              p: 0.5,
              borderRadius: '10px',
              border: `1px solid ${theme.palette.divider}`,
              backgroundColor: subtleSurface,
              alignSelf: { xs: 'flex-start', md: 'flex-end' },
            }}
          >
            {PROJECTS_CONTENT.filters.map((filter) => {
              const isActive = activeFilter === filter.id;
              return (
                <Box
                  key={filter.id}
                  component="button"
                  type="button"
                  onClick={() => handleSelectCategory(filter.id)}
                  aria-pressed={isActive}
                  sx={{
                    position: 'relative',
                    display: 'inline-flex',
                    alignItems: 'center',
                    minHeight: { xs: 44, md: 36 },
                    px: { xs: 1.1, sm: 1.85 },
                    border: 0,
                    borderRadius: '8px',
                    background: 'transparent',
                    cursor: 'pointer',
                    whiteSpace: 'nowrap',
                    fontFamily: 'inherit',
                    fontSize: '0.82rem',
                    fontWeight: isActive ? 600 : 500,
                    color: isActive
                      ? isDark
                        ? '#BFDBFE'
                        : '#1E40AF'
                      : theme.palette.text.secondary,
                    transition: 'color 180ms ease',
                    '&:hover': {
                      color: isActive
                        ? isDark
                          ? '#DBEAFE'
                          : '#1E3A8A'
                        : theme.palette.text.primary,
                    },
                    '&:focus-visible': {
                      outline: `2px solid ${accentHex}`,
                      outlineOffset: 1,
                    },
                  }}
                >
                  {isActive && (
                    <Motion.span
                      layoutId="project-category-pill"
                      transition={PILL_SPRING}
                      style={{
                        position: 'absolute',
                        inset: 0,
                        borderRadius: 8,
                        backgroundColor: isDark
                          ? alpha('#3B82F6', 0.2)
                          : alpha('#1D4ED8', 0.11),
                        border: `1px solid ${cobaltBorder}`,
                        zIndex: 0,
                      }}
                    />
                  )}
                  <Box component="span" sx={{ position: 'relative', zIndex: 1 }}>
                    {t(filter.label)}
                  </Box>
                  <Box
                    component="span"
                    className="tabular-nums"
                    sx={{
                      position: 'relative',
                      zIndex: 1,
                      ml: 0.9,
                      fontFamily: '"JetBrains Mono", ui-monospace, monospace',
                      fontSize: '0.75rem',
                      color: isActive ? accentColor : 'text.secondary',
                    }}
                  >
                    {getFilterCount(filter.id)}
                  </Box>
                </Box>
              );
            })}
          </Stack>
        </Stack>

        {/* Sleek Animated Active Skill Cross-Filter Bar */}
        <AnimatePresence initial={false}>
          {activeSkill && (
            <Motion.div
              key="active-skill-banner"
              initial={{ opacity: 0, y: -10, height: 0 }}
              animate={{ opacity: 1, y: 0, height: 'auto' }}
              exit={{ opacity: 0, y: -8, height: 0 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              style={{ overflow: 'hidden' }}
            >
              <Stack
                direction="row"
                spacing={1.5}
                useFlexGap
                role="status"
                aria-live="polite"
                sx={{
                  mb: 3,
                  px: 2,
                  py: 1.25,
                  borderRadius: '10px',
                  border: `1px solid ${cobaltBorder}`,
                  backgroundColor: cobaltTintBg,
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                }}
              >
                <Stack direction="row" spacing={1} useFlexGap sx={{ alignItems: 'center', flexWrap: 'wrap' }}>
                  <Typography variant="body2" color="textSecondary" sx={{ fontSize: '0.84rem' }}>
                    {filteredByLabel}
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{
                      fontFamily: '"JetBrains Mono", ui-monospace, monospace',
                      fontSize: '0.82rem',
                      fontWeight: 600,
                      color: isDark ? '#93C5FD' : '#1D4ED8',
                    }}
                  >
                    {activeSkill}
                  </Typography>
                  <Typography
                    variant="caption"
                    className="tabular-nums"
                    color="textSecondary"
                    sx={{ fontSize: '0.8rem' }}
                  >
                    · {formatMatchCount(visibleProjects.length)}
                  </Typography>
                </Stack>

                <Button
                  size="small"
                  variant="outlined"
                  onClick={() => setActiveSkill(null)}
                  endIcon={<X size={14} aria-hidden="true" />}
                  sx={{
                    minHeight: { xs: 44, md: 32 },
                    px: 1.4,
                    fontSize: '0.78rem',
                    borderColor: cobaltBorder,
                    color: isDark ? '#BFDBFE' : '#1E40AF',
                    '&:hover': {
                      borderColor: accentHex,
                      backgroundColor: alpha(accentHex, isDark ? 0.16 : 0.1),
                    },
                  }}
                >
                  {clearFilterLabel}
                </Button>
              </Stack>
            </Motion.div>
          )}
        </AnimatePresence>

        {/* Empty State if a skill + category combination yields 0 matches */}
        {visibleProjects.length === 0 ? (
          <Motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={CARD_SPRING}
          >
            <SurfaceCard
              interactive={false}
              sx={{
                borderRadius: '12px',
                p: { xs: 3.5, sm: 5 },
                textAlign: 'center',
              }}
            >
              <Typography variant="h6" color="textPrimary">
                {lang === 'vi'
                  ? `Không có dự án nào khớp với "${activeSkill}" trong danh mục này.`
                  : `No featured projects match "${activeSkill}" in this category.`}
              </Typography>
              <Typography variant="body2" color="textSecondary" sx={{ mt: 1, mb: 2.5 }}>
                {lang === 'vi'
                  ? 'Xóa bộ lọc kỹ năng hoặc chuyển về Tất cả để xem toàn bộ 5 dự án tiêu biểu.'
                  : 'Clear the skill filter or switch back to All Work to inspect all 5 featured projects.'}
              </Typography>
              <Button
                variant="contained"
                size="small"
                onClick={() => {
                  setActiveSkill(null);
                  setCategoryState({ value: 'all', forSkill: null });
                }}
              >
                {lang === 'vi' ? 'Hiển thị tất cả dự án' : 'Show All Projects'}
              </Button>
            </SurfaceCard>
          </Motion.div>
        ) : (
          <Stack spacing={3}>
            <AnimatePresence mode="popLayout">
              {flagshipProject && (
                <Motion.div
                  key={flagshipProject.id}
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={CARD_SPRING}
                >
                  <ProjectCard project={flagshipProject} featured />
                </Motion.div>
              )}
            </AnimatePresence>

            {gridProjects.length > 0 && (
              <Grid container spacing={2.5} sx={{ alignItems: 'stretch' }}>
                <AnimatePresence mode="popLayout">
                  {gridProjects.map((project, idx) => (
                    <Grid key={project.id} size={{ xs: 12, md: 6 }}>
                      <Motion.div
                        layout
                        initial={{ opacity: 0, y: 18 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.97 }}
                        viewport={{ once: true, amount: 0.12 }}
                        transition={{ ...CARD_SPRING, delay: idx * 0.05 }}
                        style={{ height: '100%' }}
                      >
                        <ProjectCard project={project} />
                      </Motion.div>
                    </Grid>
                  ))}
                </AnimatePresence>
              </Grid>
            )}
          </Stack>
        )}
      </Container>
    </Box>
  );
}
