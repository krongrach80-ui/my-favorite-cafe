import React, { useState } from 'react';
import { X, QrCode, CreditCard, Truck, Store, CheckCircle, ShieldCheck, Download, Share2, Copy, Check } from 'lucide-react';

export default function CheckoutModal({
  isOpen,
  onClose,
  cartItems,
  orderSummary,
  onOrderCompleted,
  onShowToast
}) {
  const [paymentMethod, setPaymentMethod] = useState('promptpay'); // 'promptpay', 'cod', 'linepay'
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('123 ถนนพหลโยธิน ต.ปากเพรียว อ.เมืองสระบุรี จ.สระบุรี');
  const [orderReceipt, setOrderReceipt] = useState(null);

  if (!isOpen) return null;

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    if (!customerName || !customerPhone) {
      if (onShowToast) onShowToast("กรุณากรอกชื่อและเบอร์โทรศัพท์สำหรับจัดส่ง");
      return;
    }

    const newOrderId = `SBR-${Math.floor(100000 + Math.random() * 900000)}`;
    const receiptData = {
      orderId: newOrderId,
      date: new Date().toLocaleString('th-TH'),
      customerName,
      customerPhone,
      deliveryAddress,
      orderType: orderSummary.orderType,
      items: cartItems,
      paymentMethod: paymentMethod === 'promptpay' ? 'พร้อมเพย์ (PromptPay QR)' : paymentMethod === 'cod' ? 'ชำระเงินปลายทาง (COD)' : 'LINE Pay',
      summary: orderSummary
    };

    setOrderReceipt(receiptData);
    if (onShowToast) onShowToast(`สร้างคำสั่งซื้อ ${newOrderId} เรียบร้อยแล้ว!`);
    onOrderCompleted();
  };

  return (
    <div className="modal-overlay">
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: 'var(--color-card)',
          borderRadius: 'var(--radius-lg)',
          maxWidth: '620px',
          width: '100%',
          maxHeight: '90vh',
          overflowY: 'auto',
          boxShadow: 'var(--shadow-lg)',
          position: 'relative',
          border: '1px solid var(--color-border)',
          padding: '2rem'
        }}
      >
        
        {/* Header Close Button */}
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '1.25rem',
            right: '1.25rem',
            background: 'none',
            border: 'none',
            color: 'var(--color-text-secondary)',
            cursor: 'pointer'
          }}
          aria-label="Close checkout"
        >
          <X size={24} />
        </button>

        {/* Order Receipt Screen */}
        {orderReceipt ? (
          <div style={{ textAlign: 'center' }}>
            <div style={{
              width: '64px',
              height: '64px',
              borderRadius: '50%',
              background: 'rgba(92, 107, 71, 0.15)',
              color: 'var(--color-olive)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 1rem auto'
            }}>
              <CheckCircle size={36} />
            </div>

            <h3 style={{ fontSize: '1.6rem', fontFamily: "'Playfair Display', serif", color: 'var(--color-espresso)', marginBottom: '0.25rem' }}>
              การสั่งซื้อเสร็จสมบูรณ์!
            </h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)', marginBottom: '1.5rem' }}>
              ขอบคุณที่ไว้วางใจสั่งซื้อกาแฟและเบเกอรี่จาก Bloom & Brew สาขาเมืองสระบุรี
            </p>

            {/* Receipt Details Box */}
            <div style={{
              background: 'var(--color-bg)',
              padding: '1.5rem',
              borderRadius: 'var(--radius-md)',
              border: '1px dashed var(--color-border)',
              textAlign: 'left',
              marginBottom: '1.5rem',
              fontSize: '0.9rem'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem', fontWeight: 600 }}>
                <span>รหัสคำสั่งซื้อ (Order ID):</span>
                <span style={{ color: 'var(--color-caramel)' }}>#{orderReceipt.orderId}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', color: 'var(--color-text-secondary)' }}>
                <span>วันที่-เวลา:</span>
                <span>{orderReceipt.date}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', color: 'var(--color-text-secondary)' }}>
                <span>ผู้สั่งซื้อ:</span>
                <span>{orderReceipt.customerName} ({orderReceipt.customerPhone})</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem', color: 'var(--color-text-secondary)' }}>
                <span>ช่องทางชำระ:</span>
                <span>{orderReceipt.paymentMethod}</span>
              </div>

              <div style={{ borderTop: '1px solid var(--color-border)', paddingTop: '0.75rem', marginTop: '0.75rem' }}>
                <strong style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--color-espresso)' }}>
                  รายการสินค้า ({orderReceipt.items.length} รายการ):
                </strong>
                {orderReceipt.items.map((item, i) => (
                  <div key={i} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '0.35rem' }}>
                    <span>{item.name} x {item.quantity}</span>
                    <span>฿{item.unitPrice * item.quantity}</span>
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.2rem', fontWeight: 700, color: 'var(--color-espresso)', borderTop: '2px solid var(--color-espresso)', paddingTop: '0.75rem', marginTop: '0.75rem' }}>
                <span>ยอดรวมสุทธิ:</span>
                <span style={{ color: 'var(--color-caramel)' }}>฿{orderReceipt.summary.grandTotal}</span>
              </div>
            </div>

            <button
              onClick={() => {
                setOrderReceipt(null);
                onClose();
              }}
              className="btn-primary"
              style={{ width: '100%', justifyContent: 'center' }}
            >
              <span>เสร็จสิ้น / กลับสู่หน้าหลัก</span>
            </button>
          </div>
        ) : (
          <form onSubmit={handlePlaceOrder}>
            <h3 style={{ fontSize: '1.6rem', fontFamily: "'Playfair Display', serif", color: 'var(--color-espresso)', marginBottom: '0.25rem' }}>
              ชำระเงินและยืนยันคำสั่งซื้อ
            </h3>
            <p style={{ fontSize: '0.88rem', color: 'var(--color-text-secondary)', marginBottom: '1.5rem' }}>
              สาขาเมืองสระบุรี จ.สระบุรี (ยอดรวมทั้งสิ้น: <strong style={{ color: 'var(--color-caramel)' }}>฿{orderSummary.grandTotal}</strong>)
            </p>

            {/* Customer Inputs */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.5rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: 'var(--color-espresso)', marginBottom: '0.3rem' }}>
                  ชื่อ-นามสกุล ผู้รับสินค้า *
                </label>
                <input
                  type="text"
                  required
                  placeholder="คุณวิชัย ชัยดี"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '0.75rem 1rem',
                    borderRadius: 'var(--radius-md)',
                    border: '1.5px solid var(--color-border)',
                    fontSize: '0.92rem',
                    fontFamily: "'Prompt', sans-serif"
                  }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: 'var(--color-espresso)', marginBottom: '0.3rem' }}>
                  เบอร์โทรศัพท์ติดต่อ *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="081-987-6543"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '0.75rem 1rem',
                    borderRadius: 'var(--radius-md)',
                    border: '1.5px solid var(--color-border)',
                    fontSize: '0.92rem',
                    fontFamily: "'Prompt', sans-serif"
                  }}
                />
              </div>

              {orderSummary.orderType === 'delivery' && (
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: 'var(--color-espresso)', marginBottom: '0.3rem' }}>
                    ที่อยู่จัดส่งด่วนใน จ.สระบุรี *
                  </label>
                  <textarea
                    rows={2}
                    required
                    value={deliveryAddress}
                    onChange={(e) => setDeliveryAddress(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '0.75rem 1rem',
                      borderRadius: 'var(--radius-md)',
                      border: '1.5px solid var(--color-border)',
                      fontSize: '0.92rem',
                      fontFamily: "'Prompt', sans-serif",
                      resize: 'none'
                    }}
                  />
                </div>
              )}
            </div>

            {/* Payment Method Switcher */}
            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: 'var(--color-espresso)', marginBottom: '0.6rem' }}>
                เลือกช่องทางการชำระเงิน (Payment Method):
              </label>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '0.75rem' }}>
                
                <div
                  onClick={() => setPaymentMethod('promptpay')}
                  style={{
                    padding: '0.85rem',
                    borderRadius: 'var(--radius-md)',
                    border: paymentMethod === 'promptpay' ? '2px solid var(--color-caramel)' : '1px solid var(--color-border)',
                    background: paymentMethod === 'promptpay' ? 'rgba(200, 138, 88, 0.08)' : 'var(--color-bg)',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.6rem'
                  }}
                >
                  <QrCode size={20} color="var(--color-caramel)" />
                  <div>
                    <strong style={{ display: 'block', fontSize: '0.85rem' }}>PromptPay QR</strong>
                    <span style={{ fontSize: '0.72rem', color: 'var(--color-text-secondary)' }}>สแกนจ่ายทันที</span>
                  </div>
                </div>

                <div
                  onClick={() => setPaymentMethod('cod')}
                  style={{
                    padding: '0.85rem',
                    borderRadius: 'var(--radius-md)',
                    border: paymentMethod === 'cod' ? '2px solid var(--color-caramel)' : '1px solid var(--color-border)',
                    background: paymentMethod === 'cod' ? 'rgba(200, 138, 88, 0.08)' : 'var(--color-bg)',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.6rem'
                  }}
                >
                  <CreditCard size={20} color="var(--color-espresso)" />
                  <div>
                    <strong style={{ display: 'block', fontSize: '0.85rem' }}>เงินสดปลายทาง</strong>
                    <span style={{ fontSize: '0.72rem', color: 'var(--color-text-secondary)' }}>ชำระกับคนส่ง</span>
                  </div>
                </div>

              </div>
            </div>

            {/* PromptPay QR Section when selected */}
            {paymentMethod === 'promptpay' && (
              <div style={{
                background: '#FFFFFF',
                border: '1.5px solid var(--color-border)',
                borderRadius: 'var(--radius-md)',
                padding: '1.25rem',
                textAlign: 'center',
                marginBottom: '1.5rem',
                boxShadow: 'var(--shadow-sm)'
              }}>
                <div style={{
                  background: '#003B6A',
                  color: '#FFFFFF',
                  padding: '0.5rem',
                  borderRadius: '6px',
                  fontWeight: 700,
                  fontSize: '0.9rem',
                  letterSpacing: '0.05em',
                  marginBottom: '1rem',
                  display: 'inline-block'
                }}>
                  PROMPTPAY QR CODE (สแกนชำระเงิน)
                </div>

                {/* SVG Visual PromptPay QR Code */}
                <div style={{
                  width: '180px',
                  height: '180px',
                  margin: '0 auto 0.75rem auto',
                  background: '#FFFFFF',
                  padding: '10px',
                  border: '2px solid #003B6A',
                  borderRadius: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <svg width="160" height="160" viewBox="0 0 100 100" fill="#003B6A">
                    <rect x="0" y="0" width="30" height="30" />
                    <rect x="5" y="5" width="20" height="20" fill="#FFF" />
                    <rect x="9" y="9" width="12" height="12" />
                    <rect x="70" y="0" width="30" height="30" />
                    <rect x="75" y="5" width="20" height="20" fill="#FFF" />
                    <rect x="79" y="9" width="12" height="12" />
                    <rect x="0" y="70" width="30" height="30" />
                    <rect x="5" y="75" width="20" height="20" fill="#FFF" />
                    <rect x="9" y="79" width="12" height="12" />
                    <rect x="35" y="5" width="10" height="25" />
                    <rect x="50" y="15" width="15" height="15" />
                    <rect x="35" y="35" width="30" height="30" />
                    <rect x="42" y="42" width="16" height="16" fill="#FFF" />
                    <rect x="46" y="46" width="8" height="8" fill="#C88A58" />
                    <rect x="70" y="35" width="25" height="10" />
                    <rect x="80" y="50" width="15" height="20" />
                    <rect x="35" y="70" width="20" height="25" />
                    <rect x="60" y="75" width="35" height="20" />
                  </svg>
                </div>

                <div style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>
                  บัญชี: <strong>Bloom & Brew Cafe สระบุรี</strong><br />
                  ยอดเงินที่ต้องสแกนจ่าย: <strong style={{ color: 'var(--color-caramel)', fontSize: '1.1rem' }}>฿{orderSummary.grandTotal}</strong>
                </div>
              </div>
            )}

            {/* Confirm Submit Button */}
            <button
              type="submit"
              className="btn-primary"
              style={{ width: '100%', justifyContent: 'center', padding: '0.9rem' }}
            >
              <ShieldCheck size={20} />
              <span>ยืนยันการสั่งซื้อ (Place Order ฿{orderSummary.grandTotal})</span>
            </button>
          </form>
        )}

      </div>
    </div>
  );
}
