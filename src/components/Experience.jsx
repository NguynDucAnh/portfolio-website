import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Divider from '@mui/material/Divider';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { useTheme } from '@mui/material/styles';
import { useAppSettings } from '../context/AppSettingsContext';
import { useInView } from '../hooks/useInView';
import { EXPERIENCE_CONTENT } from '../data/portfolioData';
import SectionHeader from './SectionHeader';

/**
 * Swiss Editorial Two-Column Ledger:
 * Crisp period alignment on the left, clean typographic hierarchy on the right — zero card clutter.
 */
export default function Experience() {
  const theme = useTheme();
  const { t } = useAppSettings();
  const [sectionRef, isVisible] = useInView({ threshold: 0.1, once: true });

  return (
    <Box
      id="experience"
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
          index={EXPERIENCE_CONTENT.sectionIndex}
          title={t(EXPERIENCE_CONTENT.title)}
          subtitle={t(EXPERIENCE_CONTENT.subtitle)}
        />

        <Box>
          <Divider />
          {EXPERIENCE_CONTENT.items.map((item) => (
            <Box key={item.id}>
              <Grid
                container
                spacing={{ xs: 2, md: 5 }}
                alignItems="baseline"
                sx={{ py: { xs: 3.5, md: 4.5 } }}
              >
                {/* Left: Monospace Period */}
                <Grid size={{ xs: 12, md: 4 }}>
                  <Stack direction="row" spacing={1.5} alignItems="center">
                    <Box
                      aria-hidden="true"
                      sx={{
                        width: 7,
                        height: 7,
                        borderRadius: '50%',
                        bgcolor: item.type === 'milestone' ? 'primary.main' : 'text.secondary',
                        flexShrink: 0,
                      }}
                    />
                    <Typography
                      variant="caption"
                      sx={{
                        color: 'text.secondary',
                        fontSize: '0.84rem',
                        fontVariantNumeric: 'tabular-nums',
                      }}
                    >
                      {t(item.period)}
                    </Typography>
                  </Stack>
                </Grid>

                {/* Right: Role, Organization, Narrative & Inline Tags */}
                <Grid size={{ xs: 12, md: 8 }}>
                  <Stack spacing={1.25}>
                    <Typography variant="h5" fontWeight={600} color="text.primary">
                      {t(item.title)}
                    </Typography>

                    <Typography variant="subtitle2" color="primary.light" fontWeight={600}>
                      {t(item.organization)}
                    </Typography>

                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{ maxWidth: '64ch', pt: 0.5 }}
                    >
                      {t(item.description)}
                    </Typography>

                    <Typography
                      variant="caption"
                      color="text.secondary"
                      sx={{ pt: 1, opacity: 0.85 }}
                    >
                      {item.tags.join('  ·  ')}
                    </Typography>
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
