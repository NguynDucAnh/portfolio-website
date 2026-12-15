import { useState } from 'react';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Snackbar from '@mui/material/Snackbar';
import { AppSettingsProvider, useAppSettings } from './context/AppSettingsContext';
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

  const handleNotify = (message, severity = 'info') => {
    setToast({ open: true, message, severity });
  };

  const handleDownloadCv = () => {
    if (SITE_CONFIG.hasCvFile && SITE_CONFIG.cvUrl) {
      window.open(SITE_CONFIG.cvUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    handleNotify(t(HERO_CONTENT.cvComingSoonToast), 'info');
  };

  return (
    <Box sx={{ minHeight: '100dvh', display: 'flex', flexDirection: 'column' }}>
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
  );
}

export default function App() {
  return (
    <AppSettingsProvider>
      <PortfolioShell />
    </AppSettingsProvider>
  );
}
