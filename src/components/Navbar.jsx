import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header style={{ position: 'sticky', top: 0, zIndex: 100, backgroundColor: 'white', borderBottom: '1px solid var(--color-border)' }}>
      <div className="announcement-bar">
        Class is what sets us apart!
      </div>
      
      <div className="container header-container">
        
        {/* Left: Mobile Menu & Search */}
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)} 
            style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', padding: 0 }}
          >
            {isMenuOpen ? <X strokeWidth={1} size={28} /> : <Menu strokeWidth={1} size={28} />}
          </button>
          <Link to="/search" style={{ color: 'inherit', display: 'flex', alignItems: 'center' }}>
            <Search strokeWidth={1.2} size={20} style={{ cursor: 'pointer' }} />
          </Link>
        </div>
        
        {/* Center: Logo */}
        <div style={{ textAlign: 'center' }}>
          <Link to="/" className="logo-text" style={{ fontFamily: "'Great Vibes', cursive", letterSpacing: '0.02em', color: '#111', textDecoration: 'none', display: 'block', lineHeight: 1 }}>
            Sri Karthikeya Fashions
          </Link>
        </div>

        {/* Right: Icons (Currently empty, reserved for future use) */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '25px', alignItems: 'center' }}>
        </div>
      </div>

      {/* Centered Navigation Menu Dropdown */}
      {isMenuOpen && (
        <div style={{ position: 'absolute', top: '100%', left: 0, width: '100%', backgroundColor: 'white', borderBottom: '1px solid var(--color-border)', padding: '50px 0', boxShadow: '0 20px 40px rgba(0,0,0,0.08)', animation: 'slideInDown 0.3s ease', zIndex: 1000 }}>
          <div className="container nav-menu-dropdown">
            <div>
              <h4 style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.25em', color: '#999', marginBottom: '25px', fontWeight: 600 }}>Couture & Sarees</h4>
              <ul style={{ listStyle: 'none', fontSize: '13px', textTransform: 'uppercase', letterSpacing: '0.15em', padding: 0, margin: 0, lineHeight: '2.8' }}>
                <li><Link to="/shop?category=sarees" onClick={() => setIsMenuOpen(false)}>Traditional Sarees</Link></li>
                <li><Link to="/shop?category=designer-sarees" onClick={() => setIsMenuOpen(false)}>Designer Sarees</Link></li>
                <li><Link to="/shop?category=lehengas" onClick={() => setIsMenuOpen(false)}>Lehenga Cholis</Link></li>
                <li><Link to="/shop?category=designer-dresses" onClick={() => setIsMenuOpen(false)}>Designer Gowns</Link></li>
              </ul>
            </div>
            <div>
              <h4 style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.25em', color: '#999', marginBottom: '25px', fontWeight: 600 }}>Ready To Wear</h4>
              <ul style={{ listStyle: 'none', fontSize: '13px', textTransform: 'uppercase', letterSpacing: '0.15em', padding: 0, margin: 0, lineHeight: '2.8' }}>
                <li><Link to="/shop?category=dresses" onClick={() => setIsMenuOpen(false)}>Premium Dresses</Link></li>
                <li><Link to="/shop?category=kurtas" onClick={() => setIsMenuOpen(false)}>Kurtas & Tunics</Link></li>
                <li><Link to="/shop?category=night-dresses" onClick={() => setIsMenuOpen(false)}>Night & Loungewear</Link></li>
              </ul>
            </div>
            <div>
              <h4 style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.25em', color: '#999', marginBottom: '25px', fontWeight: 600 }}>Accessories</h4>
              <ul style={{ listStyle: 'none', fontSize: '13px', textTransform: 'uppercase', letterSpacing: '0.15em', padding: 0, margin: 0, lineHeight: '2.8' }}>
                <li><Link to="/shop?category=roldgold-jewelry" onClick={() => setIsMenuOpen(false)}>Roldgold Jewelry</Link></li>
                <li><Link to="/shop?category=1gram-gold" onClick={() => setIsMenuOpen(false)}>1 Gram Gold</Link></li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
