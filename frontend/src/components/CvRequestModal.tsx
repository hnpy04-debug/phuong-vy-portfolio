import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { X, Download, Mail, UserRound, Building2, ShieldCheck, CheckCircle2, FileText } from 'lucide-react'
import { sendViaWeb3Forms } from '../utils/web3forms'

interface CvRequestModalProps {
  open: boolean
  cvUrl: string
  apiBase: string
  onClose: () => void
}

export function CvRequestModal({ open, cvUrl, apiBase, onClose }: CvRequestModalProps) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [company, setCompany] = useState('')
  const [sending, setSending] = useState(false)
  const [done, setDone] = useState(false)
  const [statusMessage, setStatusMessage] = useState('')

  useEffect(() => {
    if (!open) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, onClose])

  if (!open) return null

  function triggerDownload(url: string) {
    const a = document.createElement('a')
    a.href = url
    a.download = 'Hoang-Ngoc-Phuong-Vy-CV.pdf'
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const cleanName = name.trim()
    const cleanEmail = email.trim()
    const cleanCompany = company.trim()
    if (!cleanName || !cleanEmail) return

    setSending(true)
    setStatusMessage('')

    let downloadLink = cvUrl || '/files/Hoang-Ngoc-Phuong-Vy-CV.pdf'
    let msg = 'Đã ghi nhận thông tin! File CV PDF đang được tải xuống máy của bạn.'

    try {
      const [apiResult, web3Result] = await Promise.all([
        fetch(`${apiBase}/cv-request`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ name: cleanName, email: cleanEmail, company: cleanCompany || null }),
        })
          .then(async (res) => (res.ok ? await res.json() : null))
          .catch(() => null),
        sendViaWeb3Forms({
          name: cleanName,
          email: cleanEmail,
          company: cleanCompany,
          subject: `[Yêu cầu tải CV PDF] ${cleanName}${cleanCompany ? ` · ${cleanCompany}` : ''}`,
          message: `Có người vừa yêu cầu tải CV PDF từ Portfolio.\nHọ tên: ${cleanName}\nEmail: ${cleanEmail}\nCông ty: ${cleanCompany || 'Không cung cấp'}`,
          formType: 'Yêu cầu tải CV PDF',
        }),
      ])

      if (apiResult?.download_url) downloadLink = apiResult.download_url
      if (web3Result.sent) {
        msg = 'Đã gửi thông báo về Gmail và bắt đầu tải file CV PDF xuống máy của bạn!'
      } else if (apiResult?.message) {
        msg = apiResult.message
      }
    } catch {
      // Nếu backend chưa bật, vẫn cho phép tải CV PDF trực tiếp
    } finally {
      setStatusMessage(msg)
      setDone(true)
      setSending(false)
      triggerDownload(downloadLink)
    }
  }

  return (
    <div className="showcase-backdrop" role="dialog" aria-modal="true" aria-labelledby="cv-modal-title" onClick={onClose}>
      <div className="showcase-modal glass cv-request-modal" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="showcase-close" onClick={onClose} aria-label="Đóng cửa sổ">
          <X size={18} />
        </button>

        {!done ? (
          <div className="showcase-gate">
            <div className="showcase-badge">
              <FileText size={14} /> NHẬN CV PDF QUA GMAIL &amp; TẢI TRỰC TIẾP
            </div>
            <h2 id="cv-modal-title">Nhận CV — Hoàng Ngọc Phương Vy</h2>
            <p className="showcase-gate-desc">
              Vui lòng điền thông tin ngắn để nhận bản <strong>CV PDF</strong> mới nhất (Sinh viên CNTT — Aptech Computer Education, ứng tuyển Thực tập / Fresher tại TP. Hồ Chí Minh).
            </p>

            <form className="showcase-form" onSubmit={handleSubmit}>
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
                <span><Mail size={14} /> Gmail / Email nhận CV *</span>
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
                <small><ShieldCheck size={15} /> Hệ thống sẽ gửi file CV PDF về Gmail (khi bật SMTP) và tải ngay bản PDF xuống máy.</small>
                <button type="submit" className="btn btn-primary" disabled={sending}>
                  <Download size={16} /> {sending ? 'Đang gửi CV...' : 'Gửi về Gmail & Tải CV'}
                </button>
              </div>
            </form>
          </div>
        ) : (
          <div className="showcase-gate">
            <div className="showcase-badge unlocked">
              <CheckCircle2 size={14} /> ĐÃ XỬ LÝ YÊU CẦU CV
            </div>
            <h2 id="cv-modal-title">Cảm ơn {name}!</h2>
            <p className="showcase-gate-desc">{statusMessage}</p>
            <div className="showcase-viewer-pill">
              Email nhận CV: <b>{email}</b>{company ? ` · ${company}` : ''}
            </div>
            <div className="showcase-form-footer">
              <a
                href={cvUrl || '/files/Hoang-Ngoc-Phuong-Vy-CV.pdf'}
                download="Hoang-Ngoc-Phuong-Vy-CV.pdf"
                className="btn btn-primary"
              >
                <Download size={16} /> Tải lại CV PDF
              </a>
              <button type="button" className="btn btn-secondary" onClick={onClose}>
                Đóng
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
