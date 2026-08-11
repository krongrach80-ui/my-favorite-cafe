import React, { useState } from 'react';
import { MapPin, Clock, Phone, Send, Copy, Check, Navigation, MessageCircle } from 'lucide-react';
import SaraburiMap from './SaraburiMap';

const InstagramIcon = ({ size = 18, color = "#E1306C" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);

const FacebookIcon = ({ size = 18, color = "#1877F2" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
  </svg>
);

export default function Contact({ onShowToast }) {
  const [copied, setCopied] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', phone: '', message: '' });

  const saraburiFullAddress = "123/5 ถนนพหลโยธิน ตำบลปากเพรียว อำเภอเมืองสระบุรี จังหวัดสระบุรี 18000";

  const handleCopyAddress = () => {
    navigator.clipboard.writeText(saraburiFullAddress);
    setCopied(true);
    if (onShowToast) {
      onShowToast("คัดลอกที่อยู่ร้านใน จ.สระบุรี เรียบร้อยแล้ว!");
    }
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) return;
    setFormSubmitted(true);
    if (onShowToast) {
      onShowToast("ส่งข้อความถึงร้านสาขาสระบุรีเรียบร้อย! ทางร้านจะติดต่อกลับโดยเร็วที่สุด");
    }
    setTimeout(() => {
      setFormSubmitted(false);
      setFormData({ name: '', phone: '', message: '' });
    }, 4000);
  };

  return (
    <section id="contact" style={{ padding: '6rem 0', background: 'var(--color-bg-alt)', position: 'relative' }}>
      <div className="container">
        
        {/* Section Header */}
        <div style={{ textAlign: 'center', maxWidth: '680px', margin: '0 auto 3rem auto' }}>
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
            <MapPin size={16} />
            <span>พิกัดร้าน จ.สระบุรี • Contact & Location</span>
          </div>

          <h2 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 'clamp(2rem, 4vw, 3rem)',
            color: 'var(--color-espresso)',
            marginBottom: '1rem'
          }}>
            พิกัดร้านและข้อมูลการเดินทาง (จังหวัดสระบุรี)
          </h2>
          <p style={{ fontSize: '1.05rem', color: 'var(--color-text-secondary)' }}>
            แวะมาสัมผัสบรรยากาศอบอุ่นและจิบกาแฟแก้วโปรดกับเราได้ที่ อ.เมืองสระบุรี จ.สระบุรี
          </p>
        </div>

        {/* 2 Column Layout: Contact Cards & Interactive Form */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '2.5rem'
        }}>

          {/* Left Column: Contact Details Cards */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            
            {/* Address Card */}
            <div style={{
              background: 'var(--color-card)',
              padding: '1.75rem',
              borderRadius: 'var(--radius-lg)',
              border: '1px solid var(--color-border)',
              boxShadow: 'var(--shadow-sm)'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                <div style={{
                  background: 'rgba(200, 138, 88, 0.15)',
                  color: 'var(--color-caramel)',
                  padding: '0.65rem',
                  borderRadius: '12px'
                }}>
                  <MapPin size={22} />
                </div>
                <div>
                  <h3 style={{ fontSize: '1.15rem', color: 'var(--color-espresso)', fontWeight: 600 }}>
                    ที่อยู่ร้าน (Address - จังหวัดสระบุรี)
                  </h3>
                  <span style={{ fontSize: '0.8rem', color: 'var(--color-caramel)', fontWeight: 600 }}>📍 Pak Phriao, Mueang Saraburi</span>
                </div>
              </div>

              <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.98rem', lineHeight: 1.6, marginBottom: '1.25rem' }}>
                {saraburiFullAddress}
              </p>

              <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                <button
                  onClick={handleCopyAddress}
                  className="btn-secondary"
                  style={{ padding: '0.5rem 1.1rem', fontSize: '0.85rem' }}
                >
                  {copied ? <Check size={16} color="green" /> : <Copy size={16} />}
                  <span>{copied ? 'คัดลอกแล้ว!' : 'คัดลอกที่อยู่สระบุรี'}</span>
                </button>

                <a
                  href="https://www.google.com/maps/search/?api=1&query=14.5289,100.9108"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                  style={{ padding: '0.5rem 1.1rem', fontSize: '0.85rem' }}
                >
                  <Navigation size={16} />
                  <span>นำทางใน Google Maps</span>
                </a>
              </div>
            </div>

            {/* Opening Hours Card */}
            <div style={{
              background: 'var(--color-card)',
              padding: '1.75rem',
              borderRadius: 'var(--radius-lg)',
              border: '1px solid var(--color-border)',
              boxShadow: 'var(--shadow-sm)'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                <div style={{
                  background: 'rgba(92, 107, 71, 0.15)',
                  color: 'var(--color-olive)',
                  padding: '0.65rem',
                  borderRadius: '12px'
                }}>
                  <Clock size={22} />
                </div>
                <div>
                  <h3 style={{ fontSize: '1.15rem', color: 'var(--color-espresso)', fontWeight: 600 }}>
                    เวลาเปิด–ปิด (Opening Hours)
                  </h3>
                  <span style={{ fontSize: '0.8rem', color: 'var(--color-olive)', fontWeight: 600 }}>🟢 Open Daily @ สระบุรี</span>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.95rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '0.5rem', borderBottom: '1px dashed var(--color-border)' }}>
                  <span style={{ color: 'var(--color-text-secondary)' }}>จันทร์ – ศุกร์ (Mon - Fri)</span>
                  <strong style={{ color: 'var(--color-espresso)' }}>07:30 น. – 17:30 น.</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--color-text-secondary)' }}>เสาร์ – อาทิตย์ (Sat - Sun)</span>
                  <strong style={{ color: 'var(--color-espresso)' }}>08:00 น. – 18:30 น.</strong>
                </div>
              </div>
            </div>

            {/* Phone & Social Media Card */}
            <div style={{
              background: 'var(--color-card)',
              padding: '1.75rem',
              borderRadius: 'var(--radius-lg)',
              border: '1px solid var(--color-border)',
              boxShadow: 'var(--shadow-sm)'
            }}>
              <h3 style={{ fontSize: '1.15rem', color: 'var(--color-espresso)', fontWeight: 600, marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Phone size={20} color="var(--color-caramel)" /> ช่องทางติดต่อ & Social Media
              </h3>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <a
                  href="tel:0891234567"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.6rem',
                    textDecoration: 'none',
                    color: 'var(--color-espresso)',
                    background: 'var(--color-bg)',
                    padding: '0.75rem 1rem',
                    borderRadius: 'var(--radius-md)',
                    fontSize: '0.9rem',
                    fontWeight: 500
                  }}
                >
                  <Phone size={18} color="var(--color-caramel)" />
                  <span>089-123-4567</span>
                </a>

                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.6rem',
                    textDecoration: 'none',
                    color: 'var(--color-espresso)',
                    background: 'var(--color-bg)',
                    padding: '0.75rem 1rem',
                    borderRadius: 'var(--radius-md)',
                    fontSize: '0.9rem',
                    fontWeight: 500
                  }}
                >
                  <InstagramIcon size={18} color="#E1306C" />
                  <span>@bloomandbrew.srb</span>
                </a>

                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.6rem',
                    textDecoration: 'none',
                    color: 'var(--color-espresso)',
                    background: 'var(--color-bg)',
                    padding: '0.75rem 1rem',
                    borderRadius: 'var(--radius-md)',
                    fontSize: '0.9rem',
                    fontWeight: 500
                  }}
                >
                  <FacebookIcon size={18} color="#1877F2" />
                  <span>Bloom & Brew สระบุรี</span>
                </a>

                <a
                  href="https://line.me"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.6rem',
                    textDecoration: 'none',
                    color: 'var(--color-espresso)',
                    background: 'var(--color-bg)',
                    padding: '0.75rem 1rem',
                    borderRadius: 'var(--radius-md)',
                    fontSize: '0.9rem',
                    fontWeight: 500
                  }}
                >
                  <MessageCircle size={18} color="#00B900" />
                  <span>@bloomandbrew.srb</span>
                </a>
              </div>
            </div>

          </div>

          {/* Right Column: Interactive Inquiry / Table Reservation Form */}
          <div style={{
            background: 'var(--color-card)',
            padding: '2.5rem',
            borderRadius: 'var(--radius-lg)',
            border: '1px solid var(--color-border)',
            boxShadow: 'var(--shadow-md)',
            display: 'flex',
            flexDirection: 'column'
          }}>
            <h3 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: '1.6rem',
              color: 'var(--color-espresso)',
              marginBottom: '0.5rem'
            }}>
              ติดต่อสาขาสระบุรี / สำรองโต๊ะ
            </h3>
            <p style={{ fontSize: '0.92rem', color: 'var(--color-text-secondary)', marginBottom: '1.75rem' }}>
              สอบถามเส้นทางในเมืองสระบุรี สั่งเค้กปอนด์ หรือจองโต๊ะล่วงหน้า
            </p>

            {formSubmitted ? (
              <div style={{
                background: 'rgba(92, 107, 71, 0.1)',
                border: '1px solid var(--color-olive)',
                borderRadius: 'var(--radius-md)',
                padding: '2rem',
                textAlign: 'center',
                color: 'var(--color-olive)',
                margin: 'auto 0'
              }}>
                <Check size={48} style={{ margin: '0 auto 1rem auto' }} />
                <h4 style={{ fontSize: '1.2rem', fontWeight: 600, marginBottom: '0.5rem' }}>ขอบคุณสำหรับข้อความ!</h4>
                <p style={{ fontSize: '0.9rem' }}>ทีมงาน Bloom & Brew สระบุรี จะติดต่อกลับไปตามเบอร์โทรศัพท์ที่ท่านให้ไว้นะครับ</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', flexGrow: 1 }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, color: 'var(--color-espresso)', marginBottom: '0.4rem' }}>
                    ชื่อผู้ติดต่อ (Name) *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="คุณสมชาย ใจดี"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '0.85rem 1rem',
                      borderRadius: 'var(--radius-md)',
                      border: '1.5px solid var(--color-border)',
                      fontSize: '0.95rem',
                      outline: 'none',
                      fontFamily: "'Prompt', sans-serif"
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, color: 'var(--color-espresso)', marginBottom: '0.4rem' }}>
                    เบอร์โทรศัพท์ (Phone Number) *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="081-234-5678"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '0.85rem 1rem',
                      borderRadius: 'var(--radius-md)',
                      border: '1.5px solid var(--color-border)',
                      fontSize: '0.95rem',
                      outline: 'none',
                      fontFamily: "'Prompt', sans-serif"
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, color: 'var(--color-espresso)', marginBottom: '0.4rem' }}>
                    ข้อความเพิ่มเติม / วันเวลาที่ต้องการจอง
                  </label>
                  <textarea
                    rows={4}
                    placeholder="เช่น สอบถามที่จอดรถในเมืองสระบุรี หรือต้องการจองโต๊ะ 4 ท่าน"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '0.85rem 1rem',
                      borderRadius: 'var(--radius-md)',
                      border: '1.5px solid var(--color-border)',
                      fontSize: '0.95rem',
                      outline: 'none',
                      resize: 'none',
                      fontFamily: "'Prompt', sans-serif"
                    }}
                  />
                </div>

                <button type="submit" className="btn-primary" style={{ marginTop: 'auto', justifyContent: 'center' }}>
                  <Send size={18} />
                  <span>ส่งข้อความสอบถาม</span>
                </button>
              </form>
            )}

          </div>

        </div>

        {/* Saraburi Interactive Location Map Component */}
        <SaraburiMap onShowToast={onShowToast} />

      </div>
    </section>
  );
}
