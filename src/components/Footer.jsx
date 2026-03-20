import React from 'react';
import { Instagram, Facebook } from 'lucide-react';

const Footer = () => {
  return (
    <footer style={{ backgroundColor: '#fafafa', paddingTop: '60px', paddingBottom: '20px', borderTop: '1px solid var(--color-border)' }}>
      <div className="container footer-grid">
        
        <div>
          <h4 style={{ fontSize: '13px', marginBottom: '20px', fontWeight: 600 }}>Sri Karthikeya Fashions</h4>
          <p style={{ fontSize: '13px', color: 'var(--color-text-light)', lineHeight: '1.8', marginBottom: '20px' }}>
            We focus on modern embroideries, artistic trims and craftmanship with tailored perfection. Bringing you the best of Indian ethnic and fusion wear.
          </p>
          <div style={{ display: 'flex', gap: '15px' }}>
            <a href="https://www.instagram.com/srikarthikeya_fashions?igsh=MW1hNHZyNDl4NnJiag==" target="_blank" rel="noopener noreferrer">
              <Instagram size={18} strokeWidth={1.5} />
            </a>
            <a href="#" target="_blank" rel="noopener noreferrer">
              <Facebook size={18} strokeWidth={1.5} />
            </a>
          </div>
        </div>
        
        <div>
          <h4 style={{ fontSize: '13px', marginBottom: '20px', fontWeight: 600 }}>Quick Links</h4>
          <ul style={{ listStyle: 'none', fontSize: '13px', color: 'var(--color-text-light)', lineHeight: '2.5' }}>
            <li><a href="/search">Search</a></li>
            <li><a href="/about">About Us</a></li>
            <li><a href="/contact">Contact Us</a></li>
            <li><a href="/login" style={{ color: '#aaa', fontSize: '10px' }}>Admin Login</a></li>
          </ul>
        </div>
        
        <div>
          <h4 style={{ fontSize: '13px', marginBottom: '20px', fontWeight: 600 }}>Customer Service</h4>
          <ul style={{ listStyle: 'none', fontSize: '13px', color: 'var(--color-text-light)', lineHeight: '2.5' }}>
            <li><a href="/customer-service">Help Center</a></li>
            <li><a href="/faq">FAQ</a></li>
            <li><a href="/shipping-policy">Shipping Policy</a></li>
            <li><a href="/refund-policy">Refund Policy</a></li>
            <li><a href="/terms">Terms of Service</a></li>
          </ul>
        </div>
        
        <div>
          <h4 style={{ fontSize: '13px', marginBottom: '20px', fontWeight: 600 }}>Visit Us</h4>
          <p style={{ fontSize: '13px', color: 'var(--color-text-light)', lineHeight: '1.8' }}>
            Door No. 39-12-16, Murallinagar,<br />
            Beside Abhiruchi Sweets Road,<br />
            Visakhapatnam - 530007
          </p>
          <p style={{ fontSize: '13px', color: 'var(--color-text-light)', marginTop: '10px' }}>
            Mon - Sat: 10:00 AM - 8:30 PM
          </p>
        </div>
        
      </div>
      
      <div className="container" style={{ borderTop: '1px solid var(--color-border)', paddingTop: '20px', textAlign: 'center', fontSize: '12px', color: 'var(--color-text-light)' }}>
        <p>&copy; {new Date().getFullYear()} Sri Karthikeya Fashions. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
