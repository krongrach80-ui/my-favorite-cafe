import React, { useState } from 'react';
import { Coffee, Tag, Eye, Heart, Plus, ShoppingBag, Check } from 'lucide-react';
import MenuModal from './MenuModal';

export default function Menu({ onAddToCart, onShowToast }) {
  const [selectedItem, setSelectedItem] = useState(null);
  const [customizingItem, setCustomizingItem] = useState(null);
  const [favorites, setFavorites] = useState({});

  // Option state for item customizer
  const [sweetness, setSweetness] = useState('50% (หวานน้อย)');
  const [drinkType, setDrinkType] = useState('เย็น (Iced)');
  const [extraShot, setExtraShot] = useState(false);
  const [warmUp, setWarmUp] = useState(true);

  const menuItems = [
    {
      id: 'dirty-coffee',
      name: 'Dirty Coffee (Signature)',
      category: 'Specialty Coffee',
      price: 125,
      priceFormatted: '฿125',
      image: `${import.meta.env.BASE_URL}images/menu_dirty.png`,
      tag: '🔥 Signature Top 1',
      description: 'กาแฟเอสเพรสโซช็อตเข้มข้นสกัดสไตล์ Ristretto ราดลงบนนมสดเย็นจัดสูตรเข้มข้น หอม มัน กลมกล่อมลงตัว',
      details: {
        bean: '100% Arabica House Blend (Chiang Rai & Ethiopia)',
        roast: 'Medium-Dark Roast',
        tasteNote: 'Dark Chocolate, Roasted Hazelnut, Caramel Sweet Finish',
        serving: '150 ml Cold Layered Drink'
      }
    },
    {
      id: 'uji-matcha',
      name: 'Uji Matcha Latte',
      category: 'Non-Coffee & Tea',
      price: 135,
      priceFormatted: '฿135',
      image: `${import.meta.env.BASE_URL}images/menu_matcha.png`,
      tag: '⭐ Must Try',
      description: 'ชาเขียวมัทฉะเกรดพิธีชงชาจากเมืองอูจิ ประเทศญี่ปุ่น ตีสดชามต่อชาม ผสมผสานกับนมสดอย่างพอดี',
      details: {
        bean: 'First Harvest Ceremony Grade Uji Matcha',
        roast: 'Stone Ground Powder',
        tasteNote: 'Umami Rich, Smooth Creamy, Light Floral Aroma',
        serving: '200 ml Hot or Iced'
      }
    },
    {
      id: 'butter-croissant',
      name: 'Butter Croissant',
      category: 'French Pastry',
      price: 95,
      priceFormatted: '฿95',
      image: `${import.meta.env.BASE_URL}images/menu_croissant.png`,
      tag: '🥐 Fresh Baked',
      description: 'ครัวซองต์เนยแท้ AOP จากฝรั่งเศส อบสดใหม่ทุกเช้า แป้งกรอบนอกนุ่มใน เป็นชั้นสวยงาม เสิร์ฟพร้อมเนยสด',
      details: {
        bean: '100% French AOP Butter & Organic Wheat Flour',
        roast: 'Baked Daily at 07:00 AM',
        tasteNote: 'Rich Butter Aroma, Flaky Layers, Soft Honey Center',
        serving: '1 Fresh Baked Croissant with Raspberry Jam'
      }
    }
  ];

  const toggleFavorite = (e, id) => {
    e.stopPropagation();
    setFavorites(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const handleOpenCustomizer = (e, item) => {
    e.stopPropagation();
    setCustomizingItem(item);
    setSweetness('50% (หวานน้อย)');
    setDrinkType('เย็น (Iced)');
    setExtraShot(false);
    setWarmUp(true);
  };

  const handleConfirmAddToCart = () => {
    if (!customizingItem) return;

    let finalPrice = customizingItem.price;
    const options = {};

    if (customizingItem.category !== 'French Pastry') {
      options.type = drinkType;
      options.sweetness = sweetness;
      if (extraShot) {
        options.topping = 'เพิ่มช็อตเอสเพรสโซ (+฿25)';
        finalPrice += 25;
      }
    } else {
      options.warm = warmUp ? 'อุ่นร้อนพร้อมทาน' : 'ไม่อุ่นร้อน';
    }

    onAddToCart({
      id: customizingItem.id + '-' + Date.now(),
      name: customizingItem.name,
      image: customizingItem.image,
      unitPrice: finalPrice,
      quantity: 1,
      options
    });

    if (onShowToast) {
      onShowToast(`เพิ่ม "${customizingItem.name}" ลงในตะกร้าแล้ว!`);
    }

    setCustomizingItem(null);
  };

  return (
    <section id="menu" style={{ padding: '6rem 0', background: 'var(--color-bg)', position: 'relative' }}>
      <div className="container">
        
        {/* Section Header */}
        <div style={{ textAlign: 'center', maxWidth: '680px', margin: '0 auto 4rem auto' }}>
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
            <Coffee size={16} />
            <span>เมนูและสั่งซื้อออนไลน์ • Online Ordering</span>
          </div>

          <h2 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 'clamp(2rem, 4vw, 3rem)',
            color: 'var(--color-espresso)',
            marginBottom: '1rem'
          }}>
            3 เมนูซิกเนเจอร์ สั่งเดลิเวอรีใน จ.สระบุรี
          </h2>
          <p style={{ fontSize: '1.05rem', color: 'var(--color-text-secondary)' }}>
            กดเลือกปรับความหวาน/รูปแบบที่ชอบ แล้วกดเพิ่มลงในตะกร้าเพื่อสั่งซื้อได้ทันที
          </p>
        </div>

        {/* 3 Menu Items Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '2.5rem'
        }}>
          {menuItems.map((item) => (
            <div
              key={item.id}
              className="card-hover"
              onClick={() => setSelectedItem(item)}
              style={{ cursor: 'pointer', display: 'flex', flexDirection: 'column' }}
            >
              
              {/* Menu Image & Overlay Tag */}
              <div style={{ position: 'relative', height: '260px', overflow: 'hidden' }}>
                <img
                  src={item.image}
                  alt={item.name}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'transform 0.5s ease'
                  }}
                  onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.08)'}
                  onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
                />

                {/* Badge Tag */}
                <div style={{
                  position: 'absolute',
                  top: '1rem',
                  left: '1rem',
                  background: 'rgba(30, 22, 17, 0.85)',
                  backdropFilter: 'blur(8px)',
                  color: '#FFFFFF',
                  padding: '0.35rem 0.85rem',
                  borderRadius: 'var(--radius-full)',
                  fontSize: '0.8rem',
                  fontWeight: 600
                }}>
                  {item.tag}
                </div>

                {/* Like Button */}
                <button
                  onClick={(e) => toggleFavorite(e, item.id)}
                  style={{
                    position: 'absolute',
                    top: '1rem',
                    right: '1rem',
                    background: 'rgba(255, 255, 255, 0.9)',
                    border: 'none',
                    borderRadius: '50%',
                    width: '38px',
                    height: '38px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    color: favorites[item.id] ? '#E53E3E' : 'var(--color-text-secondary)',
                    boxShadow: 'var(--shadow-sm)'
                  }}
                  aria-label="Add to Favorites"
                >
                  <Heart size={18} fill={favorites[item.id] ? '#E53E3E' : 'none'} />
                </button>

                {/* Category Badge */}
                <div style={{
                  position: 'absolute',
                  bottom: '1rem',
                  right: '1rem',
                  background: 'var(--color-caramel)',
                  color: '#FFFFFF',
                  padding: '0.25rem 0.75rem',
                  borderRadius: 'var(--radius-sm)',
                  fontSize: '0.75rem',
                  fontWeight: 600
                }}>
                  {item.category}
                </div>
              </div>

              {/* Menu Details Content */}
              <div style={{ padding: '1.75rem', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                  <h3 style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: '1.4rem',
                    color: 'var(--color-espresso)',
                    lineHeight: 1.2
                  }}>
                    {item.name}
                  </h3>
                  <span style={{
                    fontSize: '1.3rem',
                    fontWeight: 700,
                    color: 'var(--color-caramel)',
                    fontFamily: "'Prompt', sans-serif",
                    marginLeft: '0.5rem'
                  }}>
                    {item.priceFormatted}
                  </span>
                </div>

                <p style={{
                  fontSize: '0.92rem',
                  color: 'var(--color-text-secondary)',
                  lineHeight: 1.6,
                  marginBottom: '1.5rem',
                  flexGrow: 1
                }}>
                  {item.description}
                </p>

                <div style={{
                  paddingTop: '1rem',
                  borderTop: '1px solid var(--color-border)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem'
                }}>
                  <button
                    onClick={(e) => handleOpenCustomizer(e, item)}
                    className="btn-primary"
                    style={{ flexGrow: 1, padding: '0.65rem 1rem', fontSize: '0.9rem', justifyContent: 'center' }}
                  >
                    <ShoppingBag size={18} />
                    <span>สั่งซื้อ / ใส่ตะกร้า</span>
                  </button>

                  <button
                    onClick={() => setSelectedItem(item)}
                    className="btn-secondary"
                    style={{ padding: '0.65rem', borderRadius: '50%', flexShrink: 0 }}
                    title="ดูรายละเอียดส่วนผสม"
                  >
                    <Eye size={18} color="var(--color-espresso)" />
                  </button>
                </div>

              </div>

            </div>
          ))}
        </div>

      </div>

      {/* Modal Detailed View */}
      {selectedItem && (
        <MenuModal item={selectedItem} onClose={() => setSelectedItem(null)} />
      )}

      {/* Option Customizer Modal before adding to cart */}
      {customizingItem && (
        <div className="modal-overlay" onClick={() => setCustomizingItem(null)}>
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: 'var(--color-card)',
              borderRadius: 'var(--radius-lg)',
              maxWidth: '460px',
              width: '100%',
              padding: '1.75rem',
              boxShadow: 'var(--shadow-lg)',
              position: 'relative',
              border: '1px solid var(--color-border)',
              animation: 'fadeIn 0.2s ease-out'
            }}
          >
            <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.25rem', alignItems: 'center' }}>
              <img
                src={customizingItem.image}
                alt={customizingItem.name}
                style={{ width: '64px', height: '64px', borderRadius: '10px', objectFit: 'cover' }}
              />
              <div>
                <h3 style={{ fontSize: '1.2rem', fontFamily: "'Playfair Display', serif", color: 'var(--color-espresso)', margin: 0 }}>
                  {customizingItem.name}
                </h3>
                <span style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--color-caramel)' }}>
                  {customizingItem.priceFormatted}
                </span>
              </div>
            </div>

            {/* Customization Controls for Drinks */}
            {customizingItem.category !== 'French Pastry' ? (
              <>
                <div style={{ marginBottom: '1rem' }}>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: 'var(--color-espresso)', marginBottom: '0.4rem' }}>
                    1. เลือกรูปแบบ (Type):
                  </label>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    {['เย็น (Iced)', 'ร้อน (Hot)', 'ปั่น (Frappe)'].map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setDrinkType(t)}
                        style={{
                          flex: 1,
                          padding: '0.5rem',
                          fontSize: '0.82rem',
                          borderRadius: 'var(--radius-md)',
                          border: drinkType === t ? '2px solid var(--color-caramel)' : '1px solid var(--color-border)',
                          background: drinkType === t ? 'rgba(200, 138, 88, 0.1)' : 'var(--color-bg)',
                          color: drinkType === t ? 'var(--color-caramel)' : 'var(--color-espresso)',
                          fontWeight: 600,
                          cursor: 'pointer'
                        }}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                <div style={{ marginBottom: '1.25rem' }}>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: 'var(--color-espresso)', marginBottom: '0.4rem' }}>
                    2. เลือกระดับความหวาน (Sweetness):
                  </label>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
                    {['100% (หวานปกติ)', '50% (หวานน้อย)', '25% (หวานน้อยมาก)', '0% (ไม่หวาน)'].map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setSweetness(s)}
                        style={{
                          padding: '0.5rem',
                          fontSize: '0.8rem',
                          borderRadius: 'var(--radius-md)',
                          border: sweetness === s ? '2px solid var(--color-caramel)' : '1px solid var(--color-border)',
                          background: sweetness === s ? 'rgba(200, 138, 88, 0.1)' : 'var(--color-bg)',
                          color: sweetness === s ? 'var(--color-caramel)' : 'var(--color-espresso)',
                          fontWeight: 600,
                          cursor: 'pointer'
                        }}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>

                <div style={{ marginBottom: '1.5rem' }}>
                  <label
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.6rem',
                      fontSize: '0.88rem',
                      cursor: 'pointer',
                      background: 'var(--color-bg)',
                      padding: '0.6rem 0.85rem',
                      borderRadius: 'var(--radius-md)',
                      border: '1px solid var(--color-border)'
                    }}
                  >
                    <input
                      type="checkbox"
                      checked={extraShot}
                      onChange={(e) => setExtraShot(e.target.checked)}
                    />
                    <span>เพิ่มช็อตเอสเพรสโซเข้มข้น (+฿25)</span>
                  </label>
                </div>
              </>
            ) : (
              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: 'var(--color-espresso)', marginBottom: '0.4rem' }}>
                  ตัวเลือกบริการอบร้อน:
                </label>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <button
                    type="button"
                    onClick={() => setWarmUp(true)}
                    style={{
                      flex: 1,
                      padding: '0.6rem',
                      fontSize: '0.85rem',
                      borderRadius: 'var(--radius-md)',
                      border: warmUp ? '2px solid var(--color-caramel)' : '1px solid var(--color-border)',
                      background: warmUp ? 'rgba(200, 138, 88, 0.1)' : 'var(--color-bg)',
                      fontWeight: 600,
                      cursor: 'pointer'
                    }}
                  >
                    🔥 อุ่นร้อนพร้อมทาน
                  </button>
                  <button
                    type="button"
                    onClick={() => setWarmUp(false)}
                    style={{
                      flex: 1,
                      padding: '0.6rem',
                      fontSize: '0.85rem',
                      borderRadius: 'var(--radius-md)',
                      border: !warmUp ? '2px solid var(--color-caramel)' : '1px solid var(--color-border)',
                      background: !warmUp ? 'rgba(200, 138, 88, 0.1)' : 'var(--color-bg)',
                      fontWeight: 600,
                      cursor: 'pointer'
                    }}
                  >
                    🥐 ไม่อุ่นร้อน
                  </button>
                </div>
              </div>
            )}

            <button
              onClick={handleConfirmAddToCart}
              className="btn-primary"
              style={{ width: '100%', justifyContent: 'center' }}
            >
              <Check size={18} />
              <span>ยืนยันการเพิ่มลงตะกร้า</span>
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
