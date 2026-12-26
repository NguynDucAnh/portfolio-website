import { useMemo } from 'react';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { alpha, useTheme } from '@mui/material/styles';
import { motion as Motion } from 'framer-motion';
import { Code2, Database, Palette, Wrench } from 'lucide-react';
import { useAppSettings } from '../context/AppSettingsContext';
import { usePortfolioInteraction } from '../context/PortfolioInteractionContext';
import { PROJECTS_CONTENT, SKILLS_CONTENT } from '../data/portfolioData';
import SectionHeader from './SectionHeader';
import { SurfaceCard } from './fx';

const GROUP_ICONS = {
  code: Code2,
  palette: Palette,
  database: Database,
  wrench: Wrench,
};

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

function projectMatchesSkill(project, skillLabel) {
  const tokens = getSkillTokens(skillLabel);
  if (tokens.length === 0) return false;

  const corpus = [
    ...(project.techStack || []),
    project.tagline?.en || '',
    project.stats?.en || '',
    ...(project.highlights?.en || []),
  ]
    .join(' ')
    .toLowerCase();

  return tokens.some((token) => {
    const pattern = new RegExp(`(^|[^a-z0-9])${escapeRegExp(token)}($|[^a-z0-9])`, 'i');
    return pattern.test(corpus);
  });
}

function isSkillHighlighted(skillLabel, activeSkill) {
  if (!activeSkill) return false;
  const normSkill = String(skillLabel).trim().toLowerCase();
  const normActive = String(activeSkill).trim().toLowerCase();
  if (normSkill === normActive) return true;
  const skillTokens = getSkillTokens(normSkill);
  const activeTokens = getSkillTokens(normActive);
  return activeTokens.some((tok) => skillTokens.includes(tok));
}

const CARD_SPRING = {
  type: 'spring',
  stiffness: 260,
  damping: 26,
  mass: 0.9,
};

const CHIP_SPRING = {
  type: 'spring',
  stiffness: 460,
  damping: 28,
};

/**
 * 2x2 Architectural Spec Matrix displaying all 4 verified skill groups.
 * Clicking any technology cross-filters matching projects in #projects.
 */
export default function Skills() {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const { lang, t } = useAppSettings();
  const { activeSkill, selectSkillAndScroll } = usePortfolioInteraction();

  const accentColor = isDark ? 'primary.light' : 'primary.main';
  const accentHex = isDark ? theme.palette.primary.light : theme.palette.primary.main;
  const subtleSurface = isDark ? '#171E2C' : '#EEF2F8';
  const borderStrong = isDark ? 'rgba(216, 226, 245, 0.24)' : 'rgba(15, 23, 42, 0.22)';

  const helperCaption =
    lang === 'vi'
      ? 'Nhấn vào một công nghệ để xem các dự án có dùng nó.'
      : 'Click a technology to see the projects that use it.';

  const matchCounts = useMemo(() => {
    const counts = {};
    for (const group of SKILLS_CONTENT.groups) {
      for (const skill of group.items) {
        counts[skill] = PROJECTS_CONTENT.items.filter((project) =>
          projectMatchesSkill(project, skill),
        ).length;
      }
    }
    return counts;
  }, []);

  return (
    <Box
      id="skills"
      component="section"
      sx={{
        py: { xs: 7, md: 13 },
        borderTop: `1px solid ${theme.palette.divider}`,
      }}
    >
      <Container maxWidth="lg">
        <Box sx={{ mb: { xs: 4.5, md: 6 } }}>
          <Box sx={{ '& > div': { mb: 1.5 } }}>
            <SectionHeader
              index={SKILLS_CONTENT.sectionIndex}
              title={t(SKILLS_CONTENT.title)}
              subtitle={t(SKILLS_CONTENT.subtitle)}
            />
          </Box>
          <Typography
            variant="caption"
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 1,
              color: 'text.secondary',
              fontSize: '0.8rem',
            }}
          >
            <Box
              component="span"
              aria-hidden="true"
              sx={{
                width: 6,
                height: 6,
                borderRadius: '50%',
                backgroundColor: accentHex,
                flexShrink: 0,
              }}
            />
            {helperCaption}
          </Typography>
        </Box>

        <Grid container spacing={2.5} sx={{ alignItems: 'stretch' }}>
          {SKILLS_CONTENT.groups.map((group, idx) => {
            const IconComponent = GROUP_ICONS[group.icon] || Code2;

            return (
              <Grid key={group.id} size={{ xs: 12, md: 6 }}>
                <Motion.div
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ ...CARD_SPRING, delay: idx * 0.06 }}
                  style={{ height: '100%' }}
                >
                  <SurfaceCard
                    interactive={false}
                    sx={{
                      height: '100%',
                      borderRadius: '12px',
                      p: { xs: 2.75, sm: 3.5 },
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      gap: 3,
                    }}
                  >
                    {/* Group Header: Icon + Title + 1-line Description */}
                    <Stack direction="row" spacing={1.75} sx={{ alignItems: { xs: 'center', sm: 'flex-start' } }}>
                      <Box
                        aria-hidden="true"
                        sx={{
                          width: 38,
                          height: 38,
                          mt: 0.25,
                          borderRadius: '8px',
                          display: 'grid',
                          placeItems: 'center',
                          flexShrink: 0,
                          color: accentColor,
                          border: `1px solid ${theme.palette.divider}`,
                          backgroundColor: subtleSurface,
                        }}
                      >
                        <IconComponent size={18} />
                      </Box>

                      <Box>
                        <Typography variant="h6" component="h3" color="textPrimary">
                          {t(group.title)}
                        </Typography>
                        <Typography
                          variant="body2"
                          color="textSecondary"
                          sx={{ display: { xs: 'none', sm: 'block' }, mt: 0.5, maxWidth: '44ch' }}
                        >
                          {t(group.description)}
                        </Typography>
                      </Box>
                    </Stack>

                    {/* Structured Interactive Cross-Link Skill Buttons */}
                    <Box sx={{ pt: 2.25, borderTop: `1px solid ${theme.palette.divider}` }}>
                      <Stack direction="row" useFlexGap sx={{ flexWrap: 'wrap', gap: 1 }}>
                        {group.items.map((skill) => {
                          const count = matchCounts[skill] || 0;
                          const isActive = isSkillHighlighted(skill, activeSkill);
                          const ariaLabel =
                            count > 0
                              ? lang === 'vi'
                                ? `Lọc dự án theo ${skill} (${count} dự án)`
                                : `Filter projects by ${skill} (${count} ${count === 1 ? 'project' : 'projects'})`
                              : lang === 'vi'
                                ? `Lọc dự án theo ${skill}`
                                : `Filter projects by ${skill}`;

                          return (
                            <Box
                              key={skill}
                              component={Motion.button}
                              type="button"
                              onClick={() => selectSkillAndScroll(skill)}
                              aria-pressed={isActive}
                              aria-label={ariaLabel}
                              whileHover={{ y: -1.5, scale: 1.02 }}
                              whileTap={{ scale: 0.97 }}
                              transition={CHIP_SPRING}
                              sx={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: 0.75,
                                minHeight: { xs: 44, md: 0 },
                                px: 1.5,
                                py: 0.7,
                                borderRadius: '7px',
                                cursor: 'pointer',
                                fontFamily: 'inherit',
                                fontSize: '0.82rem',
                                fontWeight: isActive ? 600 : 500,
                                lineHeight: 1.35,
                                color: isActive
                                  ? isDark
                                    ? '#93C5FD'
                                    : '#1D4ED8'
                                  : 'text.primary',
                                backgroundColor: isActive
                                  ? alpha(accentHex, isDark ? 0.18 : 0.11)
                                  : subtleSurface,
                                border: `1px solid ${
                                  isActive
                                    ? alpha(accentHex, isDark ? 0.7 : 0.55)
                                    : theme.palette.divider
                                }`,
                                transition:
                                  'border-color 180ms ease, background-color 180ms ease, color 180ms ease',
                                '&:hover': {
                                  borderColor: isActive ? accentHex : borderStrong,
                                  color: isActive
                                    ? isDark
                                      ? '#BFDBFE'
                                      : '#1E40AF'
                                    : accentColor,
                                  backgroundColor: isActive
                                    ? alpha(accentHex, isDark ? 0.24 : 0.15)
                                    : alpha(accentHex, isDark ? 0.08 : 0.06),
                                },
                                '&:focus-visible': {
                                  outline: `2px solid ${accentHex}`,
                                  outlineOffset: 2,
                                },
                              }}
                            >
                              <span>{skill}</span>
                              {count > 0 && (
                                <Box
                                  component="span"
                                  className="tabular-nums"
                                  sx={{
                                    fontFamily: '"JetBrains Mono", ui-monospace, monospace',
                                    fontSize: '0.75rem',
                                    fontWeight: 600,
                                    color: isActive
                                      ? isDark
                                        ? '#BFDBFE'
                                        : '#1E40AF'
                                      : accentColor,
                                    opacity: isActive ? 1 : 0.85,
                                  }}
                                >
                                  · {count}
                                </Box>
                              )}
                            </Box>
                          );
                        })}
                      </Stack>
                    </Box>
                  </SurfaceCard>
                </Motion.div>
              </Grid>
            );
          })}
        </Grid>
      </Container>
    </Box>
  );
}
