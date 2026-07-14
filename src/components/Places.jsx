import { ContourRule } from './ContourMotif.jsx'
import Reveal from './Reveal.jsx'

const PLACES = [
  {
    name: 'วัดพระพุทธบาทราชวรมหาวิหาร',
    nameEn: 'Wat Phra Phutthabat',
    tag: 'ศาสนสถาน',
    desc: 'วัดศักดิ์สิทธิ์คู่บ้านคู่เมืองสระบุรี ประดิษฐานรอยพระพุทธบาทบนยอดเขา จุดหมายแห่งศรัทธาที่นักท่องเที่ยวแวะมากราบไหว้ไม่ขาดสาย',
    location: 'อำเภอพระพุทธบาท จังหวัดสระบุรี',
    img: 'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?q=80&w=1200&auto=format&fit=crop',
  },
  {
    name: 'ถ้ำพระโพธิสัตว์',
    nameEn: 'Tham Phra Phutthachai',
    tag: 'ถ้ำและภูเขา',
    desc: 'ถ้ำหินงอกหินย้อยขนาดใหญ่กลางผืนป่า ภายในมีพระพุทธรูปแกะสลักโบราณ เหมาะกับผู้ชอบเดินป่าและสำรวจถ้ำ',
    location: 'อำเภอแก่งคอย จังหวัดสระบุรี',
    img: 'https://images.unsplash.com/photo-1756320689173-227422d1280a?q=80&w=1200&auto=format&fit=crop',
  },
  {
    name: 'ทุ่งทานตะวันสระบุรี',
    nameEn: 'Saraburi Sunflower Fields',
    tag: 'ธรรมชาติ',
    desc: 'ทุ่งทานตะวันบานสะพรั่งสุดลูกหูลูกตาในช่วงปลายปี ฉากหลังเป็นแนวเขาหินปูน เหมาะกับการถ่ายภาพและพักผ่อน',
    location: 'อำเภอเฉลิมพระเกียรติ จังหวัดสระบุรี',
    img: 'https://images.unsplash.com/photo-1599369553272-29f89a9d4696?q=80&w=1200&auto=format&fit=crop',
  },
  {
    name: 'เขื่อนป่าสักชลสิทธิ์',
    nameEn: 'Pasak Jolasid Dam',
    tag: 'ธรรมชาติ',
    desc: 'เขื่อนดินอัดแน่นที่ยาวที่สุดในประเทศไทย วิวพระอาทิตย์ตกเหนือผืนน้ำกว้างใหญ่ และจุดชมวิวริมเขื่อนยามเย็น',
    location: 'อำเภอพัฒนานิคม จังหวัดสระบุรี',
    img: 'https://images.unsplash.com/photo-1500534623283-312aade485b7?q=80&w=1200&auto=format&fit=crop',
  },
]

export default function Places() {
  return (
    <section id="places" className="section">
      <div className="container">
        <Reveal as="div" className="section-head">
          <div>
            <div className="eyebrow"><span className="line" />เลือกจุดหมาย</div>
            <h2>สถานที่ท่องเที่ยวแนะนำ</h2>
            <ContourRule tone="light" />
          </div>
          <p>จากยอดเขาศักดิ์สิทธิ์สู่ถ้ำหินงอกและทุ่งดอกไม้ — สี่จุดหมายที่บอกเล่าตัวตนของสระบุรี</p>
        </Reveal>

        <div className="places-grid">
          {PLACES.map((place, i) => (
            <Reveal as="article" className="place-card" key={place.nameEn} delay={i * 90}>
              <div className="place-photo">
                <img src={place.img} alt={place.name} loading="lazy" />
                <div className="place-photo-fade" />
                <span className="place-tag">{place.tag}</span>
                <span className="place-index">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="place-name-overlay">{place.name}</h3>
              </div>
              <div className="place-body">
                <p>{place.desc}</p>
                <div className="place-location">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 22s7-7.58 7-12.5A7 7 0 0 0 5 9.5C5 14.42 12 22 12 22z" />
                    <circle cx="12" cy="9.5" r="2.5" />
                  </svg>
                  <span>{place.location}</span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
