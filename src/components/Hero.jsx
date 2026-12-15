import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { alpha, useTheme } from '@mui/material/styles';
import { ArrowRight, Download, Mail } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import { useAppSettings } from '../context/AppSettingsContext';
import { HERO_CONTENT, PROFILE } from '../data/portfolioData';
import HeroSceneStage from './three/HeroSceneStage';

const SOCIAL_ICONS = {
  github: GitHubIcon,
  linkedin: LinkedInIcon,
  email: Mail,
};

export default function Hero({ onDownloadCv }) {
  const theme = useTheme();
  const { lang, t } = useAppSettings();
  const isDark = theme.palette.mode === 'dark';

  return (
    <Box
      id="top"
      component="section"
      sx={{
        position: 'relative',
        pt: { xs: 5, md: 7, lg: 8 },
        pb: { xs: 8, md: 12 },
        overflow: 'hidden',
      }}
    >
      {/* Whisper-subtle top Cobalt atmosphere */}
      <Box
        aria-hidden="true"
        sx={{
          position: 'absolute',
          top: -220,
          right: '10%',
          width: 820,
          height: 520,
          borderRadius: '50%',
          pointerEvents: 'none',
          background: isDark
            ? 'radial-gradient(ellipse at center, rgba(37, 99, 235, 0.16) 0%, rgba(59, 130, 246, 0.04) 48%, transparent 74%)'
            : 'radial-gradient(ellipse at center, rgba(29, 78, 216, 0.08) 0%, rgba(59, 130, 246, 0.03) 48%, transparent 74%)',
          filter: 'blur(40px)',
        }}
      />

      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
        <Grid container spacing={{ xs: 4, md: 3 }} alignItems="center">
          {/* Left: High-impact Apple / Linear Editorial Typography */}
          <Grid size={{ xs: 12, lg: 6 }}>
            <Stack spacing={3.5}>
              {/* Minimalist availability status line (no clunky pill border) */}
              <Stack direction="row" alignItems="center" spacing={1.25}>
                <Box
                  className="status-dot-pulse"
                  sx={{
                    width: 7,
                    height: 7,
                    borderRadius: '50%',
                    bgcolor: 'primary.light',
                    boxShadow: `0 0 10px ${theme.palette.primary.main}`,
                  }}
                />
                <Typography
                  variant="caption"
                  sx={{
                    color: 'text.secondary',
                    fontSize: '0.78rem',
                    letterSpacing: '0.03em',
                  }}
                >
                  {t(PROFILE.role)} · {t(PROFILE.availability)}
                </Typography>
              </Stack>

              {/* Display Headline */}
              <Box>
                <Typography
                  variant="h1"
                  component="h1"
                  sx={{
                    fontSize: { xs: '2.55rem', sm: '3.45rem', md: '4rem', lg: '4.15rem' },
                    lineHeight: 1.04,
                    letterSpacing: '-0.042em',
                    mb: 2.5,
                    background: isDark
                      ? 'linear-gradient(180deg, #FFFFFF 0%, #CBD5E1 100%)'
                      : 'linear-gradient(180deg, #0A0D14 0%, #334155 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    textWrap: 'balance',
                  }}
                >
                  {lang === 'en' ? (
                    <>
                      Interfaces built with{' '}
                      <Box
                        component="span"
                        sx={{
                          background: isDark
                            ? 'linear-gradient(135deg, #60A5FA 0%, #2563EB 100%)'
                            : 'linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%)',
                          WebkitBackgroundClip: 'text',
                          WebkitTextFillColor: 'transparent',
                        }}
                      >
                        precision
                      </Box>{' '}
                      &amp; depth.
                    </>
                  ) : (
                    <>
                      Giao diện web{' '}
                      <Box
                        component="span"
                        sx={{
                          background: isDark
                            ? 'linear-gradient(135deg, #60A5FA 0%, #2563EB 100%)'
                            : 'linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%)',
                          WebkitBackgroundClip: 'text',
                          WebkitTextFillColor: 'transparent',
                        }}
                      >
                        tinh tế
                      </Box>{' '}
                      &amp; đầy chiều sâu.
                    </>
                  )}
                </Typography>

                <Typography
                  variant="body1"
                  color="text.secondary"
                  sx={{
                    maxWidth: '52ch',
                    fontSize: { xs: '1.02rem', md: '1.12rem' },
                    lineHeight: 1.7,
                  }}
                >
                  {t(HERO_CONTENT.subheadline)}
                </Typography>
              </Box>

              {/* Sleek Pill CTAs */}
              <Stack
                direction={{ xs: 'column', sm: 'row' }}
                spacing={1.5}
                alignItems={{ sm: 'center' }}
              >
                <Button
                  component="a"
                  href="#projects"
                  variant="contained"
                  size="large"
                  className="editorial-trigger-right"
                  endIcon={<ArrowRight size={17} className="editorial-arrow" aria-hidden="true" />}
                  sx={{ whiteSpace: 'nowrap', px: 3 }}
                >
                  {t(HERO_CONTENT.ctaProjects)}
                </Button>

                <Button
                  variant="outlined"
                  size="large"
                  onClick={onDownloadCv}
                  startIcon={<Download size={16} aria-hidden="true" />}
                  sx={{ whiteSpace: 'nowrap', px: 2.75 }}
                >
                  {t(HERO_CONTENT.ctaCv)}
                </Button>
              </Stack>

              {/* Quiet Editorial Spec Strip + Direct Links */}
              <Stack
                direction={{ xs: 'column', sm: 'row' }}
                alignItems={{ sm: 'center' }}
                justifyContent="space-between"
                spacing={2}
                sx={{
                  pt: 3,
                  mt: 1,
                  borderTop: `1px solid ${theme.palette.divider}`,
                }}
              >
                <Stack direction="row" spacing={3} flexWrap="wrap" useFlexGap>
                  {HERO_CONTENT.metrics.map((metric) => (
                    <Box key={metric.value}>
                      <Typography
                        variant="subtitle2"
                        sx={{
                          fontFamily: '"Space Grotesk", sans-serif',
                          fontWeight: 700,
                          color: 'text.primary',
                          fontSize: '0.94rem',
                        }}
                      >
                        {metric.value}
                      </Typography>
                      <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.72rem' }}>
                        {t(metric.label)}
                      </Typography>
                    </Box>
                  ))}
                </Stack>

                <Stack direction="row" spacing={2} alignItems="center">
                  {PROFILE.socials.map((social) => {
                    const Icon = SOCIAL_ICONS[social.id] || Mail;
                    return (
                      <Link
                        key={social.id}
                        href={social.url}
                        target={social.id === 'email' ? undefined : '_blank'}
                        rel={social.id === 'email' ? undefined : 'noopener noreferrer'}
                        aria-label={social.label}
                        sx={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          color: 'text.secondary',
                          transition: 'color 180ms ease, transform 180ms ease',
                          '&:hover': {
                            color: 'primary.light',
                            transform: 'translateY(-1px)',
                          },
                          '&:focus-visible': {
                            outline: `2px solid ${alpha(theme.palette.primary.main, 0.8)}`,
                            outlineOffset: 4,
                            borderRadius: 1,
                          },
                        }}
                      >
                        <Icon size={18} />
                      </Link>
                    );
                  })}
                </Stack>
              </Stack>
            </Stack>
          </Grid>

          {/* Right: Borderless Floating 3D Interactive Laptop */}
          <Grid size={{ xs: 12, lg: 6 }}>
            <HeroSceneStage />
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
