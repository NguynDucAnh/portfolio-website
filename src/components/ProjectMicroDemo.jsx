import { useState } from 'react';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { alpha, useTheme } from '@mui/material/styles';
import { AnimatePresence, motion as Motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useAppSettings } from '../context/AppSettingsContext';

const MICRO_DEMOS = {
  'harmonia-web': {
    eyebrow: { en: 'ROLE WORKSPACES', vi: 'KHÔNG GIAN VAI TRÒ' },
    connected: false,
    steps: [
      {
        id: 'director',
        label: '/director',
        tag: { en: 'Choir Director', vi: 'Ca trưởng' },
        detail: {
          en: 'Song lists, rehearsals, attendance, service rosters and practice reviews.',
          vi: 'Danh sách bài hát, lịch tập, điểm danh, phân công phục vụ và chấm bài luyện tập.',
        },
      },
      {
        id: 'priest',
        label: '/priest',
        tag: { en: 'Parish Priest', vi: 'Cha xứ' },
        detail: {
          en: 'Liturgical programs and calendar, song-list approval and readiness tracking.',
          vi: 'Chương trình và lịch phụng vụ, duyệt danh sách bài hát, theo dõi tình hình chuẩn bị.',
        },
      },
      {
        id: 'admin',
        label: '/admin',
        tag: { en: 'Parish Admin', vi: 'Quản trị viên' },
        detail: {
          en: 'Accounts and roles, choirs, join requests, shared catalogs and the activity log.',
          vi: 'Tài khoản và vai trò, ca đoàn, đơn gia nhập, danh mục dùng chung và nhật ký hoạt động.',
        },
      },
    ],
  },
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
        tag: 'Prisma · BullMQ',
        detail: {
          en: 'PostgreSQL via Prisma holds learning paths, credits and material orders; BullMQ on Redis runs background jobs such as thumbnails.',
          vi: 'PostgreSQL qua Prisma lưu lộ trình học, Credit và đơn học liệu; BullMQ trên Redis chạy các tác vụ nền như tạo ảnh thu nhỏ.',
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
          en: 'Team feature: the upload page previews DOCX files right in the browser.',
          vi: 'Phần của nhóm: trang tải lên xem trước file DOCX ngay trên trình duyệt.',
        },
      },
      {
        id: 'xlsx',
        label: 'XLSX',
        tag: 'read-excel-file',
        detail: {
          en: 'Team feature: the upload page reads XLSX files in the browser and shows them as tables.',
          vi: 'Phần của nhóm: trang tải lên đọc file XLSX ngay trên trình duyệt và hiện thành bảng.',
        },
      },
      {
        id: 'citation',
        label: 'AI Citation [1]',
        tag: 'Snippet + Preview',
        detail: {
          en: 'Each answer lists its sources with a snippet, and a source can be opened to preview the document.',
          vi: 'Mỗi câu trả lời kèm danh sách nguồn có đoạn trích, và mở được nguồn để xem tài liệu.',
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
        tag: 'Authorization header',
        detail: {
          en: 'The client sends the token with each protected request, and the API verifies it before changing data.',
          vi: 'Giao diện gửi token kèm mỗi yêu cầu cần đăng nhập, API kiểm tra token trước khi thay đổi dữ liệu.',
        },
      },
      {
        id: 'quizzes',
        label: 'GET /quizzes',
        tag: 'React state',
        detail: {
          en: 'Loads a quiz, scores it in the browser on submit, and feeds the admin quiz screens.',
          vi: 'Tải đề thi, chấm điểm ngay trên trình duyệt khi nộp bài và cấp dữ liệu cho trang quản lý đề.',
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
          en: 'Code-split WebGL canvas with IntersectionObserver off-screen pause & mobile lite fallback.',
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

const PILL_SPRING = {
  type: 'spring',
  stiffness: 440,
  damping: 32,
};

/** Small interactive panel in the case-study drawer: pick a layer or role, read what it does. */
export default function ProjectMicroDemo({ projectId }) {
  const { lang, t } = useAppSettings();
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
            fontSize: '0.75rem',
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
            fontSize: '0.75rem',
            color: accentColor,
            fontWeight: 500,
          }}
        >
          {t(activeStep.tag)}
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
                  minHeight: { xs: 44, md: 28 },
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
                  fontSize: '0.75rem',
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
              color="textSecondary"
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
