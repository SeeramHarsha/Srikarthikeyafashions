import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search as SearchIcon } from 'lucide-react';

const Search = () => {
  const [query, setQuery] = useState('');
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);

  useEffect(() => {
    fetch('/api/products')
      .then(res => res.json())
      .then(data => {
        setProducts(data);
      });
  }, []);

  useEffect(() => {
    if (query.trim() === '') {
      setFilteredProducts([]);
    } else {
      const results = products.filter(p => 
        p.title.toLowerCase().includes(query.toLowerCase()) || 
        p.category.toLowerCase().includes(query.toLowerCase())
      );
      setFilteredProducts(results);
    }
  }, [query, products]);

  const handleWhatsAppEnquiry = (productTitle) => {
    const message = `I am interested in ${productTitle}. Can you please share more details?`;
    window.open(`https://wa.me/919848159444?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <div className="container" style={{ padding: '80px 40px' }}>
      <div style={{ maxWidth: '600px', margin: '0 auto 80px', textAlign: 'center' }}>
        <h1 style={{ fontSize: '32px', marginBottom: '30px', fontWeight: 400 }}>How can we help you?</h1>
        <div style={{ position: 'relative' }}>
          <input 
            type="text" 
            placeholder="Search for products, categories..." 
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            style={{ width: '100%', padding: '20px 60px 20px 25px', fontSize: '16px', border: '1px solid #ddd', outline: 'none', borderRadius: '2px' }}
          />
          <SearchIcon style={{ position: 'absolute', right: '20px', top: '50%', transform: 'translateY(-50%)', color: '#999' }} size={24} />
        </div>
      </div>

      <div>
        {query && (
          <h2 style={{ fontSize: '18px', marginBottom: '40px', fontWeight: 400 }}>
            {filteredProducts.length} results for "{query}"
          </h2>
        )}

        {filteredProducts.length > 0 ? (
          <div className="product-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '40px 30px' }}>
            {filteredProducts.map(p => (
              <div key={p.id} className="product-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', height: '100%' }}>
                <Link to={`/product/${p.id}`} style={{ display: 'block', color: 'inherit' }}>
                  <div className="image-wrapper"><img src={p.img || p.images?.[0]} alt={p.title} /></div>
                  <h3 className="product-title">{p.title}</h3>
                  <div className="product-price">₹{p.price}</div>
                </Link>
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
        ) : query && (
          <div style={{ textAlign: 'center', padding: '100px 0', color: '#999' }}>
             No products found matching your search.
          </div>
        )}
      </div>
    </div>
  );
};

export default Search;
