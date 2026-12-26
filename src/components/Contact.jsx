import { useEffect, useRef, useState } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import IconButton from '@mui/material/IconButton';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import { alpha, useTheme } from '@mui/material/styles';
import { AnimatePresence, motion as Motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Check, Copy, MapPin } from 'lucide-react';
import { GitHubIcon } from './BrandIcons';
import { useAppSettings } from '../context/AppSettingsContext';
import { CONTACT_CONTENT, PROFILE, SITE_CONFIG } from '../data/portfolioData';
import SectionHeader from './SectionHeader';
import { Magnetic, SurfaceCard } from './fx';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const SOCIAL_ICON_MAP = {
  github: GitHubIcon,
};

const SECTION_SPRING = {
  type: 'spring',
  stiffness: 260,
  damping: 26,
  mass: 0.9,
};

/**
 * Clean Two-Column Contact Section:
 * Direct channels card with spring copy-email morph on the left;
 * outlined MUI form with onBlur validation on the right.
 */
export default function Contact({ onNotify }) {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const { t } = useAppSettings();

  const [values, setValues] = useState({ name: '', email: '', message: '' });
  const [touched, setTouched] = useState({ name: false, email: false, message: false });
  const [submitting, setSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);
  const copiedTimerRef = useRef(0);

  useEffect(() => {
    return () => {
      if (copiedTimerRef.current) {
        window.clearTimeout(copiedTimerRef.current);
      }
    };
  }, []);

  const accentColor = isDark ? 'primary.light' : 'primary.main';
  const subtleSurface = isDark ? '#171E2C' : '#EEF2F8';

  const validateField = (field, val) => {
    const trimmed = val.trim();
    if (field === 'name') {
      return trimmed ? '' : t(CONTACT_CONTENT.form.errors.nameRequired);
    }
    if (field === 'email') {
      if (!trimmed) return t(CONTACT_CONTENT.form.errors.emailRequired);
      return EMAIL_PATTERN.test(trimmed) ? '' : t(CONTACT_CONTENT.form.errors.emailInvalid);
    }
    if (field === 'message') {
      return trimmed.length >= 10 ? '' : t(CONTACT_CONTENT.form.errors.messageRequired);
    }
    return '';
  };

  const errors = {
    name: touched.name ? validateField('name', values.name) : '',
    email: touched.email ? validateField('email', values.email) : '',
    message: touched.message ? validateField('message', values.message) : '',
  };

  const handleChange = (field) => (event) => {
    setValues((prev) => ({ ...prev, [field]: event.target.value }));
  };

  const handleBlur = (field) => () => {
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      onNotify(t(CONTACT_CONTENT.copiedToast), 'success');
      if (copiedTimerRef.current) window.clearTimeout(copiedTimerRef.current);
      copiedTimerRef.current = window.setTimeout(() => {
        copiedTimerRef.current = 0;
        setCopied(false);
      }, 2400);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setTouched({ name: true, email: true, message: true });

    const nameErr = validateField('name', values.name);
    const emailErr = validateField('email', values.email);
    const msgErr = validateField('message', values.message);

    if (nameErr || emailErr || msgErr) {
      return;
    }

    setSubmitting(true);
    try {
      if (SITE_CONFIG.formspreeEndpoint) {
        const res = await fetch(SITE_CONFIG.formspreeEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            name: values.name.trim(),
            email: values.email.trim(),
            message: values.message.trim(),
          }),
        });
        if (!res.ok) throw new Error('Request failed');
        setValues({ name: '', email: '', message: '' });
        setTouched({ name: false, email: false, message: false });
        onNotify(t(CONTACT_CONTENT.form.successToast), 'success');
      } else {
        const subject = encodeURIComponent(`[Portfolio Contact] from ${values.name.trim()}`);
        const body = encodeURIComponent(
          `Name: ${values.name.trim()}\nEmail: ${values.email.trim()}\n\n${values.message.trim()}`,
        );
        window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
        onNotify(t(CONTACT_CONTENT.form.successToast), 'success');
      }
    } catch {
      onNotify(t(CONTACT_CONTENT.form.errorToast), 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const externalSocials = PROFILE.socials.filter((social) => social.id !== 'email');

  return (
    <Box
      id="contact"
      component="section"
      sx={{
        py: { xs: 7, md: 13 },
        borderTop: `1px solid ${theme.palette.divider}`,
      }}
    >
      <Container maxWidth="lg">
        <SectionHeader
          index={CONTACT_CONTENT.sectionIndex}
          title={t(CONTACT_CONTENT.title)}
          subtitle={t(CONTACT_CONTENT.subtitle)}
        />

        <Grid container spacing={{ xs: 5, md: 6 }} sx={{ alignItems: 'flex-start' }}>
          {/* Left: Direct Channels Card */}
          <Grid size={{ xs: 12, md: 5 }}>
            <Motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={SECTION_SPRING}
            >
              <SurfaceCard
                interactive={false}
                sx={{
                  borderRadius: '12px',
                  p: { xs: 2.75, sm: 3.5 },
                }}
              >
                <Stack spacing={3}>
                  <Box>
                    <Typography
                      variant="overline"
                      sx={{ color: accentColor, display: 'block', mb: 0.75, fontSize: '0.75rem' }}
                    >
                      {t(CONTACT_CONTENT.directTitle)}
                    </Typography>
                    <Typography variant="body2" color="textSecondary">
                      {t(CONTACT_CONTENT.directDescription)}
                    </Typography>
                  </Box>

                  {/* Direct Email with 1-Click Tactile Spring Copy Morph */}
                  <Box
                    sx={{
                      p: 2,
                      borderRadius: '10px',
                      border: `1px solid ${
                        copied ? theme.palette.success.main : theme.palette.divider
                      }`,
                      backgroundColor: copied
                        ? alpha(theme.palette.success.main, isDark ? 0.1 : 0.06)
                        : subtleSurface,
                      transition: 'border-color 180ms ease, background-color 180ms ease',
                    }}
                  >
                    <Stack
                      direction="row"
                      sx={{ alignItems: 'center', justifyContent: 'space-between', mb: 0.75 }}
                    >
                      <Typography variant="caption" sx={{ color: accentColor, fontWeight: 500 }}>
                        EMAIL
                      </Typography>
                      <Typography
                        variant="caption"
                        role="status"
                        aria-live="polite"
                        sx={{
                          color: 'success.main',
                          fontSize: '0.75rem',
                          fontWeight: 500,
                          minHeight: '1.1em',
                        }}
                      >
                        {copied ? t(CONTACT_CONTENT.copiedToast) : ''}
                      </Typography>
                    </Stack>

                    <Stack
                      direction="row"
                      spacing={1.25}
                      sx={{ alignItems: 'center', justifyContent: 'space-between' }}
                    >
                      <Link
                        href={`mailto:${PROFILE.email}`}
                        underline="hover"
                        color="textPrimary"
                        sx={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          minHeight: { xs: 44, md: 0 },
                          fontSize: { xs: '0.88rem', sm: '0.94rem' },
                          fontWeight: 600,
                          overflowWrap: 'anywhere',
                        }}
                      >
                        {PROFILE.email}
                      </Link>

                      <Tooltip title={t(CONTACT_CONTENT.copyEmail)}>
                        <Motion.div
                          whileHover={{ scale: 1.06 }}
                          whileTap={{ scale: 0.9 }}
                          transition={{ type: 'spring', stiffness: 480, damping: 24 }}
                          style={{ flexShrink: 0 }}
                        >
                          <IconButton
                            size="small"
                            onClick={handleCopyEmail}
                            aria-label={t(CONTACT_CONTENT.copyEmail)}
                            sx={{
                              width: { xs: 44, md: 40 },
                              height: { xs: 44, md: 40 },
                              color: copied ? 'success.main' : 'text.secondary',
                              border: `1px solid ${
                                copied ? theme.palette.success.main : theme.palette.divider
                              }`,
                              backgroundColor: theme.palette.background.paper,
                              '&:hover': {
                                color: copied ? 'success.main' : accentColor,
                                borderColor: copied
                                  ? theme.palette.success.main
                                  : isDark
                                    ? alpha(theme.palette.primary.light, 0.55)
                                    : alpha(theme.palette.primary.main, 0.5),
                              },
                            }}
                          >
                            <AnimatePresence mode="wait" initial={false}>
                              {copied ? (
                                <Motion.span
                                  key="check"
                                  initial={{ scale: 0.5, rotate: -25, opacity: 0 }}
                                  animate={{ scale: 1, rotate: 0, opacity: 1 }}
                                  exit={{ scale: 0.5, rotate: 20, opacity: 0 }}
                                  transition={{ type: 'spring', stiffness: 520, damping: 24 }}
                                  style={{ display: 'grid', placeItems: 'center' }}
                                >
                                  <Check size={15} aria-hidden="true" />
                                </Motion.span>
                              ) : (
                                <Motion.span
                                  key="copy"
                                  initial={{ scale: 0.65, opacity: 0 }}
                                  animate={{ scale: 1, opacity: 1 }}
                                  exit={{ scale: 0.65, opacity: 0 }}
                                  transition={{ duration: 0.14 }}
                                  style={{ display: 'grid', placeItems: 'center' }}
                                >
                                  <Copy size={15} aria-hidden="true" />
                                </Motion.span>
                              )}
                            </AnimatePresence>
                          </IconButton>
                        </Motion.div>
                      </Tooltip>
                    </Stack>
                  </Box>

                  {/* Verified Social Channels */}
                  {externalSocials.length > 0 && (
                    <Box>
                      {externalSocials.map((social, idx) => {
                        const BrandIcon = SOCIAL_ICON_MAP[social.id];
                        const isLast = idx === externalSocials.length - 1;
                        return (
                          <Link
                            key={social.id}
                            href={social.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            underline="none"
                            className="editorial-trigger"
                            sx={{
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'space-between',
                              py: 1.75,
                              borderTop: `1px solid ${theme.palette.divider}`,
                              borderBottom: isLast ? `1px solid ${theme.palette.divider}` : 'none',
                              color: 'text.primary',
                              transition: 'color 180ms ease',
                              '&:hover': {
                                color: accentColor,
                              },
                            }}
                          >
                            <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center' }}>
                              {BrandIcon && (
                                <Box
                                  aria-hidden="true"
                                  sx={{
                                    width: 34,
                                    height: 34,
                                    borderRadius: '8px',
                                    display: 'grid',
                                    placeItems: 'center',
                                    border: `1px solid ${theme.palette.divider}`,
                                    backgroundColor: subtleSurface,
                                  }}
                                >
                                  <BrandIcon size={16} />
                                </Box>
                              )}
                              <Box>
                                <Typography variant="subtitle2">{social.label}</Typography>
                                <Typography variant="caption" color="textSecondary">
                                  {social.handle}
                                </Typography>
                              </Box>
                            </Stack>
                            <ArrowUpRight size={16} className="editorial-arrow" aria-hidden="true" />
                          </Link>
                        );
                      })}
                    </Box>
                  )}

                  {/* Location & Availability */}
                  <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                    <Box
                      sx={{
                        color: 'text.secondary',
                        display: 'grid',
                        placeItems: 'center',
                        flexShrink: 0,
                      }}
                    >
                      <MapPin size={14} aria-hidden="true" />
                    </Box>
                    <Typography variant="caption" color="textSecondary">
                      {t(PROFILE.location)} · {t(PROFILE.availability)}
                    </Typography>
                  </Stack>
                </Stack>
              </SurfaceCard>
            </Motion.div>
          </Grid>

          {/* Right: Clean MUI Outlined Contact Form */}
          <Grid size={{ xs: 12, md: 7 }}>
            <Motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ ...SECTION_SPRING, delay: 0.08 }}
            >
              <Box component="form" noValidate onSubmit={handleSubmit}>
                <Stack spacing={2.5}>
                  <Grid container spacing={2.5}>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <TextField
                        id="contact-name"
                        name="name"
                        variant="outlined"
                        label={t(CONTACT_CONTENT.form.nameLabel)}
                        placeholder={t(CONTACT_CONTENT.form.namePlaceholder)}
                        value={values.name}
                        onChange={handleChange('name')}
                        onBlur={handleBlur('name')}
                        error={Boolean(errors.name)}
                        helperText={errors.name || ' '}
                        required
                        fullWidth
                        autoComplete="name"
                        slotProps={{ inputLabel: { shrink: true } }}
                      />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <TextField
                        id="contact-email"
                        name="email"
                        type="email"
                        variant="outlined"
                        label={t(CONTACT_CONTENT.form.emailLabel)}
                        placeholder={t(CONTACT_CONTENT.form.emailPlaceholder)}
                        value={values.email}
                        onChange={handleChange('email')}
                        onBlur={handleBlur('email')}
                        error={Boolean(errors.email)}
                        helperText={errors.email || ' '}
                        required
                        fullWidth
                        autoComplete="email"
                        slotProps={{ inputLabel: { shrink: true } }}
                      />
                    </Grid>
                  </Grid>

                  <TextField
                    id="contact-message"
                    name="message"
                    variant="outlined"
                    label={t(CONTACT_CONTENT.form.messageLabel)}
                    placeholder={t(CONTACT_CONTENT.form.messagePlaceholder)}
                    value={values.message}
                    onChange={handleChange('message')}
                    onBlur={handleBlur('message')}
                    error={Boolean(errors.message)}
                    helperText={errors.message || ' '}
                    required
                    fullWidth
                    multiline
                    minRows={5}
                    slotProps={{ inputLabel: { shrink: true } }}
                  />

                  <Stack
                    direction={{ xs: 'column', sm: 'row' }}
                    spacing={2}
                    sx={{
                      alignItems: { sm: 'center' },
                      justifyContent: 'space-between',
                      pt: 0.5,
                    }}
                  >
                    <Typography variant="caption" color="textSecondary" sx={{ maxWidth: '46ch' }}>
                      {SITE_CONFIG.formspreeEndpoint ? '' : t(CONTACT_CONTENT.form.helperMailto)}
                    </Typography>

                    <Magnetic sx={{ alignSelf: { xs: 'flex-start', sm: 'auto' }, flexShrink: 0 }}>
                      <Button
                        type="submit"
                        variant="contained"
                        size="large"
                        disabled={submitting}
                        className="editorial-trigger-right"
                        endIcon={
                          <ArrowRight size={17} className="editorial-arrow" aria-hidden="true" />
                        }
                        sx={{ flexShrink: 0, px: 3.25 }}
                      >
                        {submitting
                          ? t(CONTACT_CONTENT.form.sending)
                          : t(CONTACT_CONTENT.form.submit)}
                      </Button>
                    </Magnetic>
                  </Stack>
                </Stack>
              </Box>
            </Motion.div>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
