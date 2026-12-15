import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Divider from '@mui/material/Divider';
import IconButton from '@mui/material/IconButton';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import { ArrowUp } from 'lucide-react';
import { useAppSettings } from '../context/AppSettingsContext';
import { PROFILE, SITE_CONFIG, UI_LABELS } from '../data/portfolioData';

export default function Footer() {
  const { t } = useAppSettings();
  const year = new Date().getFullYear();

  return (
    <Box component="footer" sx={{ pt: 2, pb: 6 }}>
      <Container maxWidth="lg">
        <Divider sx={{ mb: 4 }} />

        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          alignItems={{ xs: 'flex-start', sm: 'center' }}
          justifyContent="space-between"
          spacing={2}
        >
          <Box>
            <Typography variant="body2" fontWeight={600} color="text.primary">
              &copy; {year} {t(PROFILE.fullName)}
            </Typography>
            <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 0.5 }}>
              {t(UI_LABELS.footer.builtWith)} · {t(UI_LABELS.scene3d.creditPrefix)}{' '}
              <Link
                href={SITE_CONFIG.model3d.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                underline="hover"
                color="inherit"
              >
                {SITE_CONFIG.model3d.name} ({SITE_CONFIG.model3d.license})
              </Link>
            </Typography>
          </Box>

          <Tooltip title={t(UI_LABELS.footer.backToTop)}>
            <IconButton
              component="a"
              href="#top"
              aria-label={t(UI_LABELS.footer.backToTop)}
              sx={{
                border: 1,
                borderColor: 'divider',
                color: 'text.secondary',
                '&:hover': { color: 'primary.light', borderColor: 'primary.main' },
              }}
            >
              <ArrowUp size={17} aria-hidden="true" />
            </IconButton>
          </Tooltip>
        </Stack>
      </Container>
    </Box>
  );
}
