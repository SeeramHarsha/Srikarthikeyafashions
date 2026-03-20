import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch('/api/products')
      .then(res => res.json())
      .then(data => setProducts(data));
  }, []);

  const heroImages = [
    "/images/Back-1.png",
    "/images/Back-2.png",
    "/images/Back-3.png",
    "/images/Back-4.png"
  ];
  const [currentHeroIdx, setCurrentHeroIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentHeroIdx((prev) => (prev === heroImages.length - 1 ? 0 : prev + 1));
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const newCollectionProducts = products.slice(0, 4);
  const bestSellerProducts = products.length > 4 ? products.slice(4, 8) : products;

  // Find the featured product
  const featuredProduct = products.find(p => p.isFeatured) || products[0];

  const handleWhatsAppEnquiry = (productTitle) => {
    const message = `I am interested in ${productTitle}. Can you please share more details?`;
    window.open(`https://wa.me/919848159444?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <div>
      {/* Auto-Sliding Hero Banner */}
      <section className="hero-section" style={{ height: '80vh', position: 'relative', overflow: 'hidden', backgroundColor: '#111' }}>
        {heroImages.map((src, idx) => (
          <img 
            key={idx}
            src={src} 
            alt={`Hero Background ${idx + 1}`} 
            style={{ 
              width: '100%', 
              height: '100%', 
              objectFit: 'cover', 
              objectPosition: 'center 5%',
              position: 'absolute',
              top: 0,
              left: 0,
              opacity: currentHeroIdx === idx ? 1 : 0,
              transition: 'opacity 1s ease-in-out'
            }} 
          />
        ))}
        
        {/* Navigation Dots */}
        <div style={{ position: 'absolute', bottom: '15%', left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: '10px', zIndex: 10 }}>
          {heroImages.map((_, idx) => (
            <button 
              key={idx} 
              onClick={() => setCurrentHeroIdx(idx)}
              style={{ width: '10px', height: '10px', borderRadius: '50%', border: 'none', padding: 0, cursor: 'pointer', backgroundColor: currentHeroIdx === idx ? '#fff' : 'rgba(255,255,255,0.4)', transition: 'background-color 0.3s' }} 
            />
          ))}
        </div>

        <div className="hero-content" style={{ position: 'absolute', bottom: '5%', left: '50%', transform: 'translateX(-50%)', textAlign: 'center', zIndex: 10 }}>
          <Link to="/shop" className="btn" style={{ backgroundColor: 'white', color: 'black' }}>Shop New Arrivals</Link>
        </div>
      </section>

      {/* Featured Collections Circles */}
      <section className="container section">
        <h2 style={{ textAlign: 'center', marginBottom: '40px', fontSize: '24px' }}>Curated Collections</h2>
        <div className="category-circles-grid">
          
          <Link to="/shop?category=sarees" className="category-circle">
            <div className="image-wrapper">
              <img src={products.find(p => p.category === 'sarees')?.img || products.find(p => p.category === 'sarees')?.images?.[0] || "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=400&q=80"} alt="Sarees" />
            </div>
            <h3 className="category-title">Traditional Sarees</h3>
          </Link>

          <Link to="/shop?category=dresses" className="category-circle">
            <div className="image-wrapper">
              <img src={products.find(p => p.category === 'dresses')?.img || products.find(p => p.category === 'dresses')?.images?.[0] || "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=400&q=80"} alt="Dresses" />
            </div>
            <h3 className="category-title">Elegant Dresses</h3>
          </Link>

          <Link to="/shop?category=kurtas" className="category-circle">
            <div className="image-wrapper">
              <img src={products.find(p => p.category === 'kurtas')?.img || products.find(p => p.category === 'kurtas')?.images?.[0] || "https://images.unsplash.com/photo-1583391733958-d25e07fac044?auto=format&fit=crop&w=400&q=80"} alt="Kurtas" />
            </div>
            <h3 className="category-title">Premium Kurtas</h3>
          </Link>

          <Link to="/shop?category=roldgold-jewelry" className="category-circle">
            <div className="image-wrapper">
              <img src={products.find(p => p.category === 'roldgold-jewelry')?.img || products.find(p => p.category === 'roldgold-jewelry')?.images?.[0] || products.find(p => p.category === '1gram-gold')?.img || "https://images.unsplash.com/photo-1626012423580-5573752e3995?auto=format&fit=crop&w=400&q=80"} alt="Jewelry" />
            </div>
            <h3 className="category-title">Fine Jewelry</h3>
          </Link>

        </div>
      </section>

      {/* Featured Section for Dynamic Product of Week */}
      {featuredProduct && (
        <section style={{ backgroundColor: '#fcfcfc', borderTop: '1px solid var(--color-border)', borderBottom: '1px solid var(--color-border)' }}>
          <div className="container product-detail-grid section">
            <div>
              <img src={featuredProduct.img || featuredProduct.images?.[0]} alt={featuredProduct.title} style={{ width: '100%', maxHeight: '600px', objectFit: 'cover', objectPosition: 'center top' }} />
            </div>
            <div>
              <span style={{ fontSize: '12px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--color-text-light)', display: 'block', marginBottom: '15px' }}>Product of the week</span>
              <h2 style={{ fontSize: '38px', marginBottom: '25px', lineHeight: '1.2' }}>{featuredProduct.title}</h2>
              <p style={{ color: 'var(--color-text-light)', lineHeight: '1.8', marginBottom: '35px' }}>
                {featuredProduct.description || "A highly detailed premium piece from our collection. Perfect for elegant comfort and sophisticated style."}
              </p>
              <div style={{ fontSize: '24px', fontWeight: 500, marginBottom: '40px' }}>₹{featuredProduct.price}</div>
              <button 
                onClick={() => handleWhatsAppEnquiry(featuredProduct.title)}
                className="btn" 
                style={{ padding: '18px 50px', backgroundColor: '#25D366', color: 'white', border: 'none' }}
              >
                Inquire on WhatsApp
              </button>
            </div>
          </div>
        </section>
      )}

      {/* New Arrivals Grid */}
      <section className="container section">
        <h2 style={{ textAlign: 'center', marginBottom: '60px', fontSize: '28px' }}>New Arrivals</h2>
        <div className="product-grid">
          {newCollectionProducts.map((p, i) => (
            <div key={`new-${p.id}`} className="product-card">
              <div>
                <Link to={`/product/${p.id}`} style={{ display: 'block', color: 'inherit' }}>
                  <div className="image-wrapper"><img src={p.img || p.images?.[0]} alt={p.title} /></div>
                  <h3 className="product-title">{p.title}</h3>
                  <div className="product-price">₹{p.price}</div>
                </Link>
              </div>
              <button 
                onClick={() => handleWhatsAppEnquiry(p.title)}
                style={{ 
                  marginTop: '15px', 
                  width: '100%', 
                  padding: '12px', 
                  fontSize: '11px', 
                  backgroundColor: '#25D366', 
                  color: 'white',
                  border: 'none', 
                  textTransform: 'uppercase', 
                  letterSpacing: '0.1em', 
                  cursor: 'pointer' 
                }}
              >
                WhatsApp Inquiry
              </button>
            </div>
          ))}
        </div>
        <div style={{ textAlign: 'center', marginTop: '60px' }}>
          <Link to="/shop" className="btn" style={{ background: 'transparent', color: 'black', border: '1px solid black' }}>View All Products</Link>
        </div>
      </section>

      {/* BEST SELLER Section */}
      <section className="container section">
        <h2 style={{ textAlign: 'center', marginBottom: '60px', fontSize: '28px' }}>Best Sellers</h2>
        <div className="product-grid">
          {bestSellerProducts.map(p => (
            <div key={`best-${p.id}`} className="product-card">
              <div>
                <Link to={`/product/${p.id}`} style={{ display: 'block', color: 'inherit' }}>
                  <div className="image-wrapper">
                    <img src={p.img || p.images?.[0]} alt={p.title} />
                  </div>
                  <h3 className="product-title">{p.title}</h3>
                  <div className="product-price">₹{p.price}</div>
                </Link>
              </div>
              <button 
                onClick={() => handleWhatsAppEnquiry(p.title)}
                style={{ 
                  marginTop: '15px', 
                  width: '100%', 
                  padding: '12px', 
                  fontSize: '11px', 
                  backgroundColor: '#25D366', 
                  color: 'white',
                  border: 'none', 
                  textTransform: 'uppercase', 
                  letterSpacing: '0.1em', 
                  cursor: 'pointer' 
                }}
              >
                WhatsApp Inquiry
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
