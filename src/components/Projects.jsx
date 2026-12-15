import { useState } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Container from '@mui/material/Container';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import Divider from '@mui/material/Divider';
import Grid from '@mui/material/Grid';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { alpha, useTheme } from '@mui/material/styles';
import { ArrowUpRight, CheckCircle2, ExternalLink, X } from 'lucide-react';
import { GitHubIcon } from './BrandIcons';
import { useAppSettings } from '../context/AppSettingsContext';
import { useInView } from '../hooks/useInView';
import { PROJECTS_CONTENT } from '../data/portfolioData';
import SectionHeader from './SectionHeader';

/**
 * Editorial Studio Showcase Rows (Apple / Linear inspired):
 * Replaces repetitive boxed cards with spacious hairline rows, bold indexing,
 * scannable Case Study previews, and a clean detail modal.
 */
export default function Projects() {
  const theme = useTheme();
  const { lang, t } = useAppSettings();
  const [sectionRef, isVisible] = useInView({ threshold: 0.08, once: true });
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);

  const visibleProjects =
    activeFilter === 'all'
      ? PROJECTS_CONTENT.items
      : PROJECTS_CONTENT.items.filter((project) => project.category === activeFilter);

  const { labels } = PROJECTS_CONTENT;

  return (
    <Box
      id="projects"
      component="section"
      ref={sectionRef}
      className={`reveal-section ${isVisible ? 'is-visible' : ''}`}
      sx={{
        py: { xs: 9, md: 13 },
        borderTop: `1px solid ${theme.palette.divider}`,
      }}
    >
      <Container maxWidth="lg">
        <Stack
          direction={{ xs: 'column', md: 'row' }}
          justifyContent="space-between"
          alignItems={{ md: 'flex-end' }}
          spacing={3}
          sx={{ mb: { xs: 5, md: 6 } }}
        >
          <Box sx={{ '& > div': { mb: 0 } }}>
            <SectionHeader
              index={PROJECTS_CONTENT.sectionIndex}
              title={t(PROJECTS_CONTENT.title)}
              subtitle={t(PROJECTS_CONTENT.subtitle)}
            />
          </Box>

          {/* Minimal Segmented Filter Pills */}
          <Stack
            direction="row"
            spacing={0.75}
            flexWrap="wrap"
            useFlexGap
            role="group"
            aria-label="Filter projects by category"
            sx={{
              p: 0.5,
              borderRadius: 999,
              border: `1px solid ${theme.palette.divider}`,
              backgroundColor: alpha(theme.palette.text.primary, 0.02),
              alignSelf: { xs: 'flex-start', md: 'flex-end' },
            }}
          >
            {PROJECTS_CONTENT.filters.map((filter) => {
              const isActive = activeFilter === filter.id;
              return (
                <Button
                  key={filter.id}
                  size="small"
                  onClick={() => setActiveFilter(filter.id)}
                  aria-pressed={isActive}
                  sx={{
                    minHeight: 34,
                    px: 2,
                    fontSize: '0.82rem',
                    fontWeight: isActive ? 600 : 500,
                    color: isActive ? '#FFFFFF' : 'text.secondary',
                    backgroundColor: isActive ? 'primary.main' : 'transparent',
                    '&:hover': {
                      backgroundColor: isActive
                        ? 'primary.dark'
                        : alpha(theme.palette.text.primary, 0.05),
                      color: isActive ? '#FFFFFF' : 'text.primary',
                    },
                  }}
                >
                  {t(filter.label)}
                </Button>
              );
            })}
          </Stack>
        </Stack>

        {/* Open Editorial Project Rows */}
        <Box>
          <Divider />
          {visibleProjects.map((project, idx) => {
            const highlights = project.highlights[lang] || project.highlights.en;
            const numLabel = String(idx + 1).padStart(2, '0');

            return (
              <Box key={project.id}>
                <Box
                  sx={{
                    py: { xs: 4, md: 5.5 },
                    px: { xs: 0, sm: 2 },
                    transition: 'background-color 240ms ease',
                    '&:hover': {
                      backgroundColor: alpha(theme.palette.primary.main, 0.03),
                    },
                    '&:hover .project-title': {
                      color: theme.palette.mode === 'dark' ? 'primary.light' : 'primary.main',
                    },
                  }}
                >
                  <Grid container spacing={{ xs: 3, md: 5 }} alignItems="flex-start">
                    {/* Left: Index, Metadata, Title & Tech Stack */}
                    <Grid size={{ xs: 12, md: 5 }}>
                      <Stack spacing={1.75}>
                        <Stack direction="row" spacing={1.5} alignItems="center">
                          <Typography variant="caption" color="primary.light" fontWeight={600}>
                            {numLabel}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            / {project.year} · {t(project.role)}
                          </Typography>
                        </Stack>

                        <Typography
                          variant="h4"
                          component="h3"
                          className="project-title"
                          sx={{
                            fontSize: { xs: '1.45rem', sm: '1.7rem' },
                            fontWeight: 600,
                            color: 'text.primary',
                            transition: 'color 200ms ease',
                            cursor: 'pointer',
                          }}
                          onClick={() => setSelectedProject(project)}
                        >
                          {t(project.title)}
                        </Typography>

                        <Typography variant="body2" color="text.secondary" sx={{ maxWidth: '42ch' }}>
                          {t(project.tagline)}
                        </Typography>

                        {/* Clean inline tech spec string */}
                        <Typography
                          variant="caption"
                          sx={{
                            color: 'text.secondary',
                            pt: 0.5,
                            lineHeight: 1.7,
                          }}
                        >
                          {project.techStack.join('  ·  ')}
                        </Typography>
                      </Stack>
                    </Grid>

                    {/* Right: Problem, Key Technical Highlight & Actions */}
                    <Grid size={{ xs: 12, md: 7 }}>
                      <Stack spacing={2.5} sx={{ height: '100%', justifyContent: 'space-between' }}>
                        <Grid container spacing={2.5}>
                          <Grid size={{ xs: 12, sm: 6 }}>
                            <Typography
                              variant="caption"
                              sx={{
                                color: 'primary.light',
                                fontWeight: 600,
                                display: 'block',
                                mb: 0.75,
                                textTransform: 'uppercase',
                                letterSpacing: '0.08em',
                              }}
                            >
                              {t(labels.problem)}
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                              {t(project.problem)}
                            </Typography>
                          </Grid>

                          <Grid size={{ xs: 12, sm: 6 }}>
                            <Typography
                              variant="caption"
                              sx={{
                                color: 'primary.light',
                                fontWeight: 600,
                                display: 'block',
                                mb: 0.75,
                                textTransform: 'uppercase',
                                letterSpacing: '0.08em',
                              }}
                            >
                              {t(labels.highlights)}
                            </Typography>
                            {highlights[0] && (
                              <Typography variant="body2" color="text.secondary">
                                {highlights[0]}
                              </Typography>
                            )}
                          </Grid>
                        </Grid>

                        {/* Editorial Action Bar */}
                        <Stack direction="row" spacing={1.25} flexWrap="wrap" useFlexGap alignItems="center">
                          <Button
                            size="small"
                            variant="outlined"
                            onClick={() => setSelectedProject(project)}
                            className="editorial-trigger"
                            endIcon={<ArrowUpRight size={15} className="editorial-arrow" aria-hidden="true" />}
                            sx={{ minHeight: 38, px: 2.25 }}
                          >
                            {t(labels.viewDetails)}
                          </Button>

                          {project.demoUrl && (
                            <Button
                              component="a"
                              href={project.demoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              size="small"
                              variant="contained"
                              className="editorial-trigger"
                              endIcon={<ArrowUpRight size={15} className="editorial-arrow" aria-hidden="true" />}
                              sx={{ minHeight: 38, px: 2.25 }}
                            >
                              {t(labels.liveDemo)}
                            </Button>
                          )}

                          {project.githubUrl && (
                            <Button
                              component="a"
                              href={project.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              size="small"
                              variant="text"
                              startIcon={<GitHubIcon size={15} />}
                              sx={{ minHeight: 38, px: 1.75 }}
                            >
                              {t(labels.sourceCode)}
                            </Button>
                          )}
                        </Stack>
                      </Stack>
                    </Grid>
                  </Grid>
                </Box>
                <Divider />
              </Box>
            );
          })}
        </Box>

        {/* Full Case Study Dialog */}
        <Dialog
          open={Boolean(selectedProject)}
          onClose={() => setSelectedProject(null)}
          maxWidth="sm"
          fullWidth
          aria-labelledby="case-study-dialog-title"
        >
          {selectedProject && (
            <>
              <DialogTitle
                id="case-study-dialog-title"
                sx={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  justifyContent: 'space-between',
                  gap: 2,
                  pt: 3,
                  px: 3.5,
                  pb: 2,
                }}
              >
                <Box>
                  <Typography variant="caption" color="primary.light" sx={{ display: 'block', mb: 0.75 }}>
                    {selectedProject.year} · {t(selectedProject.role)}
                  </Typography>
                  <Typography variant="h5" component="span" fontWeight={700}>
                    {t(selectedProject.title)}
                  </Typography>
                </Box>
                <IconButton
                  onClick={() => setSelectedProject(null)}
                  aria-label={t(labels.close)}
                  sx={{ mt: -0.5, mr: -0.5 }}
                >
                  <X size={18} aria-hidden="true" />
                </IconButton>
              </DialogTitle>

              <DialogContent dividers sx={{ px: 3.5, py: 3 }}>
                <Stack spacing={3}>
                  <Typography variant="body1" color="text.primary">
                    {t(selectedProject.tagline)}
                  </Typography>

                  <Box>
                    <Typography variant="overline" color="primary.light" sx={{ display: 'block', mb: 0.75 }}>
                      {t(labels.problem)}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {t(selectedProject.problem)}
                    </Typography>
                  </Box>

                  <Box>
                    <Typography variant="overline" color="primary.light" sx={{ display: 'block', mb: 1 }}>
                      {t(labels.highlights)}
                    </Typography>
                    <Stack spacing={1.5}>
                      {(selectedProject.highlights[lang] || selectedProject.highlights.en).map(
                        (point, idx) => (
                          <Stack key={idx} direction="row" spacing={1.25} alignItems="flex-start">
                            <Box sx={{ color: 'primary.light', mt: '3px', flexShrink: 0 }}>
                              <CheckCircle2 size={15} aria-hidden="true" />
                            </Box>
                            <Typography variant="body2" color="text.secondary">
                              {point}
                            </Typography>
                          </Stack>
                        ),
                      )}
                    </Stack>
                  </Box>

                  <Box>
                    <Typography variant="overline" color="primary.light" sx={{ display: 'block', mb: 1 }}>
                      Tech Stack
                    </Typography>
                    <Stack direction="row" flexWrap="wrap" gap={0.85}>
                      {selectedProject.techStack.map((tech) => (
                        <Chip key={tech} size="small" label={tech} variant="outlined" />
                      ))}
                    </Stack>
                  </Box>
                </Stack>
              </DialogContent>

              <DialogActions sx={{ px: 3.5, py: 2.25, justifyContent: 'space-between' }}>
                <Button onClick={() => setSelectedProject(null)} variant="text">
                  {t(labels.close)}
                </Button>
                <Stack direction="row" spacing={1.25}>
                  {selectedProject.githubUrl && (
                    <Button
                      component="a"
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="outlined"
                      startIcon={<GitHubIcon size={15} />}
                    >
                      {t(labels.sourceCode)}
                    </Button>
                  )}
                  {selectedProject.demoUrl && (
                    <Button
                      component="a"
                      href={selectedProject.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="contained"
                      endIcon={<ExternalLink size={15} aria-hidden="true" />}
                    >
                      {t(labels.liveDemo)}
                    </Button>
                  )}
                </Stack>
              </DialogActions>
            </>
          )}
        </Dialog>
      </Container>
    </Box>
  );
}
