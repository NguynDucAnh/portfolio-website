import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

/**
 * Minimalist Apple / Linear editorial section header.
 * Clean typographic hierarchy anchored by a subtle monospace index and generous breathing room.
 */
export default function SectionHeader({ index, title, subtitle }) {
  return (
    <Stack spacing={1.5} sx={{ mb: { xs: 5, md: 7 }, maxWidth: 720 }}>
      <Typography
        variant="overline"
        sx={{
          color: 'primary.light',
          fontSize: '0.76rem',
          fontWeight: 500,
          letterSpacing: '0.14em',
        }}
      >
        {index} —
      </Typography>

      <Typography
        variant="h2"
        component="h2"
        sx={{
          fontSize: { xs: '2rem', sm: '2.6rem', md: '3rem' },
          color: 'text.primary',
          textWrap: 'balance',
        }}
      >
        {title}
      </Typography>

      {subtitle && (
        <Typography
          variant="body1"
          color="text.secondary"
          sx={{ maxWidth: '58ch', fontSize: { xs: '1rem', md: '1.08rem' } }}
        >
          {subtitle}
        </Typography>
      )}
      <Box aria-hidden="true" sx={{ height: 1, width: 48, bgcolor: 'primary.main', opacity: 0.7, mt: 1 }} />
    </Stack>
  );
}
