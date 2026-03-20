import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';

const Shop = () => {
  const [searchParams] = useSearchParams();
  const categoryParam = searchParams.get('category');
  const category = categoryParam ? categoryParam.replace('-', ' ') : 'All Collections';

  const [allProducts, setAllProducts] = useState([]);

  useEffect(() => {
    fetch('/api/products')
      .then(res => res.json())
      .then(data => setAllProducts(data));
  }, []);

  const products = categoryParam
    ? allProducts.filter(p => p.category === categoryParam)
    : allProducts;

  const handleWhatsAppEnquiry = (productTitle) => {
    const message = `I am interested in ${productTitle}. Can you please share more details?`;
    window.open(`https://wa.me/919848159444?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <div>
      <div style={{ backgroundColor: '#f9f9f9', padding: '40px 0', textAlign: 'center', borderBottom: '1px solid var(--color-border)' }}>
        <h1 style={{ fontSize: '28px' }}>{category.replace('-', ' ')}</h1>
        <div style={{ fontSize: '13px', color: 'var(--color-text-light)', marginTop: '10px' }}>
          <Link to="/">Home</Link> / <span>{category.replace('-', ' ')}</span>
        </div>
      </div>

      <div className="container shop-layout" style={{ padding: '60px 40px', display: 'grid', gridTemplateColumns: '250px 1fr', gap: '60px' }}>
        
        {/* Sidebar Filters */}
        <aside className="shop-sidebar">
          <div style={{ marginBottom: '40px' }}>
            <h3 style={{ fontSize: '14px', marginBottom: '20px', fontWeight: 500, borderBottom: '1px solid var(--color-border)', paddingBottom: '10px' }}>Categories</h3>
            <ul style={{ listStyle: 'none', fontSize: '14px', color: 'var(--color-text-light)', lineHeight: '2.5', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
               <li><a href="/shop?category=sarees">Sarees</a></li>
               <li><a href="/shop?category=designer-sarees">Designer Sarees</a></li>
               <li><a href="/shop?category=dresses">Dresses</a></li>
               <li><a href="/shop?category=designer-dresses">Designer Dresses</a></li>
               <li><a href="/shop?category=night-dresses">Night Dresses</a></li>
               <li><a href="/shop?category=kurtas">Kurtas</a></li>
               <li><a href="/shop?category=lehengas">Lehengas</a></li>
               <li><a href="/shop?category=roldgold-jewelry">Roldgold Jewelry</a></li>
               <li><a href="/shop?category=1gram-gold">1 Gram Gold</a></li>
            </ul>
          </div>
        </aside>

        {/* Product Grid */}
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px', fontSize: '13px', color: 'var(--color-text-light)' }}>
            <div>Showing {products.length} products</div>
          </div>

          {products.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '40px', fontSize: '15px', color: 'var(--color-text-light)' }}>
              No products found in this category.
            </div>
          ) : (
            <div className="product-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '40px 30px' }}>
              {products.map((p, i) => {
                return (
                  <div className="product-card" key={`cat-${p.id}`} style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', height: '100%' }}>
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
                      onClick={(e) => {
                        e.preventDefault();
                        handleWhatsAppEnquiry(p.title);
                      }}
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
                        cursor: 'pointer',
                        transition: '0.3s'
                      }}
                    >
                      WhatsApp Inquiry
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Shop;
