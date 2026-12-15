import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Divider from '@mui/material/Divider';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { alpha, useTheme } from '@mui/material/styles';
import profileImage from '../assets/profile.jpg';
import { useAppSettings } from '../context/AppSettingsContext';
import { useInView } from '../hooks/useInView';
import { ABOUT_CONTENT, PROFILE } from '../data/portfolioData';
import SectionHeader from './SectionHeader';

export default function About() {
  const theme = useTheme();
  const { lang, t } = useAppSettings();
  const [sectionRef, isVisible] = useInView({ threshold: 0.1, once: true });

  const paragraphs = ABOUT_CONTENT.paragraphs[lang] || ABOUT_CONTENT.paragraphs.en;

  return (
    <Box
      id="about"
      component="section"
      ref={sectionRef}
      className={`reveal-section ${isVisible ? 'is-visible' : ''}`}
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

        {/* Open Editorial Spread — zero boxed card containers */}
        <Grid container spacing={{ xs: 5, md: 7 }} alignItems="flex-start">
          {/* Portrait Column */}
          <Grid size={{ xs: 12, md: 4 }}>
            <Box>
              <Box
                sx={{
                  position: 'relative',
                  width: '100%',
                  aspectRatio: '4 / 4.6',
                  borderRadius: 4,
                  overflow: 'hidden',
                  backgroundColor: alpha(theme.palette.primary.main, 0.06),
                  boxShadow:
                    theme.palette.mode === 'dark'
                      ? '0 28px 60px -24px rgba(0, 0, 0, 0.75)'
                      : '0 24px 50px -24px rgba(10, 13, 20, 0.16)',
                }}
              >
                <Box
                  component="img"
                  src={profileImage}
                  alt={t(PROFILE.fullName)}
                  loading="lazy"
                  width={420}
                  height={480}
                  sx={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: 'center top',
                    display: 'block',
                  }}
                />
              </Box>

              {/* Editorial Photo Caption */}
              <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="baseline"
                sx={{ mt: 2, pt: 1.5, borderTop: `1px solid ${theme.palette.divider}` }}
              >
                <Typography variant="caption" color="text.primary" fontWeight={600}>
                  {t(PROFILE.fullName)}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  FPT University · {t(PROFILE.location)}
                </Typography>
              </Stack>
            </Box>
          </Grid>

          {/* Narrative & Hairline Capabilities Ledger */}
          <Grid size={{ xs: 12, md: 8 }}>
            <Stack spacing={4}>
              {/* Large Editorial Lead Statement */}
              <Typography
                variant="h4"
                component="p"
                sx={{
                  fontSize: { xs: '1.3rem', sm: '1.52rem' },
                  fontWeight: 500,
                  lineHeight: 1.48,
                  color: 'text.primary',
                  letterSpacing: '-0.02em',
                }}
              >
                {paragraphs[0]}
              </Typography>

              {paragraphs[1] && (
                <Typography variant="body1" color="text.secondary" sx={{ maxWidth: '64ch' }}>
                  {paragraphs[1]}
                </Typography>
              )}

              {/* 3 Capabilities separated by clean hairline rules (no boxed mini-cards) */}
              <Box sx={{ pt: 1 }}>
                <Divider />
                {ABOUT_CONTENT.pillars.map((pillar, idx) => (
                  <Box key={pillar.icon}>
                    <Grid
                      container
                      spacing={{ xs: 1, sm: 3 }}
                      alignItems="baseline"
                      sx={{ py: 2.75 }}
                    >
                      <Grid size={{ xs: 12, sm: 5 }}>
                        <Stack direction="row" spacing={1.75} alignItems="baseline">
                          <Typography variant="caption" color="primary.light">
                            0{idx + 1}
                          </Typography>
                          <Typography variant="subtitle1" fontWeight={600} color="text.primary">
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
                    <Divider />
                  </Box>
                ))}
              </Box>
            </Stack>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
