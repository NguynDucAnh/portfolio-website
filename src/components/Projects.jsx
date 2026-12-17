import { useEffect, useMemo, useRef, useState } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { alpha, useTheme } from '@mui/material/styles';
import { AnimatePresence, motion as Motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, GitBranch, Pause, Play, X } from 'lucide-react';
import { GitHubIcon } from './BrandIcons';
import { useAppSettings } from '../context/AppSettingsContext';
import { usePortfolioInteraction } from '../context/PortfolioInteractionContext';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { PROJECTS_CONTENT } from '../data/portfolioData';
import SectionHeader from './SectionHeader';
import { SurfaceCard } from './fx';

const WAVEFORM_BARS_28 = [
  16, 26, 38, 22, 46, 62, 34, 52, 74, 44, 28, 66, 80, 50,
  36, 58, 72, 42, 26, 54, 68, 38, 48, 64, 36, 44, 28, 18,
];

const STAFF_NOTE_Y = [62, 48, 34, 48, 20, 34, 48, 62];
const HARMONIA_SPEEDS = [0.75, 1.0, 1.15];
const HARMONIA_BASE_DURATION_SEC = 12;

const HARMONIA_ROLES = [
  {
    id: 'director',
    path: '/director',
    label: { en: 'Choir Director', vi: 'Ca trưởng' },
    summary: {
      en: 'Rehearsal readiness · MusicXML vocal parts, tempo loop & attendance.',
      vi: 'Điều phối buổi tập · Bản nhạc MusicXML theo bè, vòng lặp tốc độ & điểm danh.',
    },
  },
  {
    id: 'priest',
    path: '/priest',
    label: { en: 'Parish Priest', vi: 'Cha xứ' },
    summary: {
      en: 'Liturgical schedule · Mass song approvals, feast calendar & choir sign-off.',
      vi: 'Lịch phụng vụ · Duyệt bài hát Thánh lễ, lịch lễ trọng & xác nhận ca đoàn.',
    },
  },
  {
    id: 'admin',
    path: '/admin',
    label: { en: 'Parish Admin', vi: 'Quản trị viên' },
    summary: {
      en: 'Parish operations · Member rosters, role permissions & SignalR broadcasts.',
      vi: 'Vận hành giáo xứ · Danh sách ca viên, phân quyền vai trò & thông báo SignalR.',
    },
  },
];

const MICRO_DEMOS = {
  'skillhub-monorepo': {
    eyebrow: { en: 'MONOREPO TOPOLOGY', vi: 'KIẾN TRÚC MONOREPO' },
    connected: true,
    steps: [
      {
        id: 'web',
        label: 'Next.js 16 Web',
        tag: 'PR #115 · #117',
        detail: {
          en: 'Redesigned user marketplace & Admin/Staff operational portals aligned with SRS 1.7 + TanStack Query.',
          vi: 'Thiết kế lại giao diện người dùng & cổng Admin/Staff theo SRS 1.7 kết hợp TanStack Query.',
        },
      },
      {
        id: 'api',
        label: 'NestJS 11 API',
        tag: 'PR #123 · #140',
        detail: {
          en: 'Versioned credit fee policies with draft-locking safeguards and hardened buyer/review material flows.',
          vi: 'Chính sách phí tín chỉ theo phiên bản kèm khóa bản nháp và kiểm soát luồng giao dịch học liệu.',
        },
      },
      {
        id: 'data',
        label: 'PG + Redis/BullMQ',
        tag: 'Prisma · Mongoose',
        detail: {
          en: 'Hardened PostgreSQL SQL aliasing, MongoDB schemas, and async learning-path schedule validation.',
          vi: 'Gia cố truy vấn SQL Prisma, lược đồ MongoDB và kiểm tra ràng buộc lịch học trên Redis/BullMQ.',
        },
      },
    ],
  },
  'documind-ai': {
    eyebrow: { en: 'DOCUMENT → CITATION PIPELINE', vi: 'LUỒNG TÀI LIỆU → TRÍCH DẪN AI' },
    connected: false,
    steps: [
      {
        id: 'docx',
        label: 'DOCX',
        tag: 'docx-preview',
        detail: {
          en: 'In-browser lecture document preview preserving typography, tables & headings without external downloads.',
          vi: 'Xem trước tài liệu DOCX trực tiếp trên trình duyệt, giữ nguyên cấu trúc bảng và mục lục.',
        },
      },
      {
        id: 'xlsx',
        label: 'XLSX',
        tag: 'read-excel-file',
        detail: {
          en: 'Client-side spreadsheet parser converting dense course datasets into clean inspectable study sheets.',
          vi: 'Phân tích bảng tính Excel phía client, chuyển dữ liệu học liệu thành bảng tra cứu trực quan.',
        },
      },
      {
        id: 'citation',
        label: 'AI Citation [1]',
        tag: 'Markdown + Audit',
        detail: {
          en: 'Source-cited Markdown Q&A anchored to exact uploaded excerpts alongside Moderator/Admin audit logs.',
          vi: 'Hỏi đáp AI Markdown trích dẫn chính xác đoạn nguồn kèm nhật ký kiểm duyệt Moderator & Admin.',
        },
      },
    ],
  },
  'simplequiz-fullstack': {
    eyebrow: { en: 'REST AUTH FLOW', vi: 'LUỒNG XÁC THỰC REST API' },
    connected: true,
    steps: [
      {
        id: 'login',
        label: 'POST /login',
        tag: 'Express 5 · bcryptjs',
        detail: {
          en: 'Verifies hashed credentials against MongoDB/Mongoose and issues signed stateless JWT tokens.',
          vi: 'Đối chiếu mật khẩu băm bcryptjs trên Express 5 + MongoDB và cấp phát JWT không trạng thái.',
        },
      },
      {
        id: 'bearer',
        label: 'JWT Bearer',
        tag: 'Axios Interceptor',
        detail: {
          en: 'Centralized Axios service attaches Authorization headers and enforces student vs. admin route guards.',
          vi: 'Tầng Axios tập trung tự gắn Bearer token và kiểm soát quyền truy cập tuyến người dùng & admin.',
        },
      },
      {
        id: 'quizzes',
        label: 'GET /quizzes',
        tag: 'Redux Toolkit',
        detail: {
          en: 'Hydrates Redux Toolkit slices for quiz-taking flows, instant scoring, and admin question CRUD.',
          vi: 'Đồng bộ Redux Toolkit cho luồng làm bài trắc nghiệm, chấm điểm và CRUD câu hỏi quản trị.',
        },
      },
    ],
  },
  'interactive-3d-portfolio': {
    eyebrow: { en: 'RUNTIME TELEMETRY', vi: 'THÔNG SỐ HIỆU NĂNG' },
    connected: false,
    steps: [
      {
        id: 'glb',
        label: '0 KB GLB',
        tag: 'Procedural PBR',
        detail: {
          en: 'Zero external binary 3D models — custom React Three Fiber PBR rig synthesized entirely in code.',
          vi: 'Không tải file GLB nặng từ ngoài — mô hình 3D PBR dựng hoàn toàn bằng mã React Three Fiber.',
        },
      },
      {
        id: 'lazy',
        label: 'Lazy R3F',
        tag: 'Adaptive DPR',
        detail: {
          en: 'Route/chunk-split WebGL canvas with IntersectionObserver off-screen pause & mobile lite fallback.',
          vi: 'Tách chunk WebGL bằng React.lazy, tự tạm dừng ngoài khung nhìn và chế độ gọn nhẹ cho di động.',
        },
      },
      {
        id: 'motion',
        label: 'MUI 9 + Motion',
        tag: 'WCAG AA · EN/VI',
        detail: {
          en: 'Unified Dark/Light design tokens, Framer Motion spring physics, ⌘K palette & full EN/VI parity.',
          vi: 'Hệ thống token Dark/Light đồng bộ, vật lý lò xo Framer Motion, bảng lệnh ⌘K và song ngữ Anh/Việt.',
        },
      },
    ],
  },
};

const SKILL_ALIASES = {
  'typescript (strict)': ['typescript'],
  'react 19': ['react 19', 'react'],
  'next.js 16': ['next.js', 'nextjs'],
  'javascript (es6+)': ['javascript', 'es6'],
  'html5 & css3': ['html5', 'css3'],
  'material-ui (mui)': ['material-ui', 'mui'],
  'ant design 6': ['ant design'],
  'tailwind css': ['tailwind'],
  'three.js & r3f': ['three.js', 'react three fiber', 'r3f'],
  recharts: ['recharts'],
  'verovio & wavesurfer.js': ['verovio', 'wavesurfer'],
  'tanstack query 5': ['tanstack query'],
  'redux toolkit': ['redux toolkit', 'redux'],
  'react router': ['react router'],
  signalr: ['signalr'],
  'nestjs & express': ['nestjs', 'express'],
  'postgresql (prisma) & mongodb': ['postgresql', 'prisma', 'mongodb', 'mongoose'],
  vite: ['vite'],
  'vitest & testing library': ['vitest', 'testing library'],
  'playwright (e2e)': ['playwright'],
  'pnpm & turborepo': ['pnpm', 'turborepo'],
  'git & github prs': ['prs', 'pull request'],
  'vercel & oxlint / eslint': ['vercel', 'eslint', 'oxlint'],
};

function escapeRegExp(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function getSkillTokens(skillLabel) {
  const normalized = String(skillLabel || '')
    .trim()
    .toLowerCase();
  if (!normalized) return [];
  if (SKILL_ALIASES[normalized]) return SKILL_ALIASES[normalized];

  return normalized
    .split(/[&,/|]+/)
    .map((part) =>
      part
        .replace(/\([^)]*\)/g, ' ')
        .replace(/\b\d+(?:\.\d+)*\b/g, ' ')
        .replace(/\s+/g, ' ')
        .trim(),
    )
    .filter((token) => token.length >= 2);
}

function textMatchesSkill(text, skillLabel) {
  const tokens = getSkillTokens(skillLabel);
  if (tokens.length === 0) return false;
  const hay = String(text || '').toLowerCase();

  return tokens.some((token) => {
    const pattern = new RegExp(`(^|[^a-z0-9])${escapeRegExp(token)}($|[^a-z0-9])`, 'i');
    return pattern.test(hay);
  });
}

function projectMatchesSkill(project, skillLabel) {
  const corpus = [
    ...(project.techStack || []),
    project.tagline?.en || '',
    project.stats?.en || '',
    ...(project.highlights?.en || []),
  ].join(' ');
  return textMatchesSkill(corpus, skillLabel);
}

function formatTimecode(seconds) {
  const safe = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

const PILL_SPRING = {
  type: 'spring',
  stiffness: 440,
  damping: 32,
};

const CARD_SPRING = {
  type: 'spring',
  stiffness: 260,
  damping: 26,
  mass: 0.9,
};

/**
 * Interactive Harmonia Practice Room Studio Widget for Flagship #1.
 * Live Cobalt playhead across a 5-line musical staff & 28-bar waveform,
 * genuine tempo speed control (0.75x / 1.0x / 1.15x), and role workspace switcher.
 */
function HarmoniaPracticeDemo({ project, lang, t }) {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const reducedMotion = useReducedMotion();

  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1.0);
  const [activeRoleId, setActiveRoleId] = useState('director');
  const [progress, setProgress] = useState(0.32);

  const speedRef = useRef(speed);
  useEffect(() => {
    speedRef.current = speed;
  }, [speed]);

  useEffect(() => {
    if (!isPlaying) return undefined;

    if (reducedMotion) {
      const intervalId = window.setInterval(() => {
        setProgress((prev) => (prev + (0.25 / HARMONIA_BASE_DURATION_SEC) * speedRef.current) % 1);
      }, 250);
      return () => window.clearInterval(intervalId);
    }

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now) => {
      const deltaSec = Math.min(0.1, (now - lastTime) / 1000);
      lastTime = now;
      setProgress((prev) => (prev + (deltaSec / HARMONIA_BASE_DURATION_SEC) * speedRef.current) % 1);
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [isPlaying, reducedMotion]);

  const activeRole = HARMONIA_ROLES.find((r) => r.id === activeRoleId) || HARMONIA_ROLES[0];

  const panelBg = isDark ? '#0D121C' : '#F3F6FC';
  const controlBg = isDark ? '#141B29' : '#E7EEF9';
  const accentHex = isDark ? '#60A5FA' : '#1D4ED8';
  const accentColor = isDark ? 'primary.light' : 'primary.main';
  const staffLineColor = isDark ? 'rgba(216, 226, 245, 0.14)' : 'rgba(15, 23, 42, 0.13)';
  const pillActiveBg = isDark ? alpha('#3B82F6', 0.22) : alpha('#1D4ED8', 0.13);
  const pillActiveBorder = isDark ? alpha('#60A5FA', 0.6) : alpha('#1D4ED8', 0.45);

  const playheadX = 12 + progress * 336;
  const currentSec = progress * HARMONIA_BASE_DURATION_SEC;
  const activeMeasure = Math.min(8, Math.floor(progress * 8) + 1);
  const activeNoteY = STAFF_NOTE_Y[(activeMeasure - 1) % STAFF_NOTE_Y.length];

  const handleWaveformSeek = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    if (!rect.width) return;
    const ratio = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
    setProgress(ratio);
  };

  return (
    <Box
      sx={{
        height: '100%',
        borderRadius: '10px',
        border: `1px solid ${theme.palette.divider}`,
        backgroundColor: panelBg,
        p: { xs: 2.25, sm: 2.75 },
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        gap: 2,
      }}
    >
      {/* Top Repository Header + Live Status */}
      <Stack
        direction="row"
        spacing={1}
        sx={{
          alignItems: 'center',
          justifyContent: 'space-between',
          pb: 1.5,
          borderBottom: `1px solid ${theme.palette.divider}`,
        }}
      >
        <Stack direction="row" spacing={1} sx={{ alignItems: 'center', minWidth: 0 }}>
          <Box sx={{ color: accentColor, display: 'grid', placeItems: 'center', flexShrink: 0 }}>
            <GitBranch size={14} aria-hidden="true" />
          </Box>
          <Typography
            variant="caption"
            color="text.primary"
            sx={{
              fontSize: '0.73rem',
              overflowWrap: 'anywhere',
              fontWeight: 500,
            }}
          >
            {project.repoFullName}
          </Typography>
        </Stack>

        <Stack
          direction="row"
          spacing={0.65}
          sx={{
            alignItems: 'center',
            flexShrink: 0,
            px: 1,
            py: 0.25,
            borderRadius: '6px',
            border: `1px solid ${isPlaying ? pillActiveBorder : theme.palette.divider}`,
            backgroundColor: isPlaying ? pillActiveBg : controlBg,
          }}
        >
          <Box
            component="span"
            aria-hidden="true"
            className={isPlaying ? 'status-dot-pulse' : undefined}
            sx={{
              width: 6,
              height: 6,
              borderRadius: '50%',
              backgroundColor: isPlaying ? accentHex : theme.palette.text.secondary,
            }}
          />
          <Typography
            variant="caption"
            className="tabular-nums"
            sx={{
              fontFamily: '"JetBrains Mono", ui-monospace, monospace',
              fontSize: '0.67rem',
              fontWeight: 600,
              color: isPlaying ? accentColor : 'text.secondary',
            }}
          >
            {isPlaying
              ? lang === 'vi'
                ? 'ĐANG PHÁT'
                : 'PLAYING'
              : lang === 'vi'
                ? 'PHÒNG TẬP'
                : 'STUDIO'}
          </Typography>
        </Stack>
      </Stack>

      {/* Interactive Practice Room Transport + Musical Staff + 28-Bar Waveform */}
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.4 }}>
        <Stack
          direction="row"
          spacing={1}
          sx={{ alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 1 }}
        >
          {/* Play / Pause Button + Timecode */}
          <Stack direction="row" spacing={1.25} sx={{ alignItems: 'center' }}>
            <Box
              component={Motion.button}
              type="button"
              onClick={() => setIsPlaying((prev) => !prev)}
              aria-pressed={isPlaying}
              aria-label={
                isPlaying
                  ? lang === 'vi'
                    ? 'Tạm dừng phòng tập Harmonia'
                    : 'Pause Harmonia practice room'
                  : lang === 'vi'
                    ? 'Phát thử phòng tập Harmonia'
                    : 'Play Harmonia practice room'
              }
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.94 }}
              transition={PILL_SPRING}
              sx={{
                width: 34,
                height: 34,
                borderRadius: '8px',
                display: 'grid',
                placeItems: 'center',
                cursor: 'pointer',
                border: `1px solid ${isPlaying ? accentHex : pillActiveBorder}`,
                backgroundColor: isPlaying ? accentHex : pillActiveBg,
                color: isPlaying ? (isDark ? '#0B0F17' : '#FFFFFF') : accentHex,
                transition: 'background-color 180ms ease, color 180ms ease, border-color 180ms ease',
                '&:focus-visible': {
                  outline: `2px solid ${accentHex}`,
                  outlineOffset: 2,
                },
              }}
            >
              <AnimatePresence mode="wait" initial={false}>
                {isPlaying ? (
                  <Motion.span
                    key="pause"
                    initial={{ scale: 0.6, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.6, opacity: 0 }}
                    transition={{ duration: 0.14 }}
                    style={{ display: 'grid', placeItems: 'center' }}
                  >
                    <Pause size={15} aria-hidden="true" />
                  </Motion.span>
                ) : (
                  <Motion.span
                    key="play"
                    initial={{ scale: 0.6, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.6, opacity: 0 }}
                    transition={{ duration: 0.14 }}
                    style={{ display: 'grid', placeItems: 'center', paddingLeft: 1 }}
                  >
                    <Play size={15} aria-hidden="true" />
                  </Motion.span>
                )}
              </AnimatePresence>
            </Box>

            <Box>
              <Typography
                variant="caption"
                color="text.primary"
                className="tabular-nums"
                sx={{
                  display: 'block',
                  fontFamily: '"JetBrains Mono", ui-monospace, monospace',
                  fontSize: '0.72rem',
                  fontWeight: 600,
                }}
              >
                {formatTimecode(currentSec)} / {formatTimecode(HARMONIA_BASE_DURATION_SEC)}
              </Typography>
              <Typography
                variant="caption"
                color="text.secondary"
                className="tabular-nums"
                sx={{
                  display: 'block',
                  fontFamily: '"JetBrains Mono", ui-monospace, monospace',
                  fontSize: '0.66rem',
                }}
              >
                MUSICXML · M.0{activeMeasure}/08
              </Typography>
            </Box>
          </Stack>

          {/* Tempo Speed Switcher (0.75x / 1.0x / 1.15x) with layoutId */}
          <Stack
            direction="row"
            spacing={0.35}
            role="group"
            aria-label={lang === 'vi' ? 'Tốc độ phát nhạc' : 'Playback tempo speed'}
            sx={{
              p: 0.35,
              borderRadius: '8px',
              backgroundColor: controlBg,
              border: `1px solid ${theme.palette.divider}`,
            }}
          >
            {HARMONIA_SPEEDS.map((spd) => {
              const isSelected = speed === spd;
              const speedLabel = `${spd.toFixed(spd === 1 ? 1 : 2)}×`;
              return (
                <Box
                  key={spd}
                  component="button"
                  type="button"
                  onClick={() => setSpeed(spd)}
                  aria-pressed={isSelected}
                  sx={{
                    position: 'relative',
                    px: 1,
                    py: 0.4,
                    border: 0,
                    borderRadius: '6px',
                    background: 'transparent',
                    cursor: 'pointer',
                    fontFamily: '"JetBrains Mono", ui-monospace, monospace',
                    fontSize: '0.7rem',
                    fontWeight: isSelected ? 600 : 500,
                    color: isSelected
                      ? isDark
                        ? '#BFDBFE'
                        : '#1E40AF'
                      : theme.palette.text.secondary,
                    transition: 'color 160ms ease',
                    '&:hover': {
                      color: isSelected ? (isDark ? '#DBEAFE' : '#1E3A8A') : theme.palette.text.primary,
                    },
                    '&:focus-visible': {
                      outline: `2px solid ${accentHex}`,
                      outlineOffset: 1,
                    },
                  }}
                >
                  {isSelected && (
                    <Motion.span
                      layoutId="harmonia-speed"
                      transition={PILL_SPRING}
                      style={{
                        position: 'absolute',
                        inset: 0,
                        borderRadius: 6,
                        backgroundColor: pillActiveBg,
                        border: `1px solid ${pillActiveBorder}`,
                        zIndex: 0,
                      }}
                    />
                  )}
                  <Box component="span" className="tabular-nums" sx={{ position: 'relative', zIndex: 1 }}>
                    {speedLabel}
                  </Box>
                </Box>
              );
            })}
          </Stack>
        </Stack>

        {/* Interactive Click-to-Seek Musical Staff + 28-Bar Audio Waveform */}
        <Box
          onClick={handleWaveformSeek}
          role="slider"
          tabIndex={0}
          aria-label={lang === 'vi' ? 'Tiến trình bản nhạc Harmonia' : 'Harmonia playback position'}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(progress * 100)}
          onKeyDown={(event) => {
            if (event.key === 'ArrowRight') {
              event.preventDefault();
              setProgress((prev) => Math.min(1, prev + 0.05));
            } else if (event.key === 'ArrowLeft') {
              event.preventDefault();
              setProgress((prev) => Math.max(0, prev - 0.05));
            } else if (event.key === ' ') {
              event.preventDefault();
              setIsPlaying((prev) => !prev);
            }
          }}
          sx={{
            width: '100%',
            height: 98,
            borderRadius: '8px',
            border: `1px solid ${theme.palette.divider}`,
            backgroundColor: isDark ? alpha('#070A10', 0.65) : '#FFFFFF',
            cursor: 'pointer',
            overflow: 'hidden',
            '&:focus-visible': {
              outline: `2px solid ${accentHex}`,
              outlineOffset: 2,
            },
          }}
        >
          <svg
            viewBox="0 0 360 98"
            width="100%"
            height="100%"
            preserveAspectRatio="none"
            fill="none"
            aria-hidden="true"
          >
            {/* 5-line musical staff */}
            {[21, 35, 49, 63, 77].map((y) => (
              <line
                key={y}
                x1="0"
                y1={y}
                x2="360"
                y2={y}
                stroke={staffLineColor}
                strokeWidth="1"
              />
            ))}

            {/* Played subtle tint backdrop */}
            <rect
              x="0"
              y="0"
              width={playheadX}
              height="98"
              fill={alpha(accentHex, isDark ? 0.07 : 0.055)}
            />

            {/* 28 harmonic waveform bars */}
            {WAVEFORM_BARS_28.map((baseHeight, i) => {
              const x = 12 + i * 12.1;
              const barCenter = x + 2.4;
              const distance = Math.abs(barCenter - playheadX);
              const isPlayed = barCenter <= playheadX;
              const isNearPlayhead = distance < 22;
              const pulseFactor =
                isPlaying && !reducedMotion && isNearPlayhead
                  ? 1 + (1 - distance / 22) * 0.24
                  : 1;
              const barHeight = Math.min(82, baseHeight * pulseFactor);
              const y = (98 - barHeight) / 2;

              return (
                <rect
                  key={i}
                  x={x}
                  y={y}
                  width="4.8"
                  height={barHeight}
                  rx="2.4"
                  fill={
                    isNearPlayhead
                      ? accentHex
                      : isPlayed
                        ? alpha(accentHex, isDark ? 0.72 : 0.68)
                        : alpha(accentHex, isDark ? 0.26 : 0.22)
                  }
                />
              );
            })}

            {/* Live Cobalt playhead needle + active staff note head */}
            <line
              x1={playheadX}
              y1="8"
              x2={playheadX}
              y2="90"
              stroke={accentHex}
              strokeWidth="1.75"
            />
            <circle
              cx={playheadX}
              cy={activeNoteY}
              r="4.2"
              fill={accentHex}
              stroke={isDark ? '#0D121C' : '#FFFFFF'}
              strokeWidth="1.5"
            />
          </svg>
        </Box>
      </Box>

      {/* Role Workspace Switcher (/director, /priest, /admin) with layoutId */}
      <Box
        sx={{
          pt: 1.5,
          borderTop: `1px solid ${theme.palette.divider}`,
          display: 'flex',
          flexDirection: 'column',
          gap: 1.25,
        }}
      >
        <Stack
          direction="row"
          spacing={0.5}
          useFlexGap
          role="tablist"
          aria-label={lang === 'vi' ? 'Không gian vai trò Harmonia' : 'Harmonia role workspaces'}
          sx={{
            flexWrap: 'wrap',
            p: 0.4,
            borderRadius: '8px',
            backgroundColor: controlBg,
            border: `1px solid ${theme.palette.divider}`,
          }}
        >
          {HARMONIA_ROLES.map((role) => {
            const isSelected = activeRoleId === role.id;
            return (
              <Box
                key={role.id}
                component="button"
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveRoleId(role.id)}
                sx={{
                  position: 'relative',
                  flex: '1 1 auto',
                  px: 1.25,
                  py: 0.55,
                  border: 0,
                  borderRadius: '6px',
                  background: 'transparent',
                  cursor: 'pointer',
                  fontFamily: '"JetBrains Mono", ui-monospace, monospace',
                  fontSize: '0.72rem',
                  fontWeight: isSelected ? 600 : 500,
                  color: isSelected
                    ? isDark
                      ? '#BFDBFE'
                      : '#1E40AF'
                    : theme.palette.text.secondary,
                  transition: 'color 160ms ease',
                  '&:hover': {
                    color: isSelected ? (isDark ? '#DBEAFE' : '#1E3A8A') : theme.palette.text.primary,
                  },
                  '&:focus-visible': {
                    outline: `2px solid ${accentHex}`,
                    outlineOffset: 1,
                  },
                }}
              >
                {isSelected && (
                  <Motion.span
                    layoutId="harmonia-role"
                    transition={PILL_SPRING}
                    style={{
                      position: 'absolute',
                      inset: 0,
                      borderRadius: 6,
                      backgroundColor: pillActiveBg,
                      border: `1px solid ${pillActiveBorder}`,
                      zIndex: 0,
                    }}
                  />
                )}
                <Box component="span" sx={{ position: 'relative', zIndex: 1 }}>
                  {role.path}
                </Box>
              </Box>
            );
          })}
        </Stack>

        <Box sx={{ minHeight: 46 }}>
          <AnimatePresence mode="wait" initial={false}>
            <Motion.div
              key={activeRole.id}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: 0.18 }}
            >
              <Typography
                variant="caption"
                sx={{
                  display: 'block',
                  color: accentColor,
                  fontWeight: 600,
                  fontSize: '0.71rem',
                  mb: 0.35,
                }}
              >
                {t(activeRole.label)} · {activeRole.path}
              </Typography>
              <Typography
                variant="caption"
                color="text.secondary"
                sx={{ display: 'block', fontSize: '0.74rem', lineHeight: 1.48 }}
              >
                {t(activeRole.summary)}
              </Typography>
            </Motion.div>
          </AnimatePresence>
        </Box>

        {project.stats && (
          <Typography
            variant="caption"
            sx={{
              color: accentColor,
              fontSize: '0.72rem',
              pt: 1,
              borderTop: `1px solid ${theme.palette.divider}`,
              fontFamily: '"JetBrains Mono", ui-monospace, monospace',
            }}
            className="tabular-nums"
          >
            {t(project.stats)}
          </Typography>
        )}
      </Box>
    </Box>
  );
}

/**
 * Interactive Architecture Micro-Panel for Projects #2-#5.
 * Compact, dark-tinted hairline panel allowing visitors to inspect real engineering layers.
 */
function ProjectMicroDemo({ projectId, lang, t }) {
  const config = MICRO_DEMOS[projectId];
  const [activeIndex, setActiveIndex] = useState(0);
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  if (!config) return null;

  const activeStep = config.steps[activeIndex] || config.steps[0];
  const panelBg = isDark ? '#0D121C' : '#F3F6FC';
  const accentHex = isDark ? '#60A5FA' : '#1D4ED8';
  const accentColor = isDark ? 'primary.light' : 'primary.main';
  const pillActiveBg = isDark ? alpha('#3B82F6', 0.2) : alpha('#1D4ED8', 0.12);
  const pillActiveBorder = isDark ? alpha('#60A5FA', 0.58) : alpha('#1D4ED8', 0.42);

  return (
    <Box
      sx={{
        borderRadius: '9px',
        border: `1px solid ${theme.palette.divider}`,
        backgroundColor: panelBg,
        p: 1.6,
        display: 'flex',
        flexDirection: 'column',
        gap: 1.25,
      }}
    >
      <Stack
        direction="row"
        spacing={1}
        sx={{ alignItems: 'center', justifyContent: 'space-between' }}
      >
        <Typography
          variant="caption"
          sx={{
            fontFamily: '"JetBrains Mono", ui-monospace, monospace',
            fontSize: '0.67rem',
            letterSpacing: '0.06em',
            color: 'text.secondary',
            fontWeight: 600,
          }}
        >
          {t(config.eyebrow)}
        </Typography>
        <Typography
          variant="caption"
          sx={{
            fontFamily: '"JetBrains Mono", ui-monospace, monospace',
            fontSize: '0.67rem',
            color: accentColor,
            fontWeight: 500,
          }}
        >
          {activeStep.tag}
        </Typography>
      </Stack>

      <Stack
        direction="row"
        useFlexGap
        role="tablist"
        aria-label={t(config.eyebrow)}
        sx={{ flexWrap: 'wrap', alignItems: 'center', gap: 0.6 }}
      >
        {config.steps.map((step, idx) => {
          const isSelected = idx === activeIndex;
          return (
            <Stack
              key={step.id}
              direction="row"
              spacing={0.5}
              sx={{ alignItems: 'center' }}
            >
              <Box
                component="button"
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveIndex(idx)}
                sx={{
                  position: 'relative',
                  px: 1.15,
                  py: 0.45,
                  borderRadius: '6px',
                  border: `1px solid ${isSelected ? 'transparent' : theme.palette.divider}`,
                  backgroundColor: isSelected
                    ? 'transparent'
                    : isDark
                      ? alpha('#171E2C', 0.85)
                      : '#FFFFFF',
                  cursor: 'pointer',
                  fontFamily: '"JetBrains Mono", ui-monospace, monospace',
                  fontSize: '0.7rem',
                  fontWeight: isSelected ? 600 : 500,
                  color: isSelected
                    ? isDark
                      ? '#BFDBFE'
                      : '#1E40AF'
                    : theme.palette.text.secondary,
                  transition: 'color 160ms ease, border-color 160ms ease',
                  '&:hover': {
                    color: isSelected
                      ? isDark
                        ? '#DBEAFE'
                        : '#1E3A8A'
                      : theme.palette.text.primary,
                  },
                  '&:focus-visible': {
                    outline: `2px solid ${accentHex}`,
                    outlineOffset: 1,
                  },
                }}
              >
                {isSelected && (
                  <Motion.span
                    layoutId={`micro-demo-${projectId}`}
                    transition={PILL_SPRING}
                    style={{
                      position: 'absolute',
                      inset: 0,
                      borderRadius: 6,
                      backgroundColor: pillActiveBg,
                      border: `1px solid ${pillActiveBorder}`,
                      zIndex: 0,
                    }}
                  />
                )}
                <Box component="span" sx={{ position: 'relative', zIndex: 1 }}>
                  {step.label}
                </Box>
              </Box>

              {config.connected && idx < config.steps.length - 1 && (
                <Box
                  component="span"
                  aria-hidden="true"
                  sx={{
                    color: 'text.secondary',
                    display: 'inline-flex',
                    opacity: 0.65,
                  }}
                >
                  <ArrowRight size={11} />
                </Box>
              )}
            </Stack>
          );
        })}
      </Stack>

      <Box sx={{ minHeight: 40, pt: 0.25 }}>
        <AnimatePresence mode="wait" initial={false}>
          <Motion.div
            key={`${projectId}-${activeStep.id}-${lang}`}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.16 }}
          >
            <Typography
              variant="caption"
              color="text.secondary"
              sx={{ display: 'block', fontSize: '0.75rem', lineHeight: 1.5 }}
            >
              {t(activeStep.detail)}
            </Typography>
          </Motion.div>
        </AnimatePresence>
      </Box>
    </Box>
  );
}

/**
 * Interactive Product Studio Project Showcase:
 * - Segmented Category Filter with sliding Cobalt Framer Motion indicator
 * - Smart Skill <-> Project Cross-Filter bar linked to Skills.jsx & Command Palette
 * - Flagship #1 (Harmonia) interactive Practice Room + #2-#5 Architecture Micro-Panels
 * - Opens global slide-over ProjectDrawer via PortfolioInteractionContext
 */
export default function Projects() {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const { lang, t } = useAppSettings();
  const { activeSkill, setActiveSkill, openProjectDrawer } = usePortfolioInteraction();

  // Reset category back to 'all' cleanly whenever a new skill is selected
  const [categoryState, setCategoryState] = useState({ value: 'all', forSkill: null });
  const activeFilter = categoryState.forSkill === activeSkill ? categoryState.value : 'all';

  const handleSelectCategory = (filterId) => {
    setCategoryState({ value: filterId, forSkill: activeSkill });
  };

  const skillMatchedProjects = useMemo(() => {
    if (!activeSkill) return PROJECTS_CONTENT.items;
    return PROJECTS_CONTENT.items.filter((project) => projectMatchesSkill(project, activeSkill));
  }, [activeSkill]);

  const visibleProjects = useMemo(() => {
    if (activeFilter === 'all') return skillMatchedProjects;
    return skillMatchedProjects.filter((project) => project.category === activeFilter);
  }, [skillMatchedProjects, activeFilter]);

  const flagshipProject = visibleProjects.find((p) => p.id === 'harmonia-web') || null;
  const gridProjects = flagshipProject
    ? visibleProjects.filter((p) => p.id !== flagshipProject.id)
    : visibleProjects;

  const getFilterCount = (filterId) =>
    filterId === 'all'
      ? skillMatchedProjects.length
      : skillMatchedProjects.filter((p) => p.category === filterId).length;

  const { labels } = PROJECTS_CONTENT;
  const accentColor = isDark ? 'primary.light' : 'primary.main';
  const accentHex = isDark ? theme.palette.primary.light : theme.palette.primary.main;
  const subtleSurface = isDark ? '#171E2C' : '#EEF2F8';
  const cobaltTintBg = alpha(accentHex, isDark ? 0.16 : 0.1);
  const cobaltBorder = alpha(accentHex, isDark ? 0.52 : 0.38);

  const secondaryRepoLabel = lang === 'vi' ? 'Repo Backend' : 'Backend Repo';
  const flagshipBadgeLabel = lang === 'vi' ? 'Dự án trọng tâm' : 'Flagship Capstone';
  const filteredByLabel = lang === 'vi' ? 'Đang lọc theo kỹ năng:' : 'Filtered by skill:';
  const clearFilterLabel = lang === 'vi' ? 'Xóa bộ lọc' : 'Clear';

  const formatMatchCount = (count) => {
    if (lang === 'vi') return `${count} dự án`;
    return `${count} ${count === 1 ? 'match' : 'matches'}`;
  };

  return (
    <Box
      id="projects"
      component="section"
      sx={{
        py: { xs: 9, md: 13 },
        borderTop: `1px solid ${theme.palette.divider}`,
      }}
    >
      <Container maxWidth="lg">
        {/* Header + Sliding Cobalt Segmented Category Filter */}
        <Stack
          direction={{ xs: 'column', md: 'row' }}
          spacing={3}
          sx={{
            justifyContent: 'space-between',
            alignItems: { md: 'flex-end' },
            mb: { xs: 4, md: 5 },
          }}
        >
          <Box sx={{ '& > div': { mb: 0 } }}>
            <SectionHeader
              index={PROJECTS_CONTENT.sectionIndex}
              title={t(PROJECTS_CONTENT.title)}
              subtitle={t(PROJECTS_CONTENT.subtitle)}
            />
          </Box>

          <Stack
            direction="row"
            spacing={0.5}
            useFlexGap
            role="group"
            aria-label={lang === 'vi' ? 'Lọc dự án theo danh mục' : 'Filter projects by category'}
            sx={{
              flexWrap: 'wrap',
              flexShrink: 0,
              p: 0.5,
              borderRadius: '10px',
              border: `1px solid ${theme.palette.divider}`,
              backgroundColor: subtleSurface,
              alignSelf: { xs: 'flex-start', md: 'flex-end' },
            }}
          >
            {PROJECTS_CONTENT.filters.map((filter) => {
              const isActive = activeFilter === filter.id;
              return (
                <Box
                  key={filter.id}
                  component="button"
                  type="button"
                  onClick={() => handleSelectCategory(filter.id)}
                  aria-pressed={isActive}
                  sx={{
                    position: 'relative',
                    display: 'inline-flex',
                    alignItems: 'center',
                    minHeight: 36,
                    px: 1.85,
                    border: 0,
                    borderRadius: '8px',
                    background: 'transparent',
                    cursor: 'pointer',
                    whiteSpace: 'nowrap',
                    fontFamily: 'inherit',
                    fontSize: '0.82rem',
                    fontWeight: isActive ? 600 : 500,
                    color: isActive
                      ? isDark
                        ? '#BFDBFE'
                        : '#1E40AF'
                      : theme.palette.text.secondary,
                    transition: 'color 180ms ease',
                    '&:hover': {
                      color: isActive
                        ? isDark
                          ? '#DBEAFE'
                          : '#1E3A8A'
                        : theme.palette.text.primary,
                    },
                    '&:focus-visible': {
                      outline: `2px solid ${accentHex}`,
                      outlineOffset: 1,
                    },
                  }}
                >
                  {isActive && (
                    <Motion.span
                      layoutId="project-category-pill"
                      transition={PILL_SPRING}
                      style={{
                        position: 'absolute',
                        inset: 0,
                        borderRadius: 8,
                        backgroundColor: isDark
                          ? alpha('#3B82F6', 0.2)
                          : alpha('#1D4ED8', 0.11),
                        border: `1px solid ${cobaltBorder}`,
                        zIndex: 0,
                      }}
                    />
                  )}
                  <Box component="span" sx={{ position: 'relative', zIndex: 1 }}>
                    {t(filter.label)}
                  </Box>
                  <Box
                    component="span"
                    className="tabular-nums"
                    sx={{
                      position: 'relative',
                      zIndex: 1,
                      ml: 0.9,
                      fontFamily: '"JetBrains Mono", ui-monospace, monospace',
                      fontSize: '0.72rem',
                      color: isActive ? accentColor : 'text.secondary',
                    }}
                  >
                    {getFilterCount(filter.id)}
                  </Box>
                </Box>
              );
            })}
          </Stack>
        </Stack>

        {/* Sleek Animated Active Skill Cross-Filter Bar */}
        <AnimatePresence initial={false}>
          {activeSkill && (
            <Motion.div
              key="active-skill-banner"
              initial={{ opacity: 0, y: -10, height: 0 }}
              animate={{ opacity: 1, y: 0, height: 'auto' }}
              exit={{ opacity: 0, y: -8, height: 0 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              style={{ overflow: 'hidden' }}
            >
              <Stack
                direction="row"
                spacing={1.5}
                useFlexGap
                role="status"
                aria-live="polite"
                sx={{
                  mb: 3,
                  px: 2,
                  py: 1.25,
                  borderRadius: '10px',
                  border: `1px solid ${cobaltBorder}`,
                  backgroundColor: cobaltTintBg,
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                }}
              >
                <Stack direction="row" spacing={1} useFlexGap sx={{ alignItems: 'center', flexWrap: 'wrap' }}>
                  <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.84rem' }}>
                    {filteredByLabel}
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{
                      fontFamily: '"JetBrains Mono", ui-monospace, monospace',
                      fontSize: '0.82rem',
                      fontWeight: 600,
                      color: isDark ? '#93C5FD' : '#1D4ED8',
                    }}
                  >
                    {activeSkill}
                  </Typography>
                  <Typography
                    variant="caption"
                    className="tabular-nums"
                    color="text.secondary"
                    sx={{ fontSize: '0.8rem' }}
                  >
                    · {formatMatchCount(visibleProjects.length)}
                  </Typography>
                </Stack>

                <Button
                  size="small"
                  variant="outlined"
                  onClick={() => setActiveSkill(null)}
                  endIcon={<X size={14} aria-hidden="true" />}
                  sx={{
                    minHeight: 32,
                    px: 1.4,
                    fontSize: '0.78rem',
                    borderColor: cobaltBorder,
                    color: isDark ? '#BFDBFE' : '#1E40AF',
                    '&:hover': {
                      borderColor: accentHex,
                      backgroundColor: alpha(accentHex, isDark ? 0.16 : 0.1),
                    },
                  }}
                >
                  {clearFilterLabel}
                </Button>
              </Stack>
            </Motion.div>
          )}
        </AnimatePresence>

        {/* Empty State if a skill + category combination yields 0 matches */}
        {visibleProjects.length === 0 ? (
          <Motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={CARD_SPRING}
          >
            <SurfaceCard
              interactive={false}
              sx={{
                borderRadius: '12px',
                p: { xs: 3.5, sm: 5 },
                textAlign: 'center',
              }}
            >
              <Typography variant="h6" color="text.primary">
                {lang === 'vi'
                  ? `Không có dự án nào khớp với "${activeSkill}" trong danh mục này.`
                  : `No featured projects match "${activeSkill}" in this category.`}
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 1, mb: 2.5 }}>
                {lang === 'vi'
                  ? 'Xóa bộ lọc kỹ năng hoặc chuyển về Tất cả để xem toàn bộ 5 dự án tiêu biểu.'
                  : 'Clear the skill filter or switch back to All Work to inspect all 5 featured projects.'}
              </Typography>
              <Button
                variant="contained"
                size="small"
                onClick={() => {
                  setActiveSkill(null);
                  setCategoryState({ value: 'all', forSkill: null });
                }}
              >
                {lang === 'vi' ? 'Hiển thị tất cả dự án' : 'Show All Projects'}
              </Button>
            </SurfaceCard>
          </Motion.div>
        ) : (
          <Stack spacing={3}>
            {/* Flagship #1 (Harmonia) Full-Width 12-Col Editorial Case Study + Interactive Practice Room */}
            <AnimatePresence mode="popLayout">
              {flagshipProject && (
                <Motion.div
                  key={flagshipProject.id}
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={CARD_SPRING}
                >
                  <SurfaceCard
                    interactive
                    sx={{
                      borderRadius: '12px',
                      p: { xs: 2.75, sm: 3.75, md: 4.5 },
                    }}
                  >
                    <Grid container spacing={{ xs: 3.5, md: 5 }} sx={{ alignItems: 'stretch' }}>
                      {/* Editorial Copy & Actions */}
                      <Grid size={{ xs: 12, md: 7 }}>
                        <Stack spacing={2.5} sx={{ height: '100%', justifyContent: 'space-between' }}>
                          <Stack spacing={2.25}>
                            <Box>
                              <Stack
                                direction="row"
                                spacing={1.25}
                                useFlexGap
                                sx={{ alignItems: 'center', flexWrap: 'wrap', mb: 1 }}
                              >
                                <Typography
                                  variant="overline"
                                  sx={{ color: accentColor, fontSize: '0.72rem' }}
                                >
                                  {flagshipBadgeLabel}
                                </Typography>
                                <Typography variant="caption" color="text.secondary">
                                  · {flagshipProject.year} · {t(flagshipProject.role)}
                                </Typography>
                              </Stack>

                              <Typography
                                variant="h3"
                                component="h3"
                                onClick={() => openProjectDrawer(flagshipProject.id)}
                                sx={{
                                  fontSize: { xs: '1.5rem', sm: '1.85rem' },
                                  color: 'text.primary',
                                  cursor: 'pointer',
                                  transition: 'color 180ms ease',
                                  '&:hover': { color: accentColor },
                                }}
                              >
                                {t(flagshipProject.title)}
                              </Typography>

                              <Typography
                                variant="body1"
                                color="text.secondary"
                                sx={{ mt: 1.25, maxWidth: '58ch' }}
                              >
                                {t(flagshipProject.tagline)}
                              </Typography>
                            </Box>

                            <Grid container spacing={2.5}>
                              <Grid size={{ xs: 12, sm: 6 }}>
                                <Typography
                                  variant="overline"
                                  sx={{
                                    color: accentColor,
                                    display: 'block',
                                    mb: 0.65,
                                    fontSize: '0.7rem',
                                  }}
                                >
                                  {t(labels.problem)}
                                </Typography>
                                <Typography variant="body2" color="text.secondary">
                                  {t(flagshipProject.problem)}
                                </Typography>
                              </Grid>

                              <Grid size={{ xs: 12, sm: 6 }}>
                                <Typography
                                  variant="overline"
                                  sx={{
                                    color: accentColor,
                                    display: 'block',
                                    mb: 0.65,
                                    fontSize: '0.7rem',
                                  }}
                                >
                                  {t(labels.highlights)}
                                </Typography>
                                <Typography variant="body2" color="text.secondary">
                                  {(flagshipProject.highlights[lang] || flagshipProject.highlights.en)[0]}
                                </Typography>
                              </Grid>
                            </Grid>

                            <Stack direction="row" useFlexGap sx={{ flexWrap: 'wrap', gap: 0.85 }}>
                              {flagshipProject.techStack.map((tech) => {
                                const isMatch = activeSkill && textMatchesSkill(tech, activeSkill);
                                return (
                                  <Box
                                    key={tech}
                                    sx={{
                                      px: 1.25,
                                      py: 0.45,
                                      borderRadius: '6px',
                                      fontFamily: '"JetBrains Mono", ui-monospace, monospace',
                                      fontSize: '0.74rem',
                                      fontWeight: isMatch ? 600 : 400,
                                      color: isMatch
                                        ? isDark
                                          ? '#93C5FD'
                                          : '#1D4ED8'
                                        : 'text.secondary',
                                      backgroundColor: isMatch ? cobaltTintBg : subtleSurface,
                                      border: `1px solid ${
                                        isMatch ? cobaltBorder : theme.palette.divider
                                      }`,
                                    }}
                                  >
                                    {tech}
                                  </Box>
                                );
                              })}
                            </Stack>
                          </Stack>

                          {/* Action Hierarchy: Primary Live Demo -> Secondary Case Study -> Tertiary GitHub */}
                          <Stack
                            direction="row"
                            spacing={1.25}
                            useFlexGap
                            sx={{
                              flexWrap: 'wrap',
                              alignItems: 'center',
                              pt: 2.25,
                              borderTop: `1px solid ${theme.palette.divider}`,
                            }}
                          >
                            {flagshipProject.demoUrl && (
                              <Button
                                component="a"
                                href={flagshipProject.demoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                size="small"
                                variant="contained"
                                className="editorial-trigger"
                                endIcon={
                                  <ArrowUpRight
                                    size={15}
                                    className="editorial-arrow"
                                    aria-hidden="true"
                                  />
                                }
                                sx={{ minHeight: 40, px: 2.25 }}
                              >
                                {t(labels.liveDemo)}
                              </Button>
                            )}

                            <Button
                              size="small"
                              variant={flagshipProject.demoUrl ? 'outlined' : 'contained'}
                              onClick={() => openProjectDrawer(flagshipProject.id)}
                              className="editorial-trigger"
                              endIcon={
                                <ArrowUpRight
                                  size={15}
                                  className="editorial-arrow"
                                  aria-hidden="true"
                                />
                              }
                              sx={{ minHeight: 40, px: 2.15 }}
                            >
                              {t(labels.viewDetails)}
                            </Button>

                            {flagshipProject.githubUrl && (
                              <Button
                                component="a"
                                href={flagshipProject.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                size="small"
                                variant="text"
                                startIcon={<GitHubIcon size={15} />}
                                sx={{ minHeight: 40, px: 1.5 }}
                              >
                                {t(labels.sourceCode)}
                              </Button>
                            )}
                          </Stack>
                        </Stack>
                      </Grid>

                      {/* Interactive Harmonia Practice Room Widget */}
                      <Grid size={{ xs: 12, md: 5 }}>
                        <HarmoniaPracticeDemo project={flagshipProject} lang={lang} t={t} />
                      </Grid>
                    </Grid>
                  </SurfaceCard>
                </Motion.div>
              )}
            </AnimatePresence>

            {/* Crisp 2-Column Architectural Grid for #2-#5 with Interactive Micro-Demos */}
            {gridProjects.length > 0 && (
              <Grid container spacing={2.5} sx={{ alignItems: 'stretch' }}>
                <AnimatePresence mode="popLayout">
                  {gridProjects.map((project, idx) => (
                    <Grid key={project.id} size={{ xs: 12, md: 6 }}>
                      <Motion.div
                        layout
                        initial={{ opacity: 0, y: 18 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.97 }}
                        viewport={{ once: true, amount: 0.12 }}
                        transition={{ ...CARD_SPRING, delay: idx * 0.05 }}
                        style={{ height: '100%' }}
                      >
                        <SurfaceCard
                          interactive
                          sx={{
                            height: '100%',
                            borderRadius: '12px',
                            p: { xs: 2.75, sm: 3.25 },
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'space-between',
                            gap: 2.25,
                          }}
                        >
                          <Stack spacing={1.75}>
                            {/* Repo Slug & Year Header */}
                            <Stack
                              direction="row"
                              spacing={1.5}
                              sx={{
                                alignItems: 'center',
                                justifyContent: 'space-between',
                              }}
                            >
                              <Stack
                                direction="row"
                                spacing={0.85}
                                sx={{ alignItems: 'center', minWidth: 0 }}
                              >
                                <Box
                                  sx={{
                                    color: accentColor,
                                    display: 'grid',
                                    placeItems: 'center',
                                    flexShrink: 0,
                                  }}
                                >
                                  <GitBranch size={13} aria-hidden="true" />
                                </Box>
                                <Typography
                                  variant="caption"
                                  sx={{
                                    color: accentColor,
                                    fontSize: '0.74rem',
                                    fontWeight: 500,
                                    overflowWrap: 'anywhere',
                                  }}
                                >
                                  {project.repoFullName}
                                </Typography>
                              </Stack>
                              <Typography
                                variant="caption"
                                color="text.secondary"
                                className="tabular-nums"
                                sx={{ flexShrink: 0 }}
                              >
                                {project.year}
                              </Typography>
                            </Stack>

                            {/* Title, Role & Tagline */}
                            <Box>
                              <Typography
                                variant="h5"
                                component="h3"
                                onClick={() => openProjectDrawer(project.id)}
                                sx={{
                                  color: 'text.primary',
                                  cursor: 'pointer',
                                  transition: 'color 180ms ease',
                                  '&:hover': { color: accentColor },
                                }}
                              >
                                {t(project.title)}
                              </Typography>
                              <Typography
                                variant="caption"
                                color="text.secondary"
                                sx={{ display: 'block', mt: 0.5 }}
                              >
                                {t(project.role)}
                              </Typography>
                              <Typography variant="body2" color="text.secondary" sx={{ mt: 1.25 }}>
                                {t(project.tagline)}
                              </Typography>
                            </Box>

                            {/* Interactive Architecture Micro-Panel */}
                            <ProjectMicroDemo projectId={project.id} lang={lang} t={t} />

                            {/* Verified Stats Badge (Tabular Mono) */}
                            {project.stats && (
                              <Box
                                className="tabular-nums"
                                sx={{
                                  alignSelf: 'flex-start',
                                  px: 1.25,
                                  py: 0.5,
                                  borderRadius: '6px',
                                  fontFamily: '"JetBrains Mono", ui-monospace, monospace',
                                  fontSize: '0.73rem',
                                  fontWeight: 500,
                                  color: 'text.primary',
                                  backgroundColor: subtleSurface,
                                  border: `1px solid ${theme.palette.divider}`,
                                }}
                              >
                                {t(project.stats)}
                              </Box>
                            )}

                            {/* Concise Tech Stack Tags */}
                            <Stack direction="row" useFlexGap sx={{ flexWrap: 'wrap', gap: 0.75 }}>
                              {project.techStack.map((tech) => {
                                const isMatch = activeSkill && textMatchesSkill(tech, activeSkill);
                                return (
                                  <Box
                                    key={tech}
                                    sx={{
                                      px: 1.1,
                                      py: 0.35,
                                      borderRadius: '6px',
                                      fontFamily: '"JetBrains Mono", ui-monospace, monospace',
                                      fontSize: '0.72rem',
                                      fontWeight: isMatch ? 600 : 400,
                                      color: isMatch
                                        ? isDark
                                          ? '#93C5FD'
                                          : '#1D4ED8'
                                        : 'text.secondary',
                                      backgroundColor: isMatch ? cobaltTintBg : 'transparent',
                                      border: `1px solid ${
                                        isMatch ? cobaltBorder : theme.palette.divider
                                      }`,
                                    }}
                                  >
                                    {tech}
                                  </Box>
                                );
                              })}
                            </Stack>
                          </Stack>

                          {/* Action Row */}
                          <Stack
                            direction="row"
                            spacing={1}
                            useFlexGap
                            sx={{
                              flexWrap: 'wrap',
                              alignItems: 'center',
                              pt: 2,
                              borderTop: `1px solid ${theme.palette.divider}`,
                            }}
                          >
                            {project.demoUrl ? (
                              <>
                                <Button
                                  component="a"
                                  href={project.demoUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  size="small"
                                  variant="contained"
                                  className="editorial-trigger"
                                  endIcon={
                                    <ArrowUpRight
                                      size={14}
                                      className="editorial-arrow"
                                      aria-hidden="true"
                                    />
                                  }
                                >
                                  {t(labels.liveDemo)}
                                </Button>
                                <Button
                                  size="small"
                                  variant="outlined"
                                  onClick={() => openProjectDrawer(project.id)}
                                  className="editorial-trigger"
                                  endIcon={
                                    <ArrowUpRight
                                      size={14}
                                      className="editorial-arrow"
                                      aria-hidden="true"
                                    />
                                  }
                                >
                                  {t(labels.viewDetails)}
                                </Button>
                              </>
                            ) : (
                              <Button
                                size="small"
                                variant="outlined"
                                onClick={() => openProjectDrawer(project.id)}
                                className="editorial-trigger"
                                endIcon={
                                  <ArrowUpRight
                                    size={14}
                                    className="editorial-arrow"
                                    aria-hidden="true"
                                  />
                                }
                              >
                                {t(labels.viewDetails)}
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
                                startIcon={<GitHubIcon size={14} />}
                              >
                                {t(labels.sourceCode)}
                              </Button>
                            )}

                            {project.secondaryGithubUrl && (
                              <Button
                                component="a"
                                href={project.secondaryGithubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                size="small"
                                variant="text"
                                startIcon={<GitHubIcon size={14} />}
                              >
                                {secondaryRepoLabel}
                              </Button>
                            )}
                          </Stack>
                        </SurfaceCard>
                      </Motion.div>
                    </Grid>
                  ))}
                </AnimatePresence>
              </Grid>
            )}
          </Stack>
        )}
      </Container>
    </Box>
  );
}
