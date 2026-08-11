import React, { useState } from 'react';
import { MapPin, Navigation, Compass, Copy, Check, ExternalLink, Phone, Clock } from 'lucide-react';

export default function SaraburiMap({ onShowToast }) {
  const [copied, setCopied] = useState(false);

  const saraburiAddress = "123/5 ถนนพหลโยธิน ตำบลปากเพรียว อำเภอเมืองสระบุรี จังหวัดสระบุรี 18000";
  const googleMapsUrl = "https://www.google.com/maps/search/?api=1&query=14.5289,100.9108";

  const handleCopy = () => {
    navigator.clipboard.writeText(saraburiAddress);
    setCopied(true);
    if (onShowToast) {
      onShowToast("คัดลอกที่อยู่ร้านใน จ.สระบุรี เรียบร้อยแล้ว!");
    }
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div style={{
      background: 'var(--color-card)',
      borderRadius: 'var(--radius-lg)',
      border: '1px solid var(--color-border)',
      boxShadow: 'var(--shadow-md)',
      overflow: 'hidden',
      marginTop: '2rem'
    }}>
      
      {/* Header Banner */}
      <div style={{
        background: 'linear-gradient(135deg, var(--color-espresso) 0%, #3D291D 100%)',
        color: '#FFFFFF',
        padding: '1.25rem 1.75rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '1rem'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{
            background: 'var(--color-caramel)',
            color: '#FFFFFF',
            padding: '0.6rem',
            borderRadius: '12px',
            display: 'flex'
          }}>
            <MapPin size={22} />
          </div>
          <div>
            <h3 style={{ fontSize: '1.2rem', fontFamily: "'Playfair Display', serif", margin: 0, color: '#FFFFFF' }}>
              แผนที่ร้าน จ.สระบุรี (Saraburi Branch)
            </h3>
            <span style={{ fontSize: '0.85rem', color: 'rgba(255, 255, 255, 0.75)' }}>
              ต.ปากเพรียว อ.เมืองสระบุรี จ.สระบุรี (ใกล้วงเวียนหอนาฬิกา)
            </span>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button
            onClick={handleCopy}
            className="btn-secondary"
            style={{ padding: '0.45rem 0.95rem', fontSize: '0.82rem', background: 'rgba(255,255,255,0.15)', color: '#FFFFFF', borderColor: 'rgba(255,255,255,0.3)' }}
          >
            {copied ? <Check size={14} color="#81C784" /> : <Copy size={14} />}
            <span>{copied ? 'คัดลอกแล้ว' : 'คัดลอกพิกัด'}</span>
          </button>
          <a
            href={googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
            style={{ padding: '0.45rem 0.95rem', fontSize: '0.82rem' }}
          >
            <Navigation size={14} />
            <span>เปิด Google Maps สระบุรี</span>
          </a>
        </div>
      </div>

      {/* Interactive Map Visual Mockup */}
      <div style={{ position: 'relative', height: '360px', width: '100%', background: '#EAE6DF', overflow: 'hidden' }}>
        
        {/* Real Embedded Google Map for Saraburi City */}
        <iframe
          title="Bloom & Brew Saraburi Location Map"
          width="100%"
          height="100%"
          style={{ border: 0, filter: 'contrast(1.03) saturate(1.1)' }}
          loading="lazy"
          allowFullScreen
          src="https://maps.google.com/maps?q=14.5289,100.9108&hl=th&z=15&output=embed"
        />

        {/* Floating Custom Location Badge over Map */}
        <div style={{
          position: 'absolute',
          top: '1.25rem',
          left: '1.25rem',
          zIndex: 10,
          background: 'rgba(255, 255, 255, 0.92)',
          backdropFilter: 'blur(10px)',
          padding: '0.85rem 1.25rem',
          borderRadius: 'var(--radius-md)',
          boxShadow: 'var(--shadow-md)',
          border: '1px solid var(--color-border)',
          maxWidth: '320px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.35rem' }}>
            <span style={{
              width: '10px',
              height: '10px',
              borderRadius: '50%',
              background: '#4CAF50',
              boxShadow: '0 0 8px #4CAF50'
            }} />
            <strong style={{ fontSize: '0.92rem', color: 'var(--color-espresso)' }}>
              Bloom & Brew Cafe @ สระบุรี
            </strong>
          </div>
          <p style={{ fontSize: '0.82rem', color: 'var(--color-text-secondary)', margin: 0, lineHeight: 1.4 }}>
            📍 123/5 ถ.พหลโยธิน ต.ปากเพรียว อ.เมืองสระบุรี จ.สระบุรี 18000
          </p>
        </div>

        {/* Bottom Floating Directions Ribbon */}
        <div style={{
          position: 'absolute',
          bottom: '1rem',
          right: '1rem',
          zIndex: 10,
          background: 'var(--color-espresso)',
          color: '#FFFFFF',
          padding: '0.6rem 1.2rem',
          borderRadius: 'var(--radius-full)',
          boxShadow: 'var(--shadow-lg)',
          fontSize: '0.85rem',
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem'
        }}>
          <Compass size={16} color="var(--color-caramel)" />
          <span>ห่างจากวงเวียนหอนาฬิกาสระบุรี 300 เมตร</span>
        </div>

      </div>

      {/* Footer info bar below map */}
      <div style={{
        padding: '1.25rem 1.75rem',
        background: 'var(--color-bg)',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: '1rem',
        fontSize: '0.88rem',
        color: 'var(--color-text-secondary)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <Clock size={18} color="var(--color-caramel)" />
          <span>เวลาเปิดบริการ จ.สระบุรี: 07:30 - 17:30 น.</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <Phone size={18} color="var(--color-caramel)" />
          <span>สอบถามพิกัด/ที่จอดรถ: 089-123-4567</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <ExternalLink size={18} color="var(--color-caramel)" />
          <span>บริการ Delivery ส่งด่วนในเขต อ.เมืองสระบุรี</span>
        </div>
      </div>

    </div>
  );
}
