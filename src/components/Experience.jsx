import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { alpha, useTheme } from '@mui/material/styles';
import { motion as Motion } from 'framer-motion';
import { useAppSettings } from '../context/AppSettingsContext';
import { EXPERIENCE_CONTENT } from '../data/portfolioData';
import SectionHeader from './SectionHeader';

const ROW_SPRING = {
  type: 'spring',
  stiffness: 260,
  damping: 26,
  mass: 0.9,
};

/**
 * Clean Swiss Two-Column Chronological Ledger (hairline-divided rows, tabular dates).
 */
export default function Experience() {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const { lang, t } = useAppSettings();

  const accentColor = isDark ? 'primary.light' : 'primary.main';
  const subtleSurface = isDark ? '#171E2C' : '#EEF2F8';
  const rowHoverBg = isDark ? alpha('#60A5FA', 0.04) : alpha('#1D4ED8', 0.03);

  const getEntryLabel = (item, idx) => {
    if (item.type === 'education') {
      return lang === 'vi' ? 'Học vấn' : 'Education';
    }
    if (idx === 0) {
      return lang === 'vi' ? 'Đồ án tốt nghiệp' : 'Capstone';
    }
    return lang === 'vi' ? 'Dự án sản phẩm' : 'Product Engineering';
  };

  return (
    <Box
      id="experience"
      component="section"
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
          {EXPERIENCE_CONTENT.items.map((item, idx) => {
            const isLast = idx === EXPERIENCE_CONTENT.items.length - 1;

            return (
              <Motion.div
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ ...ROW_SPRING, delay: idx * 0.07 }}
                whileHover={{ x: 4 }}
              >
                <Box
                  sx={{
                    py: { xs: 3.5, md: 4.5 },
                    px: { xs: 1.25, sm: 2 },
                    mx: { xs: -1.25, sm: -2 },
                    borderRadius: '10px',
                    borderTop: `1px solid ${theme.palette.divider}`,
                    borderBottom: isLast ? `1px solid ${theme.palette.divider}` : 'none',
                    transition: 'background-color 200ms ease',
                    '&:hover': {
                      backgroundColor: rowHoverBg,
                    },
                  }}
                >
                  <Grid container spacing={{ xs: 2, md: 5 }} sx={{ alignItems: 'baseline' }}>
                    {/* Left: Tabular Date Range, Organization & Subtle Type Label */}
                    <Grid size={{ xs: 12, md: 4 }}>
                      <Stack spacing={0.75} sx={{ alignItems: 'flex-start' }}>
                        <Typography
                          variant="caption"
                          className="tabular-nums"
                          sx={{
                            color: idx === 0 ? accentColor : 'text.secondary',
                            fontSize: '0.84rem',
                            fontWeight: 500,
                          }}
                        >
                          {t(item.period)}
                        </Typography>

                        <Typography variant="body2" color="text.primary" sx={{ fontWeight: 600 }}>
                          {t(item.organization)}
                        </Typography>

                        <Typography variant="caption" color="text.secondary">
                          {getEntryLabel(item, idx)}
                        </Typography>
                      </Stack>
                    </Grid>

                    {/* Right: Role Title, Concise Impact Summary & Restrained Tech Tags */}
                    <Grid size={{ xs: 12, md: 8 }}>
                      <Stack spacing={1.5}>
                        <Typography variant="h5" component="h3" color="text.primary">
                          {t(item.title)}
                        </Typography>

                        <Typography variant="body2" color="text.secondary" sx={{ maxWidth: '64ch' }}>
                          {t(item.description)}
                        </Typography>

                        <Stack direction="row" useFlexGap sx={{ flexWrap: 'wrap', gap: 0.85, pt: 0.5 }}>
                          {item.tags.map((tag) => (
                            <Box
                              key={tag}
                              sx={{
                                px: 1.2,
                                py: 0.4,
                                borderRadius: '6px',
                                fontFamily: '"JetBrains Mono", ui-monospace, monospace',
                                fontSize: '0.73rem',
                                whiteSpace: 'nowrap',
                                color: 'text.secondary',
                                backgroundColor: subtleSurface,
                                border: `1px solid ${theme.palette.divider}`,
                              }}
                            >
                              {tag}
                            </Box>
                          ))}
                        </Stack>
                      </Stack>
                    </Grid>
                  </Grid>
                </Box>
              </Motion.div>
            );
          })}
        </Box>
      </Container>
    </Box>
  );
}
