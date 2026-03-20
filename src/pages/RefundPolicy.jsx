import React from 'react';

const RefundPolicy = () => {
  return (
    <div className="container policy-container" style={{ padding: '100px 40px', maxWidth: '800px', margin: '0 auto' }}>
      <h1 style={{ fontSize: '32px', marginBottom: '40px' }}>Refund & Exchange Policy</h1>
      <div className="policy-content" style={{ lineHeight: '1.8', color: '#444' }}>
        <p style={{ marginBottom: '20px' }}>We want you to be completely satisfied with your purchase. If you are not happy, we are here to help.</p>
        
        <h3 style={{ fontSize: '18px', color: '#111', marginTop: '30px', marginBottom: '15px' }}>Returns & Exchanges</h3>
        <p style={{ marginBottom: '20px' }}>We accept returns and exchanges within 7 days of delivery. The item must be unused, unwashed, and in its original packaging with all tags intact.</p>

        <h3 style={{ fontSize: '18px', color: '#111', marginTop: '30px', marginBottom: '15px' }}>Refunds</h3>
        <p style={{ marginBottom: '20px' }}>Once we receive and inspect your return, we will process your refund to the original mode of payment within 7-10 business days.</p>

        <h3 style={{ fontSize: '18px', color: '#111', marginTop: '30px', marginBottom: '15px' }}>Damaged Items</h3>
        <p style={{ marginBottom: '20px' }}>If you receive a damaged product, please contact us on WhatsApp with photos within 24 hours of delivery for an immediate replacement.</p>
      </div>
    </div>
  );
};

export default RefundPolicy;
