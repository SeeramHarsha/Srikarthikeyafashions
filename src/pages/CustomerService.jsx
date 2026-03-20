import React from 'react';
import { ShieldCheck, Headphones, Truck, RotateCcw } from 'lucide-react';
import { Link } from 'react-router-dom';

const CustomerService = () => {
  return (
    <div className="container" style={{ padding: '100px 40px' }}>
      <h1 style={{ textAlign: 'center', fontSize: '42px', fontFamily: "'Great Vibes', cursive", marginBottom: '60px' }}>Customer Service</h1>
      
      <div className="footer-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '30px', marginBottom: '80px' }}>
         <div style={{ textAlign: 'center', padding: '40px 20px', border: '1px solid #eee' }}>
            <Truck size={32} strokeWidth={1} style={{ marginBottom: '20px' }} />
            <h3 style={{ fontSize: '14px', textTransform: 'uppercase', marginBottom: '10px' }}>Shipping</h3>
            <p style={{ fontSize: '13px', color: '#666' }}>Free shipping on all orders above ₹2000.</p>
            <Link to="/shipping-policy" style={{ fontSize: '12px', color: '#111', textDecoration: 'underline', marginTop: '10px', display: 'inline-block' }}>Learn More</Link>
         </div>
         <div style={{ textAlign: 'center', padding: '40px 20px', border: '1px solid #eee' }}>
            <RotateCcw size={32} strokeWidth={1} style={{ marginBottom: '20px' }} />
            <h3 style={{ fontSize: '14px', textTransform: 'uppercase', marginBottom: '10px' }}>Returns</h3>
            <p style={{ fontSize: '13px', color: '#666' }}>Easy 7-day return and exchange policy.</p>
            <Link to="/refund-policy" style={{ fontSize: '12px', color: '#111', textDecoration: 'underline', marginTop: '10px', display: 'inline-block' }}>Learn More</Link>
         </div>
         <div style={{ textAlign: 'center', padding: '40px 20px', border: '1px solid #eee' }}>
            <ShieldCheck size={32} strokeWidth={1} style={{ marginBottom: '20px' }} />
            <h3 style={{ fontSize: '14px', textTransform: 'uppercase', marginBottom: '10px' }}>Secure</h3>
            <p style={{ fontSize: '13px', color: '#666' }}>100% secure payment processing.</p>
         </div>
         <div style={{ textAlign: 'center', padding: '40px 20px', border: '1px solid #eee' }}>
            <Headphones size={32} strokeWidth={1} style={{ marginBottom: '20px' }} />
            <h3 style={{ fontSize: '14px', textTransform: 'uppercase', marginBottom: '10px' }}>Support</h3>
            <p style={{ fontSize: '13px', color: '#666' }}>Dedicated support via WhatsApp.</p>
            <Link to="/contact" style={{ fontSize: '12px', color: '#111', textDecoration: 'underline', marginTop: '10px', display: 'inline-block' }}>Contact Us</Link>
         </div>
      </div>

      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <h2 style={{ fontSize: '24px', marginBottom: '30px', fontWeight: 400 }}>How can we help you today?</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
           <Link to="/faq" style={{ padding: '20px', border: '1px solid #eee', color: '#111', display: 'flex', justifyContent: 'space-between' }}>
             <span>Frequently Asked Questions</span>
             <span>&rarr;</span>
           </Link>
           <Link to="/contact" style={{ padding: '20px', border: '1px solid #eee', color: '#111', display: 'flex', justifyContent: 'space-between' }}>
             <span>Submit a Support Request</span>
             <span>&rarr;</span>
           </Link>
           <Link to="/terms" style={{ padding: '20px', border: '1px solid #eee', color: '#111', display: 'flex', justifyContent: 'space-between' }}>
             <span>Terms of Service</span>
             <span>&rarr;</span>
           </Link>
        </div>
      </div>
    </div>
  );
};

export default CustomerService;
