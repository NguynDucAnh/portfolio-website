import { createTheme, alpha } from '@mui/material/styles';

// Same cut-off as theme.breakpoints.down('md'), needed before the theme exists
const TOUCH_LAYOUT = '@media (max-width:899.95px)';

/**
 * Architectural Ink & Cobalt Design System (Impeccable + UI/UX Pro Max)
 * - Dark default: Deep architectural ink-slate (#0B0E14) + elevated slate (#121722)
 *   with disciplined Cobalt (#3B82F6 / #60A5FA) accents — zero neon halo clutter.
 * - Light mode: Composed rag paper (#F7F8FB) + crisp white (#FFFFFF) + Swiss Cobalt (#1D4ED8).
 * - Typography: Bricolage Grotesque (display), Be Vietnam Pro (body/UI, native Vietnamese diacritics),
 *   JetBrains Mono (strictly for code, repository names, dates, and tabular metrics).
 * - Single elevation discipline: clean 1px hairlines on resting surfaces; soft directional shadow
 *   reserved for true floating overlays (dialogs, drawers, scrolled navigation).
 */
export function createAppTheme(mode = 'dark') {
  const isDark = mode === 'dark';

  const palette = isDark
    ? {
        mode: 'dark',
        primary: {
          main: '#3B82F6', // Architectural Cobalt
          light: '#60A5FA', // AA-safe interactive blue on #0B0E14 (6.8:1) and #121722 (5.7:1)
          dark: '#2563EB', // AA-safe button fill with #FFFFFF text (5.17:1)
          contrastText: '#FFFFFF',
        },
        secondary: {
          main: '#94B8F0', // Quiet cool steel-blue
          light: '#BFDBFE',
          dark: '#1D4ED8',
          contrastText: '#0B0E14',
        },
        success: {
          main: '#34D399',
          light: '#6EE7B7',
          dark: '#059669',
        },
        error: {
          main: '#F87171',
          light: '#FCA5A5',
          dark: '#DC2626',
        },
        background: {
          default: '#0B0E14',
          paper: '#121722',
        },
        text: {
          primary: '#F1F5FB', // ~16.5:1 on #0B0E14
          secondary: '#94A3B8', // ~7.2:1 on #0B0E14, ~6.1:1 on #121722
        },
        divider: 'rgba(216, 226, 245, 0.09)',
      }
    : {
        mode: 'light',
        primary: {
          main: '#1D4ED8', // Swiss Cobalt (6.7:1 with #FFFFFF, 6.2:1 on #F7F8FB)
          light: '#2563EB',
          dark: '#1E3A8A',
          contrastText: '#FFFFFF',
        },
        secondary: {
          main: '#334155', // Slate ink secondary
          light: '#64748B',
          dark: '#0F172A',
          contrastText: '#FFFFFF',
        },
        success: {
          main: '#059669',
          light: '#10B981',
          dark: '#047857',
        },
        error: {
          main: '#DC2626',
          light: '#EF4444',
          dark: '#B91C1C',
        },
        background: {
          default: '#F7F8FB',
          paper: '#FFFFFF',
        },
        text: {
          primary: '#0F172A', // ~16.8:1 on #F7F8FB
          secondary: '#475569', // ~7.1:1 on #F7F8FB, ~7.6:1 on #FFFFFF
        },
        divider: 'rgba(15, 23, 42, 0.09)',
      };

  const displayFont =
    '"Bricolage Grotesque", "Be Vietnam Pro", -apple-system, BlinkMacSystemFont, sans-serif';
  const bodyFont =
    '"Be Vietnam Pro", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  const monoFont = '"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace';

  const borderStrong = isDark ? 'rgba(216, 226, 245, 0.17)' : 'rgba(15, 23, 42, 0.16)';
  const subtleSurface = isDark ? '#171E2C' : '#EEF2F8';

  return createTheme({
    palette,
    shape: {
      borderRadius: 12,
    },
    typography: {
      fontFamily: bodyFont,
      h1: {
        fontFamily: displayFont,
        fontWeight: 700,
        letterSpacing: '-0.032em',
        lineHeight: 1.06,
      },
      h2: {
        fontFamily: displayFont,
        fontWeight: 600,
        letterSpacing: '-0.026em',
        lineHeight: 1.14,
      },
      h3: {
        fontFamily: displayFont,
        fontWeight: 600,
        letterSpacing: '-0.02em',
        lineHeight: 1.22,
      },
      h4: {
        fontFamily: displayFont,
        fontWeight: 600,
        letterSpacing: '-0.016em',
        lineHeight: 1.3,
      },
      h5: {
        fontFamily: displayFont,
        fontWeight: 600,
        letterSpacing: '-0.012em',
        lineHeight: 1.35,
      },
      h6: {
        fontFamily: displayFont,
        fontWeight: 600,
        letterSpacing: '-0.008em',
        lineHeight: 1.4,
      },
      subtitle1: {
        fontFamily: bodyFont,
        fontWeight: 600,
        lineHeight: 1.45,
      },
      subtitle2: {
        fontFamily: bodyFont,
        fontWeight: 600,
        lineHeight: 1.4,
      },
      body1: {
        fontSize: '1rem',
        lineHeight: isDark ? 1.7 : 1.66,
      },
      body2: {
        fontSize: '0.92rem',
        lineHeight: isDark ? 1.64 : 1.6,
      },
      button: {
        fontFamily: bodyFont,
        fontWeight: 600,
        textTransform: 'none',
        letterSpacing: '-0.005em',
      },
      overline: {
        fontFamily: monoFont,
        fontWeight: 500,
        letterSpacing: '0.1em',
        lineHeight: 1.4,
      },
      caption: {
        fontFamily: monoFont,
        fontSize: '0.78rem',
        letterSpacing: '0.01em',
        fontVariantNumeric: 'tabular-nums',
      },
    },
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          html: {
            scrollBehavior: 'smooth',
            colorScheme: isDark ? 'dark' : 'light',
          },
          body: {
            backgroundColor: palette.background.default,
            color: palette.text.primary,
            caretColor: isDark ? palette.primary.light : palette.primary.main,
            overflowX: 'hidden',
            WebkitFontSmoothing: 'antialiased',
            MozOsxFontSmoothing: 'grayscale',
          },
          'h1, h2, h3, h4': {
            textWrap: 'balance',
          },
          'p, li': {
            textWrap: 'pretty',
          },
          a: {
            textUnderlineOffset: '0.22em',
            textDecorationThickness: '1px',
          },
          '::selection': {
            backgroundColor: alpha(palette.primary.main, isDark ? 0.34 : 0.2),
            color: palette.text.primary,
          },
          '::-webkit-scrollbar': {
            width: 10,
            height: 10,
          },
          '::-webkit-scrollbar-track': {
            backgroundColor: palette.background.default,
          },
          '::-webkit-scrollbar-thumb': {
            backgroundColor: isDark
              ? 'rgba(148, 163, 184, 0.24)'
              : 'rgba(71, 85, 105, 0.24)',
            borderRadius: 999,
            border: `2px solid ${palette.background.default}`,
          },
          '::-webkit-scrollbar-thumb:hover': {
            backgroundColor: isDark
              ? 'rgba(148, 163, 184, 0.42)'
              : 'rgba(71, 85, 105, 0.42)',
          },
        },
      },
      MuiButton: {
        defaultProps: {
          disableElevation: true,
        },
        styleOverrides: {
          root: {
            borderRadius: 10,
            padding: '10px 20px',
            minHeight: 44,
            touchAction: 'manipulation',
            transition:
              'transform 160ms cubic-bezier(0.16, 1, 0.3, 1), background-color 180ms ease, border-color 180ms ease, color 180ms ease',
            '&:active': {
              transform: 'scale(0.98)',
            },
            '&:focus-visible': {
              outline: `2px solid ${isDark ? palette.primary.light : palette.primary.main}`,
              outlineOffset: 3,
            },
          },
          sizeSmall: {
            minHeight: 36,
            padding: '6px 14px',
            fontSize: '0.84rem',
            [TOUCH_LAYOUT]: { minHeight: 44 },
          },
          // MUI 9 has no containedPrimary key; every contained button here is primary
          contained: {
            backgroundColor: isDark ? palette.primary.dark : palette.primary.main,
            color: '#FFFFFF',
            border: '1px solid transparent',
            '&:hover': {
              backgroundColor: isDark ? palette.primary.main : palette.primary.dark,
            },
          },
          outlined: {
            borderColor: borderStrong,
            color: palette.text.primary,
            backgroundColor: 'transparent',
            '&:hover': {
              borderColor: isDark
                ? alpha(palette.primary.light, 0.65)
                : alpha(palette.primary.main, 0.55),
              backgroundColor: isDark
                ? alpha(palette.primary.main, 0.08)
                : alpha(palette.primary.main, 0.05),
            },
          },
          text: {
            color: palette.text.secondary,
            '&:hover': {
              color: palette.text.primary,
              backgroundColor: subtleSurface,
            },
          },
        },
      },
      MuiIconButton: {
        styleOverrides: {
          root: {
            minWidth: 40,
            minHeight: 40,
            [TOUCH_LAYOUT]: { minWidth: 44, minHeight: 44 },
            borderRadius: 10,
            touchAction: 'manipulation',
            transition:
              'transform 150ms cubic-bezier(0.16, 1, 0.3, 1), background-color 180ms ease, border-color 180ms ease, color 180ms ease',
            '&:hover': {
              backgroundColor: subtleSurface,
            },
            '&:active': {
              transform: 'scale(0.95)',
            },
            '&:focus-visible': {
              outline: `2px solid ${isDark ? palette.primary.light : palette.primary.main}`,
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
            borderRadius: 8,
            height: 28,
            transition:
              'background-color 180ms ease, border-color 180ms ease, color 180ms ease',
          },
          outlined: {
            borderColor: palette.divider,
            backgroundColor: subtleSurface,
            color: palette.text.primary,
          },
          clickable: {
            '&:hover': {
              borderColor: isDark
                ? alpha(palette.primary.light, 0.5)
                : alpha(palette.primary.main, 0.45),
              backgroundColor: alpha(palette.primary.main, isDark ? 0.14 : 0.08),
            },
          },
        },
      },
      MuiTextField: {
        defaultProps: {
          variant: 'outlined',
        },
        styleOverrides: {
          root: {
            '& .MuiInputLabel-root': {
              fontSize: '0.92rem',
              color: palette.text.secondary,
              '&.Mui-focused': {
                color: isDark ? palette.primary.light : palette.primary.main,
              },
            },
            '& .MuiOutlinedInput-root': {
              borderRadius: 10,
              backgroundColor: isDark ? '#0E131D' : '#FFFFFF',
              transition: 'border-color 180ms ease, background-color 180ms ease',
              '& .MuiOutlinedInput-notchedOutline': {
                borderColor: palette.divider,
              },
              '&:hover .MuiOutlinedInput-notchedOutline': {
                borderColor: borderStrong,
              },
              '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                borderColor: isDark ? palette.primary.light : palette.primary.main,
                borderWidth: 1.5,
              },
            },
            '& .MuiInput-root': {
              fontSize: '0.98rem',
              paddingBottom: 6,
              '&:before': {
                borderBottomColor: palette.divider,
              },
              '&:hover:not(.Mui-disabled, .Mui-error):before': {
                borderBottomColor: borderStrong,
                borderBottomWidth: 1,
              },
              '&:after': {
                borderBottomColor: isDark ? palette.primary.light : palette.primary.main,
              },
            },
          },
        },
      },
      MuiBackdrop: {
        styleOverrides: {
          root: {
            backgroundColor: isDark ? 'rgba(6, 9, 15, 0.72)' : 'rgba(15, 23, 42, 0.36)',
            backdropFilter: 'blur(8px)',
            WebkitBackdropFilter: 'blur(8px)',
          },
          invisible: {
            backgroundColor: 'transparent',
            backdropFilter: 'none',
            WebkitBackdropFilter: 'none',
          },
        },
      },
      MuiDialog: {
        styleOverrides: {
          paper: {
            backgroundImage: 'none',
            backgroundColor: palette.background.paper,
            border: `1px solid ${borderStrong}`,
            borderRadius: 16,
            boxShadow: isDark
              ? '0 28px 64px -20px rgba(0, 0, 0, 0.78)'
              : '0 24px 56px -18px rgba(15, 23, 42, 0.18)',
          },
        },
      },
      MuiTooltip: {
        styleOverrides: {
          tooltip: {
            fontFamily: bodyFont,
            fontSize: '0.76rem',
            fontWeight: 500,
            padding: '6px 10px',
            borderRadius: 8,
            backgroundColor: isDark ? '#1E2738' : '#0F172A',
            color: '#F1F5FB',
            border: `1px solid ${isDark ? 'rgba(216, 226, 245, 0.14)' : 'transparent'}`,
          },
        },
      },
    },
  });
}
