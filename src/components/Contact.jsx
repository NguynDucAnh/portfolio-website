import { useState } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Divider from '@mui/material/Divider';
import Grid from '@mui/material/Grid';
import IconButton from '@mui/material/IconButton';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import { useTheme } from '@mui/material/styles';
import { ArrowRight, ArrowUpRight, Check, Copy } from 'lucide-react';
import { useAppSettings } from '../context/AppSettingsContext';
import { useInView } from '../hooks/useInView';
import { CONTACT_CONTENT, PROFILE, SITE_CONFIG } from '../data/portfolioData';
import SectionHeader from './SectionHeader';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Open Editorial Contact Section:
 * Large direct email & minimalist social ledger on the left; clean hairline-underlined form on the right.
 */
export default function Contact({ onNotify }) {
  const theme = useTheme();
  const { t } = useAppSettings();
  const [sectionRef, isVisible] = useInView({ threshold: 0.1, once: true });

  const [values, setValues] = useState({ name: '', email: '', message: '' });
  const [touched, setTouched] = useState({ name: false, email: false, message: false });
  const [submitting, setSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);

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
      setTimeout(() => setCopied(false), 2400);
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

  return (
    <Box
      id="contact"
      component="section"
      ref={sectionRef}
      className={`reveal-section ${isVisible ? 'is-visible' : ''}`}
      sx={{
        py: { xs: 9, md: 13 },
        borderTop: `1px solid ${theme.palette.divider}`,
      }}
    >
      <Container maxWidth="lg">
        <SectionHeader
          index={CONTACT_CONTENT.sectionIndex}
          title={t(CONTACT_CONTENT.title)}
          subtitle={t(CONTACT_CONTENT.subtitle)}
        />

        <Grid container spacing={{ xs: 6, md: 8 }} alignItems="flex-start">
          {/* Left: Direct Typographic Channels */}
          <Grid size={{ xs: 12, md: 5 }}>
            <Stack spacing={4}>
              <Typography variant="body1" color="text.secondary">
                {t(CONTACT_CONTENT.directDescription)}
              </Typography>

              {/* Prominent Direct Email Row */}
              <Box>
                <Typography variant="caption" color="primary.light" sx={{ display: 'block', mb: 0.75 }}>
                  EMAIL
                </Typography>
                <Stack direction="row" alignItems="center" spacing={1}>
                  <Link
                    href={`mailto:${PROFILE.email}`}
                    underline="hover"
                    color="text.primary"
                    sx={{
                      fontFamily: '"Space Grotesk", sans-serif',
                      fontSize: { xs: '1.08rem', sm: '1.22rem' },
                      fontWeight: 600,
                      overflowWrap: 'anywhere',
                    }}
                  >
                    {PROFILE.email}
                  </Link>
                  <Tooltip title={t(CONTACT_CONTENT.copyEmail)}>
                    <IconButton
                      size="small"
                      onClick={handleCopyEmail}
                      aria-label={t(CONTACT_CONTENT.copyEmail)}
                      sx={{
                        color: copied ? 'success.main' : 'text.secondary',
                        '&:hover': { color: 'primary.light' },
                      }}
                    >
                      {copied ? (
                        <Check size={16} aria-hidden="true" />
                      ) : (
                        <Copy size={16} aria-hidden="true" />
                      )}
                    </IconButton>
                  </Tooltip>
                </Stack>
              </Box>

              {/* Hairline Social Directory */}
              <Box>
                <Divider />
                {PROFILE.socials
                  .filter((s) => s.id !== 'email')
                  .map((social) => (
                    <Box key={social.id}>
                      <Link
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        underline="none"
                        className="editorial-trigger"
                        sx={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          py: 2,
                          color: 'text.primary',
                          transition: 'color 180ms ease',
                          '&:hover': { color: 'primary.light' },
                        }}
                      >
                        <Box>
                          <Typography variant="subtitle2" fontWeight={600}>
                            {social.label}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            {social.handle}
                          </Typography>
                        </Box>
                        <ArrowUpRight size={17} className="editorial-arrow" aria-hidden="true" />
                      </Link>
                      <Divider />
                    </Box>
                  ))}
              </Box>

              <Typography variant="caption" color="text.secondary">
                {t(PROFILE.location)}
              </Typography>
            </Stack>
          </Grid>

          {/* Right: Clean Hairline Form (no outer box) */}
          <Grid size={{ xs: 12, md: 7 }}>
            <Box component="form" noValidate onSubmit={handleSubmit}>
              <Stack spacing={3.5}>
                <Grid container spacing={3}>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <TextField
                      id="contact-name"
                      name="name"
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
                  minRows={4}
                  slotProps={{ inputLabel: { shrink: true } }}
                />

                <Stack
                  direction={{ xs: 'column', sm: 'row' }}
                  alignItems={{ sm: 'center' }}
                  justifyContent="space-between"
                  spacing={2}
                  sx={{ pt: 1 }}
                >
                  <Typography variant="caption" color="text.secondary" sx={{ maxWidth: '44ch' }}>
                    {t(CONTACT_CONTENT.form.helperMailto)}
                  </Typography>

                  <Button
                    type="submit"
                    variant="contained"
                    size="large"
                    disabled={submitting}
                    className="editorial-trigger-right"
                    endIcon={<ArrowRight size={17} className="editorial-arrow" aria-hidden="true" />}
                    sx={{ flexShrink: 0, px: 3.25 }}
                  >
                    {submitting
                      ? t(CONTACT_CONTENT.form.sending)
                      : t(CONTACT_CONTENT.form.submit)}
                  </Button>
                </Stack>
              </Stack>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
