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
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react';
import { useAppSettings } from '../context/AppSettingsContext';
import { HERO_CONTENT, PROFILE, UI_LABELS } from '../data/portfolioData';

const NAV_ITEMS = [
  { id: 'about', labelKey: 'about' },
  { id: 'skills', labelKey: 'skills' },
  { id: 'projects', labelKey: 'projects' },
  { id: 'experience', labelKey: 'experience' },
  { id: 'contact', labelKey: 'contact' },
];

export default function Navbar({ onDownloadCv }) {
  const theme = useTheme();
  const { mode, lang, toggleTheme, toggleLang, t } = useAppSettings();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);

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

  return (
    <>
      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          backdropFilter: scrolled ? 'blur(16px) saturate(160%)' : 'none',
          backgroundColor: scrolled
            ? alpha(theme.palette.background.default, isDark ? 0.78 : 0.84)
            : 'transparent',
          borderBottom: `1px solid ${scrolled ? theme.palette.divider : 'transparent'}`,
          transition: 'background-color 240ms ease, border-color 240ms ease, backdrop-filter 240ms ease',
        }}
      >
        <Container maxWidth="lg">
          <Toolbar disableGutters sx={{ minHeight: { xs: 62, md: 68 }, justifyContent: 'space-between' }}>
            {/* Minimal Editorial Wordmark */}
            <Box
              component="a"
              href="#top"
              sx={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 1,
                textDecoration: 'none',
                color: 'text.primary',
                py: 0.5,
                '&:focus-visible': {
                  outline: `2px solid ${theme.palette.primary.light}`,
                  outlineOffset: 4,
                  borderRadius: 1,
                },
              }}
            >
              <Typography
                variant="subtitle1"
                sx={{
                  fontFamily: '"Space Grotesk", sans-serif',
                  fontWeight: 700,
                  letterSpacing: '-0.03em',
                  fontSize: '1.08rem',
                }}
              >
                {t(PROFILE.fullName)}
                <Box component="span" sx={{ color: 'primary.main' }}>
                  .
                </Box>
              </Typography>
            </Box>

            {/* Centered Quiet Navigation Links */}
            <Stack
              component="nav"
              aria-label="Primary navigation"
              direction="row"
              spacing={0.5}
              sx={{ display: { xs: 'none', md: 'flex' } }}
            >
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <Box
                    key={item.id}
                    component="a"
                    href={`#${item.id}`}
                    sx={{
                      position: 'relative',
                      px: 1.75,
                      py: 1,
                      fontSize: '0.88rem',
                      fontWeight: isActive ? 600 : 500,
                      textDecoration: 'none',
                      color: isActive ? 'text.primary' : 'text.secondary',
                      transition: 'color 180ms ease',
                      '&:hover': {
                        color: 'text.primary',
                      },
                      '&::after': {
                        content: '""',
                        position: 'absolute',
                        left: 14,
                        right: 14,
                        bottom: 4,
                        height: 1.5,
                        borderRadius: 1,
                        backgroundColor: 'primary.main',
                        transform: isActive ? 'scaleX(1)' : 'scaleX(0)',
                        transformOrigin: 'center',
                        transition: 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)',
                      },
                      '&:focus-visible': {
                        outline: `2px solid ${theme.palette.primary.light}`,
                        outlineOffset: 2,
                        borderRadius: 2,
                      },
                    }}
                  >
                    {t(UI_LABELS.nav[item.labelKey])}
                  </Box>
                );
              })}
            </Stack>

            {/* Right Minimal Controls */}
            <Stack direction="row" alignItems="center" spacing={0.75}>
              {/* Language Switcher Pill */}
              <Tooltip title={t(UI_LABELS.langToggle.label)}>
                <Button
                  size="small"
                  variant="text"
                  onClick={toggleLang}
                  aria-label={t(UI_LABELS.langToggle.label)}
                  sx={{
                    minHeight: 34,
                    minWidth: 42,
                    px: 1.25,
                    fontFamily: '"JetBrains Mono", monospace',
                    fontSize: '0.76rem',
                    fontWeight: 600,
                    color: 'text.secondary',
                    border: `1px solid ${theme.palette.divider}`,
                    '&:hover': { color: 'text.primary', borderColor: alpha(theme.palette.primary.main, 0.5) },
                  }}
                >
                  {lang.toUpperCase()}
                </Button>
              </Tooltip>

              {/* Theme Switcher */}
              <Tooltip
                title={isDark ? t(UI_LABELS.themeToggle.toLight) : t(UI_LABELS.themeToggle.toDark)}
              >
                <IconButton
                  onClick={toggleTheme}
                  aria-label={
                    isDark ? t(UI_LABELS.themeToggle.toLight) : t(UI_LABELS.themeToggle.toDark)
                  }
                  sx={{
                    minWidth: 36,
                    minHeight: 36,
                    color: 'text.secondary',
                    border: `1px solid ${theme.palette.divider}`,
                    '&:hover': { color: 'text.primary', borderColor: alpha(theme.palette.primary.main, 0.5) },
                  }}
                >
                  {isDark ? <Sun size={16} aria-hidden="true" /> : <Moon size={16} aria-hidden="true" />}
                </IconButton>
              </Tooltip>

              {/* Subtle Editorial Resume Pill */}
              <Button
                variant="outlined"
                size="small"
                onClick={onDownloadCv}
                className="editorial-trigger"
                endIcon={<ArrowUpRight size={15} className="editorial-arrow" aria-hidden="true" />}
                sx={{
                  display: { xs: 'none', lg: 'inline-flex' },
                  minHeight: 36,
                  px: 2,
                  ml: 0.5,
                  fontSize: '0.84rem',
                }}
              >
                CV
              </Button>

              {/* Mobile Menu Trigger */}
              <IconButton
                onClick={() => setDrawerOpen(true)}
                aria-label="Open navigation menu"
                sx={{
                  display: { xs: 'inline-flex', md: 'none' },
                  color: 'text.primary',
                  border: `1px solid ${theme.palette.divider}`,
                  minWidth: 38,
                  minHeight: 38,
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
        PaperProps={{
          sx: {
            width: 280,
            backgroundImage: 'none',
            backgroundColor: 'background.default',
            borderLeft: `1px solid ${theme.palette.divider}`,
            p: 2.5,
          },
        }}
      >
        <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 2 }}>
          <Typography variant="subtitle1" fontWeight={700}>
            {t(PROFILE.fullName)}
            <Box component="span" sx={{ color: 'primary.main' }}>
              .
            </Box>
          </Typography>
          <IconButton onClick={() => setDrawerOpen(false)} aria-label="Close navigation menu">
            <X size={18} aria-hidden="true" />
          </IconButton>
        </Stack>

        <Divider sx={{ mb: 2 }} />

        <List disablePadding>
          {NAV_ITEMS.map((item) => (
            <ListItem key={item.id} disablePadding sx={{ mb: 0.5 }}>
              <ListItemButton
                component="a"
                href={`#${item.id}`}
                onClick={() => setDrawerOpen(false)}
                selected={activeSection === item.id}
                sx={{ borderRadius: 2 }}
              >
                <ListItemText
                  primary={t(UI_LABELS.nav[item.labelKey])}
                  primaryTypographyProps={{
                    fontWeight: activeSection === item.id ? 600 : 500,
                    color: activeSection === item.id ? 'primary.light' : 'text.primary',
                  }}
                />
              </ListItemButton>
            </ListItem>
          ))}
        </List>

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
      </Drawer>
    </>
  );
}
