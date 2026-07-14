import { useEffect, useRef } from 'react'
import { HeroContours } from './ContourMotif.jsx'

export default function Hero() {
  const bgRef = useRef(null)
  const contoursRef = useRef(null)

  // Gentle parallax: background image and contour lines drift at
  // slightly different speeds as the page scrolls, echoing depth
  // between foreground hills and the haze behind them.
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      if (bgRef.current) bgRef.current.style.transform = `translateY(${y * 0.18}px) scale(1.05)`
      if (contoursRef.current) contoursRef.current.style.transform = `translateY(${y * 0.08}px)`
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollToPlaces = () => {
    document.getElementById('places')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section id="home" className="hero">
      <img
        ref={bgRef}
        className="hero-bg"
        src="https://images.unsplash.com/photo-1528181304800-259b08848526?q=80&w=1600&auto=format&fit=crop"
        alt="ภูเขาหินปูนและทุ่งนาในจังหวัดสระบุรียามเช้า"
      />
      <div className="hero-gradient" />
      <div ref={contoursRef}>
        <HeroContours />
      </div>

      <div className="hero-content">
        <div className="eyebrow hero-eyebrow"><span className="line" />ภาคกลาง · ประเทศไทย</div>
        <h1 className="hero-title">
          เที่ยวสระบุรี
          <span>Travel Saraburi — เมืองแห่งภูเขาหินปูนและศรัทธา</span>
        </h1>
        <p className="hero-lead">
          รวมสถานที่ท่องเที่ยวน่าเที่ยวในจังหวัดสระบุรี ตั้งแต่รอยพระพุทธบาทบนยอดเขา
          ถ้ำหินงอกหินย้อย ไปจนถึงทุ่งทานตะวันสุดลูกหูลูกตา
        </p>
        <button type="button" className="hero-cta hero-cta-anim" onClick={scrollToPlaces}>
          ดูสถานที่ท่องเที่ยว
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </button>
      </div>

      <button
        type="button"
        className="scroll-cue"
        aria-label="เลื่อนลงเพื่อดูเนื้อหา"
        onClick={scrollToPlaces}
      >
        <span className="scroll-cue-line" />
      </button>
    </section>
  )
}
