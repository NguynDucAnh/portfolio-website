import { createTheme, alpha } from '@mui/material/styles';

/**
 * Editorial Minimalist (Apple / Linear inspired) Design System with Cobalt Blue signature.
 * - Dark-first true obsidian (#05070C) with crisp hairline borders and refined Cobalt / Ice Blue accents.
 * - Light mode porcelain (#FAFAFC) with Swiss Royal Blue (#1D4ED8) and deep ink typography.
 * - Pill CTAs, crisp negative-tracking display type, and calm tactile micro-interactions.
 */
export function createAppTheme(mode = 'dark') {
  const isDark = mode === 'dark';

  const palette = isDark
    ? {
        mode: 'dark',
        primary: {
          main: '#3B82F6', // Refined Electric Cobalt
          light: '#60A5FA', // Ice Blue highlight
          dark: '#2563EB', // Deep Cobalt
          contrastText: '#FFFFFF',
        },
        secondary: {
          main: '#93C5FD', // Soft Sky Silver
          light: '#BFDBFE',
          dark: '#1D4ED8',
          contrastText: '#05070C',
        },
        success: {
          main: '#34D399',
          light: '#6EE7B7',
          dark: '#059669',
        },
        background: {
          default: '#05070C',
          paper: '#0B0F19',
        },
        text: {
          primary: '#F5F7FA',
          secondary: '#8B95A8',
        },
        divider: 'rgba(255, 255, 255, 0.09)',
      }
    : {
        mode: 'light',
        primary: {
          main: '#1D4ED8', // Swiss Royal Blue
          light: '#3B82F6',
          dark: '#1E40AF',
          contrastText: '#FFFFFF',
        },
        secondary: {
          main: '#2563EB',
          light: '#60A5FA',
          dark: '#1E3A8A',
          contrastText: '#FFFFFF',
        },
        success: {
          main: '#059669',
          light: '#10B981',
          dark: '#047857',
        },
        background: {
          default: '#FAFAFC',
          paper: '#FFFFFF',
        },
        text: {
          primary: '#0A0D14',
          secondary: '#525E73',
        },
        divider: 'rgba(10, 13, 20, 0.09)',
      };

  const headingFont = '"Space Grotesk", "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, sans-serif';
  const bodyFont = '"Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  const monoFont = '"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace';

  return createTheme({
    palette,
    shape: {
      borderRadius: 12,
    },
    typography: {
      fontFamily: bodyFont,
      h1: {
        fontFamily: headingFont,
        fontWeight: 700,
        letterSpacing: '-0.04em',
        lineHeight: 1.05,
      },
      h2: {
        fontFamily: headingFont,
        fontWeight: 600,
        letterSpacing: '-0.032em',
        lineHeight: 1.14,
      },
      h3: {
        fontFamily: headingFont,
        fontWeight: 600,
        letterSpacing: '-0.025em',
        lineHeight: 1.22,
      },
      h4: {
        fontFamily: headingFont,
        fontWeight: 600,
        letterSpacing: '-0.02em',
      },
      h5: {
        fontFamily: headingFont,
        fontWeight: 600,
        letterSpacing: '-0.015em',
      },
      h6: {
        fontFamily: headingFont,
        fontWeight: 600,
        letterSpacing: '-0.01em',
      },
      body1: {
        fontSize: '1.02rem',
        lineHeight: 1.72,
      },
      body2: {
        fontSize: '0.94rem',
        lineHeight: 1.65,
      },
      button: {
        fontFamily: bodyFont,
        fontWeight: 600,
        textTransform: 'none',
        letterSpacing: '-0.01em',
      },
      overline: {
        fontFamily: monoFont,
        fontWeight: 500,
        letterSpacing: '0.12em',
      },
      caption: {
        fontFamily: monoFont,
        letterSpacing: '0.01em',
      },
    },
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          html: {
            scrollBehavior: 'smooth',
          },
          body: {
            backgroundColor: palette.background.default,
            color: palette.text.primary,
            overflowX: 'hidden',
            WebkitFontSmoothing: 'antialiased',
            MozOsxFontSmoothing: 'grayscale',
          },
          '::selection': {
            backgroundColor: alpha(palette.primary.main, 0.28),
            color: palette.text.primary,
          },
        },
      },
      MuiButton: {
        defaultProps: {
          disableElevation: true,
        },
        styleOverrides: {
          root: {
            borderRadius: 999,
            padding: '10px 22px',
            minHeight: 44,
            transition:
              'transform 180ms cubic-bezier(0.22, 1, 0.36, 1), background-color 200ms ease, border-color 200ms ease, box-shadow 220ms ease, color 200ms ease',
            '&:active': {
              transform: 'scale(0.975)',
            },
            '&:focus-visible': {
              outline: `2px solid ${palette.primary.light}`,
              outlineOffset: 3,
            },
          },
          containedPrimary: {
            backgroundColor: palette.primary.main,
            color: '#FFFFFF',
            boxShadow: isDark
              ? `inset 0 1px 0 rgba(255, 255, 255, 0.24), 0 8px 24px -8px ${alpha(palette.primary.main, 0.55)}`
              : `inset 0 1px 0 rgba(255, 255, 255, 0.22), 0 8px 22px -8px ${alpha(palette.primary.main, 0.4)}`,
            '&:hover': {
              backgroundColor: isDark ? '#2563EB' : '#1E40AF',
              transform: 'translateY(-1px)',
              boxShadow: isDark
                ? `inset 0 1px 0 rgba(255, 255, 255, 0.28), 0 12px 30px -8px ${alpha(palette.primary.main, 0.7)}`
                : `inset 0 1px 0 rgba(255, 255, 255, 0.24), 0 12px 26px -8px ${alpha(palette.primary.main, 0.5)}`,
            },
          },
          outlined: {
            borderColor: palette.divider,
            color: palette.text.primary,
            backgroundColor: isDark ? 'rgba(255, 255, 255, 0.02)' : 'rgba(10, 13, 20, 0.02)',
            '&:hover': {
              borderColor: isDark ? 'rgba(255, 255, 255, 0.24)' : 'rgba(10, 13, 20, 0.26)',
              backgroundColor: isDark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(10, 13, 20, 0.04)',
              transform: 'translateY(-1px)',
            },
          },
          text: {
            color: palette.text.secondary,
            '&:hover': {
              color: palette.text.primary,
              backgroundColor: isDark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(10, 13, 20, 0.04)',
            },
          },
        },
      },
      MuiIconButton: {
        styleOverrides: {
          root: {
            minWidth: 40,
            minHeight: 40,
            borderRadius: 999,
            transition: 'transform 160ms ease, background-color 180ms ease, border-color 180ms ease, color 180ms ease',
            '&:active': {
              transform: 'scale(0.95)',
            },
            '&:focus-visible': {
              outline: `2px solid ${palette.primary.light}`,
              outlineOffset: 2,
            },
          },
        },
      },
      MuiChip: {
        styleOverrides: {
          root: {
            fontFamily: monoFont,
            fontSize: '0.75rem',
            fontWeight: 500,
            borderRadius: 999,
            height: 28,
          },
        },
      },
      MuiTextField: {
        defaultProps: {
          variant: 'standard',
        },
        styleOverrides: {
          root: {
            '& .MuiInputLabel-root': {
              fontSize: '0.92rem',
              color: palette.text.secondary,
            },
            '& .MuiInput-root': {
              fontSize: '1rem',
              paddingBottom: 6,
              '&:before': {
                borderBottomColor: palette.divider,
              },
              '&:hover:not(.Mui-disabled, .Mui-error):before': {
                borderBottomColor: isDark ? 'rgba(255,255,255,0.32)' : 'rgba(10,13,20,0.32)',
                borderBottomWidth: 1,
              },
              '&:after': {
                borderBottomColor: palette.primary.main,
              },
            },
          },
        },
      },
      MuiDialog: {
        styleOverrides: {
          paper: {
            backgroundImage: 'none',
            backgroundColor: isDark ? '#0B101B' : '#FFFFFF',
            border: `1px solid ${palette.divider}`,
            borderRadius: 22,
            boxShadow: isDark
              ? '0 32px 80px -20px rgba(0, 0, 0, 0.85)'
              : '0 28px 70px -20px rgba(10, 13, 20, 0.18)',
          },
        },
      },
    },
  });
}
