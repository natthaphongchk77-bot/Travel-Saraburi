import { useState } from 'react'
import { useAuth } from '../context/AuthContext.jsx'
import { LogoMark, HeroContours } from './ContourMotif.jsx'

export default function Login() {
  const { login } = useAuth()
  const [form, setForm] = useState({ username: '', password: '' })
  const [error, setError] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [loading, setLoading] = useState(false)
  const [shake, setShake] = useState(false)

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
    setError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    // simulate brief network delay for UX
    await new Promise((r) => setTimeout(r, 600))
    const result = login(form.username, form.password)
    setLoading(false)
    if (!result.ok) {
      setError(result.error)
      setShake(true)
      setTimeout(() => setShake(false), 500)
    }
  }

  return (
    <div className="login-page">
      <img
        className="login-bg"
        src="https://images.unsplash.com/photo-1528181304800-259b08848526?q=80&w=1600&auto=format&fit=crop"
        alt=""
      />
      <div className="login-overlay" />
      <HeroContours />

      <div className={`login-card ${shake ? 'login-shake' : ''}`}>
        <div className="login-brand">
          <LogoMark />
          <div>
            <span className="brand-text">เที่ยวสระบุรี</span>
            <span className="brand-sub">Travel Saraburi</span>
          </div>
        </div>

        <h2 className="login-title">เข้าสู่ระบบ</h2>
        <p className="login-sub">กรุณาใส่ข้อมูลเพื่อดำเนินการต่อ</p>

        <form className="login-form" onSubmit={handleSubmit} noValidate>
          <label>
            <span>ชื่อผู้ใช้</span>
            <div className="login-input-wrap">
              <svg className="login-icon" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="8" r="4" />
                <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
              </svg>
              <input
                type="text"
                name="username"
                autoComplete="username"
                placeholder="กรอกชื่อผู้ใช้"
                value={form.username}
                onChange={handleChange}
                required
              />
            </div>
          </label>

          <label>
            <span>รหัสผ่าน</span>
            <div className="login-input-wrap">
              <svg className="login-icon" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="11" width="18" height="11" rx="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>
              <input
                type={showPass ? 'text' : 'password'}
                name="password"
                autoComplete="current-password"
                placeholder="กรอกรหัสผ่าน"
                value={form.password}
                onChange={handleChange}
                required
              />
              <button
                type="button"
                className="login-eye"
                aria-label={showPass ? 'ซ่อนรหัสผ่าน' : 'แสดงรหัสผ่าน'}
                onClick={() => setShowPass((v) => !v)}
              >
                {showPass ? (
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
                    <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
                    <line x1="1" y1="1" x2="23" y2="23" />
                  </svg>
                ) : (
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                )}
              </button>
            </div>
          </label>

          {error && (
            <div className="login-error" role="alert">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
              {error}
            </div>
          )}

          <button type="submit" className="login-btn" disabled={loading}>
            {loading ? (
              <span className="login-spinner" />
            ) : (
              'เข้าสู่ระบบ'
            )}
          </button>
        </form>

        <div className="login-hint">
          <p>บัญชีสำหรับทดสอบ:</p>
          <code>admin / 1234</code>
          <code>nanthapop / saraburi</code>
        </div>
      </div>
    </div>
  )
}
