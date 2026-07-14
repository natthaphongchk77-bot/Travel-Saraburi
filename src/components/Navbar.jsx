import { useState } from 'react'
import { LogoMark } from './ContourMotif.jsx'
import { useAuth } from '../context/AuthContext.jsx'

const LINKS = [
  { id: 'home', label: 'หน้าแรก' },
  { id: 'places', label: 'สถานที่ท่องเที่ยว' },
  { id: 'contact', label: 'ติดต่อ' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { user, logout } = useAuth()

  const scrollTo = (id) => {
    setOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <header className="navbar">
      <div className="container">
        <a className="brand" href="#home" onClick={(e) => { e.preventDefault(); scrollTo('home') }}>
          <LogoMark />
          <span>
            <span className="brand-text">เที่ยวสระบุรี</span>
            <span className="brand-sub">Travel Saraburi</span>
          </span>
        </a>

        <ul className="nav-links">
          {LINKS.map((link) => (
            <li key={link.id}>
              <button type="button" onClick={() => scrollTo(link.id)}>{link.label}</button>
            </li>
          ))}
        </ul>

        <div className="nav-right">
          {user && (
            <div className="nav-user">
              <span className="nav-user-avatar">{user.name.charAt(0)}</span>
              <span className="nav-user-name">{user.name}</span>
              <button type="button" className="nav-logout" onClick={logout} title="ออกจากระบบ">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                  <polyline points="16 17 21 12 16 7" />
                  <line x1="21" y1="12" x2="9" y2="12" />
                </svg>
              </button>
            </div>
          )}
          <button
            type="button"
            className={`nav-toggle ${open ? 'is-open' : ''}`}
            aria-label={open ? 'ปิดเมนู' : 'เปิดเมนู'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span /><span /><span />
          </button>
        </div>
      </div>

      <div className={`nav-mobile ${open ? 'is-open' : ''}`}>
        <ul>
          {LINKS.map((link) => (
            <li key={link.id}>
              <button type="button" onClick={() => scrollTo(link.id)}>{link.label}</button>
            </li>
          ))}
          {user && (
            <li>
              <button type="button" onClick={logout} className="nav-mobile-logout">
                ออกจากระบบ ({user.name})
              </button>
            </li>
          )}
        </ul>
      </div>
    </header>
  )
}
