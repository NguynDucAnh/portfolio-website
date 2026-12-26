import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import IconButton from '@mui/material/IconButton';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import { alpha, useTheme } from '@mui/material/styles';
import { motion as Motion } from 'framer-motion';
import { ArrowUp, Mail } from 'lucide-react';
import { GitHubIcon } from './BrandIcons';
import { useAppSettings } from '../context/AppSettingsContext';
import { usePortfolioInteraction } from '../context/PortfolioInteractionContext';
import { PROFILE, SITE_CONFIG, UI_LABELS } from '../data/portfolioData';
import { SHORTCUT_LABEL } from '../utils/shortcutLabel';

const FOOTER_SOCIAL_ICONS = {
  github: GitHubIcon,
  email: Mail,
};

export default function Footer() {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const { lang, t } = useAppSettings();
  const { openCommandPalette } = usePortfolioInteraction();
  const year = new Date().getFullYear();

  const accentColor = isDark ? 'primary.light' : 'primary.main';
  const accentHex = isDark ? theme.palette.primary.light : theme.palette.primary.main;
  const subtleSurface = isDark ? '#171E2C' : '#EEF2F8';
  const borderStrong = isDark ? 'rgba(216, 226, 245, 0.17)' : 'rgba(15, 23, 42, 0.16)';

  const model3d = SITE_CONFIG.model3d;
  const modelCreditText = model3d?.name
    ? model3d.license
      ? `${model3d.name} (${model3d.license})`
      : model3d.name
    : '';

  const shortcutHintLabel =
    lang === 'vi' ? 'Bảng lệnh nhanh' : 'Command Palette';

  return (
    <Box
      component="footer"
      sx={{
        py: 5,
        borderTop: `1px solid ${theme.palette.divider}`,
      }}
    >
      <Container maxWidth="lg">
        <Motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ type: 'spring', stiffness: 260, damping: 28 }}
        >
          <Stack
            direction={{ xs: 'column', md: 'row' }}
            spacing={3}
            sx={{
              alignItems: { xs: 'flex-start', md: 'center' },
              justifyContent: 'space-between',
            }}
          >
            {/* Left: Copyright, Tech Stack & 3D Credit */}
            <Box>
              <Typography variant="body2" color="textPrimary" sx={{ fontWeight: 600 }}>
                &copy; {year} {t(PROFILE.fullName)}
              </Typography>
              <Typography
                variant="caption"
                color="textSecondary"
                sx={{ display: 'block', mt: 0.5 }}
              >
                {t(UI_LABELS.footer.builtWith)}
                {modelCreditText && (
                  <>
                    {' · '}
                    {t(UI_LABELS.scene3d.creditPrefix)}{' '}
                    {model3d?.sourceUrl ? (
                      <Link
                        href={model3d.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        underline="hover"
                        color="inherit"
                      >
                        {modelCreditText}
                      </Link>
                    ) : (
                      <span>{modelCreditText}</span>
                    )}
                  </>
                )}
              </Typography>
            </Box>

            {/* Right: Quiet Cmd+K Shortcut Hint, Verified Social Links & Back-to-Top */}
            <Stack
              direction="row"
              spacing={1.25}
              useFlexGap
              sx={{ alignItems: 'center', flexWrap: 'wrap' }}
            >
              <Box
                component={Motion.button}
                type="button"
                onClick={openCommandPalette}
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 460, damping: 28 }}
                aria-label={shortcutHintLabel}
                sx={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 1,
                  minHeight: { xs: 44, md: 40 },
                  px: 1.5,
                  borderRadius: '8px',
                  border: `1px solid ${theme.palette.divider}`,
                  backgroundColor: subtleSurface,
                  color: 'text.secondary',
                  cursor: 'pointer',
                  fontFamily: 'inherit',
                  fontSize: '0.78rem',
                  fontWeight: 500,
                  transition: 'border-color 180ms ease, color 180ms ease, background-color 180ms ease',
                  '&:hover': {
                    color: 'text.primary',
                    borderColor: borderStrong,
                    backgroundColor: alpha(accentHex, isDark ? 0.08 : 0.05),
                  },
                  '&:focus-visible': {
                    outline: `2px solid ${accentHex}`,
                    outlineOffset: 2,
                  },
                }}
              >
                <span>{shortcutHintLabel}</span>
                <Box
                  component="kbd"
                  sx={{
                    display: { xs: 'none', md: 'inline' },
                    px: 0.75,
                    py: 0.15,
                    borderRadius: '5px',
                    fontFamily: '"JetBrains Mono", ui-monospace, monospace',
                    fontSize: '0.75rem',
                    fontWeight: 600,
                    color: accentColor,
                    backgroundColor: theme.palette.background.paper,
                    border: `1px solid ${theme.palette.divider}`,
                  }}
                >
                  {SHORTCUT_LABEL}
                </Box>
              </Box>

              <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                {PROFILE.socials.map((social) => {
                  const IconComponent = FOOTER_SOCIAL_ICONS[social.id] || Mail;
                  const isExternal = social.id !== 'email';
                  return (
                    <Tooltip key={social.id} title={social.label}>
                      <IconButton
                        component="a"
                        href={social.url}
                        target={isExternal ? '_blank' : undefined}
                        rel={isExternal ? 'noopener noreferrer' : undefined}
                        aria-label={social.label}
                        sx={{
                          width: { xs: 44, md: 40 },
                          height: { xs: 44, md: 40 },
                          border: `1px solid ${theme.palette.divider}`,
                          color: 'text.secondary',
                          '&:hover': {
                            color: accentColor,
                            borderColor: borderStrong,
                          },
                        }}
                      >
                        <IconComponent size={16} aria-hidden="true" />
                      </IconButton>
                    </Tooltip>
                  );
                })}
              </Stack>

              <Button
                component="a"
                href="#top"
                size="small"
                variant="outlined"
                aria-label={t(UI_LABELS.footer.backToTop)}
                endIcon={<ArrowUp size={15} aria-hidden="true" className="back-to-top-arrow" />}
                sx={{
                  minHeight: { xs: 44, md: 40 },
                  px: 2,
                  fontSize: '0.82rem',
                  color: 'text.secondary',
                  borderColor: theme.palette.divider,
                  '& .back-to-top-arrow': {
                    transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
                  },
                  '&:hover': {
                    color: 'text.primary',
                    borderColor: borderStrong,
                    '& .back-to-top-arrow': {
                      transform: 'translateY(-2px)',
                    },
                  },
                  '@media (prefers-reduced-motion: reduce)': {
                    '&:hover .back-to-top-arrow': {
                      transform: 'none',
                    },
                  },
                }}
              >
                {t(UI_LABELS.footer.backToTop)}
              </Button>
            </Stack>
          </Stack>
        </Motion.div>
      </Container>
    </Box>
  );
}
