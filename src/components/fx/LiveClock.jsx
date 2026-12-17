import { useEffect, useState } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { alpha, useTheme } from '@mui/material/styles';

const HCMC_TIMEZONE = 'Asia/Ho_Chi_Minh';

function formatHcmcTime(showSeconds) {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone: HCMC_TIMEZONE,
      hour: '2-digit',
      minute: '2-digit',
      ...(showSeconds ? { second: '2-digit' } : {}),
      hour12: false,
    }).format(new Date());
  } catch {
    return '--:--';
  }
}

/**
 * Live Ho Chi Minh City (ICT UTC+7) architectural status clock.
 * Tabular numerals in JetBrains Mono with an accessible subtle live indicator dot.
 */
export function LiveClock({ showSeconds = true, showTimezone = true, label = 'HCMC', sx }) {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const [timeText, setTimeText] = useState(() => formatHcmcTime(showSeconds));

  useEffect(() => {
    setTimeText(formatHcmcTime(showSeconds));
    const intervalMs = showSeconds ? 1000 : 15000;
    const timer = window.setInterval(() => {
      setTimeText(formatHcmcTime(showSeconds));
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [showSeconds]);

  const dotColor = theme.palette.success.main;

  return (
    <Box
      component="span"
      aria-label={`${label ? `${label} ` : ''}local time ${timeText} ICT UTC+7`}
      sx={[
        {
          display: 'inline-flex',
          alignItems: 'center',
          gap: 0.9,
          px: 1.1,
          py: 0.45,
          borderRadius: '8px',
          border: `1px solid ${theme.palette.divider}`,
          backgroundColor: isDark ? 'rgba(23, 30, 44, 0.72)' : 'rgba(238, 242, 248, 0.85)',
          color: 'text.secondary',
          lineHeight: 1,
          whiteSpace: 'nowrap',
        },
        ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
      ]}
    >
      <Box
        component="span"
        aria-hidden="true"
        sx={{
          position: 'relative',
          display: 'inline-flex',
          width: 7,
          height: 7,
          borderRadius: '50%',
          backgroundColor: dotColor,
          boxShadow: `0 0 0 3px ${alpha(dotColor, isDark ? 0.18 : 0.2)}`,
          flexShrink: 0,
        }}
      />
      <Typography
        component="span"
        variant="caption"
        sx={{
          fontFamily: '"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace',
          fontSize: '0.74rem',
          fontWeight: 500,
          fontVariantNumeric: 'tabular-nums',
          letterSpacing: '0.02em',
          color: 'text.primary',
        }}
      >
        {label ? `${label} · ` : ''}
        {timeText}
        {showTimezone ? (
          <Box component="span" sx={{ color: 'text.secondary', ml: 0.6 }}>
            ICT UTC+7
          </Box>
        ) : null}
      </Typography>
    </Box>
  );
}

export default LiveClock;
