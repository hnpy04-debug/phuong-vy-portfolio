import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { X, Lock, ShieldCheck, CheckCircle2, ExternalLink, Layers, Sparkles, Building2, Mail, UserRound, Eye } from 'lucide-react'
import type { Project } from '../types'
import { sendViaWeb3Forms } from '../utils/web3forms'

interface ViewerInfo {
  name: string
  email: string
  company: string
}

interface ProjectShowcaseModalProps {
  project: Project | null
  apiBase: string
  onClose: () => void
}

const STORAGE_KEY = 'pv_portfolio_viewer_v1'

export function ProjectShowcaseModal({ project, apiBase, onClose }: ProjectShowcaseModalProps) {
  const [viewer, setViewer] = useState<ViewerInfo | null>(() => {
    try {
      const saved = sessionStorage.getItem(STORAGE_KEY)
      return saved ? (JSON.parse(saved) as ViewerInfo) : null
    } catch {
      return null
    }
  })
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [company, setCompany] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [notice, setNotice] = useState('')
  const [zoomImage, setZoomImage] = useState(false)

  useEffect(() => {
    if (!project) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (zoomImage) setZoomImage(false)
        else onClose()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [project, zoomImage, onClose])

  if (!project) return null

  async function handleUnlock(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!project) return
    const cleanName = name.trim()
    const cleanEmail = email.trim()
    const cleanCompany = company.trim()
    if (!cleanName || !cleanEmail) return

    setSubmitting(true)
    setNotice('')

    const info: ViewerInfo = { name: cleanName, email: cleanEmail, company: cleanCompany }
    const subject = `[Xem sản phẩm] ${project.title}${cleanCompany ? ` · ${cleanCompany}` : ''}`.slice(0, 180)
    const message = [
      `Yêu cầu mở khóa xem trang giới thiệu sản phẩm: ${project.title}`,
      `Họ và tên: ${cleanName}`,
      `Email: ${cleanEmail}`,
      `Công ty / Tổ chức: ${cleanCompany || 'Không cung cấp'}`,
      'Lưu ý: Chỉ mở quyền xem trang sản phẩm (không gửi source code).'
    ].join('\n')

    try {
      await Promise.allSettled([
        fetch(`${apiBase}/contact`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ name: cleanName, email: cleanEmail, subject, message }),
        }),
        sendViaWeb3Forms({
          name: cleanName,
          email: cleanEmail,
          company: cleanCompany,
          subject,
          message,
          formType: 'Mở khóa xem sản phẩm',
        }),
      ])
    } catch {
      // Vẫn cho phép xem trang sản phẩm nếu backend chưa bật ở local
    } finally {
      try {
        sessionStorage.setItem(STORAGE_KEY, JSON.stringify(info))
      } catch {
        // Bỏ qua nếu trình duyệt chặn sessionStorage
      }
      setViewer(info)
      setNotice('Thông tin đã được ghi nhận. Bạn có thể xem chi tiết sản phẩm bên dưới.')
      setSubmitting(false)
    }
  }

  return (
    <div className="showcase-backdrop" role="dialog" aria-modal="true" aria-labelledby="showcase-title" onClick={onClose}>
      <div className="showcase-modal glass" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="showcase-close" onClick={onClose} aria-label="Đóng cửa sổ">
          <X size={18} />
        </button>

        {!viewer ? (
          <div className="showcase-gate">
            <div className="showcase-badge">
              <Lock size={14} /> BẢO VỆ BẢN QUYỀN · CHỈ XEM SẢN PHẨM
            </div>
            <h2 id="showcase-title">{project.title}</h2>
            <p className="showcase-gate-desc">
              Vui lòng điền thông tin ngắn để mở khóa trang giới thiệu sản phẩm. Để bảo vệ bản quyền, trang này chỉ trình bày giao diện, luồng nghiệp vụ và kiến trúc — <strong>không công khai mã nguồn (source code)</strong>.
            </p>

            <form className="showcase-form" onSubmit={handleUnlock}>
              <label>
                <span><UserRound size={14} /> Họ và tên *</span>
                <input
                  type="text"
                  required
                  maxLength={100}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ví dụ: Nguyễn Văn A"
                />
              </label>

              <label>
                <span><Mail size={14} /> Gmail / Email liên hệ *</span>
                <input
                  type="email"
                  required
                  maxLength={180}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@gmail.com"
                />
              </label>

              <label>
                <span><Building2 size={14} /> Tên công ty / Tổ chức (nếu có)</span>
                <input
                  type="text"
                  maxLength={120}
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Ví dụ: Công ty ABC (không bắt buộc)"
                />
              </label>

              <div className="showcase-form-footer">
                <small><ShieldCheck size={15} /> Thông tin được gửi về hệ thống liên hệ để ghi nhận lượt xem sản phẩm.</small>
                <button type="submit" className="btn btn-primary" disabled={submitting}>
                  <Eye size={16} /> {submitting ? 'Đang mở khóa...' : 'Gửi & Xem sản phẩm'}
                </button>
              </div>
            </form>
          </div>
        ) : (
          <div className="showcase-content">
            <div className="showcase-header">
              <div className="showcase-badge unlocked">
                <ShieldCheck size={14} /> PROTECTED SHOWCASE · KHÔNG CÔNG KHAI SOURCE CODE
              </div>
              <h2 id="showcase-title">{project.title}</h2>
              <p className="showcase-subtitle">{project.description}</p>
              {notice && <p className="showcase-notice"><CheckCircle2 size={15} /> {notice}</p>}
              <div className="showcase-viewer-pill">
                Đang xem với thông tin: <b>{viewer.name}</b> ({viewer.email}){viewer.company ? ` · ${viewer.company}` : ''}
              </div>
            </div>

            <div className="showcase-body">
              <div className="showcase-section">
                <h3><Layers size={16} /> Công nghệ sử dụng</h3>
                <div className="tech-list">
                  {project.stack.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
              </div>

              {project.highlights && project.highlights.length > 0 && (
                <div className="showcase-section">
                  <h3><Sparkles size={16} /> Chức năng &amp; phân hệ chính</h3>
                  <ul className="showcase-list">
                    {project.highlights.map((item) => (
                      <li key={item}><CheckCircle2 size={15} /> <span>{item}</span></li>
                    ))}
                  </ul>
                </div>
              )}

              {project.roles && project.roles.length > 0 && (
                <div className="showcase-section">
                  <h3><UserRound size={16} /> Phân quyền hệ thống</h3>
                  <div className="showcase-roles">
                    {project.roles.map((r) => (
                      <div key={r} className="showcase-role-chip">{r}</div>
                    ))}
                  </div>
                </div>
              )}

              {project.architecture_image && (
                <div className="showcase-section">
                  <h3><Eye size={16} /> Kiến trúc &amp; Sơ đồ hệ thống</h3>
                  <figure className="showcase-figure">
                    <img
                      src={project.architecture_image}
                      alt={project.architecture_caption || `Minh họa sản phẩm ${project.title}`}
                      onClick={() => setZoomImage(true)}
                      className="showcase-preview-img"
                    />
                    {project.architecture_caption && (
                      <figcaption>{project.architecture_caption} (bấm vào ảnh để phóng to)</figcaption>
                    )}
                  </figure>
                </div>
              )}

              <div className="showcase-footer-box">
                <div>
                  <strong>Bản quyền sản phẩm</strong>
                  <p>{project.demo_note || 'Sản phẩm được trình bày dưới dạng xem trước để bảo vệ bản quyền mã nguồn. Nếu anh/chị cần xem demo trực tiếp (Live Walkthrough) khi phỏng vấn, vui lòng liên hệ qua trang Contact.'}</p>
                </div>
                {project.demo_url && (
                  <a href={project.demo_url} target="_blank" rel="noreferrer" className="btn btn-primary">
                    Mở trang sản phẩm <ExternalLink size={15} />
                  </a>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      {zoomImage && project.architecture_image && (
        <div className="showcase-lightbox" onClick={(e) => { e.stopPropagation(); setZoomImage(false) }}>
          <img src={project.architecture_image} alt={project.title} />
        </div>
      )}
    </div>
  )
}
