import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { alpha, useTheme } from '@mui/material/styles';
import { motion as Motion } from 'framer-motion';
import { Gauge, Layers, Sparkles } from 'lucide-react';
import profileImage from '../assets/profile.jpg';
import { useAppSettings } from '../context/AppSettingsContext';
import { ABOUT_CONTENT, PROFILE } from '../data/portfolioData';
import SectionHeader from './SectionHeader';
import { SurfaceCard } from './fx';

const PILLAR_ICONS = {
  layers: Layers,
  gauge: Gauge,
  sparkles: Sparkles,
};

const SPRING_ENTER = {
  type: 'spring',
  stiffness: 260,
  damping: 26,
  mass: 0.9,
};

export default function About() {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const { lang, t } = useAppSettings();

  const paragraphs = ABOUT_CONTENT.paragraphs[lang] || ABOUT_CONTENT.paragraphs.en;
  const accentColor = isDark ? 'primary.light' : 'primary.main';
  const subtleSurface = isDark ? '#171E2C' : '#EEF2F8';
  const rowHoverBg = isDark ? alpha('#60A5FA', 0.045) : alpha('#1D4ED8', 0.035);
  const iconHoverBorder = isDark ? alpha('#60A5FA', 0.45) : alpha('#1D4ED8', 0.35);

  return (
    <Box
      id="about"
      component="section"
      sx={{
        py: { xs: 9, md: 13 },
        borderTop: `1px solid ${theme.palette.divider}`,
      }}
    >
      <Container maxWidth="lg">
        <SectionHeader
          index={ABOUT_CONTENT.sectionIndex}
          title={t(ABOUT_CONTENT.title)}
          subtitle={t(ABOUT_CONTENT.subtitle)}
        />

        <Grid container spacing={{ xs: 5, md: 7 }} sx={{ alignItems: 'flex-start' }}>
          {/* Portrait Column — Architectural Frame with Circular Mask & Vertical Caption */}
          <Grid size={{ xs: 12, md: 4 }}>
            <Motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={SPRING_ENTER}
            >
              <SurfaceCard
                interactive
                sx={{
                  borderRadius: '12px',
                  p: { xs: 3, sm: 3.5 },
                }}
              >
                <Box
                  sx={{
                    width: '100%',
                    maxWidth: 236,
                    mx: 'auto',
                    aspectRatio: '1 / 1',
                    borderRadius: '50%',
                    overflow: 'hidden',
                    border: `1px solid ${theme.palette.divider}`,
                    backgroundColor: subtleSurface,
                  }}
                >
                  <Box
                    component="img"
                    src={profileImage}
                    alt={t(PROFILE.fullName)}
                    loading="lazy"
                    width={236}
                    height={236}
                    sx={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      objectPosition: 'center',
                      transform: 'scale(1.045)',
                      display: 'block',
                    }}
                  />
                </Box>

                {/* Editorial Caption Below Portrait */}
                <Stack
                  spacing={0.5}
                  sx={{
                    mt: 3,
                    pt: 2.25,
                    borderTop: `1px solid ${theme.palette.divider}`,
                    alignItems: 'flex-start',
                  }}
                >
                  <Typography variant="subtitle1" color="text.primary">
                    {t(PROFILE.fullName)}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {t(PROFILE.role)}
                  </Typography>
                  <Typography variant="caption" color="text.secondary" sx={{ pt: 0.5 }}>
                    FPT University · {t(PROFILE.location)}
                  </Typography>
                </Stack>
              </SurfaceCard>
            </Motion.div>
          </Grid>

          {/* Editorial Narrative & 3-Row Hairline Capability Ledger */}
          <Grid size={{ xs: 12, md: 8 }}>
            <Stack spacing={3.5}>
              <Motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ ...SPRING_ENTER, delay: 0.06 }}
              >
                <Stack spacing={2.5}>
                  <Typography
                    component="p"
                    sx={{
                      fontSize: { xs: '1.2rem', sm: '1.36rem' },
                      fontWeight: 500,
                      lineHeight: 1.54,
                      color: 'text.primary',
                      letterSpacing: '-0.015em',
                      maxWidth: '60ch',
                    }}
                  >
                    {paragraphs[0]}
                  </Typography>

                  {paragraphs[1] && (
                    <Typography variant="body1" color="text.secondary" sx={{ maxWidth: '62ch' }}>
                      {paragraphs[1]}
                    </Typography>
                  )}
                </Stack>
              </Motion.div>

              {/* 3-Row Hairline-Divided Capability Ledger */}
              <Box sx={{ pt: 1.5 }}>
                {ABOUT_CONTENT.pillars.map((pillar, idx) => {
                  const IconComponent = PILLAR_ICONS[pillar.icon] || Layers;
                  const isLast = idx === ABOUT_CONTENT.pillars.length - 1;

                  return (
                    <Motion.div
                      key={pillar.icon}
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.15 }}
                      transition={{ ...SPRING_ENTER, delay: 0.08 + idx * 0.07 }}
                      whileHover={{ x: 4 }}
                    >
                      <Box
                        sx={{
                          py: 2.75,
                          px: { xs: 1, sm: 1.5 },
                          mx: { xs: -1, sm: -1.5 },
                          borderRadius: '8px',
                          borderTop: `1px solid ${theme.palette.divider}`,
                          borderBottom: isLast ? `1px solid ${theme.palette.divider}` : 'none',
                          transition: 'background-color 200ms ease',
                          '&:hover': {
                            backgroundColor: rowHoverBg,
                            '& .capability-icon': {
                              borderColor: iconHoverBorder,
                            },
                          },
                        }}
                      >
                        <Grid
                          container
                          spacing={{ xs: 1.5, sm: 3 }}
                          sx={{ alignItems: 'flex-start' }}
                        >
                          <Grid size={{ xs: 12, sm: 5 }}>
                            <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center' }}>
                              <Box
                                aria-hidden="true"
                                className="capability-icon"
                                sx={{
                                  width: 34,
                                  height: 34,
                                  borderRadius: '8px',
                                  display: 'grid',
                                  placeItems: 'center',
                                  flexShrink: 0,
                                  color: accentColor,
                                  border: `1px solid ${theme.palette.divider}`,
                                  backgroundColor: subtleSurface,
                                  transition: 'border-color 200ms ease',
                                }}
                              >
                                <IconComponent size={16} />
                              </Box>
                              <Typography variant="subtitle1" color="text.primary">
                                {t(pillar.title)}
                              </Typography>
                            </Stack>
                          </Grid>

                          <Grid size={{ xs: 12, sm: 7 }}>
                            <Typography variant="body2" color="text.secondary">
                              {t(pillar.description)}
                            </Typography>
                          </Grid>
                        </Grid>
                      </Box>
                    </Motion.div>
                  );
                })}
              </Box>
            </Stack>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
