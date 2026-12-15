import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Divider from '@mui/material/Divider';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { alpha, useTheme } from '@mui/material/styles';
import { useAppSettings } from '../context/AppSettingsContext';
import { useInView } from '../hooks/useInView';
import { SKILLS_CONTENT } from '../data/portfolioData';
import SectionHeader from './SectionHeader';

/**
 * Linear-inspired Editorial Spec Matrix:
 * Open horizontal rows separated by crisp hairlines — easy to scan without boxed card fatigue.
 */
export default function Skills() {
  const theme = useTheme();
  const { t } = useAppSettings();
  const [sectionRef, isVisible] = useInView({ threshold: 0.1, once: true });

  return (
    <Box
      id="skills"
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
          index={SKILLS_CONTENT.sectionIndex}
          title={t(SKILLS_CONTENT.title)}
          subtitle={t(SKILLS_CONTENT.subtitle)}
        />

        <Box>
          <Divider />
          {SKILLS_CONTENT.groups.map((group, idx) => (
            <Box key={group.id}>
              <Grid
                container
                spacing={{ xs: 2.5, md: 4 }}
                alignItems="center"
                sx={{
                  py: { xs: 3.25, md: 4 },
                  px: { xs: 0, sm: 1.5 },
                  transition: 'background-color 220ms ease',
                  '&:hover': {
                    backgroundColor: alpha(theme.palette.primary.main, 0.03),
                  },
                }}
              >
                {/* Left: Category index + Title + Description */}
                <Grid size={{ xs: 12, md: 5 }}>
                  <Stack direction="row" spacing={2} alignItems="flex-start">
                    <Typography
                      variant="caption"
                      sx={{ color: 'primary.light', mt: 0.5, flexShrink: 0 }}
                    >
                      0{idx + 1}
                    </Typography>
                    <Box>
                      <Typography variant="h6" fontWeight={600} color="text.primary">
                        {t(group.title)}
                      </Typography>
                      <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5, maxWidth: '40ch' }}>
                        {t(group.description)}
                      </Typography>
                    </Box>
                  </Stack>
                </Grid>

                {/* Right: Refined Minimalist Tech Pills */}
                <Grid size={{ xs: 12, md: 7 }}>
                  <Stack direction="row" flexWrap="wrap" gap={1.15}>
                    {group.items.map((skill) => (
                      <Box
                        key={skill}
                        sx={{
                          px: 1.75,
                          py: 0.85,
                          borderRadius: 999,
                          fontSize: '0.84rem',
                          fontWeight: 500,
                          color: 'text.primary',
                          border: `1px solid ${theme.palette.divider}`,
                          backgroundColor: alpha(theme.palette.text.primary, 0.02),
                          transition:
                            'border-color 180ms ease, background-color 180ms ease, color 180ms ease, transform 180ms ease',
                          '&:hover': {
                            borderColor: alpha(theme.palette.primary.main, 0.55),
                            backgroundColor: alpha(theme.palette.primary.main, 0.1),
                            color: theme.palette.mode === 'dark' ? 'primary.light' : 'primary.main',
                            transform: 'translateY(-1px)',
                          },
                        }}
                      >
                        {skill}
                      </Box>
                    ))}
                  </Stack>
                </Grid>
              </Grid>
              <Divider />
            </Box>
          ))}
        </Box>
      </Container>
    </Box>
  );
}
