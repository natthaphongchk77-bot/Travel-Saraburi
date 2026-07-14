import { ContourRule } from './ContourMotif.jsx'
import Reveal from './Reveal.jsx'
import studentPhoto from '../assets/student.jpg'

export default function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault()
    alert('ขอบคุณสำหรับข้อความ เราจะติดต่อกลับโดยเร็วที่สุด')
    e.target.reset()
  }

  return (
    <section id="contact" className="section section--dark">
      <div className="container">
        <Reveal as="div" className="section-head">
          <div>
            <div className="eyebrow"><span className="line" />พูดคุยกับเรา</div>
            <h2>ติดต่อเรา</h2>
            <ContourRule tone="dark" />
          </div>
          <p>สอบถามเส้นทาง วางแผนทริป หรือแนะนำสถานที่เพิ่มเติม ส่งข้อความถึงทีมงานได้เลย</p>
        </Reveal>

        <Reveal as="div" className="contact-grid" delay={100}>
          <div className="contact-info">
            <div className="author-card">
              <img className="author-photo" src={studentPhoto} alt="ผู้จัดทำเว็บไซต์" />
              <div>
                <h4>ผู้จัดทำเว็บไซต์</h4>
                <p>นันทภพ · 69319010040</p>
              </div>
            </div>

            <div className="contact-row">
              <span className="icon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 22s7-7.58 7-12.5A7 7 0 0 0 5 9.5C5 14.42 12 22 12 22z" />
                  <circle cx="12" cy="9.5" r="2.5" />
                </svg>
              </span>
              <div>
                <h4>ที่ตั้งสำนักงานข้อมูล</h4>
                <p>ศาลากลางจังหวัดสระบุรี ถนนเทศบาล 4 อำเภอเมืองสระบุรี จังหวัดสระบุรี 18000</p>
              </div>
            </div>
            <div className="contact-row">
              <span className="icon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
              </span>
              <div>
                <h4>โทรศัพท์</h4>
                <p>036-211-073 (ททท. สำนักงานสระบุรี)</p>
              </div>
            </div>
            <div className="contact-row">
              <span className="icon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 4h16v16H4z" />
                  <path d="m22 6-10 7L2 6" />
                </svg>
              </span>
              <div>
                <h4>อีเมล</h4>
                <p>info@travelsaraburi.go.th</p>
              </div>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <label>
              ชื่อของคุณ
              <input type="text" name="name" placeholder="กรอกชื่อ-นามสกุล" required />
            </label>
            <label>
              อีเมล
              <input type="email" name="email" placeholder="you@example.com" required />
            </label>
            <label>
              ข้อความ
              <textarea name="message" rows="4" placeholder="สอบถามเส้นทางหรือข้อมูลเพิ่มเติม..." required />
            </label>
            <button type="submit">ส่งข้อความ</button>
            <span className="form-note">แบบฟอร์มนี้เป็นตัวอย่างสำหรับการสาธิตเท่านั้น</span>
          </form>
        </Reveal>
      </div>
    </section>
  )
}
