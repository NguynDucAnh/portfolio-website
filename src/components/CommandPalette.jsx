import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Box from '@mui/material/Box';
import Dialog from '@mui/material/Dialog';
import Divider from '@mui/material/Divider';
import InputBase from '@mui/material/InputBase';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { alpha, useTheme } from '@mui/material/styles';
import { LayoutGroup, motion as Motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Compass,
  Copy,
  Download,
  ExternalLink,
  FolderKanban,
  Hash,
  Languages,
  Moon,
  Search,
  Sparkles,
  Sun,
  X,
} from 'lucide-react';
import { GitHubIcon } from './BrandIcons';
import { useAppSettings } from '../context/AppSettingsContext';
import { usePortfolioInteraction } from '../context/PortfolioInteractionContext';
import {
  CONTACT_CONTENT,
  HERO_CONTENT,
  PROFILE,
  PROJECTS_CONTENT,
  UI_LABELS,
} from '../data/portfolioData';

const SECTION_ITEMS = [
  { id: 'projects', index: '01', labelKey: 'projects' },
  { id: 'skills', index: '02', labelKey: 'skills' },
  { id: 'experience', index: '03', labelKey: 'experience' },
  { id: 'about', index: '04', labelKey: 'about' },
  { id: 'contact', index: '05', labelKey: 'contact' },
];

const TOP_SKILLS = [
  'TypeScript',
  'React 19',
  'Next.js 16',
  'Material-UI',
  'Ant Design 6',
  'TanStack Query',
  'SignalR',
  'NestJS',
  'Three.js',
  'Redux Toolkit',
  'Playwright',
  'PostgreSQL',
  'MongoDB',
  'Verovio & WaveSurfer.js',
  'Vite',
];

const PALETTE_COPY = {
  placeholder: {
    en: 'Search projects, skills, sections, or quick actions...',
    vi: 'Tìm dự án, kỹ năng, mục hoặc thao tác nhanh...',
  },
  dialogLabel: {
    en: 'Command palette',
    vi: 'Bảng lệnh nhanh',
  },
  categories: {
    projects: { en: 'Projects', vi: 'Dự án' },
    actions: { en: 'Quick Actions', vi: 'Thao tác nhanh' },
    sections: { en: 'Sections', vi: 'Điều hướng mục' },
    skills: { en: 'Filter by Skill', vi: 'Lọc theo Kỹ năng' },
  },
  badges: {
    caseStudy: { en: 'Case Study', vi: 'Chi tiết' },
    jump: { en: 'Jump', vi: 'Đi tới' },
    filter: { en: 'Filter', vi: 'Lọc' },
  },
  actions: {
    switchLang: {
      en: 'Switch Language to Vietnamese (VI)',
      vi: 'Chuyển ngôn ngữ sang Tiếng Anh (EN)',
    },
    switchLangSub: {
      en: 'Toggle EN / VI across the entire portfolio',
      vi: 'Chuyển đổi song ngữ Anh / Việt toàn trang',
    },
    toggleThemeSub: {
      en: 'Switch Cobalt Studio dark & light appearance',
      vi: 'Chuyển giao diện tối & sáng Cobalt Studio',
    },
    copyEmailSub: {
      en: 'Copy direct contact address to clipboard',
      vi: 'Sao chép địa chỉ email liên hệ trực tiếp',
    },
    downloadCvSub: {
      en: 'Open or check latest Frontend Developer CV',
      vi: 'Mở hoặc kiểm tra bản CV Frontend Developer mới nhất',
    },
    harmoniaDemo: {
      en: 'Open Harmonia Live Demo',
      vi: 'Mở Demo Trực tuyến Harmonia',
    },
    harmoniaDemoSub: {
      en: 'harmonia-web-ten.vercel.app · Capstone Web Client',
      vi: 'harmonia-web-ten.vercel.app · Ứng dụng Đồ án Tốt nghiệp',
    },
    openGithub: {
      en: 'Open GitHub Profile',
      vi: 'Mở Hồ sơ GitHub',
    },
    openGithubSub: {
      en: 'github.com/NguynDucAnh · 270+ merged PRs',
      vi: 'github.com/NguynDucAnh · 270+ PR đã gộp',
    },
  },
  emptyTitle: {
    en: 'No matching commands found',
    vi: 'Không tìm thấy kết quả phù hợp',
  },
  emptyHint: {
    en: 'Try searching "Harmonia", "Next.js", "TypeScript", or "theme".',
    vi: 'Thử tìm "Harmonia", "Next.js", "TypeScript" hoặc "theme".',
  },
  clearSearch: {
    en: 'Clear search',
    vi: 'Xóa từ khóa',
  },
  footer: {
    navigate: { en: 'navigate', vi: 'di chuyển' },
    select: { en: 'select', vi: 'chọn' },
    close: { en: 'close', vi: 'đóng' },
    results: { en: 'results', vi: 'kết quả' },
  },
};

function countMatchingProjects(skill) {
  const token = skill.toLowerCase();
  return PROJECTS_CONTENT.items.filter((project) =>
    project.techStack.some(
      (tech) => tech.toLowerCase().includes(token) || token.includes(tech.toLowerCase()),
    ),
  ).length;
}

function KeyCap({ children, active = false }) {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const accentColor = isDark ? theme.palette.primary.light : theme.palette.primary.main;

  return (
    <Box
      component="kbd"
      sx={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        minWidth: 20,
        height: 20,
        px: 0.65,
        borderRadius: '5px',
        fontFamily: '"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace',
        fontSize: '0.75rem',
        fontWeight: 500,
        lineHeight: 1,
        color: active ? accentColor : 'text.secondary',
        backgroundColor: active
          ? alpha(theme.palette.primary.main, isDark ? 0.16 : 0.1)
          : isDark
            ? 'rgba(255, 255, 255, 0.05)'
            : 'rgba(15, 23, 42, 0.05)',
        border: `1px solid ${
          active ? alpha(accentColor, 0.35) : theme.palette.divider
        }`,
      }}
    >
      {children}
    </Box>
  );
}

export default function CommandPalette({ onDownloadCv, onNotify }) {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const accentColor = isDark ? theme.palette.primary.light : theme.palette.primary.main;
  const borderStrong = isDark ? 'rgba(216, 226, 245, 0.17)' : 'rgba(15, 23, 42, 0.16)';

  const { mode, lang, toggleTheme, toggleLang, t } = useAppSettings();
  const {
    commandOpen,
    closeCommandPalette,
    openProjectDrawer,
    selectSkillAndScroll,
    activeSkill,
  } = usePortfolioInteraction();

  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);

  const inputRef = useRef(null);
  const itemRefs = useRef({});
  const scrollTimerRef = useRef(0);

  useEffect(() => {
    return () => {
      if (scrollTimerRef.current) window.clearTimeout(scrollTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!commandOpen) return undefined;
    setQuery('');
    setActiveIndex(0);
    const rafId = window.requestAnimationFrame(() => {
      inputRef.current?.focus();
    });
    return () => window.cancelAnimationFrame(rafId);
  }, [commandOpen]);

  const scrollToSection = useCallback(
    (sectionId) => {
      closeCommandPalette();
      if (scrollTimerRef.current) window.clearTimeout(scrollTimerRef.current);
      scrollTimerRef.current = window.setTimeout(() => {
        scrollTimerRef.current = 0;
        const el = document.getElementById(sectionId);
        if (!el) return;
        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
      }, 90);
    },
    [closeCommandPalette],
  );

  const handleCopyEmail = useCallback(async () => {
    closeCommandPalette();
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(PROFILE.email);
      } else {
        const temp = document.createElement('textarea');
        temp.value = PROFILE.email;
        temp.setAttribute('readonly', '');
        temp.style.position = 'absolute';
        temp.style.left = '-9999px';
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
      }
      onNotify?.(t(CONTACT_CONTENT.copiedToast), 'success');
    } catch {
      onNotify?.(PROFILE.email, 'info');
    }
  }, [closeCommandPalette, onNotify, t]);

  const harmoniaProject = useMemo(
    () => PROJECTS_CONTENT.items.find((item) => item.id === 'harmonia-web'),
    [],
  );

  const githubSocial = useMemo(
    () => PROFILE.socials.find((social) => social.id === 'github'),
    [],
  );

  const allGroups = useMemo(() => {
    const projectEntries = PROJECTS_CONTENT.items.map((project) => ({
      id: `project-${project.id}`,
      group: 'projects',
      title: t(project.title),
      subtitle: `${project.repoFullName} · ${t(project.stats)}`,
      badge: t(PALETTE_COPY.badges.caseStudy),
      accent: project.accent,
      icon: FolderKanban,
      keywords: [
        project.title.en,
        project.title.vi,
        project.repoFullName,
        project.tagline.en,
        project.tagline.vi,
        project.category,
        project.year,
        ...project.techStack,
      ]
        .join(' ')
        .toLowerCase(),
      onSelect: () => openProjectDrawer(project.id),
    }));

    const actionEntries = [
      {
        id: 'action-toggle-lang',
        group: 'actions',
        title: t(PALETTE_COPY.actions.switchLang),
        subtitle: t(PALETTE_COPY.actions.switchLangSub),
        badge: lang === 'en' ? 'EN → VI' : 'VI → EN',
        icon: Languages,
        keywords: 'language lang switch english vietnamese en vi ngon ngu tieng viet tieng anh',
        onSelect: () => {
          toggleLang();
          closeCommandPalette();
        },
      },
      {
        id: 'action-toggle-theme',
        group: 'actions',
        title:
          mode === 'dark' ? t(UI_LABELS.themeToggle.toLight) : t(UI_LABELS.themeToggle.toDark),
        subtitle: t(PALETTE_COPY.actions.toggleThemeSub),
        badge: mode === 'dark' ? 'Light' : 'Dark',
        icon: mode === 'dark' ? Sun : Moon,
        keywords: 'theme dark light mode appearance giao dien sang toi',
        onSelect: () => {
          toggleTheme();
          closeCommandPalette();
        },
      },
      {
        id: 'action-copy-email',
        group: 'actions',
        title: `${t(CONTACT_CONTENT.copyEmail)} — ${PROFILE.email}`,
        subtitle: t(PALETTE_COPY.actions.copyEmailSub),
        badge: 'Copy',
        icon: Copy,
        keywords: `copy email mail contact gmail ${PROFILE.email} sao chep lien he`,
        onSelect: handleCopyEmail,
      },
      onDownloadCv && {
        id: 'action-download-cv',
        group: 'actions',
        title: t(HERO_CONTENT.ctaCv),
        subtitle: t(PALETTE_COPY.actions.downloadCvSub),
        badge: 'PDF',
        icon: Download,
        keywords: 'download cv resume pdf curriculum vitae tai cv ho so',
        onSelect: () => {
          closeCommandPalette();
          onDownloadCv();
        },
      },
      {
        id: 'action-harmonia-demo',
        group: 'actions',
        title: t(PALETTE_COPY.actions.harmoniaDemo),
        subtitle: t(PALETTE_COPY.actions.harmoniaDemoSub),
        badge: 'Live ↗',
        icon: ExternalLink,
        external: true,
        keywords: 'harmonia live demo vercel preview web app capstone choir',
        onSelect: () => {
          closeCommandPalette();
          const url = harmoniaProject?.demoUrl || 'https://harmonia-web-ten.vercel.app';
          window.open(url, '_blank', 'noopener,noreferrer');
        },
      },
      {
        id: 'action-open-github',
        group: 'actions',
        title: t(PALETTE_COPY.actions.openGithub),
        subtitle: t(PALETTE_COPY.actions.openGithubSub),
        badge: 'GitHub ↗',
        icon: GitHubIcon,
        external: true,
        keywords: 'github profile repos source code nguynducanh open',
        onSelect: () => {
          closeCommandPalette();
          const url = githubSocial?.url || 'https://github.com/NguynDucAnh';
          window.open(url, '_blank', 'noopener,noreferrer');
        },
      },
    ].filter(Boolean);

    const sectionEntries = SECTION_ITEMS.map((section) => ({
      id: `section-${section.id}`,
      group: 'sections',
      title: `${section.index} · ${t(UI_LABELS.nav[section.labelKey])}`,
      subtitle: `#${section.id}`,
      badge: t(PALETTE_COPY.badges.jump),
      icon: Compass,
      keywords: `${section.id} ${section.index} ${UI_LABELS.nav[section.labelKey].en} ${UI_LABELS.nav[section.labelKey].vi} section scroll`.toLowerCase(),
      onSelect: () => scrollToSection(section.id),
    }));

    const skillEntries = TOP_SKILLS.map((skill) => {
      const matchCount = countMatchingProjects(skill);
      const isSelected = activeSkill?.toLowerCase() === skill.toLowerCase();
      return {
        id: `skill-${skill.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
        group: 'skills',
        title: skill,
        subtitle:
          lang === 'en'
            ? `${matchCount} matching ${matchCount === 1 ? 'project' : 'projects'}${isSelected ? ' · Active filter' : ''}`
            : `${matchCount} dự án liên quan${isSelected ? ' · Đang lọc' : ''}`,
        badge: isSelected ? (lang === 'en' ? 'Clear' : 'Bỏ lọc') : t(PALETTE_COPY.badges.filter),
        icon: isSelected ? Sparkles : Hash,
        isActiveSkill: isSelected,
        keywords: `skill tech stack filter ${skill}`.toLowerCase(),
        onSelect: () => {
          closeCommandPalette();
          selectSkillAndScroll(skill);
        },
      };
    });

    return [
      { key: 'projects', label: t(PALETTE_COPY.categories.projects), items: projectEntries },
      { key: 'actions', label: t(PALETTE_COPY.categories.actions), items: actionEntries },
      { key: 'sections', label: t(PALETTE_COPY.categories.sections), items: sectionEntries },
      { key: 'skills', label: t(PALETTE_COPY.categories.skills), items: skillEntries },
    ];
  }, [
    activeSkill,
    closeCommandPalette,
    githubSocial?.url,
    handleCopyEmail,
    harmoniaProject?.demoUrl,
    lang,
    mode,
    onDownloadCv,
    openProjectDrawer,
    scrollToSection,
    selectSkillAndScroll,
    t,
    toggleLang,
    toggleTheme,
  ]);

  const filteredGroups = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return allGroups;
    const tokens = trimmed.split(/\s+/).filter(Boolean);

    return allGroups
      .map((group) => ({
        ...group,
        items: group.items.filter((item) => {
          const haystack = `${item.title} ${item.subtitle} ${item.keywords}`.toLowerCase();
          return tokens.every((tok) => haystack.includes(tok));
        }),
      }))
      .filter((group) => group.items.length > 0);
  }, [allGroups, query]);

  const flatItems = useMemo(
    () => filteredGroups.flatMap((group) => group.items),
    [filteredGroups],
  );

  const safeActiveIndex = flatItems.length > 0 ? Math.min(activeIndex, flatItems.length - 1) : -1;
  const activeItem = safeActiveIndex >= 0 ? flatItems[safeActiveIndex] : null;

  useEffect(() => {
    if (!activeItem) return;
    const node = itemRefs.current[activeItem.id];
    if (node) {
      node.scrollIntoView({ block: 'nearest' });
    }
  }, [activeItem]);

  const handleKeyDown = (event) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      closeCommandPalette();
      return;
    }

    if (flatItems.length === 0) return;

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex((prev) => (prev + 1) % flatItems.length);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex((prev) => (prev - 1 + flatItems.length) % flatItems.length);
    } else if (event.key === 'Home') {
      event.preventDefault();
      setActiveIndex(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      setActiveIndex(flatItems.length - 1);
    } else if (event.key === 'Enter' && activeItem) {
      event.preventDefault();
      activeItem.onSelect();
    }
  };

  let runningIndex = 0;

  return (
    <Dialog
      open={commandOpen}
      onClose={closeCommandPalette}
      fullWidth
      maxWidth="sm"
      aria-label={t(PALETTE_COPY.dialogLabel)}
      onKeyDown={handleKeyDown}
      sx={{
        zIndex: (muiTheme) => muiTheme.zIndex.modal + 20,
        '& .MuiDialog-container': {
          alignItems: 'flex-start',
          pt: { xs: '6vh', sm: '11vh' },
        },
      }}
      slotProps={{
        backdrop: {
          sx: {
            backgroundColor: isDark ? 'rgba(6, 9, 15, 0.72)' : 'rgba(15, 23, 42, 0.36)',
            backdropFilter: 'blur(18px)',
            WebkitBackdropFilter: 'blur(18px)',
          },
        },
        paper: {
          sx: {
            m: { xs: 1.5, sm: 3 },
            width: '100%',
            maxWidth: 620,
            overflow: 'hidden',
            borderRadius: '16px',
            backgroundImage: 'none',
            backgroundColor: isDark ? 'rgba(14, 19, 29, 0.94)' : 'rgba(255, 255, 255, 0.96)',
            backdropFilter: 'blur(18px)',
            WebkitBackdropFilter: 'blur(18px)',
            border: `1px solid ${borderStrong}`,
            boxShadow: isDark
              ? '0 32px 72px -18px rgba(0, 0, 0, 0.85), 0 0 0 1px rgba(96, 165, 250, 0.08)'
              : '0 28px 64px -18px rgba(15, 23, 42, 0.22), 0 0 0 1px rgba(29, 78, 216, 0.06)',
          },
        },
      }}
    >
      {/* Top 1px Cobalt Architectural Accent Edge */}
      <Box
        aria-hidden="true"
        sx={{
          height: 2,
          width: '100%',
          background: `linear-gradient(90deg, transparent 0%, ${alpha(accentColor, 0.85)} 50%, transparent 100%)`,
        }}
      />

      {/* Search Header */}
      <Stack
        direction="row"
        spacing={1.25}
        sx={{
          alignItems: 'center',
          px: 2.25,
          py: 1.6,
          borderBottom: `1px solid ${theme.palette.divider}`,
        }}
      >
        <Search size={18} color={accentColor} aria-hidden="true" style={{ flexShrink: 0 }} />
        <InputBase
          inputRef={inputRef}
          fullWidth
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setActiveIndex(0);
          }}
          placeholder={t(PALETTE_COPY.placeholder)}
          inputProps={{
            role: 'combobox',
            'aria-expanded': true,
            'aria-controls': 'command-palette-listbox',
            'aria-activedescendant': activeItem ? `cmd-opt-${activeItem.id}` : undefined,
            'aria-label': t(PALETTE_COPY.placeholder),
          }}
          sx={{
            fontSize: '0.96rem',
            color: 'text.primary',
            '& input::placeholder': {
              color: 'text.secondary',
              opacity: 0.8,
            },
          }}
        />
        {query ? (
          <Box
            component="button"
            type="button"
            onClick={() => {
              setQuery('');
              setActiveIndex(0);
              inputRef.current?.focus();
            }}
            aria-label={t(PALETTE_COPY.clearSearch)}
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 26,
              height: 26,
              borderRadius: '7px',
              border: 'none',
              cursor: 'pointer',
              color: 'text.secondary',
              backgroundColor: 'transparent',
              '&:hover': {
                color: 'text.primary',
                backgroundColor: isDark ? 'rgba(255, 255, 255, 0.06)' : 'rgba(15, 23, 42, 0.06)',
              },
            }}
          >
            <X size={14} aria-hidden="true" />
          </Box>
        ) : null}
        <Box
          component="button"
          type="button"
          onClick={closeCommandPalette}
          aria-label={t(PROJECTS_CONTENT.labels.close)}
          sx={{
            display: 'inline-flex',
            alignItems: 'center',
            p: 0,
            border: 'none',
            backgroundColor: 'transparent',
            cursor: 'pointer',
          }}
        >
          <KeyCap>ESC</KeyCap>
        </Box>
      </Stack>

      {/* Results List */}
      <Box
        id="command-palette-listbox"
        role="listbox"
        sx={{
          maxHeight: { xs: '56vh', sm: 410 },
          overflowY: 'auto',
          px: 1.25,
          py: 1.25,
        }}
      >
        {filteredGroups.length === 0 ? (
          <Stack
            spacing={1}
            sx={{
              alignItems: 'center',
              textAlign: 'center',
              py: 6,
              px: 3,
            }}
          >
            <Typography variant="subtitle2" sx={{ color: 'text.primary' }}>
              {t(PALETTE_COPY.emptyTitle)}
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary', maxWidth: 360 }}>
              {t(PALETTE_COPY.emptyHint)}
            </Typography>
            <Box
              component="button"
              type="button"
              onClick={() => {
                setQuery('');
                setActiveIndex(0);
                inputRef.current?.focus();
              }}
              sx={{
                mt: 1,
                px: 1.5,
                py: 0.7,
                borderRadius: '8px',
                border: `1px solid ${theme.palette.divider}`,
                backgroundColor: 'transparent',
                color: accentColor,
                fontFamily: 'inherit',
                fontSize: '0.82rem',
                fontWeight: 600,
                cursor: 'pointer',
                '&:hover': {
                  borderColor: alpha(accentColor, 0.5),
                  backgroundColor: alpha(theme.palette.primary.main, isDark ? 0.12 : 0.06),
                },
              }}
            >
              {t(PALETTE_COPY.clearSearch)}
            </Box>
          </Stack>
        ) : (
          <LayoutGroup id="command-palette">
            <Stack spacing={1.5}>
            {filteredGroups.map((group) => (
              <Box key={group.key} role="group" aria-label={group.label}>
                <Typography
                  variant="overline"
                  sx={{
                    display: 'block',
                    px: 1.25,
                    pb: 0.6,
                    fontSize: '0.75rem',
                    fontWeight: 600,
                    letterSpacing: '0.09em',
                    color: 'text.secondary',
                  }}
                >
                  {group.label}
                </Typography>

                <Stack spacing={0.35}>
                  {group.items.map((item) => {
                    const itemIndex = runningIndex;
                    runningIndex += 1;
                    const isActive = itemIndex === safeActiveIndex;
                    const IconComponent = item.icon;

                    return (
                      <Box
                        key={item.id}
                        id={`cmd-opt-${item.id}`}
                        ref={(node) => {
                          itemRefs.current[item.id] = node;
                        }}
                        role="option"
                        aria-selected={isActive}
                        component="button"
                        type="button"
                        onMouseEnter={() => setActiveIndex(itemIndex)}
                        onClick={item.onSelect}
                        sx={{
                          position: 'relative',
                          width: '100%',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: 1.5,
                          px: 1.25,
                          py: 1.05,
                          borderRadius: '10px',
                          border: '1px solid transparent',
                          backgroundColor: 'transparent',
                          textAlign: 'left',
                          cursor: 'pointer',
                          color: 'text.primary',
                          fontFamily: 'inherit',
                          outline: 'none',
                          overflow: 'hidden',
                        }}
                      >
                        {isActive ? (
                          <Motion.span
                            layoutId="command-palette-active-row"
                            transition={{ type: 'spring', stiffness: 520, damping: 38 }}
                            style={{
                              position: 'absolute',
                              inset: 0,
                              borderRadius: 10,
                              backgroundColor: alpha(
                                theme.palette.primary.main,
                                isDark ? 0.14 : 0.08,
                              ),
                              border: `1px solid ${alpha(accentColor, isDark ? 0.34 : 0.24)}`,
                              pointerEvents: 'none',
                            }}
                          />
                        ) : null}

                        <Stack
                          direction="row"
                          spacing={1.25}
                          sx={{
                            position: 'relative',
                            zIndex: 1,
                            alignItems: 'center',
                            minWidth: 0,
                            flex: 1,
                          }}
                        >
                          <Box
                            sx={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              width: 30,
                              height: 30,
                              borderRadius: '8px',
                              flexShrink: 0,
                              backgroundColor: isActive
                                ? alpha(theme.palette.primary.main, isDark ? 0.22 : 0.14)
                                : isDark
                                  ? 'rgba(255, 255, 255, 0.04)'
                                  : 'rgba(15, 23, 42, 0.045)',
                              color:
                                isActive || item.isActiveSkill ? accentColor : 'text.secondary',
                              border: `1px solid ${
                                isActive
                                  ? alpha(accentColor, 0.32)
                                  : theme.palette.divider
                              }`,
                            }}
                          >
                            {item.accent ? (
                              <Box
                                component="span"
                                sx={{
                                  width: 8,
                                  height: 8,
                                  borderRadius: '50%',
                                  backgroundColor: item.accent,
                                  boxShadow: `0 0 0 3px ${alpha(item.accent, 0.22)}`,
                                }}
                              />
                            ) : (
                              <IconComponent size={15} aria-hidden="true" />
                            )}
                          </Box>

                          <Box sx={{ minWidth: 0, flex: 1 }}>
                            <Typography
                              variant="body2"
                              noWrap
                              sx={{
                                fontWeight: isActive ? 600 : 500,
                                fontSize: '0.88rem',
                                color: 'text.primary',
                                lineHeight: 1.35,
                              }}
                            >
                              {item.title}
                            </Typography>
                            <Typography
                              variant="caption"
                              noWrap
                              sx={{
                                display: 'block',
                                fontSize: '0.75rem',
                                color: 'text.secondary',
                                lineHeight: 1.35,
                              }}
                            >
                              {item.subtitle}
                            </Typography>
                          </Box>
                        </Stack>

                        <Stack
                          direction="row"
                          spacing={0.85}
                          sx={{
                            position: 'relative',
                            zIndex: 1,
                            alignItems: 'center',
                            flexShrink: 0,
                          }}
                        >
                          <Typography
                            variant="caption"
                            sx={{
                              display: { xs: 'none', sm: 'inline-flex' },
                              px: 0.8,
                              py: 0.25,
                              borderRadius: '6px',
                              fontSize: '0.75rem',
                              color: isActive ? accentColor : 'text.secondary',
                              backgroundColor: isActive
                                ? alpha(theme.palette.primary.main, isDark ? 0.16 : 0.09)
                                : isDark
                                  ? 'rgba(255, 255, 255, 0.04)'
                                  : 'rgba(15, 23, 42, 0.04)',
                            }}
                          >
                            {item.badge}
                          </Typography>
                          {isActive ? (
                            item.external ? (
                              <ArrowUpRight size={14} color={accentColor} aria-hidden="true" />
                            ) : (
                              <ArrowRight size={14} color={accentColor} aria-hidden="true" />
                            )
                          ) : null}
                        </Stack>
                      </Box>
                    );
                  })}
                </Stack>
              </Box>
            ))}
            </Stack>
          </LayoutGroup>
        )}
      </Box>

      <Divider />

      {/* Keyboard Hint Footer */}
      <Stack
        direction="row"
        sx={{
          alignItems: 'center',
          justifyContent: 'space-between',
          px: 2.25,
          py: 1.15,
          backgroundColor: isDark ? 'rgba(11, 14, 20, 0.65)' : 'rgba(247, 248, 251, 0.85)',
          gap: 1.5,
          flexWrap: 'wrap',
        }}
      >
        <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center', flexWrap: 'wrap' }}>
          <Stack direction="row" spacing={0.6} sx={{ alignItems: 'center' }}>
            <KeyCap>↑↓</KeyCap>
            <Typography variant="caption" sx={{ fontSize: '0.75rem', color: 'text.secondary' }}>
              {t(PALETTE_COPY.footer.navigate)}
            </Typography>
          </Stack>
          <Stack direction="row" spacing={0.6} sx={{ alignItems: 'center' }}>
            <KeyCap>↵</KeyCap>
            <Typography variant="caption" sx={{ fontSize: '0.75rem', color: 'text.secondary' }}>
              {t(PALETTE_COPY.footer.select)}
            </Typography>
          </Stack>
          <Stack direction="row" spacing={0.6} sx={{ alignItems: 'center' }}>
            <KeyCap>esc</KeyCap>
            <Typography variant="caption" sx={{ fontSize: '0.75rem', color: 'text.secondary' }}>
              {t(PALETTE_COPY.footer.close)}
            </Typography>
          </Stack>
        </Stack>

        <Typography
          variant="caption"
          sx={{
            fontSize: '0.75rem',
            color: 'text.secondary',
            fontVariantNumeric: 'tabular-nums',
          }}
        >
          {flatItems.length} {t(PALETTE_COPY.footer.results)}
        </Typography>
      </Stack>
    </Dialog>
  );
}
