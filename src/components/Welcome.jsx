import Reveal from './Reveal.jsx'
import { LogoMark } from './ContourMotif.jsx'

export default function Welcome() {
  return (
    <section className="welcome">
      <div className="container welcome-inner">
        <Reveal as="div" className="welcome-mark">
          <LogoMark />
        </Reveal>
        <Reveal as="p" delay={80}>
          <strong>ยินดีต้อนรับ</strong> — รวมสถานที่ท่องเที่ยวน่าเที่ยวในจังหวัดสระบุรี
          จังหวัดที่โอบล้อมด้วยภูเขาหินปูน วัดวาอาราม และวิถีชีวิตริมแม่น้ำป่าสัก
        </Reveal>
      </div>
    </section>
  )
}
