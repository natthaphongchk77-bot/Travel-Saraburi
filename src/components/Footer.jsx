import { LogoMark } from './ContourMotif.jsx'

export default function Footer() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <a className="brand footer-brand" href="#home" onClick={(e) => { e.preventDefault(); scrollTo('home') }}>
          <LogoMark />
          <span className="brand-text">เที่ยวสระบุรี · Travel Saraburi</span>
        </a>

        <ul className="footer-links">
          <li><button type="button" onClick={() => scrollTo('home')}>หน้าแรก</button></li>
          <li><button type="button" onClick={() => scrollTo('places')}>สถานที่ท่องเที่ยว</button></li>
          <li><button type="button" onClick={() => scrollTo('contact')}>ติดต่อ</button></li>
        </ul>

        <button type="button" className="back-to-top" onClick={() => scrollTo('home')} aria-label="กลับไปด้านบน">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 19V5M5 12l7-7 7 7" />
          </svg>
        </button>
      </div>
      <p className="footer-note">© {new Date().getFullYear()} จัดทำขึ้นเพื่อการศึกษา — ข้อมูลสถานที่เพื่อการสาธิตเท่านั้น</p>
    </footer>
  )
}
