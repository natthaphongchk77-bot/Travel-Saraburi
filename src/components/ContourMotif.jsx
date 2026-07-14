// Signature visual motif: concentric contour lines echo the topographic
// rings used on survey maps to mark Saraburi's limestone karst hills
// (Khao Sam Lan, Phra Phutthachai). Reused in the hero backdrop and as a
// section divider so the "reading a mountain from above" idea repeats.

export function HeroContours() {
  return (
    <svg
      className="hero-contours"
      viewBox="0 0 1200 800"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
    >
      <g fill="none" stroke="#D9C9A8" strokeWidth="1.4">
        <path d="M -50 760 Q 250 680 600 720 T 1250 700" opacity="0.5" />
        <path d="M -50 700 Q 280 600 620 650 T 1250 630" opacity="0.45" />
        <path d="M -50 640 Q 300 520 640 580 T 1250 560" opacity="0.4" />
        <path d="M -50 580 Q 320 440 660 500 T 1250 480" opacity="0.35" />
        <path d="M -50 520 Q 340 360 680 420 T 1250 400" opacity="0.3" stroke="#C08A35" />
        <path d="M -50 460 Q 360 290 700 350 T 1250 330" opacity="0.25" stroke="#C08A35" />
        <path d="M -50 400 Q 380 220 720 280 T 1250 260" opacity="0.18" stroke="#C08A35" />
      </g>
    </svg>
  )
}

export function ContourRule({ tone = 'light' }) {
  const stroke = tone === 'light' ? '#B5572E' : '#C08A35'
  return (
    <svg className="contour-rule" viewBox="0 0 600 22" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 11 Q 100 2 200 11 T 400 11 T 600 11" fill="none" stroke={stroke} strokeWidth="1.2" />
      <path d="M0 16 Q 100 9 200 16 T 400 16 T 600 16" fill="none" stroke={stroke} strokeWidth="1" opacity="0.5" />
    </svg>
  )
}

export function LogoMark() {
  return (
    <svg className="brand-mark" viewBox="0 0 40 40" aria-hidden="true">
      <path d="M2 30 Q 12 26 20 29 T 38 27" fill="none" stroke="#C08A35" strokeWidth="2" opacity="0.5" />
      <path d="M5 23 Q 14 18 20 21 T 35 19" fill="none" stroke="#C08A35" strokeWidth="2" opacity="0.7" />
      <path d="M9 15 L 20 4 L 31 15 Z" fill="#D9C9A8" />
    </svg>
  )
}
