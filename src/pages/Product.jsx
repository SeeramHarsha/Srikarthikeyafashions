import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Plus, Minus } from 'lucide-react';

const Product = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [currentImageIdx, setCurrentImageIdx] = useState(0);

  useEffect(() => {
    fetch('/api/products')
      .then(res => res.json())
      .then(data => {
        const found = data.find(p => p.id === id);
        setProduct(found);
      });
  }, [id]);

  if (!product) return <div style={{ padding: '80px', textAlign: 'center' }}>Loading product details...</div>;

  const displayImages = product.images && product.images.length > 0 ? product.images : [product.img];

  const handlePrev = () => {
    setCurrentImageIdx((prev) => (prev === 0 ? displayImages.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentImageIdx((prev) => (prev === displayImages.length - 1 ? 0 : prev + 1));
  };

  return (
    <div>
      {/* Breadcrumb */}
      <div style={{ backgroundColor: '#fafafa', padding: '15px 0', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.15em', borderBottom: '1px solid var(--color-border)' }}>
        <div className="container">
          <Link to="/" style={{ color: 'var(--color-text-light)' }}>Home</Link>
          <span style={{ margin: '0 10px', color: '#ccc' }}>/</span>
          <Link to={`/shop?category=${product.category}`} style={{ color: 'var(--color-text-light)' }}>{product.category}</Link>
          <span style={{ margin: '0 10px', color: '#ccc' }}>/</span>
          <span style={{ color: 'var(--color-text)' }}>{product.title}</span>
        </div>
      </div>

      <div className="container product-detail-grid section">
        
        {/* Left: Product Image Slider */}
        <div style={{ position: 'relative', width: '100%', aspectRatio: '3.3 / 4', backgroundColor: '#f9f9f9', overflow: 'hidden' }}>
          <img 
            src={displayImages[currentImageIdx]} 
            alt={`${product.title} ${currentImageIdx + 1}`} 
            style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top', transition: 'opacity 0.4s ease' }} 
          />
          
          {displayImages.length > 1 && (
            <>
              <button 
                onClick={handlePrev} 
                style={{ position: 'absolute', left: '15px', top: '50%', transform: 'translateY(-50%)', background: 'rgba(255,255,255,0.95)', border: 'none', borderRadius: '50%', width: '36px', height: '36px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 2px 10px rgba(0,0,0,0.08)', fontSize: '12px', zIndex: 10 }}
              >
                &#10094;
              </button>
              <button 
                onClick={handleNext} 
                style={{ position: 'absolute', right: '15px', top: '50%', transform: 'translateY(-50%)', background: 'rgba(255,255,255,0.95)', border: 'none', borderRadius: '50%', width: '36px', height: '36px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 2px 10px rgba(0,0,0,0.08)', fontSize: '12px', zIndex: 10 }}
              >
                &#10095;
              </button>
              
              {/* Pagination Dots */}
              <div style={{ position: 'absolute', bottom: '20px', left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: '8px', zIndex: 10 }}>
                {displayImages.map((_, idx) => (
                  <button 
                    key={idx} 
                    onClick={() => setCurrentImageIdx(idx)}
                    style={{ width: '6px', height: '6px', borderRadius: '50%', border: 'none', padding: 0, cursor: 'pointer', backgroundColor: currentImageIdx === idx ? '#000' : 'rgba(0,0,0,0.2)', transition: 'background-color 0.3s' }} 
                  />
                ))}
              </div>
            </>
          )}
        </div>
        
        {/* Right: Product Info */}
        <div className="product-info-column" style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
          <div style={{ marginBottom: '30px' }}>
            <span style={{ fontSize: '11px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--color-text-light)', display: 'block', marginBottom: '10px' }}>{product.category}</span>
            <h1 style={{ fontSize: '30px', marginBottom: '15px', lineHeight: '1.2' }}>{product.title}</h1>
            <div style={{ fontSize: '22px', fontWeight: 500, color: 'var(--color-text)' }}>₹{product.price}</div>
          </div>

          <div style={{ fontSize: '13px', lineHeight: '1.8', color: 'var(--color-text-light)', marginBottom: '40px', maxWidth: '500px' }}>
            {product.description || 'Our signature craftsmanship meets modern elegance. Each piece is meticulously designed to provide both comfort and timeless style for any occasion.'}
          </div>

          <div style={{ marginBottom: '30px' }}>
            <div style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: '15px', fontWeight: 600 }}>Available Sizes</div>
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              {['XS', 'S', 'M', 'L', 'XL', 'XXL'].map(size => (
                <button 
                  key={size} 
                  style={{ minWidth: '45px', padding: '0 10px', height: '45px', border: '1px solid var(--color-border)', backgroundColor: 'transparent', cursor: 'pointer', transition: 'var(--transition)', fontSize: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                  onMouseOver={(e) => e.target.style.borderColor = '#111'}
                  onMouseOut={(e) => e.target.style.borderColor = 'var(--color-border)'}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div style={{ marginBottom: '40px' }}>
            <div style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: '15px', fontWeight: 600 }}>Select Quantity</div>
            <div style={{ display: 'inline-flex', border: '1px solid var(--color-border)', alignItems: 'center' }}>
              <button style={{ padding: '12px 20px', background: 'none', border: 'none', cursor: 'pointer', fontSize: '18px' }} onClick={() => setQuantity(Math.max(1, quantity - 1))}>-</button>
              <input type="text" value={quantity} readOnly style={{ width: '40px', textAlign: 'center', border: 'none', outline: 'none', fontSize: '14px', fontVariantNumeric: 'tabular-nums' }} />
              <button style={{ padding: '12px 20px', background: 'none', border: 'none', cursor: 'pointer', fontSize: '18px' }} onClick={() => setQuantity(quantity + 1)}>+</button>
            </div>
          </div>

          <button 
            onClick={() => {
              const message = `I am interested in ${product.title} (Qty: ${quantity}). Can you please share more details?`;
              window.open(`https://wa.me/919848159444?text=${encodeURIComponent(message)}`, '_blank');
            }}
            className="btn" 
            style={{ width: '100%', maxWidth: '400px', padding: '18px 0', fontSize: '14px', backgroundColor: '#25D366', color: 'white', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}
          >
            <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.885-9.896 9.885m8.413-18.297A11.815 11.815 0 0012.05 0C5.414 0 .011 5.403.01 12.039c0 2.12.556 4.189 1.614 6.04L0 24l6.104-1.601a11.81 11.81 0 005.94 1.595h.005c6.632 0 12.034-5.404 12.036-12.041a11.811 11.811 0 00-3.532-8.314"/></svg>
            Inquire on WhatsApp
          </button>

          <div style={{ marginTop: '50px', borderTop: '1px solid var(--color-border)', paddingTop: '30px' }}>
            <details style={{ marginBottom: '20px' }}>
              <summary style={{ fontSize: '13px', textTransform: 'uppercase', letterSpacing: '0.15em', cursor: 'pointer', outline: 'none', fontWeight: 600 }}>Materials & Care</summary>
              <p style={{ marginTop: '15px', fontSize: '13px', color: 'var(--color-text-light)', lineHeight: '1.8' }}>Professional dry clean only recommended. Premium high-GSM fabrics with authentic craftsmanship.</p>
            </details>
            <details style={{ marginBottom: '20px' }}>
              <summary style={{ fontSize: '13px', textTransform: 'uppercase', letterSpacing: '0.15em', cursor: 'pointer', outline: 'none', fontWeight: 600 }}>Shipping & Returns</summary>
              <p style={{ marginTop: '15px', fontSize: '13px', color: 'var(--color-text-light)', lineHeight: '1.8' }}>We ship worldwide from our atelier. Returns are processed according to our store policy within 7 days.</p>
            </details>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Product;
