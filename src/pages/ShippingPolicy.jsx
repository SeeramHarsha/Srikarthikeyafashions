import React from 'react';

const ShippingPolicy = () => {
  return (
    <div className="container policy-container" style={{ padding: '100px 40px', maxWidth: '800px', margin: '0 auto' }}>
      <h1 style={{ fontSize: '32px', marginBottom: '40px' }}>Shipping Policy</h1>
      <div className="policy-content" style={{ lineHeight: '1.8', color: '#444' }}>
        <p style={{ marginBottom: '20px' }}>At Sri Karthikeya Fashions, we strive to deliver your orders as quickly and safely as possible.</p>
        
        <h3 style={{ fontSize: '18px', color: '#111', marginTop: '30px', marginBottom: '15px' }}>Delivery Timelines</h3>
        <p style={{ marginBottom: '20px' }}>Standard orders are dispatched within 48-72 hours. Delivery typically takes 5-7 business days across India.</p>

        <h3 style={{ fontSize: '18px', color: '#111', marginTop: '30px', marginBottom: '15px' }}>Shipping Charges</h3>
        <p style={{ marginBottom: '20px' }}>We offer free shipping on all orders across India above ₹2000. For orders below this amount, a flat shipping fee of ₹100 applies.</p>

        <h3 style={{ fontSize: '18px', color: '#111', marginTop: '30px', marginBottom: '15px' }}>Tracking Your Order</h3>
        <p style={{ marginBottom: '20px' }}>Once your order is shipped, we will provide you with a tracking number via WhatsApp or Email.</p>
      </div>
    </div>
  );
};

export default ShippingPolicy;
