import React from 'react';

const Terms = () => {
  return (
    <div className="container policy-container" style={{ padding: '100px 40px', maxWidth: '800px', margin: '0 auto' }}>
      <h1 style={{ fontSize: '32px', marginBottom: '40px' }}>Terms of Service</h1>
      <div className="policy-content" style={{ lineHeight: '1.8', color: '#444' }}>
        <p style={{ marginBottom: '20px' }}>By visiting our site and/or purchasing from us, you engage in our “Service” and agree to be bound by the following terms and conditions.</p>
        
        <h3 style={{ fontSize: '18px', color: '#111', marginTop: '30px', marginBottom: '15px' }}>Accuracy of Information</h3>
        <p style={{ marginBottom: '20px' }}>We strive to ensure that all product descriptions and pricing are accurate. However, errors may occur, and we reserve the right to correct them.</p>

        <h3 style={{ fontSize: '18px', color: '#111', marginTop: '30px', marginBottom: '15px' }}>Intellectual Property</h3>
        <p style={{ marginBottom: '20px' }}>All content on this website, including images, designs, and text, is the property of Sri Karthikeya Fashions and is protected by copyright laws.</p>

        <h3 style={{ fontSize: '18px', color: '#111', marginTop: '30px', marginBottom: '15px' }}>Governing Law</h3>
        <p style={{ marginBottom: '20px' }}>These Terms of Service shall be governed by and construed in accordance with the laws of India.</p>
      </div>
    </div>
  );
};

export default Terms;
