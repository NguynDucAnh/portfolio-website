/**
 * ============================================================================
 * PORTFOLIO CONFIGURATION & DATA (BILINGUAL: EN / VI)
 * ============================================================================
 * Verified directly against https://github.com/NguynDucAnh and authored
 * organization repositories (Harmonia-FA26SE066-GFA143/Harmonia-Web,
 * memora-alpha/skillhub, trieu-teach/SWPBl3).
 */

export const SITE_CONFIG = {
  siteUrl: 'https://portfolio-website-three-beta-38.vercel.app/',
  defaultLang: 'en', // 'en' | 'vi'
  defaultTheme: 'dark', // 'dark' | 'light'
  /**
   * Place your CV PDF inside `public/cv/` (e.g. `public/cv/Nguyen-Duc-Anh-Frontend-CV.pdf`)
   * and set `hasCvFile: true`, or point `cvUrl` to an external link.
   * CV buttons stay hidden while `hasCvFile` is false.
   */
  cvUrl: '/cv/Nguyen-Duc-Anh-Frontend-CV.pdf',
  hasCvFile: false,
  /**
   * Optional Formspree endpoint (e.g. 'https://formspree.io/f/xxxxxxx').
   * Leave empty to seamlessly compose via the visitor's default email client (mailto:).
   */
  formspreeEndpoint: '',
  model3d: {
    path: '',
    name: 'Interactive Studio Display & Harmonic Array',
    author: 'Nguyen Duc Anh',
    source: 'Procedural React Three Fiber',
    sourceUrl: '',
    license: 'Custom R3F',
    sizeLabel: '0 KB external GLB (procedural PBR)',
  },
};

export const PROFILE = {
  monogram: 'DA.',
  fullName: {
    en: 'Nguyen Duc Anh',
    vi: 'Nguyễn Đức Anh',
  },
  role: {
    en: 'Frontend & Full-Stack Web Developer',
    vi: 'Lập trình viên Frontend & Full-Stack Web',
  },
  location: {
    en: 'Ho Chi Minh City, Vietnam',
    vi: 'TP. Hồ Chí Minh, Việt Nam',
  },
  email: 'nguyenducanh20040115@gmail.com',
  availability: {
    en: 'Open to Frontend Developer Roles',
    vi: 'Sẵn sàng cho vị trí Frontend Developer',
  },
  socials: [
    {
      id: 'github',
      label: 'GitHub',
      handle: '@NguynDucAnh',
      url: 'https://github.com/NguynDucAnh',
    },
    {
      id: 'email',
      label: 'Email',
      handle: 'nguyenducanh20040115@gmail.com',
      url: 'mailto:nguyenducanh20040115@gmail.com',
    },
  ],
};

export const HERO_CONTENT = {
  greeting: {
    en: 'Hi, I am',
    vi: 'Xin chào, tôi là',
  },
  headline: {
    en: 'Engineering resilient, type-safe React & Next.js web applications.',
    vi: 'Xây dựng ứng dụng web React & Next.js bền vững, chặt chẽ và giàu tương tác.',
  },
  subheadline: {
    en: 'Software Engineering undergraduate at FPT University (HCMC) building production TypeScript interfaces — from real-time choir & sheet-music operations (Harmonia) to full-stack Next.js/NestJS monorepos (SkillHub).',
    vi: 'Sinh viên Kỹ thuật Phần mềm tại Đại học FPT (TP. HCM) chuyên xây dựng giao diện TypeScript thực chiến — từ nền tảng điều phối ca đoàn thời gian thực (Harmonia) đến hệ thống monorepo Next.js/NestJS (SkillHub).',
  },
  ctaProjects: {
    en: 'Explore Selected Work',
    vi: 'Xem dự án tiêu biểu',
  },
  ctaCv: {
    en: 'Download CV',
    vi: 'Tải CV',
  },
  ctaContact: {
    en: 'Get in Touch',
    vi: 'Liên hệ ngay',
  },
  metrics: [
    {
      value: 'React · TS',
      label: { en: 'React 19 & Next.js 16', vi: 'React 19 & Next.js 16' },
    },
    {
      value: '270+ PRs',
      label: { en: 'Merged on GitHub', vi: 'PR đã gộp trên GitHub' },
    },
    {
      value: 'Real-time UI',
      label: { en: 'SignalR, Audio & 3D', vi: 'SignalR, Audio & 3D' },
    },
  ],
};

export const ABOUT_CONTENT = {
  sectionIndex: '04',
  title: {
    en: 'About Me',
    vi: 'Giới thiệu',
  },
  subtitle: {
    en: 'Shipping complex, role-based web products with strict TypeScript discipline and visual craft.',
    vi: 'Phát triển sản phẩm web đa vai trò phức tạp với kỷ luật TypeScript chặt chẽ và tư duy UI chỉn chu.',
  },
  paragraphs: {
    en: [
      'I am Nguyen Duc Anh, a Software Engineering student at FPT University (Ho Chi Minh City) focused on Frontend Engineering and Full-Stack TypeScript web applications. Across my capstone and team repositories, I have shipped 270+ pull requests spanning multi-role portals, real-time notifications, interactive sheet-music & audio tooling, and AI-assisted study workspaces.',
      'My daily toolkit centers on React 19, strict TypeScript, Next.js 16, Material-UI, Ant Design 6, and TanStack Query — complemented by hands-on backend work with NestJS, Express, Prisma/PostgreSQL, and MongoDB so I can align frontend architecture tightly with real API contracts.',
    ],
    vi: [
      'Tôi là Nguyễn Đức Anh, sinh viên ngành Kỹ thuật Phần mềm tại Đại học FPT (TP. Hồ Chí Minh), tập trung vào lập trình Frontend và ứng dụng Web Full-Stack với TypeScript. Qua đồ án tốt nghiệp và các dự án nhóm, tôi đã đóng góp hơn 270 pull request cho các hệ thống đa vai trò, thông báo thời gian thực, công cụ bản nhạc/âm thanh tương tác và không gian học tập tích hợp AI.',
      'Hệ công nghệ chính của tôi gồm React 19, TypeScript strict, Next.js 16, Material-UI, Ant Design 6 và TanStack Query — kết hợp kinh nghiệm làm việc trực tiếp với NestJS, Express, Prisma/PostgreSQL và MongoDB để đồng bộ chặt chẽ giữa giao diện và hợp đồng API thực tế.',
    ],
  },
  pillars: [
    {
      icon: 'layers',
      title: { en: 'Type-Safe Product Architecture', vi: 'Kiến trúc Web Type-Safe' },
      description: {
        en: 'Feature-sliced React & Next.js codebases backed by strict TypeScript, TanStack Query, and clear role-based routing.',
        vi: 'Tổ chức mã nguồn React & Next.js theo từng nghiệp vụ với TypeScript strict, TanStack Query và phân quyền tuyến rõ ràng.',
      },
    },
    {
      icon: 'gauge',
      title: { en: 'Quality & Test Discipline', vi: 'Kiểm thử & Độ tin cậy' },
      description: {
        en: 'Unit tests (Vitest), E2E suites (Playwright), strict linting (ESLint/Oxlint), and route-level code splitting for fast loads.',
        vi: 'Kiểm thử đơn vị (Vitest), E2E (Playwright), lint chặt chẽ (ESLint/Oxlint) và tách bundle theo route để tải trang nhanh.',
      },
    },
    {
      icon: 'sparkles',
      title: { en: 'Rich Interactive Media & UI', vi: 'Giao diện & Tương tác Chuyên sâu' },
      description: {
        en: 'Custom design systems, real-time SignalR feeds, interactive MusicXML/audio waveforms, and accessible 3D WebGL experiences.',
        vi: 'Hệ thống design token nhất quán, dữ liệu thời gian thực SignalR, bản nhạc/sóng âm tương tác và đồ họa 3D WebGL tối ưu.',
      },
    },
  ],
};

export const SKILLS_CONTENT = {
  sectionIndex: '02',
  title: {
    en: 'Tech Stack & Skills',
    vi: 'Công nghệ & Kỹ năng',
  },
  subtitle: {
    en: 'Technologies actively used across my production, capstone, and full-stack GitHub repositories.',
    vi: 'Các công nghệ được sử dụng thực tế xuyên suốt đồ án tốt nghiệp và các dự án trên GitHub.',
  },
  groups: [
    {
      id: 'core-fe',
      icon: 'code',
      title: { en: 'Core Frontend', vi: 'Nền tảng Frontend' },
      description: {
        en: 'Type-safe component engineering and modern React frameworks.',
        vi: 'Phát triển giao diện an toàn kiểu dữ liệu với hệ sinh thái React hiện đại.',
      },
      items: [
        'TypeScript (Strict)',
        'React 19',
        'Next.js 16',
        'JavaScript (ES6+)',
        'HTML5 & CSS3',
      ],
    },
    {
      id: 'ui-styling',
      icon: 'palette',
      title: { en: 'UI Systems, Media & 3D', vi: 'Hệ thống UI, Media & 3D' },
      description: {
        en: 'Design systems, data visualization, audio/notation engines, and WebGL.',
        vi: 'Hệ thống thiết kế, biểu đồ dữ liệu, công cụ bản nhạc/sóng âm và đồ họa 3D.',
      },
      items: [
        'Material-UI (MUI)',
        'Ant Design 6',
        'Tailwind CSS',
        'Three.js & R3F',
        'Recharts',
        'Verovio & WaveSurfer.js',
      ],
    },
    {
      id: 'state-api',
      icon: 'database',
      title: { en: 'State, Realtime & Backend', vi: 'State, Realtime & Backend' },
      description: {
        en: 'Server-state caching, real-time sockets, and full-stack REST APIs.',
        vi: 'Quản lý state phía server, kết nối thời gian thực và xây dựng REST API.',
      },
      items: [
        'TanStack Query 5',
        'Redux Toolkit',
        'React Router',
        'SignalR',
        'NestJS & Express',
        'PostgreSQL (Prisma) & MongoDB',
      ],
    },
    {
      id: 'tools',
      icon: 'wrench',
      title: { en: 'Testing, Build & Workflow', vi: 'Kiểm thử, Build & Quy trình' },
      description: {
        en: 'Monorepo tooling, automated testing, strict linting, and cloud deploys.',
        vi: 'Công cụ monorepo, kiểm thử tự động, kiểm soát chất lượng mã và triển khai cloud.',
      },
      items: [
        'Vite',
        'Vitest & Testing Library',
        'Playwright (E2E)',
        'pnpm & Turborepo',
        'Git & GitHub PRs',
        'Vercel & Oxlint / ESLint',
      ],
    },
  ],
};

export const PROJECTS_CONTENT = {
  sectionIndex: '01',
  title: {
    en: 'Selected Projects',
    vi: 'Dự án tiêu biểu',
  },
  subtitle: {
    en: 'Real engineering work verified from my GitHub — spanning my capstone platform, team monorepos, and full-stack web apps.',
    vi: 'Các dự án kỹ thuật thực tế từ GitHub — từ đồ án tốt nghiệp, monorepo nhóm đến ứng dụng web full-stack.',
  },
  filters: [
    { id: 'all', label: { en: 'All Work', vi: 'Tất cả' } },
    { id: 'frontend', label: { en: 'Frontend / UI', vi: 'Frontend / UI' } },
    { id: 'fullstack', label: { en: 'Full-Stack', vi: 'Full-Stack' } },
  ],
  labels: {
    problem: { en: 'Problem', vi: 'Bài toán' },
    role: { en: 'Role', vi: 'Vai trò' },
    highlights: { en: 'Technical Highlights', vi: 'Điểm nhấn kỹ thuật' },
    liveDemo: { en: 'Live Demo', vi: 'Xem Demo' },
    sourceCode: { en: 'Source Code', vi: 'Mã nguồn' },
    viewDetails: { en: 'Case Study', vi: 'Chi tiết' },
    close: { en: 'Close', vi: 'Đóng' },
  },
  items: [
    {
      id: 'harmonia-web',
      category: 'frontend',
      featured: true,
      year: '2026',
      accent: '#2563EB',
      repoFullName: 'Harmonia-FA26SE066-GFA143/Harmonia-Web',
      summary: {
        en: 'Priests and choir directors prepare each Mass together: song lists, rehearsals and service assignments.',
        vi: 'Cha xứ và Ca trưởng cùng chuẩn bị Thánh lễ: duyệt bài hát, lên lịch tập và phân công phục vụ.',
      },
      stats: {
        en: '350+ commits · 220+ PRs · Live on Vercel',
        vi: '350+ commits · 220+ PRs · Đang chạy trên Vercel',
      },
      title: {
        en: 'Harmonia — Parish Choir & Liturgical Music Platform',
        vi: 'Harmonia — Nền tảng Điều phối Ca đoàn & Âm nhạc Phụng vụ',
      },
      tagline: {
        en: 'FPT University Capstone web client connecting priests, choir directors, and admins with interactive sheet music, rehearsals, and real-time SignalR alerts.',
        vi: 'Ứng dụng web đồ án tốt nghiệp ĐH FPT kết nối Cha xứ, Ca trưởng và Quản trị viên với phòng tập bản nhạc tương tác, lịch phụng vụ và thông báo SignalR thời gian thực.',
      },
      role: {
        en: 'Lead Web Frontend Developer (Capstone FA26SE066)',
        vi: 'Lead Web Frontend Developer (Đồ án tốt nghiệp FA26SE066)',
      },
      problem: {
        en: 'Parish choir preparation was fragmented across chat apps, PDFs, and spreadsheets — leaving directors without a single view of missing songs, rehearsal readiness, or member assignments.',
        vi: 'Công tác chuẩn bị của ca đoàn bị phân mảnh qua nhóm chat, file PDF và bảng tính — khiến Ca trưởng khó nắm ngay bài hát còn thiếu, tiến độ tập luyện và phân công phục vụ.',
      },
      highlights: {
        en: [
          'Sole web frontend author (350+ commits, 220+ PRs, 3.6 MB strict TypeScript) delivering 3 dedicated role workspaces (/director, /priest, /admin), URL-synced sheet-music library, and Recharts analytics.',
          'Built an interactive Practice Room integrating Verovio (live MusicXML note highlighting & auto-scroll), WaveSurfer.js audio waveforms, synced lyrics, MIDI speed control (0.75×–1.15×), and rehearsal recording.',
          'Wired TanStack Query 5, React Router 8, Ant Design 6, and @microsoft/signalr real-time to-do drawers, backed by 140+ Vitest test files, a Playwright E2E test for the practice score viewer, and security headers on Vercel.',
        ],
        vi: [
          'Phụ trách chính toàn bộ Web Frontend (350+ commits, 220+ PRs, 3.6 MB TypeScript strict) với 3 không gian vai trò (/director, /priest, /admin), kho bài hát đồng bộ URL và báo cáo biểu đồ Recharts.',
          'Xây dựng Phòng luyện tập tích hợp Verovio (tô sáng nốt đang hát & tự cuộn trang), sóng âm WaveSurfer.js, lời chạy theo nhạc, chỉnh tốc độ MIDI/audio (0,75×–1,15×) và thu âm buổi tập.',
          'Triển khai TanStack Query 5, React Router 8, Ant Design 6 và thông báo tức thì @microsoft/signalr, kiểm chứng bằng hơn 140 file test Vitest, một bài test E2E Playwright cho trình xem bản nhạc và các header bảo mật trên Vercel.',
        ],
      },
      techStack: [
        'React 19',
        'TypeScript',
        'TanStack Query 5',
        'SignalR',
        'Ant Design 6',
        'Verovio & WaveSurfer.js',
        'Playwright & Vitest',
      ],
      githubUrl: 'https://github.com/Harmonia-FA26SE066-GFA143/Harmonia-Web',
      demoUrl: 'https://harmonia-web-ten.vercel.app',
    },
    {
      id: 'skillhub-monorepo',
      category: 'fullstack',
      featured: true,
      year: '2026',
      accent: '#3B82F6',
      repoFullName: 'memora-alpha/skillhub',
      summary: {
        en: 'People teach and learn skills from each other and trade study materials, paying with in-app credits.',
        vi: 'Mọi người dạy và học kỹ năng từ nhau, mua bán học liệu và thanh toán bằng Credit trong ứng dụng.',
      },
      stats: {
        en: '121 commits · 18 PRs · Monorepo',
        vi: '121 commits · 18 PRs · Monorepo',
      },
      title: {
        en: 'SkillHub — Peer Skill-Sharing Platform',
        vi: 'SkillHub — Nền tảng Chia sẻ & Học Kỹ năng Cộng đồng',
      },
      tagline: {
        en: 'Multi-workspace pnpm & Turborepo monorepo powering a Next.js 16 web app and NestJS API for peer mentoring, study materials, and credit fee policies.',
        vi: 'Hệ thống monorepo pnpm & Turborepo gồm Next.js 16 và NestJS phục vụ kết nối trao đổi kỹ năng, kho học liệu và chính sách phí tín chỉ có phiên bản.',
      },
      role: {
        en: 'Full-Stack Web Contributor (Next.js & NestJS)',
        vi: 'Full-Stack Web Contributor (Next.js & NestJS)',
      },
      problem: {
        en: 'Peer learning marketplaces require cohesive user, staff, and admin workflows alongside auditable credit fee rules and safe buyer/review material transactions.',
        vi: 'Nền tảng trao đổi kỹ năng cần luồng giao diện đồng nhất cho người dùng, nhân viên và quản trị viên song song với quy tắc phí tín chỉ minh bạch và giao dịch học liệu an toàn.',
      },
      highlights: {
        en: [
          'Redesigned both the user-facing web experience (PR #115) and Admin/Staff operational portals (PR #117) in the Next.js 16 + React 19 + TanStack Query workspace to match SRS 1.7 workflows.',
          'Implemented configurable, versioned credit fee policies with draft-locking safeguards (PR #123, #140) spanning the Next.js UI and NestJS credit service.',
          'Hardened study-material purchase and review flows (PR #104, #106) and learning-path scheduling validation (PR #64) in the NestJS + Prisma/PostgreSQL API.',
        ],
        vi: [
          'Thiết kế lại toàn diện giao diện người dùng cuối (PR #115) và cổng quản trị Admin/Staff (PR #117) trong workspace Next.js 16 + React 19 + TanStack Query theo đặc tả SRS 1.7.',
          'Xây dựng tính năng cấu hình chính sách phí tín chỉ theo phiên bản kèm cơ chế khóa bản nháp (PR #123, #140) xuyên suốt frontend Next.js và dịch vụ NestJS.',
          'Gia cố luồng mua & đánh giá học liệu (PR #104, #106) và kiểm tra ràng buộc lịch học (PR #64) trong API NestJS + Prisma/PostgreSQL.',
        ],
      },
      techStack: [
        'Next.js 16',
        'TypeScript',
        'NestJS',
        'Prisma / PostgreSQL',
        'MongoDB & Redis',
        'Turborepo & pnpm',
      ],
      githubUrl: 'https://github.com/memora-alpha/skillhub',
      demoUrl: '',
    },
    {
      id: 'documind-ai',
      category: 'frontend',
      featured: true,
      year: '2026',
      accent: '#1D4ED8',
      repoFullName: 'trieu-teach/SWPBl3',
      summary: {
        en: 'Upload study documents, preview them in the browser and ask AI for answers that cite their sources.',
        vi: 'Tải tài liệu học tập lên, xem ngay trên web và hỏi AI với câu trả lời có trích dẫn nguồn.',
      },
      stats: {
        en: '10 PRs · Multi-role AI Workspace',
        vi: '10 PRs · Hệ thống AI đa vai trò',
      },
      title: {
        en: 'DocuMind — AI Study Document Platform',
        vi: 'DocuMind — Nền tảng Tài liệu Học tập AI Trích dẫn Nguồn',
      },
      tagline: {
        en: 'React 19 + Material-UI 9 web application for uploading, previewing, and chatting with study documents using source-cited AI alongside moderation and subscription portals.',
        vi: 'Ứng dụng React 19 + Material-UI 9 cho phép tải lên, xem trước tài liệu và hỏi đáp AI có trích dẫn nguồn, kèm cổng kiểm duyệt và quản trị gói đăng ký.',
      },
      role: {
        en: 'Frontend Developer (SWP Team Project)',
        vi: 'Frontend Developer (Dự án nhóm SWP)',
      },
      problem: {
        en: 'Students reviewing dense course materials needed cited AI answers and instant document previews, while moderators and admins needed structured violation, appeal, and subscription controls.',
        vi: 'Sinh viên cần công cụ hỏi đáp AI có trích dẫn nguồn và xem trước tài liệu ngay trên trình duyệt, trong khi quản trị viên cần hệ thống kiểm duyệt vi phạm, khiếu nại và gói dịch vụ rõ ràng.',
      },
      highlights: {
        en: [
          'Wrote most of the AI chat: streamed (SSE) replies with retry and abort, conversation history, source selection from the library, and citations that open the source document.',
          'Built the Document AI Workspace, which pairs a document with a chat assistant, plus answer ratings, document ratings and the top-rated list.',
          'Added moderation flows to the team app: report review, document appeals and the moderator appeal queue, behind role-based routes.',
        ],
        vi: [
          'Viết phần lớn tính năng chat AI: trả lời theo luồng (SSE) có thử lại và dừng, lịch sử hội thoại, chọn nguồn từ thư viện và trích dẫn mở được tài liệu gốc.',
          'Xây dựng Không gian AI cho tài liệu, đặt tài liệu cạnh trợ lý chat, cùng phần đánh giá câu trả lời, đánh giá tài liệu và danh sách được đánh giá cao.',
          'Bổ sung luồng kiểm duyệt cho ứng dụng của nhóm: xử lý báo cáo, khiếu nại tài liệu và hàng chờ khiếu nại của Moderator, theo phân quyền tuyến.',
        ],
      },
      techStack: [
        'React 19',
        'Material-UI 9',
        'Firebase',
        'Recharts',
        'Vite 5',
        'React Router 7',
        'Axios',
      ],
      githubUrl: 'https://github.com/trieu-teach/SWPBl3',
      demoUrl: '',
    },
    {
      id: 'simplequiz-fullstack',
      category: 'fullstack',
      featured: false,
      year: '2026',
      accent: '#0284C7',
      repoFullName: 'NguynDucAnh/AS4_FE',
      summary: {
        en: 'Learners take quizzes online, while admins manage questions and quizzes in their own area.',
        vi: 'Người học làm bài trắc nghiệm trực tuyến, quản trị viên soạn câu hỏi và đề thi ở khu vực riêng.',
      },
      stats: {
        en: 'Solo Full-Stack · Paired FE + BE Repos',
        vi: 'Full-Stack Cá nhân · Cặp Repo FE + BE',
      },
      title: {
        en: 'SimpleQuiz — Full-Stack Quiz & Auth Platform',
        vi: 'SimpleQuiz — Hệ thống Trắc nghiệm & Xác thực Full-Stack',
      },
      tagline: {
        en: 'End-to-end MERN quiz application pairing a Redux Toolkit + React 19 client (AS4_FE) with a JWT-secured Express 5 & MongoDB REST API (AS3_BE_Auth).',
        vi: 'Ứng dụng trắc nghiệm MERN hoàn chỉnh kết nối frontend React 19 + Redux Toolkit (AS4_FE) với REST API Express 5 & MongoDB bảo mật JWT (AS3_BE_Auth).',
      },
      role: {
        en: 'Solo Full-Stack Developer',
        vi: 'Full-Stack Developer (Cá nhân)',
      },
      problem: {
        en: 'Building a reliable assessment tool requires clean separation between student quiz-taking flows, admin question/quiz CRUD, and stateless JWT role authorization.',
        vi: 'Một hệ thống trắc nghiệm tin cậy cần tách bạch luồng làm bài của người dùng, nghiệp vụ CRUD câu hỏi/đề thi cho quản trị và phân quyền bảo mật bằng JWT.',
      },
      highlights: {
        en: [
          'Built the React 19 client (AS4_FE): sign-in state in a Redux Toolkit slice, quiz taking with instant scoring, and admin screens for users, questions and quizzes.',
          'Built the companion Express 5 + MongoDB/Mongoose REST API (AS3_BE_Auth) with bcryptjs password hashing, JWT sign-in, admin-only user management and author-only question edits.',
          'Documented the API (API_DOCUMENTATION.md, FRONTEND_API_REFERENCE.md) and prepared its deployment on Render.',
        ],
        vi: [
          'Xây dựng giao diện React 19 (AS4_FE): trạng thái đăng nhập trong Redux Toolkit, làm bài có chấm điểm ngay và các trang quản trị người dùng, câu hỏi, đề thi.',
          'Xây dựng REST API Express 5 + MongoDB/Mongoose đồng hành (AS3_BE_Auth) với mã hóa mật khẩu bcryptjs, đăng nhập JWT, quản lý người dùng chỉ dành cho admin và chỉ tác giả được sửa câu hỏi.',
          'Biên soạn tài liệu API (API_DOCUMENTATION.md, FRONTEND_API_REFERENCE.md) và chuẩn bị cấu hình triển khai API trên Render.',
        ],
      },
      techStack: [
        'React 19',
        'Redux Toolkit',
        'Express 5',
        'MongoDB / Mongoose',
        'JWT & bcryptjs',
        'Bootstrap 5',
      ],
      githubUrl: 'https://github.com/NguynDucAnh/AS4_FE',
      secondaryGithubUrl: 'https://github.com/NguynDucAnh/AS3_BE_Auth',
      demoUrl: '',
    },
    {
      id: 'interactive-3d-portfolio',
      category: 'frontend',
      featured: false,
      year: '2026',
      accent: '#60A5FA',
      repoFullName: 'NguynDucAnh/portfolio-website',
      summary: {
        en: 'The site you are viewing: English and Vietnamese, light and dark themes, and a 3D model you can rotate.',
        vi: 'Chính trang bạn đang xem: song ngữ Anh/Việt, nền sáng/tối và mô hình 3D xoay được.',
      },
      stats: {
        en: 'Live on Vercel · Bilingual EN/VI + 3D',
        vi: 'Đang chạy trên Vercel · Song ngữ + 3D',
      },
      title: {
        en: 'Interactive 3D Developer Portfolio',
        vi: 'Portfolio 3D Tương Tác Cá Nhân',
      },
      tagline: {
        en: 'Bilingual EN/VI React 19 + Material-UI 9.6 + Three.js portfolio engineered with adaptive WebGL rendering, Dark/Light tokens, and accessibility support.',
        vi: 'Trang portfolio song ngữ Anh/Việt xây dựng với React 19 + Material-UI 9.6 + Three.js, tối ưu hiệu năng WebGL thích ứng, Dark/Light mode và hỗ trợ khả năng tiếp cận.',
      },
      role: {
        en: 'Frontend Developer & UI Designer',
        vi: 'Frontend Developer & Thiết kế UI',
      },
      problem: {
        en: 'Developer portfolios often sacrifice load speed and accessibility for visual gimmicks, or stay completely static without demonstrating interactive UI craftsmanship.',
        vi: 'Nhiều trang portfolio hoặc đánh đổi tốc độ tải và khả năng tiếp cận lấy hiệu ứng nặng nề, hoặc quá đơn điệu không thể hiện rõ năng lực kỹ thuật giao diện.',
      },
      highlights: {
        en: [
          'Code-split Three.js & React Three Fiber into a lazy-loaded chunk with IntersectionObserver off-screen pausing, PerformanceMonitor adaptive DPR, and mobile lite fallback.',
          'Engineered unified MUI 9.6 Dark/Light design tokens, WCAG AA contrast ratios, reduced-motion support, and instant EN/VI language switching.',
          'Structured all portfolio content in a single verified bilingual data layer deployed continuously to Vercel with zero ESLint errors.',
        ],
        vi: [
          'Tách chunk Three.js & React Three Fiber bằng React.lazy, tự động tạm dừng render khi cuộn khỏi khung nhìn, thích ứng DPR theo FPS và chế độ gọn nhẹ cho di động.',
          'Xây dựng hệ thống design token MUI 9.6 Dark/Light đồng bộ, đảm bảo độ tương phản WCAG AA, hỗ trợ prefers-reduced-motion và chuyển đổi Anh/Việt tức thì.',
          'Tổ chức toàn bộ nội dung trong lớp dữ liệu song ngữ tách biệt, triển khai liên tục trên Vercel và kiểm soát sạch lỗi ESLint.',
        ],
      },
      techStack: [
        'React 19',
        'Vite 7',
        'Material-UI 9.6',
        'Three.js',
        'React Three Fiber',
        'Vercel',
      ],
      githubUrl: 'https://github.com/NguynDucAnh/portfolio-website',
      demoUrl: 'https://portfolio-website-three-beta-38.vercel.app/',
    },
  ],
};

export const EXPERIENCE_CONTENT = {
  sectionIndex: '03',
  title: {
    en: 'Experience & Education',
    vi: 'Hành trình & Học vấn',
  },
  subtitle: {
    en: 'Verified engineering milestones across my capstone project, collaborative product repos, and university degree.',
    vi: 'Các cột mốc kỹ thuật thực tế qua đồ án tốt nghiệp, dự án sản phẩm nhóm và chương trình đào tạo đại học.',
  },
  items: [
    {
      id: 'harmonia-capstone',
      type: 'milestone',
      period: { en: 'Sep 2026 — Dec 2026', vi: '09/2026 — 12/2026' },
      title: {
        en: 'Lead Web Frontend Developer — Harmonia Capstone',
        vi: 'Lead Web Frontend Developer — Đồ án Tốt nghiệp Harmonia',
      },
      organization: {
        en: 'FPT University Capstone · Group FA26SE066',
        vi: 'Đồ án Tốt nghiệp Đại học FPT · Nhóm FA26SE066',
      },
      description: {
        en: 'Architected and delivered the entire Harmonia-Web client (350+ commits, 220+ PRs) in strict TypeScript & React 19, integrating Verovio sheet-music rendering, WaveSurfer.js audio playback, SignalR real-time updates, and Playwright/Vitest test coverage aligned with a .NET backend team.',
        vi: 'Thiết kế và xây dựng toàn bộ ứng dụng Harmonia-Web (350+ commits, 220+ PRs) bằng TypeScript strict & React 19, tích hợp bản nhạc Verovio, sóng âm WaveSurfer.js, thông báo SignalR và kiểm thử Vitest/Playwright phối hợp cùng nhóm backend .NET.',
      },
      tags: ['React 19', 'TypeScript', 'Ant Design 6', 'TanStack Query', 'SignalR', 'Playwright'],
    },
    {
      id: 'team-fullstack-2026',
      type: 'milestone',
      period: { en: '2026', vi: '2026' },
      title: {
        en: 'Full-Stack & Frontend Product Engineering',
        vi: 'Phát triển Sản phẩm Web Full-Stack & Frontend',
      },
      organization: {
        en: 'SkillHub (memora-alpha) · DocuMind (SWPBl3) · Independent',
        vi: 'SkillHub (memora-alpha) · DocuMind (SWPBl3) · Dự án cá nhân',
      },
      description: {
        en: 'Shipped 121 commits across Next.js 16 and NestJS (PostgreSQL/Prisma, MongoDB, Redis) in the SkillHub Turborepo monorepo, built React 19 + MUI 9 AI document workflows for DocuMind, and developed solo MERN applications (SimpleQuiz) and interactive 3D web experiences.',
        vi: 'Đóng góp 121 commits trên Next.js 16 và NestJS (PostgreSQL/Prisma, MongoDB, Redis) trong monorepo SkillHub, phát triển giao diện tài liệu AI React 19 + MUI 9 cho DocuMind và tự xây dựng các dự án MERN (SimpleQuiz) cùng web 3D tương tác.',
      },
      tags: ['Next.js 16', 'NestJS', 'Material-UI 9', 'Redux Toolkit', 'PostgreSQL', 'MongoDB'],
    },
    {
      id: 'fpt-university',
      type: 'education',
      period: { en: '2022 — 2026', vi: '2022 — 2026' },
      title: {
        en: 'B.Sc. in Software Engineering',
        vi: 'Kỹ sư Kỹ thuật Phần mềm (Software Engineering)',
      },
      organization: {
        en: 'FPT University — Ho Chi Minh City',
        vi: 'Đại học FPT — Cơ sở TP. Hồ Chí Minh',
      },
      description: {
        en: 'Completed core software engineering curriculum spanning web architecture, database systems, software testing, and team capstone delivery — progressing from Java Web & SQL foundations to modern TypeScript/React full-stack engineering.',
        vi: 'Hoàn thiện nền tảng Kỹ thuật Phần mềm gồm kiến trúc web, hệ quản trị CSDL, kiểm thử phần mềm và triển khai đồ án nhóm — phát triển từ nền tảng Java Web & SQL đến kỹ thuật full-stack TypeScript/React hiện đại.',
      },
      tags: ['Software Engineering', 'TypeScript', 'Web Architecture', 'Testing & Agile'],
    },
  ],
};

export const CONTACT_CONTENT = {
  sectionIndex: '05',
  title: {
    en: 'Get In Touch',
    vi: 'Liên hệ',
  },
  subtitle: {
    en: 'Looking for a Frontend or Full-Stack TypeScript developer? Send a message or connect directly.',
    vi: 'Bạn đang tìm kiếm lập trình viên Frontend hoặc Full-Stack TypeScript? Hãy gửi tin nhắn hoặc kết nối trực tiếp.',
  },
  directTitle: {
    en: 'Direct Channels',
    vi: 'Kênh kết nối trực tiếp',
  },
  directDescription: {
    en: 'I typically respond within 24 hours. Happy to discuss Frontend Developer roles, React/Next.js product teams, or technical collaborations.',
    vi: 'Tôi thường phản hồi trong vòng 24 giờ. Rất sẵn lòng trao đổi về cơ hội Frontend Developer, dự án React/Next.js hoặc hợp tác kỹ thuật.',
  },
  copyEmail: { en: 'Copy email', vi: 'Sao chép email' },
  copiedToast: { en: 'Email copied to clipboard!', vi: 'Đã sao chép địa chỉ email!' },
  form: {
    nameLabel: { en: 'Your Name', vi: 'Họ và tên' },
    namePlaceholder: { en: 'Alex Tran', vi: 'Nguyễn Văn A' },
    emailLabel: { en: 'Email Address', vi: 'Địa chỉ Email' },
    emailPlaceholder: { en: 'you@company.com', vi: 'ban@congty.com' },
    messageLabel: { en: 'Message', vi: 'Nội dung tin nhắn' },
    messagePlaceholder: {
      en: 'Tell me about your team, role, or project...',
      vi: 'Chia sẻ thêm về vị trí tuyển dụng, đội ngũ hoặc dự án của bạn...',
    },
    submit: { en: 'Send Message', vi: 'Gửi tin nhắn' },
    sending: { en: 'Sending...', vi: 'Đang gửi...' },
    helperMailto: {
      en: 'Opens your email app with this message filled in, ready for you to send.',
      vi: 'Mở ứng dụng email với nội dung đã điền sẵn, bạn chỉ cần bấm gửi.',
    },
    successToast: {
      en: 'Message ready! Thank you for reaching out.',
      vi: 'Tin nhắn đã sẵn sàng! Cảm ơn bạn đã liên hệ.',
    },
    errorToast: {
      en: 'Could not send right now. Please email me directly instead.',
      vi: 'Không thể gửi lúc này. Vui lòng gửi trực tiếp qua email nhé.',
    },
    errors: {
      nameRequired: { en: 'Please enter your name.', vi: 'Vui lòng nhập họ và tên.' },
      emailRequired: { en: 'Please enter your email address.', vi: 'Vui lòng nhập địa chỉ email.' },
      emailInvalid: {
        en: 'Please enter a valid email address (e.g. name@domain.com).',
        vi: 'Địa chỉ email chưa đúng định dạng (VD: ten@domain.com).',
      },
      messageRequired: {
        en: 'Please write at least 10 characters so I can respond meaningfully.',
        vi: 'Vui lòng nhập ít nhất 10 ký tự để tôi có thể phản hồi đầy đủ.',
      },
    },
  },
};

export const UI_LABELS = {
  skipToContent: { en: 'Skip to main content', vi: 'Bỏ qua đến nội dung chính' },
  nav: {
    about: { en: 'About', vi: 'Giới thiệu' },
    skills: { en: 'Skills', vi: 'Kỹ năng' },
    projects: { en: 'Projects', vi: 'Dự án' },
    experience: { en: 'Experience', vi: 'Hành trình' },
    contact: { en: 'Contact', vi: 'Liên hệ' },
  },
  themeToggle: {
    toLight: { en: 'Switch to light mode', vi: 'Chuyển sang giao diện sáng' },
    toDark: { en: 'Switch to dark mode', vi: 'Chuyển sang giao diện tối' },
  },
  langToggle: {
    label: { en: 'Switch language to Vietnamese', vi: 'Chuyển ngôn ngữ sang tiếng Anh' },
  },
  scene3d: {
    ariaLabel: {
      en: 'Interactive 3D developer showcase. Drag to rotate 360 degrees and click to cycle featured project views.',
      vi: 'Mô hình 3D tương tác giới thiệu dự án. Kéo để xoay 360 độ và nhấn để chuyển đổi góc nhìn dự án.',
    },
    dragHint: { en: 'Drag to orbit · Click to cycle', vi: 'Kéo để xoay · Nhấn để chuyển' },
    loading: { en: 'Loading 3D showcase...', vi: 'Đang tải không gian 3D...' },
    pauseRotate: { en: 'Pause rotation', vi: 'Tạm dừng xoay' },
    playRotate: { en: 'Resume rotation', vi: 'Tiếp tục xoay' },
    resetView: { en: 'Reset view', vi: 'Đặt lại góc nhìn' },
    enable3dMobile: { en: 'Launch Interactive 3D View', vi: 'Bật chế độ xem 3D tương tác' },
    mobileNotice: {
      en: 'Lightweight mode active for mobile battery & smooth scrolling.',
      vi: 'Đang ở chế độ gọn nhẹ cho di động để cuộn mượt và tiết kiệm pin.',
    },
    webglFallbackTitle: {
      en: 'Interactive 3D Preview Unavailable',
      vi: 'Không thể khởi tạo khung hình 3D WebGL',
    },
    webglFallbackBody: {
      en: 'Your browser or device currently limits WebGL rendering. All portfolio content remains fully interactive.',
      vi: 'Trình duyệt hoặc thiết bị hiện giới hạn WebGL. Toàn bộ nội dung portfolio vẫn hoạt động đầy đủ.',
    },
    creditPrefix: { en: '3D Scene:', vi: 'Khung cảnh 3D:' },
  },
  footer: {
    builtWith: {
      en: 'Built with React 19, Material-UI & Three.js',
      vi: 'Xây dựng với React 19, Material-UI & Three.js',
    },
    backToTop: { en: 'Back to top', vi: 'Lên đầu trang' },
  },
};
