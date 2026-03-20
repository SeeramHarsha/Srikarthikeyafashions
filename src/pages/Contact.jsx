import React from 'react';
import { Mail, Phone, MapPin, Instagram, Facebook } from 'lucide-react';

const Contact = () => {
  return (
    <div className="container contact-container" style={{ padding: '100px 40px' }}>
      <h1 style={{ textAlign: 'center', fontSize: '42px', fontFamily: "'Great Vibes', cursive", marginBottom: '60px' }}>Contact Us</h1>
      
      <div className="contact-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '100px' }}>
        
        {/* Contact Info */}
        <div>
          <h2 style={{ fontSize: '24px', marginBottom: '30px', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Get In Touch</h2>
          <p style={{ color: '#666', marginBottom: '40px', lineHeight: '1.6' }}>
            We'd love to hear from you. Whether you have a question about our collections, shipping, or need styling advice, our team is here to help.
          </p>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
            <div style={{ display: 'flex', gap: '20px', alignItems: 'flex-start' }}>
              <MapPin strokeWidth={1} size={24} />
              <div>
                <h4 style={{ fontSize: '14px', textTransform: 'uppercase', marginBottom: '5px' }}>Boutique Address</h4>
                <p style={{ color: '#666', fontSize: '15px' }}>Door No. 39-12-16, Murallinagar, Landmark: Beside Abhiruchi Sweets Road, Visakhapatnam - 530007</p>
              </div>
            </div>
            
            <div style={{ display: 'flex', gap: '20px', alignItems: 'flex-start' }}>
              <Phone strokeWidth={1} size={24} />
              <div>
                <h4 style={{ fontSize: '14px', textTransform: 'uppercase', marginBottom: '5px' }}>Phone & WhatsApp</h4>
                <p style={{ color: '#666', fontSize: '15px' }}>+91 98481 59444</p>
              </div>
            </div>
            
            <div style={{ display: 'flex', gap: '20px', alignItems: 'flex-start' }}>
              <Mail strokeWidth={1} size={24} />
              <div>
                <h4 style={{ fontSize: '14px', textTransform: 'uppercase', marginBottom: '5px' }}>Email</h4>
                <p style={{ color: '#666', fontSize: '15px' }}>contact@srikarthikeyafashions.com</p>
              </div>
            </div>
          </div>

          <div style={{ marginTop: '50px', display: 'flex', gap: '20px' }}>
             <a href="https://www.instagram.com/srikarthikeya_fashions?igsh=MW1hNHZyNDl4NnJiag==" target="_blank" rel="noopener noreferrer" style={{ color: 'inherit' }}>
                <Instagram size={20} style={{ cursor: 'pointer' }} />
             </a>
             <a href="#" target="_blank" rel="noopener noreferrer" style={{ color: 'inherit' }}>
                <Facebook size={20} style={{ cursor: 'pointer' }} />
             </a>
          </div>
        </div>
        
        {/* Contact Form */}
        <div style={{ backgroundColor: '#fafafa', padding: '50px', borderRadius: '2px' }}>
          <form style={{ display: 'flex', flexDirection: 'column', gap: '25px' }}>
             <div>
               <label style={{ display: 'block', fontSize: '12px', textTransform: 'uppercase', marginBottom: '10px', letterSpacing: '0.1em' }}>Name</label>
               <input type="text" style={{ width: '100%', padding: '15px', border: '1px solid #ddd', outline: 'none', backgroundColor: 'transparent' }} placeholder="Your Name" />
             </div>
             <div>
               <label style={{ display: 'block', fontSize: '12px', textTransform: 'uppercase', marginBottom: '10px', letterSpacing: '0.1em' }}>Email</label>
               <input type="email" style={{ width: '100%', padding: '15px', border: '1px solid #ddd', outline: 'none', backgroundColor: 'transparent' }} placeholder="your@email.com" />
             </div>
             <div>
               <label style={{ display: 'block', fontSize: '12px', textTransform: 'uppercase', marginBottom: '10px', letterSpacing: '0.1em' }}>Message</label>
               <textarea rows="5" style={{ width: '100%', padding: '15px', border: '1px solid #ddd', outline: 'none', backgroundColor: 'transparent', resize: 'none' }} placeholder="How can we help?"></textarea>
             </div>
             <button className="btn" style={{ width: '100%', padding: '18px' }}>Send Message</button>
          </form>
        </div>

      </div>
    </div>
  );
};

export default Contact;
