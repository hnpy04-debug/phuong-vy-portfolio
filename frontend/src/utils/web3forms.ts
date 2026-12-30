export const WEB3FORMS_KEY = (import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || '').trim()

export interface Web3FormPayload {
  name: string
  email: string
  subject: string
  message: string
  company?: string
  formType?: string
}

export interface Web3FormResult {
  sent: boolean
  skipped?: boolean
  error?: string
}

export async function sendViaWeb3Forms(payload: Web3FormPayload): Promise<Web3FormResult> {
  if (!WEB3FORMS_KEY || WEB3FORMS_KEY === 'YOUR_WEB3FORMS_ACCESS_KEY_HERE') {
    return { sent: false, skipped: true }
  }

  try {
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        access_key: WEB3FORMS_KEY,
        from_name: 'Hoàng Ngọc Phương Vy Portfolio',
        subject: payload.subject,
        name: payload.name,
        email: payload.email,
        company: payload.company || 'Không cung cấp',
        form_type: payload.formType || 'Contact',
        message: payload.message,
      }),
    })

    const data = await response.json()
    if (response.ok && data.success) {
      return { sent: true }
    }
    return { sent: false, error: data.message || 'Không thể gửi email qua Web3Forms.' }
  } catch (err) {
    return {
      sent: false,
      error: err instanceof Error ? err.message : 'Lỗi kết nối Web3Forms.',
    }
  }
}
