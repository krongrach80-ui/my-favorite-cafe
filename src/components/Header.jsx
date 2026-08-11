import React, { useState, useEffect } from 'react';
import { Coffee, Menu, X, ShoppingBag, MapPin } from 'lucide-react';

export default function Header({ activeSection, cartCount = 0, onOpenCart }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home', label: 'หน้าแรก' },
    { name: 'About', href: '#about', label: 'เกี่ยวกับร้าน' },
    { name: 'Menu', href: '#menu', label: 'เมนูและสั่งซื้อ' },
    { name: 'Contact', href: '#contact', label: 'พิกัดสระบุรี' },
  ];

  return (
    <header className={`header-glass ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: isScrolled ? '0.75rem 1.5rem' : '1.25rem 1.5rem' }}>
        
        {/* Brand Logo */}
        <a href="#home" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', textDecoration: 'none' }}>
          <div style={{
            width: '42px',
            height: '42px',
            borderRadius: '12px',
            background: 'linear-gradient(135deg, #2D1E16 0%, #C88A58 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#FFFFFF',
            boxShadow: '0 4px 12px rgba(45, 30, 22, 0.2)'
          }}>
            <Coffee size={24} />
          </div>
          <div>
            <span style={{
              fontFamily: "'Playfair Display', serif",
              fontWeight: 700,
              fontSize: '1.35rem',
              color: 'var(--color-espresso)',
              letterSpacing: '-0.02em',
              display: 'block',
              lineHeight: 1.1
            }}>
              Bloom & Brew
            </span>
            <span style={{ fontSize: '0.75rem', color: 'var(--color-caramel)', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
              <MapPin size={10} /> จ.สระบุรี (Saraburi)
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav style={{ display: 'flex', alignItems: 'center', gap: '1.75rem' }} className="desktop-nav">
          <ul style={{ display: 'flex', gap: '1.75rem', listStyle: 'none', margin: 0, padding: 0 }}>
            {navLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  className={`nav-link ${activeSection === link.name.toLowerCase() ? 'active' : ''}`}
                >
                  {link.name} <span style={{ fontSize: '0.8rem', opacity: 0.7 }}>({link.label})</span>
                </a>
              </li>
            ))}
          </ul>

          {/* Cart Button */}
          <button
            onClick={onOpenCart}
            style={{
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              background: 'var(--color-espresso)',
              color: '#FFFFFF',
              border: 'none',
              borderRadius: 'var(--radius-full)',
              padding: '0.55rem 1.1rem',
              fontWeight: 600,
              fontSize: '0.9rem',
              cursor: 'pointer',
              boxShadow: '0 4px 12px rgba(45,30,22,0.2)',
              transition: 'all 0.2s ease'
            }}
          >
            <ShoppingBag size={18} color="var(--color-caramel)" />
            <span>ตะกร้าสินค้า</span>
            {cartCount > 0 && (
              <span style={{
                background: 'var(--color-caramel)',
                color: '#FFFFFF',
                borderRadius: '50%',
                width: '20px',
                height: '20px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '0.75rem',
                fontWeight: 700
              }}>
                {cartCount}
              </span>
            )}
          </button>
        </nav>

        {/* Mobile Buttons */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }} className="mobile-actions">
          
          <button
            onClick={onOpenCart}
            style={{
              position: 'relative',
              background: 'var(--color-espresso)',
              color: '#FFFFFF',
              border: 'none',
              borderRadius: '50%',
              width: '40px',
              height: '40px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer'
            }}
            aria-label="Open Shopping Cart"
          >
            <ShoppingBag size={20} color="var(--color-caramel)" />
            {cartCount > 0 && (
              <span style={{
                position: 'absolute',
                top: '-4px',
                right: '-4px',
                background: '#E53E3E',
                color: '#FFFFFF',
                borderRadius: '50%',
                width: '18px',
                height: '18px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '0.7rem',
                fontWeight: 700
              }}>
                {cartCount}
              </span>
            )}
          </button>

          <button
            className="mobile-menu-btn"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle Navigation Menu"
            style={{
              display: 'none',
              background: 'transparent',
              border: 'none',
              color: 'var(--color-espresso)',
              cursor: 'pointer',
              padding: '0.4rem'
            }}
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

      </div>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div style={{
          background: 'rgba(255, 255, 255, 0.98)',
          borderBottom: '1px solid var(--color-border)',
          padding: '1.5rem',
          boxShadow: 'var(--shadow-md)'
        }}>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {navLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  style={{
                    display: 'block',
                    fontSize: '1.1rem',
                    fontWeight: 600,
                    color: activeSection === link.name.toLowerCase() ? 'var(--color-caramel)' : 'var(--color-espresso)',
                    textDecoration: 'none',
                    padding: '0.5rem 0'
                  }}
                >
                  {link.name} - {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div style={{ marginTop: '1.5rem', paddingTop: '1rem', borderTop: '1px solid var(--color-border)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <div className="badge-status">
              <span className="pulse-dot"></span>
              <span>สาขาเมืองสระบุรี จ.สระบุรี (07:30 - 17:30 น.)</span>
            </div>
          </div>
        </div>
      )}

      {/* Responsive Inline CSS */}
      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: block !important; }
        }
      `}</style>
    </header>
  );
}
