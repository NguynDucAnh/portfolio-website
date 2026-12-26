import { useEffect, useState } from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Divider from '@mui/material/Divider';
import Drawer from '@mui/material/Drawer';
import IconButton from '@mui/material/IconButton';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import Stack from '@mui/material/Stack';
import Toolbar from '@mui/material/Toolbar';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import { alpha, useTheme } from '@mui/material/styles';
import { LayoutGroup, motion as Motion } from 'framer-motion';
import { ArrowUpRight, Menu, Moon, Search, Sun, X } from 'lucide-react';
import { useAppSettings } from '../context/AppSettingsContext';
import { usePortfolioInteraction } from '../context/PortfolioInteractionContext';
import { HERO_CONTENT, PROFILE, UI_LABELS } from '../data/portfolioData';
import { SHORTCUT_LABEL } from '../utils/shortcutLabel';
import { Magnetic } from './fx';

const NAV_ITEMS = [
  { id: 'projects', labelKey: 'projects' },
  { id: 'skills', labelKey: 'skills' },
  { id: 'experience', labelKey: 'experience' },
  { id: 'about', labelKey: 'about' },
  { id: 'contact', labelKey: 'contact' },
];

const LANG_OPTIONS = [
  { code: 'en', label: 'EN' },
  { code: 'vi', label: 'VI' },
];

const SPRING_PILL = {
  type: 'spring',
  stiffness: 440,
  damping: 34,
};

export default function Navbar({ onDownloadCv }) {
  const theme = useTheme();
  const { mode, lang, toggleTheme, setLang, t } = useAppSettings();
  const { openCommandPalette } = usePortfolioInteraction();

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const scrollPos = window.scrollY + 160;
      let current = '';
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= scrollPos) {
          current = item.id;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isDark = mode === 'dark';
  const accentColor = isDark ? theme.palette.primary.light : theme.palette.primary.main;
  const subtleSurface = isDark ? '#171E2C' : '#EEF2F8';
  const borderStrong = isDark ? 'rgba(216, 226, 245, 0.17)' : 'rgba(15, 23, 42, 0.16)';

  const commandTooltip =
    lang === 'en'
      ? `Command Palette (${SHORTCUT_LABEL})`
      : `Bảng lệnh & tìm kiếm nhanh (${SHORTCUT_LABEL})`;

  return (
    <>
      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          top: 0,
          backgroundImage: 'none',
          backgroundColor: scrolled
            ? isDark
              ? 'rgba(11, 14, 20, 0.84)'
              : 'rgba(247, 248, 251, 0.86)'
            : 'transparent',
          backdropFilter: scrolled ? 'blur(14px)' : 'none',
          WebkitBackdropFilter: scrolled ? 'blur(14px)' : 'none',
          borderBottom: `1px solid ${scrolled ? theme.palette.divider : 'transparent'}`,
          transition:
            'background-color 220ms cubic-bezier(0.16, 1, 0.3, 1), border-color 220ms ease',
          '@media (prefers-reduced-motion: reduce)': {
            transition: 'none',
          },
        }}
      >
        <Container maxWidth="lg">
          <Toolbar
            disableGutters
            sx={{
              minHeight: 68,
              height: 68,
              justifyContent: 'space-between',
              gap: { xs: 1, sm: 2 },
            }}
          >
            {/* Editorial Wordmark */}
            <Box
              component="a"
              href="#top"
              sx={{
                display: 'inline-flex',
                alignItems: 'center',
                textDecoration: 'none',
                color: 'text.primary',
                minHeight: 44,
                flexShrink: 0,
                borderRadius: 1,
                '&:focus-visible': {
                  outline: `2px solid ${accentColor}`,
                  outlineOffset: 4,
                },
              }}
            >
              <Typography
                component="span"
                sx={{
                  fontFamily:
                    '"Bricolage Grotesque", "Be Vietnam Pro", -apple-system, BlinkMacSystemFont, sans-serif',
                  fontWeight: 700,
                  letterSpacing: '-0.028em',
                  fontSize: '1.08rem',
                  lineHeight: 1.2,
                  color: 'text.primary',
                }}
              >
                {t(PROFILE.fullName)}
                <Box component="span" sx={{ color: accentColor }}>
                  .
                </Box>
              </Typography>
            </Box>

            {/* Desktop Navigation with Framer Motion layoutId Spring Indicator */}
            <LayoutGroup id="navbar-sections">
              <Box
                component="nav"
                aria-label="Primary navigation"
                sx={{
                  position: 'relative',
                  display: { xs: 'none', md: 'flex' },
                  alignItems: 'center',
                  height: '100%',
                  gap: 0.5,
                }}
              >
                {NAV_ITEMS.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <Box
                      key={item.id}
                      component="a"
                      href={`#${item.id}`}
                      aria-current={isActive ? 'location' : undefined}
                      sx={{
                        position: 'relative',
                        display: 'inline-flex',
                        alignItems: 'center',
                        height: '100%',
                        px: 1.5,
                        fontSize: '0.88rem',
                        fontWeight: isActive ? 600 : 500,
                        textDecoration: 'none',
                        whiteSpace: 'nowrap',
                        color: isActive ? 'text.primary' : 'text.secondary',
                        transition: 'color 180ms ease',
                        '&:hover': {
                          color: 'text.primary',
                        },
                        '&:focus-visible': {
                          outline: `2px solid ${accentColor}`,
                          outlineOffset: -4,
                          borderRadius: 1,
                        },
                      }}
                    >
                      {t(UI_LABELS.nav[item.labelKey])}
                      {isActive ? (
                        <Motion.span
                          layoutId="navbar-active-indicator"
                          aria-hidden="true"
                          transition={SPRING_PILL}
                          style={{
                            position: 'absolute',
                            bottom: 0,
                            left: 12,
                            right: 12,
                            height: 2,
                            borderRadius: '2px 2px 0 0',
                            backgroundColor: accentColor,
                            pointerEvents: 'none',
                          }}
                        />
                      ) : null}
                    </Box>
                  );
                })}
              </Box>
            </LayoutGroup>

            {/* Right Controls: ⌘K Trigger, EN / VI Sliding Pill, Theme Switch, Quiet CV CTA */}
            <Stack direction="row" spacing={1} sx={{ alignItems: 'center', flexShrink: 0 }}>
              {/* Sleek Compact Command Palette Trigger */}
              <Tooltip title={commandTooltip}>
                <Box
                  component="button"
                  type="button"
                  onClick={openCommandPalette}
                  aria-label={commandTooltip}
                  sx={{
                    display: { xs: 'none', sm: 'inline-flex' },
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 0.85,
                    height: { xs: 44, md: 36 },
                    px: 1.2,
                    borderRadius: '10px',
                    border: `1px solid ${theme.palette.divider}`,
                    backgroundColor: subtleSurface,
                    color: 'text.secondary',
                    cursor: 'pointer',
                    fontFamily: 'inherit',
                    transition:
                      'border-color 180ms ease, color 180ms ease, background-color 180ms ease',
                    '&:hover': {
                      color: 'text.primary',
                      borderColor: borderStrong,
                      backgroundColor: isDark
                        ? alpha(theme.palette.primary.main, 0.1)
                        : alpha(theme.palette.primary.main, 0.06),
                    },
                    '&:focus-visible': {
                      outline: `2px solid ${accentColor}`,
                      outlineOffset: 2,
                    },
                  }}
                >
                  <Search size={14} aria-hidden="true" />
                  <Box
                    component="kbd"
                    sx={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      fontFamily: '"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace',
                      fontSize: '0.75rem',
                      fontWeight: 500,
                      letterSpacing: '0.02em',
                      color: 'inherit',
                    }}
                  >
                    {SHORTCUT_LABEL}
                  </Box>
                </Box>
              </Tooltip>

              {/* EN / VI Segmented Control with layoutId Sliding Pill */}
              <LayoutGroup id="navbar-lang">
                <Box
                  role="group"
                  aria-label={t(UI_LABELS.langToggle.label)}
                  sx={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    p: { xs: 0, md: '3px' },
                    borderRadius: '10px',
                    border: `1px solid ${theme.palette.divider}`,
                    backgroundColor: subtleSurface,
                  }}
                >
                  {LANG_OPTIONS.map((option) => {
                    const selected = lang === option.code;
                    return (
                      <Box
                        key={option.code}
                        component="button"
                        type="button"
                        onClick={() => setLang(option.code)}
                        aria-pressed={selected}
                        aria-label={
                          option.code === 'en'
                            ? 'Switch language to English'
                            : 'Chuyển sang Tiếng Việt'
                        }
                        sx={{
                          position: 'relative',
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          minWidth: { xs: 44, md: 32 },
                          height: { xs: 44, md: 28 },
                          px: 0.9,
                          border: 'none',
                          borderRadius: '7px',
                          cursor: 'pointer',
                          fontFamily: '"JetBrains Mono", ui-monospace, SFMono-Regular, monospace',
                          fontSize: '0.75rem',
                          fontWeight: selected ? 600 : 500,
                          letterSpacing: '0.03em',
                          color: selected ? 'text.primary' : 'text.secondary',
                          backgroundColor: 'transparent',
                          transition: 'color 160ms ease',
                          '&:hover': {
                            color: 'text.primary',
                          },
                          '&:focus-visible': {
                            outline: `2px solid ${accentColor}`,
                            outlineOffset: 2,
                          },
                        }}
                      >
                        {selected ? (
                          <Motion.span
                            layoutId="navbar-lang-pill"
                            aria-hidden="true"
                            transition={SPRING_PILL}
                            style={{
                              position: 'absolute',
                              inset: 0,
                              borderRadius: 7,
                              backgroundColor: theme.palette.background.paper,
                              boxShadow: `inset 0 0 0 1px ${theme.palette.divider}`,
                              pointerEvents: 'none',
                            }}
                          />
                        ) : null}
                        <Box component="span" sx={{ position: 'relative', zIndex: 1 }}>
                          {option.label}
                        </Box>
                      </Box>
                    );
                  })}
                </Box>
              </LayoutGroup>

              {/* Theme Toggle Icon Button */}
              <Tooltip
                title={isDark ? t(UI_LABELS.themeToggle.toLight) : t(UI_LABELS.themeToggle.toDark)}
              >
                <IconButton
                  onClick={toggleTheme}
                  aria-label={
                    isDark ? t(UI_LABELS.themeToggle.toLight) : t(UI_LABELS.themeToggle.toDark)
                  }
                  sx={{
                    display: { xs: 'none', sm: 'inline-flex' },
                    width: { xs: 44, md: 36 },
                    height: { xs: 44, md: 36 },
                    minWidth: 36,
                    minHeight: 36,
                    color: 'text.secondary',
                    border: `1px solid ${theme.palette.divider}`,
                    backgroundColor: 'transparent',
                    '&:hover': {
                      color: 'text.primary',
                      borderColor: borderStrong,
                      backgroundColor: subtleSurface,
                    },
                  }}
                >
                  <Box
                    component="span"
                    sx={{
                      position: 'relative',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: 16,
                      height: 16,
                    }}
                  >
                    <Box
                      component="span"
                      sx={{
                        position: 'absolute',
                        display: 'inline-flex',
                        transition:
                          'transform 240ms cubic-bezier(0.16, 1, 0.3, 1), opacity 180ms ease',
                        transform: isDark ? 'rotate(0deg) scale(1)' : 'rotate(-75deg) scale(0.5)',
                        opacity: isDark ? 1 : 0,
                        '@media (prefers-reduced-motion: reduce)': { transition: 'none' },
                      }}
                    >
                      <Sun size={16} aria-hidden="true" />
                    </Box>
                    <Box
                      component="span"
                      sx={{
                        position: 'absolute',
                        display: 'inline-flex',
                        transition:
                          'transform 240ms cubic-bezier(0.16, 1, 0.3, 1), opacity 180ms ease',
                        transform: isDark ? 'rotate(75deg) scale(0.5)' : 'rotate(0deg) scale(1)',
                        opacity: isDark ? 0 : 1,
                        '@media (prefers-reduced-motion: reduce)': { transition: 'none' },
                      }}
                    >
                      <Moon size={16} aria-hidden="true" />
                    </Box>
                  </Box>
                </IconButton>
              </Tooltip>

              {/* Quiet Editorial CV CTA */}
              {onDownloadCv && (
                <Box sx={{ display: { xs: 'none', lg: 'inline-flex' } }}>
                  <Magnetic strength={0.14}>
                    <Button
                      variant="outlined"
                      size="small"
                      onClick={onDownloadCv}
                      className="editorial-trigger"
                      endIcon={<ArrowUpRight size={14} className="editorial-arrow" aria-hidden="true" />}
                      sx={{
                        minHeight: 36,
                        px: 1.75,
                        fontSize: '0.84rem',
                        color: 'text.primary',
                        borderColor: theme.palette.divider,
                        '&:hover': {
                          borderColor: borderStrong,
                          backgroundColor: subtleSurface,
                        },
                      }}
                    >
                      CV
                    </Button>
                  </Magnetic>
                </Box>
              )}

              {/* Mobile Menu Trigger */}
              <IconButton
                onClick={() => setDrawerOpen(true)}
                aria-label="Open navigation menu"
                sx={{
                  display: { xs: 'inline-flex', md: 'none' },
                  color: 'text.primary',
                  border: `1px solid ${theme.palette.divider}`,
                  width: 44,
                  height: 44,
                }}
              >
                <Menu size={18} aria-hidden="true" />
              </IconButton>
            </Stack>
          </Toolbar>
        </Container>
      </AppBar>

      {/* Clean Mobile Drawer */}
      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        slotProps={{
          paper: {
            sx: {
              width: 280,
              backgroundImage: 'none',
              backgroundColor: theme.palette.background.paper,
              borderLeft: `1px solid ${theme.palette.divider}`,
              p: 2.5,
            },
          },
        }}
      >
        <Stack direction="row" sx={{ alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
          <Typography
            component="span"
            sx={{
              fontFamily:
                '"Bricolage Grotesque", "Be Vietnam Pro", -apple-system, BlinkMacSystemFont, sans-serif',
              fontWeight: 700,
              fontSize: '1.05rem',
              letterSpacing: '-0.025em',
              color: 'text.primary',
            }}
          >
            {t(PROFILE.fullName)}
            <Box component="span" sx={{ color: accentColor }}>
              .
            </Box>
          </Typography>
          <IconButton onClick={() => setDrawerOpen(false)} aria-label="Close navigation menu">
            <X size={18} aria-hidden="true" />
          </IconButton>
        </Stack>

        <Button
          fullWidth
          variant="outlined"
          size="small"
          startIcon={<Search size={15} aria-hidden="true" />}
          onClick={() => {
            setDrawerOpen(false);
            openCommandPalette();
          }}
          sx={{
            justifyContent: 'space-between',
            mb: 1,
            px: 1.5,
            color: 'text.secondary',
            borderColor: theme.palette.divider,
            backgroundColor: subtleSurface,
          }}
        >
          <Box component="span" sx={{ flex: 1, textAlign: 'left', fontSize: '0.84rem' }}>
            {lang === 'en' ? 'Quick Search...' : 'Tìm kiếm nhanh...'}
          </Box>
        </Button>

        <Button
          fullWidth
          variant="outlined"
          size="small"
          startIcon={
            isDark ? <Sun size={15} aria-hidden="true" /> : <Moon size={15} aria-hidden="true" />
          }
          onClick={toggleTheme}
          sx={{
            display: { sm: 'none' },
            justifyContent: 'flex-start',
            mb: 2,
            px: 1.5,
            color: 'text.secondary',
            borderColor: theme.palette.divider,
          }}
        >
          {isDark ? t(UI_LABELS.themeToggle.toLight) : t(UI_LABELS.themeToggle.toDark)}
        </Button>

        <Divider sx={{ mb: 2 }} />

        <List disablePadding>
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <ListItem key={item.id} disablePadding sx={{ mb: 0.5 }}>
                <ListItemButton
                  component="a"
                  href={`#${item.id}`}
                  onClick={() => setDrawerOpen(false)}
                  selected={isActive}
                  sx={{
                    borderRadius: '10px',
                    px: 1.75,
                    '&.Mui-selected': {
                      backgroundColor: alpha(theme.palette.primary.main, isDark ? 0.14 : 0.08),
                    },
                    '&.Mui-selected:hover': {
                      backgroundColor: alpha(theme.palette.primary.main, isDark ? 0.18 : 0.12),
                    },
                  }}
                >
                  <ListItemText
                    primary={t(UI_LABELS.nav[item.labelKey])}
                    slotProps={{
                      primary: {
                        sx: {
                          fontWeight: isActive ? 600 : 500,
                          color: isActive ? accentColor : 'text.primary',
                        },
                      },
                    }}
                  />
                </ListItemButton>
              </ListItem>
            );
          })}
        </List>

        {onDownloadCv && (
          <>
            <Divider sx={{ my: 2.5 }} />

            <Button
              fullWidth
              variant="contained"
              endIcon={<ArrowUpRight size={16} aria-hidden="true" />}
              onClick={() => {
                setDrawerOpen(false);
                onDownloadCv();
              }}
            >
              {t(HERO_CONTENT.ctaCv)}
            </Button>
          </>
        )}
      </Drawer>
    </>
  );
}
