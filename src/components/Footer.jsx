import React from 'react';
import { Coffee, ArrowUp, Heart, MapPin } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer style={{
      background: 'var(--color-dark)',
      color: 'rgba(255, 255, 255, 0.8)',
      padding: '4rem 0 2rem 0',
      position: 'relative'
    }}>
      <div className="container">
        
        {/* Top Footer Content */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '3rem',
          paddingBottom: '3rem',
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)'
        }}>

          {/* Brand Info */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
              <div style={{
                width: '38px',
                height: '38px',
                borderRadius: '10px',
                background: 'var(--color-caramel)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#FFFFFF'
              }}>
                <Coffee size={22} />
              </div>
              <span style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: '1.4rem',
                fontWeight: 700,
                color: '#FFFFFF'
              }}>
                My Favorite Cafe
              </span>
            </div>
            <p style={{ fontSize: '0.9rem', lineHeight: 1.6, color: 'rgba(255, 255, 255, 0.65)' }}>
              Bloom & Brew Specialty Cafe — คาเฟ่เล็ก ๆ บรรยากาศดี กาแฟอร่อย และเบเกอรี่โฮมเมดสดใหม่ ย่านเมืองสระบุรี จ.สระบุรี
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{ color: '#FFFFFF', fontSize: '1rem', fontWeight: 600, marginBottom: '1rem' }}>
              เมนูแนะนำด่วน
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.6rem', fontSize: '0.9rem' }}>
              <li><a href="#home" style={{ color: 'rgba(255, 255, 255, 0.7)', textDecoration: 'none' }}>Home (หน้าแรก)</a></li>
              <li><a href="#about" style={{ color: 'rgba(255, 255, 255, 0.7)', textDecoration: 'none' }}>About (เกี่ยวกับร้านสระบุรี)</a></li>
              <li><a href="#menu" style={{ color: 'rgba(255, 255, 255, 0.7)', textDecoration: 'none' }}>Menu (เมนูและสั่งซื้อออนไลน์)</a></li>
              <li><a href="#contact" style={{ color: 'rgba(255, 255, 255, 0.7)', textDecoration: 'none' }}>Contact (ปักหมุดแผนที่สระบุรี)</a></li>
            </ul>
          </div>

          {/* Hours Summary & Back to top */}
          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <h4 style={{ color: '#FFFFFF', fontSize: '1rem', fontWeight: 600, marginBottom: '0.6rem', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                <MapPin size={16} color="var(--color-caramel)" /> สาขาเมืองสระบุรี จ.สระบุรี
              </h4>
              <p style={{ fontSize: '0.88rem', color: 'rgba(255, 255, 255, 0.75)' }}>
                Mon - Fri: 07:30 - 17:30 น.<br />
                Sat - Sun: 08:00 - 18:30 น.
              </p>
            </div>

            <button
              onClick={scrollToTop}
              style={{
                alignSelf: 'flex-start',
                marginTop: '1.5rem',
                background: 'rgba(255, 255, 255, 0.1)',
                color: '#FFFFFF',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                borderRadius: 'var(--radius-full)',
                padding: '0.5rem 1.25rem',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                fontSize: '0.85rem',
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
              onMouseOver={(e) => e.currentTarget.style.background = 'var(--color-caramel)'}
              onMouseOut={(e) => e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)'}
            >
              <span>กลับขึ้นด้านบน</span>
              <ArrowUp size={16} />
            </button>
          </div>

        </div>

        {/* Bottom Copyright line */}
        <div style={{
          paddingTop: '2rem',
          display: 'flex',
          justify: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem',
          fontSize: '0.88rem',
          color: 'rgba(255, 255, 255, 0.5)'
        }}>
          <div>
            © 2026 My Favorite Cafe. All rights reserved.
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <span>Crafted with</span>
            <Heart size={14} fill="var(--color-caramel)" color="var(--color-caramel)" />
            <span>for Coffee Lovers @ Saraburi</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
