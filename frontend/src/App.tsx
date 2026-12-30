import { useEffect, useState } from 'react'
import type { FormEvent, ReactNode, MouseEvent } from 'react'
import { ArrowRight, ArrowUpRight, Code2, Cpu, Cloud, Github, Mail, Menu, X, GraduationCap, BriefcaseBusiness, UserRound, FolderKanban, House, Send, BarChart3, Filter, ShieldCheck, CheckCircle2, ChevronRight, ExternalLink, Download, FileText, Eye, Lock } from 'lucide-react'
import { AiBackground } from './components/AiBackground'
import { ProjectShowcaseModal } from './components/ProjectShowcaseModal'
import { CvRequestModal } from './components/CvRequestModal'
import { sendViaWeb3Forms } from './utils/web3forms'
import type { Profile, Project, Skill } from './types'

const API = import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000/api'
const fallbackProfile: Profile = {
  name: 'Hoàng Ngọc Phương Vy', short_name: 'Phương Vy',
  role: 'Tốt nghiệp Aptech · Intern / Fresher Fullstack (.NET + React) & Backend',
  tagline: 'KIẾN TẠO CÔNG NGHỆ • KẾT NỐI TƯƠNG LAI',
  intro: 'Mình là sinh viên Công nghệ thông tin yêu thích khám phá công nghệ và xây dựng sản phẩm. Mình đang tích lũy kiến thức qua học tập, tự thực hành và các dự án cá nhân; mong muốn tìm cơ hội thực tập hoặc Fresher để học hỏi và phát triển trong môi trường thực tế.',
  email: 'vyhnp08@gmail.com', github: 'https://github.com/hnpy04-debug', linkedin: '', cv_url: '/files/Hoang-Ngoc-Phuong-Vy-CV.pdf'
}
const fallbackSkills: Skill[] = [
  { id: 1, name: 'Backend & Frameworks', category: 'Backend', items: ['C#', 'ASP.NET Core MVC', 'Entity Framework Core', 'Java 17', 'Jakarta Servlet / JSP', 'Hibernate 6.5', 'PHP', 'Laravel', 'REST API'], sort_order: 1 },
  { id: 2, name: 'Frontend Development', category: 'Frontend', items: ['HTML5', 'CSS3', 'JavaScript', 'React', 'TypeScript', 'Tailwind CSS', 'Razor Views'], sort_order: 2 },
  { id: 3, name: 'Database, Cloud & Tools', category: 'Database & Tools', items: ['PostgreSQL (Neon)', 'MySQL', 'SQL Server', 'Docker', 'Vercel & Render', 'Git / GitHub', 'Microsoft Azure (cơ bản)', 'VS Code', 'Maven'], sort_order: 3 },
]
const fallbackProjects: Project[] = [
  {
    id: 0,
    title: 'LogiWare v6 Pro — Trạm Giữ Hộ Bưu Kiện & Giao Tận Cửa',
    category: 'ASP.NET CORE 10 • REACT',
    description: 'Hệ thống quản lý trạm giữ hộ hàng shipper chung cư & giao tận cửa đa vai trò (Admin, Staff, Customer), tích hợp phân bổ đều đơn tự động, xếp loại nhân viên (S–C), kiểm soát COD ≥ 999k và đã triển khai Live trên Vercel & Render.',
    stack: ['ASP.NET Core 10', 'EF Core', 'PostgreSQL (Neon)', 'React', 'TypeScript', 'Tailwind CSS', 'Docker'],
    demo_url: 'https://logiware-parcel-hub.vercel.app',
    source_url: 'https://github.com/hnpy04-debug/logiware-parcel-hub',
    featured: true,
    highlights: [
      'Tách biệt Trang chủ giới thiệu Khách hàng (tự đăng ký & tự liên kết đơn theo SĐT) và Cổng nội bộ Admin/Staff với JWT & RBAC',
      'Tự động phân bổ đều đơn online cho nhân viên ít tải nhất (Least-Loaded Auto-Assignment) và khóa slot hẹn 17h chống quá tải',
      'Xếp loại hiệu suất nhân viên tự động (Tier S–C) dựa trên tỷ lệ hoàn thành, điểm sao và phản ánh của khách hàng',
      'Nghiệp vụ thực tế: Nhân viên từ chối đơn COD ≥ 999.000đ, hẹn giao lại; Khách theo dõi Tầng/Khu/Kệ và hành trình đơn hàng',
      'Triển khai Production hoàn chỉnh: Vercel (Frontend), Render (Docker Backend) và Neon (PostgreSQL) tự đồng bộ schema'
    ],
    roles: [
      'Admin: Báo cáo thu nhập, duyệt yêu cầu khẩn, CRUD nhân viên/khách hàng, xếp loại hiệu suất S–C & xử lý phản ánh',
      'Staff: Nhập/xuất kho, giao tận cửa, xem chi tiết KH/SĐT, hẹn giao lại & từ chối đơn COD ≥ 999.000đ',
      'Customer: Khai báo đơn online, xem vị trí Tầng/Khu/Kệ, gọi giao tận cửa & đánh giá nhân viên'
    ],
    demo_note: 'Sản phẩm đang chạy trực tiếp (Live Production) trên Vercel & Render — bấm mở Demo hoặc xem mã nguồn công khai trên GitHub.'
  },
  {
    id: 1,
    title: 'EasyBank — Hệ thống Online Banking',
    category: 'ASP.NET CORE MVC',
    description: 'Ứng dụng ngân hàng trực tuyến xây dựng bằng ASP.NET Core MVC & MySQL gồm phân hệ khách hàng (chuyển khoản, tiết kiệm, khoản vay, sổ séc OTP, sao kê) và phân hệ quản trị Admin.',
    stack: ['ASP.NET Core MVC', '.NET 10', 'Entity Framework Core', 'MySQL', 'BCrypt', 'MailKit'],
    featured: true,
    highlights: [
      'Đăng ký, đăng nhập, kích hoạt tài khoản, xác thực OTP qua email và quên mật khẩu',
      'Bảng điều khiển khách hàng, quản lý tài khoản thanh toán, tra cứu số dư & sao kê',
      'Chuyển khoản nội bộ (Fund Transfer) và theo dõi lịch sử giao dịch',
      'Quản lý sổ tiết kiệm: mở sổ, gửi/rút tiền, tính lãi và lịch sử tiết kiệm',
      'Đăng ký vay cá nhân, hợp đồng vay, lịch trả nợ kèm dịch vụ nền nhắc nợ tự động',
      'Yêu cầu sổ séc có xác thực OTP và yêu cầu dừng thanh toán séc (Stop Payment)',
      'Phân hệ Admin Dashboard: quản lý khách hàng, tài khoản ngân hàng, duyệt khoản vay & sổ séc'
    ],
    roles: [
      'Khách hàng (Customer): Quản lý tài khoản, giao dịch, tiết kiệm, vay vốn & sổ séc',
      'Quản trị viên (Admin): Giám sát hệ thống, duyệt hồ sơ vay, sổ séc & quản lý khách hàng'
    ],
    architecture_image: '/images/projects/online-banking-erd.jpg',
    architecture_caption: 'Sơ đồ cơ sở dữ liệu thực tế (OnlineBankingDB — 16+ bảng có khóa ngoại & EF Core Migrations)',
    demo_note: 'Dự án được bảo vệ bản quyền mã nguồn. Trang này chỉ chia sẻ tổng quan sản phẩm & kiến trúc cơ sở dữ liệu.'
  },
  {
    id: 2,
    title: 'ABC HelpDesk — Hệ thống Hỗ trợ Trực tuyến',
    category: 'JAVA WEB / HIBERNATE',
    description: 'Ứng dụng quản lý yêu cầu hỗ trợ nội bộ bằng Java 17, Jakarta Servlet/JSP và Hibernate 6.5 với phân quyền 3 vai trò (Admin, Support, Employee) và bộ lọc yêu cầu theo ngày/mức độ ưu tiên.',
    stack: ['Java 17', 'Jakarta Servlet', 'JSP', 'Hibernate 6.5', 'MySQL', 'Tomcat 10.1', 'Maven'],
    featured: true,
    highlights: [
      'Phân công yêu cầu hỗ trợ và luồng cập nhật trạng thái xử lý theo đúng người phụ trách',
      'Bộ lọc yêu cầu theo ngày tạo và mức độ ưu tiên',
      'Bộ lọc UTF-8 đầy đủ cho request/response và giao diện JSP responsive',
      'Dashboard thẻ tổng quan, bảng dữ liệu và biểu mẫu quản lý nhân sự/yêu cầu',
      'Ánh xạ thực thể Hibernate ORM khớp chặt chẽ với lược đồ Database.sql'
    ],
    roles: [
      'Admin (quyen=3): Dashboard tổng quan, quản lý danh sách nhân sự, phân công Support',
      'Support (quyen=2): Xem yêu cầu được giao và cập nhật trạng thái xử lý',
      'Employee (quyen=1): Gửi yêu cầu hỗ trợ mới và theo dõi các yêu cầu của bản thân'
    ],
    demo_note: 'Dự án được bảo vệ bản quyền mã nguồn. Liên hệ trực tiếp nếu anh/chị muốn xem buổi demo chạy trực tiếp.'
  },
  {
    id: 3,
    title: 'Portfolio cá nhân — Hoàng Ngọc Phương Vy',
    category: 'WEB DEVELOPMENT',
    description: 'Website portfolio đa trang theo phong cách Midnight Blue – AI Cyber, tích hợp nền chuyển động AI bằng HTML5 Canvas, kết nối Laravel REST API và hệ thống bảo vệ xem trước sản phẩm.',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Laravel', 'MySQL'],
    featured: false,
    highlights: [
      'Giao diện đa trang đồng nhất thanh điều hướng và hỗ trợ responsive desktop/tablet/mobile',
      'Nền chuyển động AI tương tác chuột dựng bằng HTML5 Canvas thuần không dùng thư viện nặng',
      'Bộ lọc dự án theo danh mục/công nghệ và cổng xác thực thông tin trước khi xem sản phẩm',
      'Tích hợp API Laravel cho hồ sơ, kỹ năng, dự án và form liên hệ lưu MySQL'
    ],
    roles: [
      'Khách tham quan / Nhà tuyển dụng: Xem hồ sơ, lọc dự án, đăng ký xem sản phẩm & gửi liên hệ'
    ],
    demo_note: 'Bạn đang trải nghiệm trực tiếp giao diện của sản phẩm này.'
  }
]

const pages = [
  { path: '/', label: 'Trang chủ', icon: House },
  { path: '/about', label: 'Giới thiệu', icon: UserRound },
  { path: '/skills', label: 'Kỹ năng IT', icon: Cpu },
  { path: '/projects', label: 'Dự án', icon: FolderKanban },
  { path: '/stats', label: 'Thống kê', icon: BarChart3 },
  { path: '/experience', label: 'Học tập', icon: GraduationCap },
  { path: '/hire', label: 'Kết nối', icon: BriefcaseBusiness },
  { path: '/contact', label: 'Liên hệ', icon: Mail },
]
function App() {
  const [profile, setProfile] = useState<Profile>(fallbackProfile)
  const [skills, setSkills] = useState<Skill[]>(fallbackSkills)
  const [projects, setProjects] = useState<Project[]>(fallbackProjects)
  const [path, setPath] = useState(window.location.pathname.replace(/\/$/, '') || '/')
  const [menuOpen, setMenuOpen] = useState(false)
  const [sending, setSending] = useState(false)
  const [feedback, setFeedback] = useState('')
  const [cvModalOpen, setCvModalOpen] = useState(false)

  useEffect(() => {
    const sync = () => { setPath(window.location.pathname.replace(/\/$/, '') || '/'); setMenuOpen(false); window.scrollTo(0, 0) }
    window.addEventListener('popstate', sync)
    return () => window.removeEventListener('popstate', sync)
  }, [])
  useEffect(() => {
    fetch(`${API}/portfolio`).then(r => { if (!r.ok) throw new Error('API unavailable'); return r.json() })
      .then(data => { if (data.profile) { const incoming = { ...data.profile }; if (incoming.intro === 'Đam mê công nghệ, không ngừng học hỏi và phát triển kỹ năng lập trình. Mong muốn được thực tập tại môi trường chuyên nghiệp để tích lũy kinh nghiệm, đóng góp và phát triển bản thân trong lĩnh vực IT.') incoming.intro = fallbackProfile.intro; setProfile(incoming) } if (data.skills?.length) { const isDefaultDemo = data.skills.length === 3 && data.skills[0]?.name === 'Frontend Development' && data.skills[0]?.items?.length === 3; if (!isDefaultDemo) setSkills(data.skills) } if (data.projects?.length) { const isPlaceholder = data.projects.every((p: Project) => ['Tên dự án của bạn', 'Sản phẩm / bài tập lớn', 'Dự án đang phát triển'].includes(p.title)); if (!isPlaceholder) setProjects(data.projects) } })
      .catch(() => console.info('Using local demo content until Laravel API is running.'))
  }, [])

  function navigate(to: string) {
    if (to.startsWith('http') || to.startsWith('mailto:')) return
    window.history.pushState({}, '', to)
    setPath(to)
    setMenuOpen(false)
    setFeedback('')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
  function linkProps(to: string) {
    return { href: to, onClick: (e: MouseEvent<HTMLAnchorElement>) => { if (!e.metaKey && !e.ctrlKey && !e.shiftKey && e.button === 0) { e.preventDefault(); navigate(to) } } }
  }
  async function submitContact(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSending(true)
    setFeedback('')
    const formElement = e.currentTarget
    const form = new FormData(formElement)
    const raw = Object.fromEntries(
      Array.from(form.entries())
        .filter(([key]) => ['name', 'email', 'subject', 'message'].includes(key))
        .map(([key, val]) => [key, String(val)])
    ) as { name?: string; email?: string; subject?: string; message?: string }

    const payload = {
      name: (raw.name || '').trim(),
      email: (raw.email || '').trim(),
      subject: (raw.subject || 'Liên hệ từ Portfolio').trim(),
      message: (raw.message || '').trim(),
    }

    let apiOk = false
    let apiMessage = ''
    try {
      const response = await fetch(`${API}/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      })
      const data = await response.json()
      if (response.ok) {
        apiOk = true
        apiMessage = data.message || ''
      }
    } catch {
      // Nếu backend chưa chạy vẫn tiếp tục gửi qua Web3Forms
    }

    const web3 = await sendViaWeb3Forms({
      ...payload,
      formType: 'Liên hệ / Kết nối Portfolio',
    })

    if (web3.sent) {
      setFeedback('Cảm ơn bạn! Tin nhắn đã được gửi thành công về Gmail.')
      formElement.reset()
    } else if (apiOk) {
      setFeedback(
        apiMessage ||
          'Cảm ơn bạn! Tin nhắn đã được lưu thành công (hãy dán VITE_WEB3FORMS_ACCESS_KEY vào frontend/.env để nhận thêm qua Gmail).'
      )
      formElement.reset()
    } else {
      setFeedback(
        web3.error ||
          'Chưa thể gửi tin nhắn. Hãy kiểm tra Backend Laravel đang chạy hoặc dán mã Web3Forms Access Key vào frontend/.env.'
      )
    }

    setSending(false)
  }

  const current = pages.find(p => p.path === path)
  const pageContent = (() => {
    switch (path) {
      case '/about': return <AboutPage profile={profile} onOpenCv={() => setCvModalOpen(true)} />
      case '/skills': return <SkillsPage skills={skills} />
      case '/projects': return <ProjectsPage projects={projects} />
      case '/stats': return <StatsPage projects={projects} skills={skills} />
      case '/experience': return <ExperiencePage onOpenCv={() => setCvModalOpen(true)} />
      case '/hire': return <HirePage onSubmit={submitContact} sending={sending} feedback={feedback} />
      case '/contact': return <ContactPage profile={profile} onSubmit={submitContact} sending={sending} feedback={feedback} />
      case '/': return <HomePage profile={profile} linkProps={linkProps} onOpenCv={() => setCvModalOpen(true)} />
      default: return <NotFound navigate={navigate} />
    }
  })()

  return <div className="app-shell">
    <header className="site-header unified-site-header">
      <a className="brand" {...linkProps('/')}><span className="brand-logo">PV<i /></span><span className="brand-text"><b>HOÀNG NGỌC PHƯƠNG VY</b><small><i /> IT STUDENT · INTERN / FRESHER</small></span></a>
      <button className="mobile-menu" onClick={() => setMenuOpen(v => !v)} aria-label="Mở menu">{menuOpen ? <X /> : <Menu />}</button>
      <nav className={`navigation ${menuOpen ? 'open' : ''}`} aria-label="Điều hướng chính">
        {pages.map(item => <a key={item.path} {...linkProps(item.path)} className={`nav-item ${path === item.path ? 'current' : ''}`}><item.icon size={15} />{item.label}</a>)}
      </nav>
      <a className="top-contact" {...linkProps('/contact')}><Mail size={15} /> Kết nối <ArrowUpRight size={14}/></a>
    </header>
    <main key={path} className={path === '/' ? 'route-main home-main' : 'route-main'}>
      {path !== '/' && <div className="page-intro wrap"><span className="section-number">PORTFOLIO <i/> {current?.label.toUpperCase() || 'PAGE'}</span><h1>{current?.label || 'Không tìm thấy trang'}<span>.</span></h1><p>Hoàng Ngọc Phương Vy <b>·</b> Sinh viên Công nghệ thông tin — Ứng tuyển Thực tập / Fresher</p></div>}
      {pageContent}
    </main>
    <footer className="footer wrap site-footer"><a className="footer-logo" {...linkProps('/')}>PV<span>.</span></a><p>© {new Date().getFullYear()} Hoàng Ngọc Phương Vy · IT Student / Intern / Fresher</p><div className="footer-links">{pages.slice(1).map(p => <a key={p.path} {...linkProps(p.path)}>{p.label}</a>)}</div></footer>
    <CvRequestModal open={cvModalOpen} cvUrl={profile.cv_url} apiBase={API} onClose={() => setCvModalOpen(false)} />
  </div>
}

function HomePage({ profile, linkProps, onOpenCv }: { profile: Profile; linkProps: (to: string) => Record<string, unknown>; onOpenCv: () => void }) {
  const safeRole = profile.role && !/8\+|senior|software developer/i.test(profile.role)
    ? profile.role
    : 'Sinh viên CNTT – Tìm kiếm cơ hội Thực tập / Fresher'

  return <>
    <section className="ai-hero-stage" aria-label="Trang chủ Portfolio Hoàng Ngọc Phương Vy">
      <AiBackground />

      <div className="ai-hero-art-backdrop" aria-hidden="true">
        <img
          src="/images/ai-hero.webp"
          alt=""
          className="ai-hero-art-img"
          draggable={false}
        />
        <div className="ai-hero-art-fade" />
      </div>

      <div className="ai-hero-inner wrap">
        <div className="ai-hero-copy">
          <div className="ai-hero-tagline">
            <span>{profile.tagline || 'KIẾN TẠO CÔNG NGHỆ • KẾT NỐI TƯƠNG LAI'}</span>
            <i />
          </div>

          <h1 className="ai-hero-name">
            <span className="ai-name-arc" aria-hidden="true" />
            <span className="name-top">Hoàng Ngọc</span>
            <span className="name-main">Phương <em>Vy</em></span>
          </h1>

          <div className="ai-hero-role">
            <span className="role-slashes">//</span>
            <span>
              {safeRole.includes('Thực tập') ? (
                <>
                  {safeRole.split('Thực tập')[0]}
                  <em>Thực tập{safeRole.split('Thực tập')[1]}</em>
                </>
              ) : (
                safeRole
              )}
            </span>
          </div>

          <p className="ai-hero-intro">{profile.intro}</p>

          <div className="ai-hero-actions">
            <a className="btn-cyber-primary" {...linkProps('/contact')}>
              <Send size={16} /> Liên hệ với tôi <ArrowRight size={16} />
            </a>
            <a className="btn-cyber-outline" {...linkProps('/skills')}>
              <FileText size={16} /> Xem Kỹ năng
            </a>
            <button type="button" className="btn-cyber-outline" onClick={onOpenCv}>
              <Download size={16} /> Tải CV PDF
            </button>
          </div>
        </div>
      </div>

      <div className="ai-hero-bar wrap">
        <div className="ai-bar-items">
          <span><Cpu size={16} /> Web Development</span>
          <i className="ai-bar-sep" aria-hidden="true" />
          <span><Code2 size={16} /> AI &amp; Machine Learning</span>
          <i className="ai-bar-sep" aria-hidden="true" />
          <span><Cloud size={16} /> Database &amp; API</span>
          <i className="ai-bar-sep" aria-hidden="true" />
          <span><ShieldCheck size={16} /> Clean Code</span>
        </div>
        <div className="ai-bar-social">
          <small>Follow me:</small>
          {profile.github && (
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
              <Github size={16} />
            </a>
          )}
          {profile.linkedin && (
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <ExternalLink size={16} />
            </a>
          )}
          <a href={`mailto:${profile.email}`} aria-label="Email">
            <Mail size={16} />
          </a>
        </div>
      </div>
    </section>

    <section className="home-directory wrap">
      <div>
        <span className="micro-label">EXPLORE MY PORTFOLIO</span>
        <h2>Khám phá <em>hành trình</em> của mình</h2>
        <p>Mỗi nội dung được trình bày trên một trang riêng để bạn dễ theo dõi.</p>
      </div>
      <div className="directory-grid">
        {pages.slice(1).map(p => (
          <a key={p.path} {...linkProps(p.path)} className="directory-card glass">
            <p.icon size={20} />
            <span>{p.label}</span>
            <ArrowUpRight size={16} />
          </a>
        ))}
      </div>
    </section>
  </>
}
function AboutPage({ profile, onOpenCv }: { profile: Profile; onOpenCv: () => void }) {
  return <section className="page-content wrap">
    <SectionHeading number="01" eyebrow="ABOUT ME" title={<>Một chút về <em>tôi</em></>} subtitle="Sinh viên Công nghệ thông tin tại Aptech Computer Education (từ 2022), sinh sống và tìm kiếm cơ hội Thực tập / Fresher tại TP. Hồ Chí Minh." />
    <div className="about-card glass">
      <div className="about-monogram">PV<span>✦</span></div>
      <div>
        <span className="micro-label">HELLO, WORLD! · TP. HỒ CHÍ MINH</span>
        <h3>Mình là {profile.short_name || 'Phương Vy'}!</h3>
        <p>{profile.intro}</p>
        <div className="pills">
          <span>Aptech Computer Education (2022 – nay)</span>
          <span>TP. Hồ Chí Minh</span>
          <span>Git &amp; Trello</span>
          <span>Microsoft Office cơ bản</span>
        </div>
        <div className="about-status-row">
          <div className="about-status"><span className="live-dot" /> Đang tìm kiếm cơ hội Thực tập / Fresher</div>
          <button type="button" className="btn btn-primary" onClick={onOpenCv}>
            <Download size={15} /> Nhận CV PDF qua Gmail
          </button>
        </div>
      </div>
    </div>
    <div className="value-grid">
      <article className="glass value-card"><Code2 /><h3>Học qua dự án thực tế</h3><p>Hoàn thành nhiều đồ án học kỳ với ASP.NET Core MVC, Java Servlet/Hibernate, PHP/Laravel và MySQL/SQL Server.</p></article>
      <article className="glass value-card"><Cpu /><h3>Nền tảng kỹ thuật vững</h3><p>Đạt kết quả Distinction/Credit ở nhiều môn cốt lõi như Java Programming II, C#, Laravel, SQL Server và Microsoft Azure.</p></article>
      <article className="glass value-card"><GraduationCap /><h3>Sẵn sàng học hỏi</h3><p>Thành thạo công cụ làm việc nhóm cơ bản (Git, Trello, Microsoft Office) và mong muốn trưởng thành trong môi trường doanh nghiệp.</p></article>
    </div>
  </section>
}
function SkillsPage({ skills }: { skills: Skill[] }) {
  return <section className="page-content wrap"><SectionHeading number="02" eyebrow="TECHNICAL SKILLS" title={<>Kỹ năng <em>IT</em></>} subtitle="Những công nghệ và công cụ đang học tập, tìm hiểu và thực hành. Mức độ thành thạo sẽ được cập nhật theo trải nghiệm thực tế."/><div className="skill-grid">{skills.map((skill, i) => <article className="skill-card glass" key={skill.id}><div className="card-index">{String(i + 1).padStart(2, '0')}</div><div className="skill-icon">{[<Code2/>, <Cpu/>, <Cloud/>][i % 3]}</div><h3>{skill.name}</h3><div className="tech-list">{skill.items.map(item => <span key={item}>{item}</span>)}</div></article>)}</div><p className="honest-note">* Danh sách trên là các công nghệ đang được học tập/thực hành, không đồng nghĩa với mức độ thành thạo chuyên sâu.</p></section>
}
function ProjectsPage({ projects }: { projects: Project[] }) {
  const [category, setCategory] = useState('Tất cả')
  const [technology, setTechnology] = useState('Tất cả công nghệ')
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const categories = ['Tất cả', ...Array.from(new Set(projects.map(p => p.category).filter(Boolean)))]
  const technologies = ['Tất cả công nghệ', ...Array.from(new Set(projects.flatMap(p => p.stack))).sort()]
  const visible = projects.filter(p => (category === 'Tất cả' || p.category === category) && (technology === 'Tất cả công nghệ' || p.stack.includes(technology)))

  return <section className="page-content wrap">
    <SectionHeading
      number="03"
      eyebrow="REAL & LEARNING PROJECTS"
      title={<>Dự án & <em>sản phẩm</em></>}
      subtitle="Các sản phẩm thực tế đã xây dựng trong quá trình học tập. Bấm «Xem sản phẩm» và để lại thông tin để xem trang giới thiệu chi tiết (không công khai mã nguồn nhằm bảo vệ bản quyền)."
    />
    <div className="project-toolbar glass">
      <div className="project-filters" aria-label="Lọc danh mục">
        {categories.map(c => (
          <button key={c} className={`filter-chip ${category === c ? 'active' : ''}`} onClick={() => setCategory(c)}>
            {c}
          </button>
        ))}
      </div>
      <label className="technology-filter">
        <Filter size={15} />
        <select value={technology} onChange={e => setTechnology(e.target.value)}>
          {technologies.map(t => <option key={t}>{t}</option>)}
        </select>
      </label>
    </div>
    <p className="results-count">Hiển thị <b>{visible.length}</b> / {projects.length} dự án</p>
    {visible.length ? (
      <div className="project-grid">
        {visible.map((project, i) => (
          <article className="project-card glass" key={project.id}>
            <div className={`project-visual visual-${i % 3}`}>
              <span>{project.category}</span>
              <div className="project-graphic"><Code2 size={54} /><i /><i /><i /></div>
              <b>0{i + 1}</b>
            </div>
            <div className="project-info">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="tech-list">{project.stack.map(s => <span key={s}>{s}</span>)}</div>
              <div className="project-links project-card-actions">
                <button
                  type="button"
                  className="btn-view-product"
                  onClick={() => setSelectedProject(project)}
                >
                  <Eye size={15} /> Xem sản phẩm
                </button>
                <span className="copyright-tag" title="Chỉ xem giao diện & tính năng, không chia sẻ source code">
                  <Lock size={12} /> Bảo vệ code
                </span>
              </div>
            </div>
          </article>
        ))}
      </div>
    ) : (
      <div className="empty-filter glass">Không có dự án phù hợp với bộ lọc hiện tại.</div>
    )}
    <p className="honest-note">* Vì lý do bản quyền, portfolio chỉ mở trang xem sản phẩm & kiến trúc cho người xem đã điền thông tin — không chia sẻ file mã nguồn trực tiếp.</p>

    <ProjectShowcaseModal
      project={selectedProject}
      apiBase={API}
      onClose={() => setSelectedProject(null)}
    />
  </section>
}
function StatsPage({ projects, skills }: { projects: Project[]; skills: Skill[] }) {
  const techCounts = Array.from(projects.flatMap(p => p.stack).reduce((m, t) => m.set(t, (m.get(t) || 0) + 1), new Map<string, number>()).entries()).sort((a,b) => b[1]-a[1]).slice(0,6)
  const max = Math.max(1, ...techCounts.map(x => x[1]))
  const totalTech = new Set([...projects.flatMap(p => p.stack), ...skills.flatMap(s => s.items)]).size
  return <section className="page-content wrap"><SectionHeading number="04" eyebrow="PORTFOLIO SNAPSHOT" title={<>Tổng quan <em>học tập</em></>} subtitle="Các con số được tổng hợp trực tiếp từ danh sách dự án và kỹ năng đang hiển thị trong portfolio — không sử dụng số liệu kinh nghiệm hoặc đánh giá chưa được xác thực."/>
    <div className="stats-grid"><article className="stat-card glass"><span>DỰ ÁN ĐANG TRÌNH BÀY</span><strong>{projects.length.toString().padStart(2,'0')}</strong><small>Sản phẩm học tập / thực hành</small></article><article className="stat-card glass"><span>NHÓM KỸ NĂNG</span><strong>{skills.length.toString().padStart(2,'0')}</strong><small>Nhóm công nghệ đang tìm hiểu</small></article><article className="stat-card glass"><span>CÔNG NGHỆ ĐƯỢC ĐỀ CẬP</span><strong>{totalTech.toString().padStart(2,'0')}</strong><small>Tổng hợp, không đồng nghĩa thành thạo</small></article></div>
    <div className="stats-panels"><article className="stats-panel glass"><span className="micro-label">TECH STACK OVERVIEW</span><h3>Công nghệ xuất hiện trong dự án</h3><p>Tần suất được tính từ stack của các dự án hiện có.</p><div className="bar-list">{techCounts.map(([name,count]) => <div className="bar-row" key={name}><span>{name}</span><div><i style={{width:`${count/max*100}%`}}/></div><b>{count}</b></div>)}</div>{!techCounts.length && <p>Chưa có dữ liệu stack để thống kê.</p>}</article><article className="stats-panel glass"><span className="micro-label">CURRENT DIRECTION</span><h3>Định hướng hiện tại</h3><div className="direction-item"><GraduationCap/><div><b>Sinh viên Công nghệ thông tin</b><small>Tiếp tục học tập và thực hành</small></div></div><div className="direction-item"><BriefcaseBusiness/><div><b>Thực tập / Fresher</b><small>Mong muốn tiếp cận môi trường thực tế</small></div></div><div className="direction-item"><ShieldCheck/><div><b>Minh bạch thông tin</b><small>Không hiển thị KPI, rating hoặc thành tích chưa xác thực</small></div></div></article></div>
  </section>
}
function HirePage({ onSubmit, sending, feedback }: { onSubmit: (e: FormEvent<HTMLFormElement>) => void; sending: boolean; feedback: string }) {
  const [step, setStep] = useState(1)
  const [details, setDetails] = useState({ name:'', email:'', role:'Cơ hội thực tập', timeframe:'Linh hoạt', message:'' })
  const update = (key: keyof typeof details, value: string) => setDetails(v => ({...v,[key]:value}))
  const submit = (e: FormEvent<HTMLFormElement>) => { e.preventDefault(); if (step < 3) { setStep(step+1); return } onSubmit(e) }
  return <section className="page-content wrap"><SectionHeading number="05" eyebrow="CONNECT IN 3 STEPS" title={<>Mở lời cho một <em>cơ hội</em></>} subtitle="Một biểu mẫu ngắn giúp nhà tuyển dụng hoặc anh chị trong ngành chia sẻ cơ hội phù hợp với định hướng Thực tập / Fresher của mình."/>
    <form className="hire-workspace glass" onSubmit={submit}><div className="stepper">{['Thông tin kết nối','Thời gian & định hướng','Xác nhận & gửi'].map((label,i)=><div className={`step ${step===i+1?'active':step>i+1?'done':''}`} key={label}><span>{step>i+1?<CheckCircle2 size={17}/>:i+1}</span><b>{label}</b></div>)}</div>
      {step===1 && <div className="hire-fields"><label>Họ và tên *<input required value={details.name} onChange={e=>update('name',e.target.value)} placeholder="Tên của bạn"/></label><label>Email liên hệ *<input required type="email" value={details.email} onChange={e=>update('email',e.target.value)} placeholder="you@example.com"/></label><label className="full-field">Nội dung kết nối<select value={details.role} onChange={e=>update('role',e.target.value)}><option>Cơ hội thực tập</option><option>Vị trí Fresher</option><option>Mentoring / chia sẻ chuyên môn</option><option>Trao đổi dự án học tập</option><option>Khác</option></select></label></div>}
      {step===2 && <div className="hire-fields"><label>Thời gian dự kiến<select value={details.timeframe} onChange={e=>update('timeframe',e.target.value)}><option>Linh hoạt</option><option>Có thể bắt đầu sớm</option><option>Trong 1–2 tháng tới</option><option>Theo lịch tuyển dụng</option></select></label><label className="full-field">Mô tả cơ hội / yêu cầu<textarea rows={5} value={details.message} onChange={e=>update('message',e.target.value)} placeholder="Chia sẻ ngắn về vị trí, nhóm hoặc nội dung muốn trao đổi..."/></label></div>}
      {step===3 && <div className="review-box"><h3>Kiểm tra thông tin trước khi gửi</h3><p><b>Họ tên:</b> {details.name}</p><p><b>Email:</b> {details.email}</p><p><b>Nội dung:</b> {details.role}</p><p><b>Thời gian:</b> {details.timeframe}</p><p><b>Chi tiết:</b> {details.message || 'Chưa bổ sung'}</p><small>Thông tin sẽ được gửi đến hệ thống liên hệ của portfolio.</small></div>}
      <div className="hire-actions">{step>1 && <button type="button" className="btn btn-secondary" onClick={()=>setStep(step-1)}>Quay lại</button>}{step<3 ? <button type="submit" className="btn btn-primary">Tiếp tục <ChevronRight size={17}/></button> : <button type="submit" className="btn btn-primary" disabled={sending}>{sending?'Đang gửi...':'Gửi lời nhắn'} <Send size={16}/></button>}</div>{feedback && <p className="form-feedback">{feedback}</p>}
      <input type="hidden" name="name" value={details.name}/><input type="hidden" name="email" value={details.email}/><input type="hidden" name="subject" value={`${details.role} · ${details.timeframe}`}/><input type="hidden" name="message" value={`${details.message || 'Không có mô tả bổ sung.'}
Thời gian: ${details.timeframe}`}/>
    </form><p className="honest-note">Đây là biểu mẫu kết nối dành cho cơ hội học tập và nghề nghiệp, không phải trang nhận báo giá dịch vụ hoặc cam kết nhận dự án.</p>
  </section>
}
function ExperiencePage({ onOpenCv }: { onOpenCv: () => void }) {
  return <section className="page-content wrap">
    <SectionHeading number="04" eyebrow="EDUCATION & JOURNEY" title={<>Học tập &amp; <em>phát triển</em></>} subtitle="Quá trình học tập tại Aptech Computer Education từ năm 2022 cùng kết quả các học phần và đồ án thực tế." />
    <div className="journey-grid">
      <article className="journey-card glass">
        <span className="micro-label">EDUCATION · 2022 – HIỆN TẠI</span>
        <div className="journey-marker"><span /></div>
        <GraduationCap className="journey-icon" />
        <h3>Aptech Computer Education — TP. Hồ Chí Minh</h3>
        <p>Theo học chương trình Công nghệ thông tin từ năm 2022, tập trung vào lập trình ứng dụng Web Full-Stack, lập trình hướng đối tượng (Java, C#) và quản trị cơ sở dữ liệu (SQL Server, MySQL).</p>
        <div className="grade-summary-list">
          <div className="grade-summary-item"><b>Học kỳ 1 — 76.0/100 (Distinction):</b> PHP &amp; Laravel (TH 85% Distinction), SQL Server (LT 80% Distinction), eProject Web (61% Credit).</div>
          <div className="grade-summary-item"><b>Học kỳ 2 — 73.0/100 (Credit):</b> Java Programming II (LT 100% Distinction, TH 60% Credit), C# Application Programming (LT 90% / TH 75% Distinction).</div>
          <div className="grade-summary-item"><b>Học kỳ .NET &amp; Cloud — 72.0/100 (Credit):</b> Microsoft Azure &amp; Web Services (LT 80% Distinction), SMAC (LT 90% Distinction), eProject .NET Web App (73% Credit).</div>
        </div>
      </article>
      <article className="journey-card glass">
        <span className="micro-label">PROJECTS &amp; TEAMWORK</span>
        <div className="journey-marker"><span /></div>
        <BriefcaseBusiness className="journey-icon" />
        <h3>Đồ án học tập &amp; kỹ năng làm việc</h3>
        <p>Thực hiện nhiều đồ án thực tế trong quá trình học tại trường như Hệ thống Ngân hàng Trực tuyến (EasyBank — ASP.NET Core MVC), Hệ thống Hỗ trợ Trực tuyến (ABC HelpDesk — Java Web / Hibernate) và Portfolio cá nhân.</p>
        <div className="grade-summary-list">
          <div className="grade-summary-item"><b>Quản lý mã nguồn &amp; tiến độ:</b> Sử dụng Git và Trello trong quá trình thực hiện dự án.</div>
          <div className="grade-summary-item"><b>Tin học văn phòng:</b> Microsoft Office cơ bản phục vụ viết tài liệu báo cáo và trình bày đồ án.</div>
        </div>
      </article>
    </div>
    <div className="intern-banner glass">
      <div>
        <span className="micro-label">CURRENT GOAL</span>
        <h3>Tìm kiếm cơ hội Thực tập sinh / Fresher tại TP. Hồ Chí Minh</h3>
        <p>Mong muốn được học hỏi từ đội ngũ chuyên môn, tham gia dự án thực tế và phát triển kỹ năng lập trình bền vững.</p>
      </div>
      <button type="button" className="btn btn-primary" onClick={onOpenCv}>
        <Download size={16} /> Nhận CV PDF
      </button>
    </div>
  </section>
}
function ContactPage({ profile, onSubmit, sending, feedback }: { profile: Profile; onSubmit: (e: FormEvent<HTMLFormElement>) => void; sending: boolean; feedback: string }) {
  return <section className="page-content wrap"><SectionHeading number="07" eyebrow="GET IN TOUCH" title={<>Cùng nhau bắt đầu một <em>cuộc trò chuyện</em></>} subtitle="Dành cho nhà tuyển dụng, anh chị trong ngành hoặc bạn bè muốn kết nối về cơ hội Thực tập / Fresher, học tập và công nghệ."/>
    <div className="contact-layout"><form className="contact-form glass contact-form-reference" onSubmit={onSubmit}><div className="contact-form-grid"><label>Họ và tên *<input name="name" required maxLength={100} placeholder="Tên của bạn"/></label><label>Email liên hệ *<input name="email" type="email" required maxLength={180} placeholder="you@example.com"/></label><label>Nội dung quan tâm<select name="subject"><option value="Cơ hội thực tập">Cơ hội thực tập</option><option value="Vị trí Fresher">Vị trí Fresher</option><option value="Trao đổi chuyên môn">Trao đổi chuyên môn</option><option value="Dự án học tập">Dự án học tập</option><option value="Khác">Khác</option></select></label><label>Thời gian phản hồi mong muốn<select name="timeframe"><option>Linh hoạt</option><option>Trong giờ hành chính</option><option>Trao đổi qua email</option></select></label><label className="full-field">Lời nhắn / nội dung trao đổi *<textarea name="message" required maxLength={2500} rows={6} placeholder="Chia sẻ ngắn về cơ hội hoặc nội dung bạn muốn trao đổi..."/></label></div><div className="form-bottom"><p><ShieldCheck size={16}/> Thông tin chỉ được sử dụng để phản hồi liên hệ này.</p><button className="btn btn-primary" type="submit" disabled={sending}>{sending?'Đang gửi...':'Gửi lời nhắn'} <ArrowRight size={17}/></button></div>{feedback && <p className="form-feedback">{feedback}</p>}</form>
      <aside className="contact-sidebar"><article className="side-panel glass"><span className="micro-label">CONNECT // 3-STEP FLOW</span><h3>Bắt đầu kết nối như thế nào?</h3><ol className="contact-steps"><li><b>01</b><span><strong>Gửi lời nhắn</strong><small>Giới thiệu ngắn về bạn và nội dung muốn trao đổi.</small></span></li><li><b>02</b><span><strong>Mình xem thông tin</strong><small>Kiểm tra nội dung và phản hồi qua email.</small></span></li><li><b>03</b><span><strong>Trao đổi tiếp</strong><small>Thống nhất cách kết nối phù hợp nếu có cơ hội.</small></span></li></ol><a className="side-cta" href="/hire" onClick={e=>{e.preventDefault();window.history.pushState({},'','/hire');window.dispatchEvent(new PopStateEvent('popstate'))}}>Mở biểu mẫu kết nối <ArrowUpRight size={15}/></a></article>
      <article className="side-panel glass"><span className="micro-label">PUBLIC CONTACT CHANNELS</span><h3>Kênh kết nối</h3><a className="public-link" href={`mailto:${profile.email}`}><Mail size={17}/><span>{profile.email}</span><ArrowUpRight size={15}/></a>{profile.linkedin && <a className="public-link" href={profile.linkedin} target="_blank" rel="noreferrer"><ExternalLink size={17}/><span>LinkedIn</span><ArrowUpRight size={15}/></a>}{profile.github && <a className="public-link" href={profile.github} target="_blank" rel="noreferrer"><Github size={17}/><span>GitHub</span><ArrowUpRight size={15}/></a>}<p className="contact-privacy"><ShieldCheck size={17}/> Không công khai số điện thoại hoặc thông tin cá nhân không cần thiết.</p></article></aside></div>
  </section>
}
function NotFound({ navigate }: { navigate: (to: string) => void }) { return <div className="page-content wrap not-found"><h2>Trang này không tồn tại.</h2><button className="btn btn-primary" onClick={() => navigate('/')}>Về trang chủ <ArrowRight size={16}/></button></div> }
function SectionHeading({ number, eyebrow, title, subtitle }: { number: string; eyebrow: string; title: ReactNode; subtitle: string }) { return <div className="section-heading"><span className="section-number">{number} <i/> {eyebrow}</span><h2>{title}</h2><p>{subtitle}</p></div> }
export default App
