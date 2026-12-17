import { useCallback, useState } from 'react';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Snackbar from '@mui/material/Snackbar';
import { MotionConfig } from 'framer-motion';
import { AppSettingsProvider, useAppSettings } from './context/AppSettingsContext';
import { PortfolioInteractionProvider } from './context/PortfolioInteractionContext';
import { AmbientMeshBg, ScrollProgressBar } from './components/fx';
import CommandPalette from './components/CommandPalette';
import ProjectDrawer from './components/ProjectDrawer';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { HERO_CONTENT, SITE_CONFIG, UI_LABELS } from './data/portfolioData';

function PortfolioShell() {
  const { t } = useAppSettings();
  const [toast, setToast] = useState({ open: false, message: '', severity: 'info' });

  const handleNotify = useCallback((message, severity = 'info') => {
    setToast({ open: true, message, severity });
  }, []);

  const handleDownloadCv = useCallback(() => {
    if (SITE_CONFIG.hasCvFile && SITE_CONFIG.cvUrl) {
      window.open(SITE_CONFIG.cvUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    handleNotify(t(HERO_CONTENT.cvComingSoonToast), 'info');
  }, [handleNotify, t]);

  return (
    <>
      {/* Quiet architectural horizon wash & spring-driven 2px scroll hairline */}
      <AmbientMeshBg />
      <ScrollProgressBar />

      <Box
        sx={{
          position: 'relative',
          zIndex: 1,
          minHeight: '100dvh',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* Keyboard Accessibility Skip Link */}
        <a href="#main-content" className="skip-to-content">
          {t(UI_LABELS.skipToContent)}
        </a>

        <Navbar onDownloadCv={handleDownloadCv} />

        <Box component="main" id="main-content" sx={{ flexGrow: 1 }}>
          <Hero onDownloadCv={handleDownloadCv} />
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Contact onNotify={handleNotify} />
        </Box>

        <Footer />

        {/* Global Interactive Overlays: ⌘K Command Palette & Slide-Over Case Study Drawer */}
        <CommandPalette onDownloadCv={handleDownloadCv} onNotify={handleNotify} />
        <ProjectDrawer />

        <Snackbar
          open={toast.open}
          autoHideDuration={4000}
          onClose={() => setToast((prev) => ({ ...prev, open: false }))}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
        >
          <Alert
            onClose={() => setToast((prev) => ({ ...prev, open: false }))}
            severity={toast.severity}
            variant="filled"
            sx={{ width: '100%', borderRadius: 2.5 }}
          >
            {toast.message}
          </Alert>
        </Snackbar>
      </Box>
    </>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <AppSettingsProvider>
        <PortfolioInteractionProvider>
          <PortfolioShell />
        </PortfolioInteractionProvider>
      </AppSettingsProvider>
    </MotionConfig>
  );
}
