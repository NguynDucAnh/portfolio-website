import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { useTheme } from '@mui/material/styles';
import { motion as Motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Download, Mail } from 'lucide-react';
import { GitHubIcon } from './BrandIcons';
import { useAppSettings } from '../context/AppSettingsContext';
import { usePortfolioInteraction } from '../context/PortfolioInteractionContext';
import { HERO_CONTENT, PROFILE } from '../data/portfolioData';
import HeroSceneStage from './three/HeroSceneStage';
import { SHORTCUT_LABEL } from '../utils/shortcutLabel';
import { LiveClock, Magnetic, SplitTextReveal } from './fx';

const SOCIAL_ICONS = {
  github: GitHubIcon,
  email: Mail,
};

const HERO_EASE = [0.16, 1, 0.3, 1];

const HERO_ITEM_VARIANTS = {
  hidden: { opacity: 0, y: 16 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.56,
      delay,
      ease: HERO_EASE,
    },
  }),
};

export default function Hero({ onDownloadCv }) {
  const theme = useTheme();
  const { lang, t } = useAppSettings();
  const { openCommandPalette, selectSkillAndScroll } = usePortfolioInteraction();
  const isDark = theme.palette.mode === 'dark';
  const accentColor = isDark ? theme.palette.primary.light : theme.palette.primary.main;

  const handleMetricClick = (index) => {
    if (index === 0) {
      selectSkillAndScroll('TypeScript');
      return;
    }
    if (index === 2) {
      selectSkillAndScroll('SignalR');
      return;
    }
    if (typeof document !== 'undefined') {
      const target = document.getElementById('projects');
      if (target) {
        const prefersReduced =
          typeof window !== 'undefined' &&
          window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        target.scrollIntoView({
          behavior: prefersReduced ? 'auto' : 'smooth',
          block: 'start',
        });
      }
    }
  };

  const getMetricAriaLabel = (metric, index) => {
    if (index === 0) {
      return lang === 'vi'
        ? `${metric.value} — Lọc dự án theo TypeScript`
        : `${metric.value} — Filter projects by TypeScript`;
    }
    if (index === 2) {
      return lang === 'vi'
        ? `${metric.value} — Lọc dự án theo SignalR`
        : `${metric.value} — Filter projects by SignalR`;
    }
    return lang === 'vi'
      ? `${metric.value} — Xem các dự án tiêu biểu`
      : `${metric.value} — Jump to selected projects`;
  };

  return (
    <Box
      id="top"
      component="section"
      sx={{
        position: 'relative',
        pt: { xs: 4, md: 6, lg: 7 },
        pb: { xs: 7, md: 9, lg: 10 },
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={{ xs: 5, md: 4 }} sx={{ alignItems: 'center' }}>
          {/* Left: Architectural Editorial Typography, Actions & Interactive Spec Ledger */}
          <Grid size={{ xs: 12, lg: 7 }}>
            <Stack spacing={3}>
              {/* Quiet Inline Typographic Byline + Live HCMC Studio Clock */}
              <Motion.div
                variants={HERO_ITEM_VARIANTS}
                initial="hidden"
                animate="visible"
                custom={0.02}
              >
                <Stack spacing={1.1}>
                  <Typography
                    component="p"
                    variant="body2"
                    sx={{
                      color: 'text.secondary',
                      fontSize: { xs: '0.88rem', sm: '0.93rem' },
                      lineHeight: 1.55,
                    }}
                  >
                    <Box component="span" sx={{ color: 'text.primary', fontWeight: 600 }}>
                      {t(PROFILE.fullName)}
                    </Box>
                    {' · '}
                    {t(PROFILE.role)}
                  </Typography>

                  <Stack
                    direction="row"
                    spacing={1.5}
                    useFlexGap
                    sx={{ alignItems: 'center', flexWrap: 'wrap' }}
                  >
                    <LiveClock
                      showSeconds={false}
                      label={lang === 'vi' ? 'TP. Hồ Chí Minh' : 'Ho Chi Minh City'}
                    />

                    <Link
                      href="#contact"
                      underline="hover"
                      className="editorial-trigger"
                      sx={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 0.75,
                        minHeight: { xs: 44, md: 0 },
                        fontSize: '0.85rem',
                        fontWeight: 500,
                        color: accentColor,
                        textUnderlineOffset: '0.24em',
                        borderRadius: 0.75,
                        '&:focus-visible': {
                          outline: `2px solid ${accentColor}`,
                          outlineOffset: 3,
                        },
                      }}
                    >
                      <span>{t(PROFILE.availability)}</span>
                      <ArrowUpRight size={13} className="editorial-arrow" aria-hidden="true" />
                    </Link>
                  </Stack>
                </Stack>
              </Motion.div>

              {/* Display Headline H1 — Solid Ink Bricolage Grotesque */}
              <Motion.div
                variants={HERO_ITEM_VARIANTS}
                initial="hidden"
                animate="visible"
                custom={0.08}
              >
                <Box>
                  <Typography
                    variant="h1"
                    component="h1"
                    sx={{
                      fontSize: { xs: '2.35rem', sm: '3.15rem', md: '3.55rem', lg: '3.8rem' },
                      lineHeight: 1.07,
                      letterSpacing: '-0.032em',
                      color: 'text.primary',
                      mb: 2.25,
                      textWrap: 'balance',
                    }}
                  >
                    <SplitTextReveal
                      key={`hero-headline-${lang}`}
                      text={t(HERO_CONTENT.headline)}
                      delay={20}
                      stagger={24}
                    />
                  </Typography>

                  <Typography
                    variant="body1"
                    sx={{
                      color: 'text.secondary',
                      maxWidth: '54ch',
                      fontSize: { xs: '1rem', md: '1.08rem' },
                      lineHeight: 1.7,
                    }}
                  >
                    {t(HERO_CONTENT.subheadline)}
                  </Typography>
                </Box>
              </Motion.div>

              {/* Primary + Secondary CTAs, Quiet Verified Social Text Links & ⌘K Trigger */}
              <Motion.div
                variants={HERO_ITEM_VARIANTS}
                initial="hidden"
                animate="visible"
                custom={0.16}
              >
                <Stack spacing={2.25} sx={{ pt: 0.5 }}>
                  <Stack
                    direction={{ xs: 'column', sm: 'row' }}
                    spacing={1.5}
                    sx={{ alignItems: { xs: 'stretch', sm: 'center' } }}
                  >
                    <Magnetic strength={0.16} sx={{ width: { xs: '100%', sm: 'auto' } }}>
                      <Button
                        component="a"
                        href="#projects"
                        variant="contained"
                        size="large"
                        fullWidth
                        className="editorial-trigger-right"
                        endIcon={<ArrowRight size={17} className="editorial-arrow" aria-hidden="true" />}
                        sx={{ whiteSpace: 'nowrap', px: 3 }}
                      >
                        {t(HERO_CONTENT.ctaProjects)}
                      </Button>
                    </Magnetic>

                    {onDownloadCv && (
                      <Button
                        variant="outlined"
                        size="large"
                        onClick={onDownloadCv}
                        startIcon={<Download size={16} aria-hidden="true" />}
                        sx={{
                          whiteSpace: 'nowrap',
                          px: 2.75,
                          width: { xs: '100%', sm: 'auto' },
                        }}
                      >
                        {t(HERO_CONTENT.ctaCv)}
                      </Button>
                    )}
                  </Stack>

                  <Stack
                    direction="row"
                    spacing={2.25}
                    useFlexGap
                    sx={{ alignItems: 'center', flexWrap: 'wrap' }}
                  >
                    {PROFILE.socials.map((social) => {
                      const Icon = SOCIAL_ICONS[social.id] || Mail;
                      const isExternal = social.id !== 'email';
                      const displayText =
                        social.id === 'github' ? `${social.label} ${social.handle}` : social.label;

                      return (
                        <Link
                          key={social.id}
                          href={social.url}
                          target={isExternal ? '_blank' : undefined}
                          rel={isExternal ? 'noopener noreferrer' : undefined}
                          aria-label={`${social.label}: ${social.handle}`}
                          underline="hover"
                          className="editorial-trigger"
                          sx={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: 0.85,
                            minHeight: { xs: 44, md: 0 },
                            fontSize: '0.88rem',
                            fontWeight: 500,
                            color: 'text.secondary',
                            textUnderlineOffset: '0.24em',
                            transition: 'color 180ms ease',
                            '&:hover': {
                              color: accentColor,
                            },
                            '&:focus-visible': {
                              outline: `2px solid ${accentColor}`,
                              outlineOffset: 3,
                              borderRadius: 0.75,
                            },
                          }}
                        >
                          <Icon size={15} aria-hidden="true" />
                          <Box
                            component="span"
                            sx={
                              social.id === 'github'
                                ? {
                                    fontFamily:
                                      '"JetBrains Mono", ui-monospace, SFMono-Regular, monospace',
                                    fontSize: '0.82rem',
                                  }
                                : undefined
                            }
                          >
                            {displayText}
                          </Box>
                          <ArrowUpRight size={13} className="editorial-arrow" aria-hidden="true" />
                        </Link>
                      );
                    })}

                    <Box
                      component="button"
                      type="button"
                      onClick={openCommandPalette}
                      aria-label={
                        lang === 'vi'
                          ? 'Mở bảng điều hướng nhanh (Command Palette)'
                          : 'Open quick command palette'
                      }
                      sx={{
                        display: { xs: 'none', md: 'inline-flex' },
                        alignItems: 'center',
                        gap: 0.75,
                        p: 0,
                        border: 'none',
                        background: 'transparent',
                        cursor: 'pointer',
                        fontSize: '0.84rem',
                        fontWeight: 500,
                        color: 'text.secondary',
                        fontFamily: 'inherit',
                        transition: 'color 180ms ease',
                        '&:hover': {
                          color: accentColor,
                        },
                        '&:hover .hero-kbd': {
                          borderColor: accentColor,
                          color: accentColor,
                        },
                        '&:focus-visible': {
                          outline: `2px solid ${accentColor}`,
                          outlineOffset: 3,
                          borderRadius: 0.75,
                        },
                      }}
                    >
                      <span>{lang === 'vi' ? 'Nhấn' : 'Press'}</span>
                      <Box
                        component="kbd"
                        className="hero-kbd"
                        sx={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          px: 0.7,
                          py: 0.15,
                          borderRadius: 0.75,
                          border: `1px solid ${theme.palette.divider}`,
                          backgroundColor: isDark
                            ? 'rgba(255, 255, 255, 0.04)'
                            : 'rgba(15, 23, 42, 0.04)',
                          fontFamily:
                            '"JetBrains Mono", ui-monospace, SFMono-Regular, monospace',
                          fontSize: '0.75rem',
                          fontWeight: 600,
                          lineHeight: 1.35,
                          color: 'text.primary',
                          transition: 'border-color 180ms ease, color 180ms ease',
                        }}
                      >
                        {SHORTCUT_LABEL}
                      </Box>
                      <span>{lang === 'vi' ? 'để điều hướng nhanh' : 'to jump anywhere'}</span>
                    </Box>
                  </Stack>
                </Stack>
              </Motion.div>

              {/* Interactive Hairline Bottom Typographic Ledger (3 key-value columns, no heavy boxes) */}
              <Motion.div
                variants={HERO_ITEM_VARIANTS}
                initial="hidden"
                animate="visible"
                custom={0.24}
              >
                <Box
                  sx={{
                    pt: 3,
                    mt: 0.5,
                    borderTop: `1px solid ${theme.palette.divider}`,
                    display: 'grid',
                    gridTemplateColumns: { xs: '1fr', sm: 'repeat(3, minmax(0, 1fr))' },
                    gap: { xs: 2, sm: 3 },
                    '& button:focus-visible': {
                      outline: `2px solid ${accentColor}`,
                      outlineOffset: 4,
                      borderRadius: 1,
                    },
                  }}
                >
                  {HERO_CONTENT.metrics.map((metric, index) => (
                    <Motion.button
                      key={metric.value}
                      type="button"
                      onClick={() => handleMetricClick(index)}
                      aria-label={getMetricAriaLabel(metric, index)}
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.99 }}
                      transition={{ type: 'spring', stiffness: 420, damping: 28 }}
                      style={{
                        display: 'block',
                        width: '100%',
                        padding: 0,
                        border: 'none',
                        background: 'transparent',
                        textAlign: 'left',
                        cursor: 'pointer',
                        fontFamily: 'inherit',
                      }}
                    >
                      <Box
                        className="editorial-trigger"
                        sx={{
                          borderRadius: 1,
                          py: 0.35,
                          px: 0.5,
                          mx: -0.5,
                          transition: 'background-color 180ms ease',
                          '&:hover': {
                            backgroundColor: isDark
                              ? 'rgba(59, 130, 246, 0.06)'
                              : 'rgba(37, 99, 235, 0.045)',
                          },
                          '&:hover .ledger-value': {
                            color: accentColor,
                          },
                          '&:hover .ledger-cue': {
                            opacity: 1,
                            color: accentColor,
                          },
                        }}
                      >
                        <Stack
                          direction="row"
                          spacing={0.6}
                          sx={{ alignItems: 'center', justifyContent: 'space-between' }}
                        >
                          <Typography
                            component="span"
                            className="tabular-nums ledger-value"
                            sx={{
                              fontFamily:
                                '"Bricolage Grotesque", "Be Vietnam Pro", -apple-system, BlinkMacSystemFont, sans-serif',
                              fontWeight: 600,
                              fontSize: { xs: '1.1rem', md: '1.22rem' },
                              letterSpacing: '-0.02em',
                              lineHeight: 1.25,
                              color: 'text.primary',
                              transition: 'color 180ms ease',
                            }}
                          >
                            {metric.value}
                          </Typography>
                          <Box
                            component="span"
                            className="ledger-cue editorial-arrow"
                            aria-hidden="true"
                            sx={{
                              display: 'inline-flex',
                              opacity: 0.45,
                              color: 'text.secondary',
                              transition: 'opacity 180ms ease, color 180ms ease, transform 180ms ease',
                            }}
                          >
                            <ArrowUpRight size={14} />
                          </Box>
                        </Stack>
                        <Typography
                          component="span"
                          variant="caption"
                          sx={{
                            display: 'block',
                            mt: 0.45,
                            color: 'text.secondary',
                            fontSize: '0.76rem',
                            lineHeight: 1.45,
                          }}
                        >
                          {t(metric.label)}
                        </Typography>
                      </Box>
                    </Motion.button>
                  ))}
                </Box>
              </Motion.div>
            </Stack>
          </Grid>

          {/* Right: Borderless 3D Developer Display Stage */}
          <Grid size={{ xs: 12, lg: 5 }}>
            <Motion.div
              variants={HERO_ITEM_VARIANTS}
              initial="hidden"
              animate="visible"
              custom={0.14}
            >
              <HeroSceneStage />
            </Motion.div>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
