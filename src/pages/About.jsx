import React from 'react';

const About = () => {
  return (
    <div className="container about-container" style={{ padding: '100px 40px', maxWidth: '900px', margin: '0 auto' }}>
      <h1 style={{ textAlign: 'center', fontSize: '42px', fontFamily: "'Great Vibes', cursive", marginBottom: '50px' }}>Our Story</h1>
      
      <div style={{ lineHeight: '1.8', fontSize: '16px', color: '#444' }}>
        <p style={{ marginBottom: '30px', textAlign: 'center', fontStyle: 'italic', fontSize: '20px', color: '#111' }}>
          "Class is what sets us apart."
        </p>
        
        <p style={{ marginBottom: '25px' }}>
          Welcome to <strong>Sri Karthikeya Fashions</strong>, where tradition meets contemporary elegance. Founded with a passion for exquisite craftsmanship, we have dedicated ourselves to bringing you the finest collection of ethnic and modern wear.
        </p>
        
        <p style={{ marginBottom: '25px' }}>
          Our journey began with a simple mission: to curate a selection of sarees, dresses, and jewelry that celebrate the rich heritage of Indian textiles while embracing the sophistication of modern design. Every piece in our collection is handpicked for its quality, detailed zari work, and timeless appeal.
        </p>

        <div style={{ margin: '60px 0', textAlign: 'center' }}>
           <img src="/images/Back-1.png" alt="Boutique heritage" style={{ width: '100%', maxHeight: '500px', objectFit: 'cover', borderRadius: '2px' }} />
        </div>

        <h2 style={{ fontSize: '24px', color: '#111', marginBottom: '20px', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Our Philosophy</h2>
        <p style={{ marginBottom: '25px' }}>
          We believe that dressing is an art form. Whether it's the six yards of a traditional saree or the graceful silhouette of a designer gown, we strive to provide our customers with attire that makes them feel confident, royal, and uniquely beautiful.
        </p>
        
        <p style={{ marginBottom: '25px' }}>
          At Sri Karthikeya Fashions, we don't just sell clothes; we offer a piece of heritage, a touch of luxury, and a promise of class.
        </p>
      </div>
    </div>
  );
};

export default About;
