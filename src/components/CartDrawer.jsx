import React, { useState } from 'react';
import { X, ShoppingBag, Plus, Minus, Trash2, Tag, ArrowRight, Store, Truck, Sparkles } from 'lucide-react';

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onProceedToCheckout,
  onShowToast
}) {
  const [orderType, setOrderType] = useState('pickup'); // 'pickup' or 'delivery'
  const [couponCode, setCouponCode] = useState('');
  const [discountPercent, setDiscountPercent] = useState(0);
  const [couponApplied, setCouponApplied] = useState(false);

  if (!isOpen) return null;

  const subtotal = cartItems.reduce((sum, item) => sum + (item.unitPrice * item.quantity), 0);
  const deliveryFee = orderType === 'delivery' ? (subtotal >= 300 ? 0 : 30) : 0;
  const discountAmount = Math.round((subtotal * discountPercent) / 100);
  const grandTotal = Math.max(0, subtotal + deliveryFee - discountAmount);

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    if (couponCode.trim().toUpperCase() === 'SARABURI10') {
      setDiscountPercent(10);
      setCouponApplied(true);
      if (onShowToast) onShowToast("ใช้ส่วนลด SARABURI10 ลด 10% เรียบร้อย!");
    } else {
      if (onShowToast) onShowToast("โค้ดส่วนลดไม่ถูกต้อง (ทดลองใช้ SARABURI10)");
    }
  };

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      zIndex: 2500,
      background: 'rgba(15, 10, 7, 0.6)',
      backdropFilter: 'blur(6px)',
      display: 'flex',
      justifyContent: 'flex-end',
      animation: 'fadeIn 0.25s ease-out'
    }} onClick={onClose}>
      
      {/* Drawer Content Body */}
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: '480px',
          height: '100%',
          background: 'var(--color-card)',
          boxShadow: 'var(--shadow-lg)',
          display: 'flex',
          flexDirection: 'column',
          position: 'relative',
          animation: 'slideLeft 0.3s ease-out'
        }}
      >
        
        {/* Drawer Header */}
        <div style={{
          padding: '1.25rem 1.5rem',
          borderBottom: '1px solid var(--color-border)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          background: 'var(--color-bg)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <div style={{
              background: 'var(--color-espresso)',
              color: '#FFFFFF',
              padding: '0.5rem',
              borderRadius: '10px'
            }}>
              <ShoppingBag size={20} />
            </div>
            <div>
              <h3 style={{ fontSize: '1.2rem', fontFamily: "'Playfair Display', serif", margin: 0, color: 'var(--color-espresso)' }}>
                ตะกร้าสินค้า (Cart)
              </h3>
              <span style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)' }}>
                สาขาเมืองสระบุรี จ.สระบุรี
              </span>
            </div>
          </div>

          <button
            onClick={onClose}
            style={{
              background: 'none',
              border: 'none',
              color: 'var(--color-text-secondary)',
              cursor: 'pointer',
              padding: '0.4rem',
              borderRadius: '50%'
            }}
            aria-label="Close cart"
          >
            <X size={24} />
          </button>
        </div>

        {/* Order Type Toggle Switcher */}
        <div style={{ padding: '1rem 1.5rem', background: 'var(--color-bg-alt)', borderBottom: '1px solid var(--color-border)' }}>
          <span style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: 'var(--color-text-secondary)', marginBottom: '0.5rem' }}>
            รูปแบบการรับสินค้า (Receiving Method):
          </span>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
            <button
              onClick={() => setOrderType('pickup')}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.4rem',
                padding: '0.6rem',
                borderRadius: 'var(--radius-md)',
                border: orderType === 'pickup' ? '2px solid var(--color-caramel)' : '1px solid var(--color-border)',
                background: orderType === 'pickup' ? '#FFFFFF' : 'transparent',
                color: orderType === 'pickup' ? 'var(--color-espresso)' : 'var(--color-text-secondary)',
                fontWeight: 600,
                fontSize: '0.88rem',
                cursor: 'pointer'
              }}
            >
              <Store size={18} color={orderType === 'pickup' ? 'var(--color-caramel)' : 'currentColor'} />
              <span>รับที่ร้านสระบุรี</span>
            </button>

            <button
              onClick={() => setOrderType('delivery')}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.4rem',
                padding: '0.6rem',
                borderRadius: 'var(--radius-md)',
                border: orderType === 'delivery' ? '2px solid var(--color-caramel)' : '1px solid var(--color-border)',
                background: orderType === 'delivery' ? '#FFFFFF' : 'transparent',
                color: orderType === 'delivery' ? 'var(--color-espresso)' : 'var(--color-text-secondary)',
                fontWeight: 600,
                fontSize: '0.88rem',
                cursor: 'pointer'
              }}
            >
              <Truck size={18} color={orderType === 'delivery' ? 'var(--color-caramel)' : 'currentColor'} />
              <span>ส่งด่วนในสระบุรี</span>
            </button>
          </div>
        </div>

        {/* Cart Item List */}
        <div style={{ flexGrow: 1, overflowY: 'auto', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {cartItems.length === 0 ? (
            <div style={{ textAlign: 'center', margin: 'auto 0', color: 'var(--color-text-light)' }}>
              <ShoppingBag size={48} style={{ opacity: 0.3, marginBottom: '1rem' }} />
              <h4 style={{ fontSize: '1.1rem', color: 'var(--color-text-secondary)', marginBottom: '0.4rem' }}>
                ยังไม่มีสินค้าในตะกร้า
              </h4>
              <p style={{ fontSize: '0.88rem' }}>เลือกเมนูซิกเนเจอร์ที่ชอบเพื่อเริ่มสั่งซื้อครับ</p>
            </div>
          ) : (
            cartItems.map((item, idx) => (
              <div
                key={idx}
                style={{
                  display: 'flex',
                  gap: '1rem',
                  padding: '1rem',
                  borderRadius: 'var(--radius-md)',
                  background: 'var(--color-card)',
                  border: '1px solid var(--color-border)',
                  boxShadow: 'var(--shadow-sm)'
                }}
              >
                <img
                  src={item.image}
                  alt={item.name}
                  style={{ width: '70px', height: '70px', borderRadius: '10px', objectFit: 'cover' }}
                />

                <div style={{ flexGrow: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <h4 style={{ fontSize: '0.98rem', color: 'var(--color-espresso)', fontWeight: 600, margin: 0 }}>
                      {item.name}
                    </h4>
                    <button
                      onClick={() => onRemoveItem(idx)}
                      style={{ background: 'none', border: 'none', color: '#E53E3E', cursor: 'pointer', padding: '2px' }}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>

                  {/* Options Selected */}
                  {item.options && (
                    <div style={{ fontSize: '0.78rem', color: 'var(--color-caramel)', marginTop: '0.2rem', fontWeight: 500 }}>
                      {Object.values(item.options).filter(Boolean).join(' • ')}
                    </div>
                  )}

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.75rem' }}>
                    <strong style={{ fontSize: '1.05rem', color: 'var(--color-espresso)' }}>
                      ฿{item.unitPrice * item.quantity}
                    </strong>

                    {/* Quantity Controls */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'var(--color-bg)', padding: '0.2rem 0.6rem', borderRadius: 'var(--radius-full)', border: '1px solid var(--color-border)' }}>
                      <button
                        onClick={() => onUpdateQuantity(idx, item.quantity - 1)}
                        style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', color: 'var(--color-espresso)' }}
                      >
                        <Minus size={14} />
                      </button>
                      <span style={{ fontSize: '0.9rem', fontWeight: 600, minWidth: '18px', textAlign: 'center' }}>
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => onUpdateQuantity(idx, item.quantity + 1)}
                        style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', color: 'var(--color-espresso)' }}
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>

                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Summary & Checkout Button */}
        {cartItems.length > 0 && (
          <div style={{
            padding: '1.25rem 1.5rem',
            borderTop: '1px solid var(--color-border)',
            background: 'var(--color-bg)'
          }}>
            {/* Promo Code Form */}
            <form onSubmit={handleApplyCoupon} style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
              <input
                type="text"
                placeholder="ใส่โค้ดส่วนลด (ลอง SARABURI10)"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
                style={{
                  flexGrow: 1,
                  padding: '0.5rem 0.85rem',
                  borderRadius: 'var(--radius-sm)',
                  border: '1px solid var(--color-border)',
                  fontSize: '0.85rem',
                  fontFamily: "'Prompt', sans-serif"
                }}
              />
              <button
                type="submit"
                className="btn-secondary"
                style={{ padding: '0.5rem 0.85rem', fontSize: '0.82rem' }}
              >
                <Tag size={14} />
                <span>ใช้โค้ด</span>
              </button>
            </form>

            {/* Calculations Breakdown */}
            <div style={{ fontSize: '0.88rem', display: 'flex', flexDirection: 'column', gap: '0.4rem', marginBottom: '1rem', color: 'var(--color-text-secondary)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>ราคารวมสินค้า (Subtotal):</span>
                <span>฿{subtotal}</span>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>ค่าบริการจัดส่ง ({orderType === 'pickup' ? 'รับหน้าร้าน' : 'ส่งด่วนสระบุรี'}):</span>
                <span>{deliveryFee === 0 ? <strong style={{ color: 'var(--color-olive)' }}>ฟรี (Free)</strong> : `฿${deliveryFee}`}</span>
              </div>

              {discountAmount > 0 && (
                <div style={{ display: 'flex', justifyContent: 'space-between', color: '#E53E3E', fontWeight: 600 }}>
                  <span>ส่วนลด (SARABURI10 -10%):</span>
                  <span>-฿{discountAmount}</span>
                </div>
              )}

              <div style={{
                display: 'flex',
                justify: 'space-between',
                fontSize: '1.25rem',
                fontWeight: 700,
                color: 'var(--color-espresso)',
                paddingTop: '0.6rem',
                borderTop: '1px dashed var(--color-border)'
              }}>
                <span>ยอดชำระสุทธิ:</span>
                <span style={{ color: 'var(--color-caramel)' }}>฿{grandTotal}</span>
              </div>
            </div>

            {/* Proceed to Checkout Action */}
            <button
              onClick={() => {
                onClose();
                onProceedToCheckout({ orderType, subtotal, deliveryFee, discountAmount, grandTotal });
              }}
              className="btn-primary"
              style={{ width: '100%', justifyContent: 'center', padding: '0.9rem' }}
            >
              <span>ดำเนินการชำระเงิน (Checkout)</span>
              <ArrowRight size={18} />
            </button>
          </div>
        )}

      </div>

      <style>{`
        @keyframes slideLeft {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
      `}</style>
    </div>
  );
}
