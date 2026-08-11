import React from 'react';
import { MapPin, Sparkles, Coffee, Heart, Wifi, ShieldCheck, Sun } from 'lucide-react';

export default function About() {
  const highlights = [
    {
      icon: <Coffee size={24} color="var(--color-caramel)" />,
      title: 'Specialty Coffee Beans',
      desc: 'คัดสรรเมล็ดกาแฟ Specialty Grade 100% จากเกษตรกรไทยและต่างประเทศ'
    },
    {
      icon: <Sparkles size={24} color="var(--color-caramel)" />,
      title: 'Homemade Bakery',
      desc: 'เบเกอรี่โฮมเมดและครัวซองต์เนยสด AOP อบใหม่จากเตาทุกเช้า'
    },
    {
      icon: <Wifi size={24} color="var(--color-caramel)" />,
      title: 'Cozy Atmosphere',
      desc: 'บรรยากาศเงียบสงบ มีมุมปลั๊กไฟและ Wi-Fi ความเร็วสูง เหมาะนั่งทำงาน'
    },
    {
      icon: <Heart size={24} color="var(--color-caramel)" />,
      title: 'Pet Friendly Zone',
      desc: 'มีโซนสวนร่มรื่น Outdoor ต้อนรับน้องหมากระต่ายและน้องแมวอย่างอบอุ่น'
    }
  ];

  return (
    <section id="about" style={{ padding: '6rem 0', background: 'var(--color-bg-alt)', position: 'relative' }}>
      <div className="container">
        
        {/* Section Header */}
        <div style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto 4rem auto' }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.4rem',
            color: 'var(--color-caramel)',
            fontWeight: 600,
            fontSize: '0.9rem',
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            marginBottom: '0.5rem'
          }}>
            <Sparkles size={16} />
            <span>เกี่ยวกับเรา • About Cafe</span>
          </div>

          <h2 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 'clamp(2rem, 4vw, 3rem)',
            color: 'var(--color-espresso)',
            marginBottom: '1rem'
          }}>
            Bloom & Brew Specialty Cafe @ สระบุรี
          </h2>

          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            background: 'var(--color-card)',
            padding: '0.45rem 1.25rem',
            borderRadius: 'var(--radius-full)',
            border: '1px solid var(--color-border)',
            fontSize: '0.92rem',
            color: 'var(--color-text-secondary)',
            boxShadow: 'var(--shadow-sm)'
          }}>
            <MapPin size={18} color="var(--color-caramel)" />
            <span>พิกัดร้าน: ถนนพหลโยธิน ตำบลปากเพรียว อำเภอเมืองสระบุรี จังหวัดสระบุรี</span>
          </div>
        </div>

        {/* 2 Column Layout: Image & Story */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '3.5rem',
          alignItems: 'center'
        }}>

          {/* Left Column: Image with Decorative Badge */}
          <div style={{ position: 'relative' }}>
            <div style={{
              borderRadius: 'var(--radius-lg)',
              overflow: 'hidden',
              boxShadow: 'var(--shadow-lg)',
              border: '4px solid #FFFFFF',
              position: 'relative'
            }}>
              <img
                src={`${import.meta.env.BASE_URL}images/about.png`}
                alt="บรรยากาศภายในร้าน Bloom & Brew สระบุรี"
                style={{ width: '100%', height: '420px', objectFit: 'cover', display: 'block' }}
              />
            </div>

            {/* Decorative Floating Card */}
            <div style={{
              position: 'absolute',
              bottom: '-25px',
              right: '-15px',
              background: 'var(--color-espresso)',
              color: '#FFFFFF',
              padding: '1.25rem 1.5rem',
              borderRadius: 'var(--radius-md)',
              boxShadow: 'var(--shadow-md)',
              display: 'flex',
              alignItems: 'center',
              gap: '1rem',
              maxWidth: '280px'
            }}>
              <div style={{
                background: 'var(--color-caramel)',
                borderRadius: '50%',
                padding: '0.6rem',
                display: 'flex'
              }}>
                <Sun size={24} color="#FFFFFF" />
              </div>
              <div>
                <span style={{ display: 'block', fontSize: '0.78rem', opacity: 0.8, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Saraburi Town Center</span>
                <strong style={{ fontSize: '0.98rem', fontFamily: "'Playfair Display', serif" }}>Warm & Peaceful Cafe</strong>
              </div>
            </div>
          </div>

          {/* Right Column: Cafe Description & Story */}
          <div>
            <h3 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: '1.8rem',
              color: 'var(--color-espresso)',
              marginBottom: '1.25rem'
            }}>
              “คาเฟ่บรรยากาศอบอุ่น จุดเช็กอินประจำ จ.สระบุรี”
            </h3>

            {/* 2-3 Lines Description as requested */}
            <p style={{
              fontSize: '1.1rem',
              color: 'var(--color-text-secondary)',
              lineHeight: 1.8,
              marginBottom: '2rem',
              background: 'rgba(255, 255, 255, 0.75)',
              padding: '1.25rem 1.5rem',
              borderRadius: 'var(--radius-md)',
              borderLeft: '4px solid var(--color-caramel)'
            }}>
              Bloom & Brew เป็นคาเฟ่เล็ก ๆ สไตล์มินิมอลที่ตั้งอยู่ใจกลางเมืองสระบุรี ออกแบบเพื่อมอบความอบอุ่นและเงียบสงบในวันสบาย ๆ เราพิถีพิถันคัดสรรเมล็ดกาแฟสายพันธุ์ดี เสิร์ฟคู่กับขนมอบโฮมเมดหอมกรุ่น เพื่อให้ทุกถ้วยของคุณเต็มไปด้วยความสุขและความประทับใจ
            </p>

            {/* Highlights Grid */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: '1.25rem'
            }}>
              {highlights.map((item, index) => (
                <div
                  key={index}
                  style={{
                    background: 'var(--color-card)',
                    padding: '1.2rem',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid var(--color-border)',
                    boxShadow: 'var(--shadow-sm)',
                    transition: 'transform 0.2s ease'
                  }}
                >
                  <div style={{ marginBottom: '0.6rem' }}>{item.icon}</div>
                  <h4 style={{ fontSize: '1rem', color: 'var(--color-espresso)', marginBottom: '0.25rem', fontWeight: 600 }}>
                    {item.title}
                  </h4>
                  <p style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', lineHeight: 1.5 }}>
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
