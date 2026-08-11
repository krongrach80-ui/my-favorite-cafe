import React from 'react';
import { Star, ChevronDown, MapPin, Coffee, ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" style={{
      position: 'relative',
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      paddingTop: '80px',
      overflow: 'hidden'
    }}>
      {/* Background Image Container with Soft Parallax Effect */}
      <div style={{
        position: 'absolute',
        inset: 0,
        zIndex: 0
      }}>
        <img
          src={`${import.meta.env.BASE_URL}images/hero.png`}
          alt="Bloom & Brew Cafe Atmosphere"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center',
            transform: 'scale(1.03)',
            filter: 'brightness(0.85)'
          }}
        />
        {/* Warm Ambient Gradient Overlay */}
        <div className="hero-gradient-overlay" style={{ position: 'absolute', inset: 0 }} />
      </div>

      <div className="container" style={{ position: 'relative', zIndex: 1, padding: '4rem 1.5rem', textAlign: 'center' }}>
        
        {/* Floating Top Rating Tag */}
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.5rem',
          background: 'rgba(255, 255, 255, 0.9)',
          backdropFilter: 'blur(8px)',
          padding: '0.5rem 1.25rem',
          borderRadius: 'var(--radius-full)',
          boxShadow: 'var(--shadow-md)',
          marginBottom: '2rem',
          border: '1px solid rgba(255, 255, 255, 0.8)'
        }} className="animate-float">
          <div style={{ display: 'flex', color: '#E5A638' }}>
            <Star size={16} fill="#E5A638" />
            <Star size={16} fill="#E5A638" />
            <Star size={16} fill="#E5A638" />
            <Star size={16} fill="#E5A638" />
            <Star size={16} fill="#E5A638" />
          </div>
          <span style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--color-espresso)' }}>
            4.9 Rated Specialty Coffee & Bakery
          </span>
        </div>

        {/* Main Heading / Cafe Name */}
        <h1 style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: 'clamp(2.5rem, 6vw, 4.8rem)',
          fontWeight: 700,
          color: '#FFFFFF',
          lineHeight: 1.15,
          textShadow: '0 4px 20px rgba(0, 0, 0, 0.4)',
          marginBottom: '1.25rem',
          letterSpacing: '-0.02em'
        }}>
          My Favorite Cafe
          <span style={{
            display: 'block',
            fontSize: 'clamp(1.5rem, 3.5vw, 2.5rem)',
            color: '#F4ECE1',
            fontFamily: "'Prompt', sans-serif",
            fontWeight: 500,
            marginTop: '0.5rem'
          }}>
            Bloom & Brew Specialty Coffee
          </span>
        </h1>

        {/* Short Slogan */}
        <p style={{
          fontSize: 'clamp(1.1rem, 2.2vw, 1.45rem)',
          color: 'rgba(255, 255, 255, 0.95)',
          maxWidth: '680px',
          margin: '0 auto 2.5rem auto',
          fontWeight: 400,
          textShadow: '0 2px 10px rgba(0,0,0,0.5)',
          lineHeight: 1.6
        }}>
          “คาเฟ่เล็ก ๆ บรรยากาศดี กาแฟอร่อย และเบเกอรี่โฮมเมดสดใหม่ทุกวัน”
        </p>

        {/* Call-to-action Action Buttons */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '1.2rem',
          flexWrap: 'wrap'
        }}>
          <a href="#menu" className="btn-primary">
            <Coffee size={20} />
            <span>ดูเมนูแนะนำ (Menu)</span>
          </a>
          <a href="#contact" className="btn-secondary">
            <MapPin size={20} />
            <span>ดูพิกัดร้าน (Contact)</span>
          </a>
        </div>

        {/* Quick Highlights Row below CTA */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
          gap: '1.5rem',
          maxWidth: '850px',
          margin: '4rem auto 0 auto',
          padding: '1.5rem',
          background: 'rgba(255, 255, 255, 0.88)',
          backdropFilter: 'blur(16px)',
          borderRadius: 'var(--radius-lg)',
          boxShadow: 'var(--shadow-lg)',
          border: '1px solid rgba(255, 255, 255, 0.6)'
        }}>
          <div style={{ textAlign: 'center' }}>
            <span style={{ display: 'block', fontSize: '1.5rem', fontWeight: 700, color: 'var(--color-espresso)' }}>100%</span>
            <span style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>Arabica Specialty</span>
          </div>
          <div style={{ textAlign: 'center' }}>
            <span style={{ display: 'block', fontSize: '1.5rem', fontWeight: 700, color: 'var(--color-caramel)' }}>Daily</span>
            <span style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>Fresh Bake Croissant</span>
          </div>
          <div style={{ textAlign: 'center' }}>
            <span style={{ display: 'block', fontSize: '1.5rem', fontWeight: 700, color: 'var(--color-espresso)' }}>Cozy</span>
            <span style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>Free Wi-Fi & Work Space</span>
          </div>
        </div>

        {/* Scroll Down Indicator */}
        <div style={{ marginTop: '3rem' }}>
          <a href="#about" style={{
            color: 'var(--color-espresso)',
            display: 'inline-flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '0.3rem',
            textDecoration: 'none',
            fontSize: '0.85rem',
            fontWeight: 500,
            opacity: 0.85
          }}>
            <span>เลื่อนลงเพื่อดูรายละเอียด</span>
            <ChevronDown size={22} className="animate-float" />
          </a>
        </div>

      </div>
    </section>
  );
}
