/**
 * ============================================================================
 * PORTFOLIO CONFIGURATION & DATA (BILINGUAL: EN / VI)
 * ============================================================================
 * Update this single file to customize all text, projects, skills, experience,
 * social links, CV download link, and 3D model configuration.
 */

export const SITE_CONFIG = {
  siteUrl: 'https://portfolio-website-three-beta-38.vercel.app/',
  defaultLang: 'en', // 'en' | 'vi'
  defaultTheme: 'dark', // 'dark' | 'light'
  /**
   * Place your CV PDF inside `public/cv/` (e.g. `public/cv/NguyenDucAnh-Frontend-CV.pdf`)
   * and update `cvUrl` below, or point to an external Google Drive / Notion link.
   */
  cvUrl: '/cv/Nguyen-Duc-Anh-Frontend-CV.pdf',
  hasCvFile: false, // Set to true once you place your PDF in public/cv/
  /**
   * Optional Formspree endpoint (e.g. 'https://formspree.io/f/xxxxxxx').
   * Leave empty to seamlessly compose via the visitor's default email client (mailto:).
   */
  formspreeEndpoint: '',
  model3d: {
    path: '/models/classic_laptop.glb',
    name: 'Classic Laptop',
    author: 'Arrangemonk',
    source: 'Poly Haven',
    sourceUrl: 'https://polyhaven.com/a/classic_laptop',
    license: 'CC0 1.0',
    sizeLabel: '347 KB (meshopt + WebP)',
  },
};

export const PROFILE = {
  monogram: 'DA.',
  fullName: {
    en: 'Nguyen Duc Anh',
    vi: 'Nguyễn Đức Anh',
  },
  role: {
    en: 'Frontend Developer',
    vi: 'Lập trình viên Frontend',
  },
  location: {
    en: 'Hanoi, Vietnam',
    vi: 'Hà Nội, Việt Nam',
  },
  email: 'nguyenducanh20040115@gmail.com',
  availability: {
    en: 'Open to Frontend Developer Opportunities',
    vi: 'Sẵn sàng cho cơ hội Frontend Developer',
  },
  socials: [
    {
      id: 'github',
      label: 'GitHub',
      handle: '@NguynDucAnh',
      url: 'https://github.com/NguynDucAnh',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      handle: 'linkedin.com/in/your-handle',
      url: 'https://www.linkedin.com/', // TODO: Replace with your LinkedIn profile URL
      placeholder: true,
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
    en: 'Crafting crisp, interactive & high-performance web interfaces.',
    vi: 'Xây dựng giao diện web sắc nét, tương tác mượt mà và hiệu năng cao.',
  },
  subheadline: {
    en: 'Software Engineering student at FPT University & Frontend Developer focused on React, scalable UI architecture, responsive design systems, and engaging 3D web experiences.',
    vi: 'Sinh viên ngành Kỹ thuật Phần mềm tại Đại học FPT & Frontend Developer tập trung vào React, kiến trúc UI mở rộng, thiết kế responsive và trải nghiệm web 3D tương tác.',
  },
  ctaProjects: {
    en: 'View Featured Projects',
    vi: 'Xem dự án nổi bật',
  },
  ctaCv: {
    en: 'Download CV',
    vi: 'Tải CV',
  },
  ctaContact: {
    en: 'Contact Me',
    vi: 'Liên hệ ngay',
  },
  cvComingSoonToast: {
    en: 'CV PDF is being updated — feel free to contact me directly via email!',
    vi: 'File CV PDF đang được cập nhật — bạn có thể liên hệ trực tiếp qua email nhé!',
  },
  metrics: [
    {
      value: 'React 19',
      label: { en: 'Core Ecosystem', vi: 'Hệ sinh thái chính' },
    },
    {
      value: '3D Web',
      label: { en: 'Three.js & R3F', vi: 'Three.js & R3F' },
    },
    {
      value: 'A11y + Perf',
      label: { en: 'Lighthouse Focused', vi: 'Tối ưu Lighthouse' },
    },
  ],
};

export const ABOUT_CONTENT = {
  sectionIndex: '01',
  title: {
    en: 'About Me',
    vi: 'Giới thiệu',
  },
  subtitle: {
    en: 'Bridging visual craft with clean, maintainable frontend engineering.',
    vi: 'Kết hợp tư duy thẩm mỹ giao diện với kỹ thuật lập trình frontend bài bản.',
  },
  paragraphs: {
    en: [
      'I am Nguyen Duc Anh, a Software Engineering student at FPT University with a strong passion for building modern web applications. I care deeply about component ergonomics, pixel-accurate UI implementation, and smooth interaction design.',
      'My technical foundation spans JavaScript (ES6+), React, HTML5/CSS3, and Material-UI on the frontend, complemented by backend fundamentals in Java Servlet and SQL Server — allowing me to collaborate effectively across the full web stack.',
    ],
    vi: [
      'Tôi là Nguyễn Đức Anh, sinh viên chuyên ngành Kỹ thuật Phần mềm tại Đại học FPT với niềm đam mê xây dựng các ứng dụng web hiện đại. Tôi chú trọng kiến trúc component sạch sẽ, giao diện chuẩn xác từng chi tiết và trải nghiệm tương tác mượt mà.',
      'Nền tảng kỹ thuật của tôi bao gồm JavaScript (ES6+), React, HTML5/CSS3 và Material-UI ở mảng Frontend, kết hợp kiến thức Backend cơ bản với Java Servlet và SQL Server — giúp tôi phối hợp hiệu quả trong toàn bộ quy trình phát triển sản phẩm.',
    ],
  },
  pillars: [
    {
      icon: 'layers',
      title: { en: 'Component Architecture', vi: 'Kiến trúc Component' },
      description: {
        en: 'Modular, reusable React components backed by clean data separation and design tokens.',
        vi: 'Thiết kế component React tách biệt, tái sử dụng cao dựa trên dữ liệu và design token nhất quán.',
      },
    },
    {
      icon: 'gauge',
      title: { en: 'Web Performance', vi: 'Tối ưu hiệu năng' },
      description: {
        en: 'Lazy loading, chunk splitting, compressed assets, and 60fps interaction budgets.',
        vi: 'Lazy-loading, chia nhỏ bundle, tối ưu tài nguyên và đảm bảo khung hình mượt mà 60fps.',
      },
    },
    {
      icon: 'sparkles',
      title: { en: 'UI/UX & 3D Craft', vi: 'Trải nghiệm UI/UX & 3D' },
      description: {
        en: 'Accessible interfaces (WCAG AA), responsive layouts, and thoughtful WebGL/Three.js integration.',
        vi: 'Giao diện thân thiện tiếp cận (WCAG AA), responsive chuẩn mọi màn hình và tích hợp 3D WebGL tinh tế.',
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
    en: 'Organized by layer of the modern frontend development workflow.',
    vi: 'Phân nhóm theo từng lớp công nghệ trong quy trình phát triển Frontend hiện đại.',
  },
  groups: [
    {
      id: 'core-fe',
      icon: 'code',
      title: { en: 'Core Frontend', vi: 'Nền tảng Frontend' },
      description: {
        en: 'Semantic markup, modern JS, and reactive UI state.',
        vi: 'Cấu trúc ngữ nghĩa, JavaScript hiện đại và quản lý UI reactive.',
      },
      items: ['React 19', 'JavaScript (ES6+)', 'HTML5', 'CSS3 / Grid & Flex', 'TypeScript (Learning)'],
    },
    {
      id: 'ui-styling',
      icon: 'palette',
      title: { en: 'UI, Styling & 3D', vi: 'UI, Styling & 3D' },
      description: {
        en: 'Design systems, responsive kits, and interactive WebGL.',
        vi: 'Hệ thống thiết kế, giao diện responsive và đồ họa WebGL tương tác.',
      },
      items: ['Material-UI (MUI)', 'Three.js', 'React Three Fiber', 'Drei', 'Responsive & A11y'],
    },
    {
      id: 'state-api',
      icon: 'database',
      title: { en: 'State, API & Backend Basics', vi: 'State, API & Backend cơ bản' },
      description: {
        en: 'Connecting client experiences to reliable server workflows.',
        vi: 'Kết nối luồng dữ liệu client-server ổn định và rõ ràng.',
      },
      items: ['React Hooks & Context', 'RESTful API / Fetch', 'Java Servlet & JSP', 'SQL Server'],
    },
    {
      id: 'tools',
      icon: 'wrench',
      title: { en: 'Build & Workflow Tools', vi: 'Công cụ & Quy trình' },
      description: {
        en: 'Fast builds, code quality gates, and automated deployments.',
        vi: 'Build nhanh, kiểm soát chất lượng mã nguồn và triển khai tự động.',
      },
      items: ['Vite', 'Git & GitHub', 'ESLint', 'Vercel', 'Figma', 'Chrome DevTools'],
    },
  ],
};

export const PROJECTS_CONTENT = {
  sectionIndex: '03',
  title: {
    en: 'Featured Projects',
    vi: 'Dự án nổi bật',
  },
  subtitle: {
    en: 'Presented as concise engineering case studies — problem, role, stack, and key technical highlights.',
    vi: 'Trình bày theo dạng case study ngắn gọn — bài toán, vai trò, công nghệ và điểm nhấn kỹ thuật.',
  },
  filters: [
    { id: 'all', label: { en: 'All Projects', vi: 'Tất cả' } },
    { id: 'frontend', label: { en: 'Frontend / React', vi: 'Frontend / React' } },
    { id: 'fullstack', label: { en: 'Fullstack / Java', vi: 'Fullstack / Java' } },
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
      id: 'interactive-3d-portfolio',
      category: 'frontend',
      featured: true,
      year: '2026',
      accent: '#3B82F6',
      title: {
        en: 'Interactive 3D Developer Portfolio',
        vi: 'Portfolio 3D Tương Tác cho Frontend Dev',
      },
      tagline: {
        en: 'Bilingual React 19 + MUI + Three.js portfolio engineered for 60fps and high Lighthouse scores.',
        vi: 'Portfolio song ngữ React 19 + MUI + Three.js tối ưu 60fps và hiệu năng Lighthouse cao.',
      },
      role: {
        en: 'Frontend Developer & UI/UX Designer',
        vi: 'Frontend Developer & Thiết kế UI/UX',
      },
      problem: {
        en: 'Static text-only developer portfolios rarely demonstrate real-world UI engineering, animation polish, or WebGL performance discipline.',
        vi: 'Các trang portfolio dạng văn bản tĩnh khó thể hiện trực quan năng lực kỹ thuật UI, tư duy tối ưu hiệu năng và khả năng làm việc với đồ họa 3D web.',
      },
      highlights: {
        en: [
          'Compressed CC0 GLB model by 84% (2.08 MB → 347 KB) via gltf-transform (meshopt + WebP) with dynamic CanvasTexture terminal glow.',
          'Lazy-loaded 3D Canvas chunk, IntersectionObserver auto-pause off-screen, PerformanceMonitor adaptive DPR, and mobile fallback.',
          'Built unified MUI Dark/Light design tokens, WCAG AA contrast, and seamless EN/VI language switching.',
        ],
        vi: [
          'Nén mô hình 3D CC0 GLB giảm 84% dung lượng (2.08 MB → 347 KB) bằng gltf-transform (meshopt + WebP) kết hợp màn hình phát sáng CanvasTexture.',
          'Tách chunk 3D với React.lazy, tự động tạm dừng render khi cuộn qua Hero, tự động giảm DPR theo FPS và fallback gọn nhẹ trên mobile.',
          'Xây dựng hệ thống MUI Dark/Light token đồng bộ, tương phản chuẩn WCAG AA và chuyển đổi song ngữ Anh/Việt mượt mà.',
        ],
      },
      techStack: ['React 19', 'Vite 7', 'Material-UI', 'Three.js', 'R3F / Drei', 'Vercel'],
      githubUrl: 'https://github.com/NguynDucAnh/portfolio-website',
      demoUrl: 'https://portfolio-website-three-beta-38.vercel.app/',
    },
    {
      id: 'react-task-manager',
      category: 'frontend',
      featured: true,
      year: '2025',
      accent: '#60A5FA',
      title: {
        en: 'Task Management Web App',
        vi: 'Ứng dụng Quản lý Công việc (React)',
      },
      tagline: {
        en: 'Responsive single-page task organizer built with React and Vite for fast daily workflows.',
        vi: 'Ứng dụng SPA quản lý công việc cá nhân xây dựng bằng React và Vite với giao diện responsive.',
      },
      role: {
        en: 'Solo Frontend Developer',
        vi: 'Frontend Developer (Cá nhân)',
      },
      problem: {
        en: 'Users needed a lightweight, distraction-free interface to create, track, and update daily tasks across desktop and mobile without page reloads.',
        vi: 'Người dùng cần một công cụ gọn nhẹ, không gây xao nhãng để tạo, theo dõi và cập nhật đầu việc hàng ngày mượt mà trên cả máy tính lẫn điện thoại.',
      },
      highlights: {
        en: [
          'Structured reusable component hierarchy with predictable React state and clean form handling.',
          'Responsive layout adapting smoothly from mobile screens to desktop viewports.',
          'Fast HMR development & optimized static bundling powered by Vite.',
        ],
        vi: [
          'Tổ chức cây component tái sử dụng tốt với luồng quản lý state React rõ ràng và xử lý form gọn gàng.',
          'Giao diện responsive thích ứng linh hoạt từ màn hình di động tới máy tính để bàn.',
          'Đóng gói nhanh và tối ưu bundle tĩnh bằng Vite.',
        ],
      },
      techStack: ['React', 'Vite', 'JavaScript (ES6+)', 'CSS3', 'Responsive UI'],
      githubUrl: 'https://github.com/NguynDucAnh/my-react-app',
      demoUrl: '', // TODO: Add live demo URL when deployed
    },
    {
      id: 'exam-management-system',
      category: 'fullstack',
      featured: false,
      year: '2025',
      accent: '#2563EB',
      title: {
        en: 'Exam & User Management System',
        vi: 'Hệ thống Quản lý Kỳ thi & Người dùng',
      },
      tagline: {
        en: 'Server-rendered academic management portal powered by Java Servlet, MVC architecture, and SQL Server.',
        vi: 'Cổng quản lý học vụ và người dùng xây dựng theo mô hình MVC với Java Servlet và SQL Server.',
      },
      role: {
        en: 'Fullstack Student Developer',
        vi: 'Lập trình viên Fullstack (Đồ án PRJ301)',
      },
      problem: {
        en: 'Managing student accounts, exam schedules, and role permissions manually via spreadsheets leads to inconsistent records and slow lookups.',
        vi: 'Quản lý tài khoản người dùng, lịch thi và phân quyền thủ công dễ phát sinh sai lệch dữ liệu và mất thời gian tra cứu.',
      },
      highlights: {
        en: [
          'Implemented clean MVC separation with Java Servlets, DAO data access layer, and relational SQL Server schema.',
          'Built CRUD workflows, session-based authentication, and server-side validation for reliable data integrity.',
          'Designed clear administrative views for browsing, searching, and updating user and exam records.',
        ],
        vi: [
          'Triển khai kiến trúc MVC tách bạch với Java Servlet, tầng truy xuất dữ liệu DAO và lược đồ quan hệ SQL Server.',
          'Xây dựng đầy đủ nghiệp vụ CRUD, xác thực bằng Session và kiểm tra hợp lệ dữ liệu phía server.',
          'Thiết kế giao diện quản trị trực quan hỗ trợ tra cứu, lọc và cập nhật bản ghi nhanh chóng.',
        ],
      },
      techStack: ['Java Servlet', 'JSP', 'SQL Server', 'JDBC / DAO', 'HTML5 / CSS3'],
      githubUrl: 'https://github.com/NguynDucAnh/PRJ301/tree/main/ExamManagementSystem',
      demoUrl: '',
    },
  ],
};

export const EXPERIENCE_CONTENT = {
  sectionIndex: '04',
  title: {
    en: 'Experience & Education',
    vi: 'Hành trình & Học vấn',
  },
  subtitle: {
    en: 'Academic background, hands-on engineering milestones, and continuous growth.',
    vi: 'Nền tảng học thuật, các cột mốc thực hành kỹ thuật và quá trình phát triển chuyên môn.',
  },
  items: [
    {
      id: 'fe-focus',
      type: 'milestone',
      period: { en: '2025 — Present', vi: '2025 — Hiện tại' },
      title: {
        en: 'Frontend Engineering & Interactive Web Projects',
        vi: 'Phát triển Frontend & Dự án Web Tương tác',
      },
      organization: {
        en: 'Independent Projects & Open Source',
        vi: 'Dự án cá nhân & Thực hành thực tế',
      },
      description: {
        en: 'Focusing deeply on React architecture, Material-UI design systems, REST API integration, Web Performance (Core Web Vitals), and interactive 3D graphics with Three.js & React Three Fiber.',
        vi: 'Tập trung chuyên sâu vào kiến trúc React, hệ thống giao diện Material-UI, tích hợp REST API, tối ưu hiệu năng Web (Core Web Vitals) và đồ họa 3D tương tác với Three.js & R3F.',
      },
      tags: ['React 19', 'Material-UI', 'Three.js', 'Web Performance'],
    },
    {
      id: 'fpt-university',
      type: 'education',
      period: { en: '2022 — 2026 (Expected)', vi: '2022 — 2026 (Dự kiến)' },
      title: {
        en: 'B.Sc. in Software Engineering',
        vi: 'Kỹ sư Kỹ thuật Phần mềm (Software Engineering)',
      },
      organization: {
        en: 'FPT University',
        vi: 'Đại học FPT',
      },
      description: {
        en: 'Senior-year undergraduate studying software architecture, web application development (PRJ301), database design (SQL Server), data structures & algorithms, and agile teamwork.',
        vi: 'Sinh viên năm cuối chuyên ngành Kỹ thuật Phần mềm — trang bị nền tảng kiến trúc phần mềm, phát triển ứng dụng Web (PRJ301), thiết kế CSDL (SQL Server), cấu trúc dữ liệu & làm việc nhóm.',
      },
      tags: ['Software Engineering', 'Java Web', 'SQL Server', 'Agile / Git'],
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
    en: 'Looking for a dedicated Frontend Developer or intern? Send a message or connect directly.',
    vi: 'Bạn đang tìm kiếm một Frontend Developer tận tâm cho đội ngũ? Hãy gửi tin nhắn hoặc kết nối trực tiếp.',
  },
  directTitle: {
    en: 'Direct Channels',
    vi: 'Kênh kết nối nhanh',
  },
  directDescription: {
    en: 'I typically respond within 24 hours. Feel free to reach out about frontend roles, freelance UI work, or technical collaborations.',
    vi: 'Tôi thường phản hồi trong vòng 24 giờ. Rất sẵn lòng trao đổi về cơ hội việc làm Frontend, hợp tác dự án UI/UX hoặc học hỏi kỹ thuật.',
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
      en: 'Opens your email client pre-filled with this message (or configure Formspree in portfolioData.js).',
      vi: 'Mở ứng dụng email điền sẵn nội dung (hoặc cấu hình Formspree trong portfolioData.js).',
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
      en: 'Interactive 3D classic developer laptop model. Drag to rotate 360 degrees, click the screen to cycle themes.',
      vi: 'Mô hình 3D laptop tương tác. Kéo để xoay 360 độ, nhấn vào màn hình để đổi chế độ hiển thị.',
    },
    dragHint: { en: 'Drag to orbit 360° • Click screen', vi: 'Kéo để xoay 360° • Nhấn màn hình' },
    loading: { en: 'Loading 3D workspace...', vi: 'Đang tải mô hình 3D...' },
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
    creditPrefix: { en: '3D Asset:', vi: 'Mô hình 3D:' },
  },
  footer: {
    builtWith: {
      en: 'Built with React 19, Material-UI & Three.js',
      vi: 'Xây dựng với React 19, Material-UI & Three.js',
    },
    backToTop: { en: 'Back to top', vi: 'Lên đầu trang' },
  },
};
