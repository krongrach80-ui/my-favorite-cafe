import React from 'react';
import { X, CheckCircle, Coffee, Sparkles, ShoppingBag } from 'lucide-react';

export default function MenuModal({ item, onClose }) {
  if (!item) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: 'var(--color-card)',
          borderRadius: 'var(--radius-lg)',
          maxWidth: '560px',
          width: '100%',
          overflow: 'hidden',
          boxShadow: 'var(--shadow-lg)',
          position: 'relative',
          border: '1px solid var(--color-border)',
          animation: 'modalSlide 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)'
        }}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '1rem',
            right: '1rem',
            zIndex: 10,
            background: 'rgba(0, 0, 0, 0.5)',
            color: '#FFFFFF',
            border: 'none',
            borderRadius: '50%',
            width: '36px',
            height: '36px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer'
          }}
          aria-label="Close modal"
        >
          <X size={20} />
        </button>

        {/* Modal Image */}
        <div style={{ height: '240px', position: 'relative' }}>
          <img
            src={item.image}
            alt={item.name}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
          <div style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            background: 'linear-gradient(to top, rgba(30, 22, 17, 0.8), transparent)',
            padding: '1.5rem 1.5rem 0.75rem 1.5rem',
            color: '#FFFFFF'
          }}>
            <span style={{ fontSize: '0.8rem', background: 'var(--color-caramel)', padding: '0.2rem 0.6rem', borderRadius: '4px', textTransform: 'uppercase', fontWeight: 600 }}>
              {item.category}
            </span>
            <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.6rem', marginTop: '0.4rem' }}>
              {item.name}
            </h3>
          </div>
        </div>

        {/* Modal Body */}
        <div style={{ padding: '1.75rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <span style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--color-caramel)' }}>
              {item.price}
            </span>
            <span style={{ fontSize: '0.85rem', color: 'var(--color-olive)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
              <CheckCircle size={16} /> พร้อมเสิร์ฟที่ร้านทุกวัน
            </span>
          </div>

          <p style={{ color: 'var(--color-text-secondary)', lineHeight: 1.6, marginBottom: '1.5rem' }}>
            {item.description}
          </p>

          {/* Details Spec Box */}
          <div style={{
            background: 'var(--color-bg-alt)',
            padding: '1.2rem',
            borderRadius: 'var(--radius-md)',
            marginBottom: '1.5rem',
            border: '1px solid var(--color-border)'
          }}>
            <h4 style={{ fontSize: '0.9rem', color: 'var(--color-espresso)', marginBottom: '0.75rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <Sparkles size={16} color="var(--color-caramel)" /> รายละเอียดและจุดเด่นของเมนูนี้:
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.88rem', color: 'var(--color-text-secondary)' }}>
              <li><strong>วัตถุดิบหลัก:</strong> {item.details.bean}</li>
              <li><strong>การเตรียม:</strong> {item.details.roast}</li>
              <li><strong>Taste Profile:</strong> {item.details.tasteNote}</li>
              <li><strong>ขนาดบรรจุ:</strong> {item.details.serving}</li>
            </ul>
          </div>

          <button
            onClick={onClose}
            className="btn-primary"
            style={{ width: '100%', justifyContent: 'center' }}
          >
            <span>ปิดหน้ารายละเอียด</span>
          </button>
        </div>
      </div>

      <style>{`
        @keyframes modalSlide {
          from { transform: scale(0.9) translateY(20px); opacity: 0; }
          to { transform: scale(1) translateY(0); opacity: 1; }
        }
      `}</style>
    </div>
  );
}
