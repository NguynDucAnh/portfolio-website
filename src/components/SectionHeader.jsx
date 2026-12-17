import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { motion as Motion } from 'framer-motion';
import { SplitTextReveal } from './fx';

const HEADER_EASE = [0.16, 1, 0.3, 1];

/**
 * Architectural Editorial Section Header:
 * Pure typographic hierarchy via Bricolage Grotesque H2 + crisp body1 subtitle.
 * Intentionally free of eyebrow kicker pills, status dots, and neon accent rules.
 */
export default function SectionHeader({ title, subtitle }) {
  return (
    <Motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.52, ease: HEADER_EASE }}
    >
      <Stack spacing={1.5} sx={{ mb: { xs: 4.5, md: 6.5 }, maxWidth: 720 }}>
        <Typography
          variant="h2"
          component="h2"
          sx={{
            fontSize: { xs: '2rem', sm: '2.45rem', md: '2.85rem' },
            color: 'text.primary',
            textWrap: 'balance',
          }}
        >
          <SplitTextReveal key={title} text={title} delay={40} stagger={28} />
        </Typography>

        {subtitle && (
          <Motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.48, delay: 0.1, ease: HEADER_EASE }}
          >
            <Typography
              variant="body1"
              sx={{
                color: 'text.secondary',
                maxWidth: '58ch',
                fontSize: { xs: '1rem', md: '1.06rem' },
              }}
            >
              {subtitle}
            </Typography>
          </Motion.div>
        )}
      </Stack>
    </Motion.div>
  );
}
