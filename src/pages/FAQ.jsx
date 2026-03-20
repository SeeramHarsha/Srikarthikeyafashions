import React from 'react';

const FAQ = () => {
  const faqs = [
    {
      q: "How can I check the availability of a product?",
      a: "Since we specialize in curated collections, the best way to check availability or custom orders is via our direct WhatsApp inquiry button on the product page."
    },
    {
      q: "Do you ship internationally?",
      a: "Currently, we offer shipping across India. For international orders, please contact us directly on WhatsApp to check if delivery is possible to your region."
    },
    {
      q: "Can I customize the size of a dress?",
      a: "Many of our boutique pieces can be altered for a perfect fit. Please reach out to us with your specific measurements after placing an order inquiry."
    },
    {
      q: "What are your delivery timelines?",
      a: "Standard delivery takes 5-7 business days across India. Ready-to-wear items are dispatched within 48 hours."
    },
    {
      q: "Is there a physical store I can visit?",
      a: "Yes, we have a boutique showroom. Please refer to our Contact Us page for the location details and store timings."
    }
  ];

  return (
    <div className="container faq-container" style={{ padding: '100px 40px', maxWidth: '800px', margin: '0 auto' }}>
      <h1 style={{ textAlign: 'center', fontSize: '42px', fontFamily: "'Great Vibes', cursive", marginBottom: '60px' }}>Frequently Asked Questions</h1>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
        {faqs.map((faq, idx) => (
          <details key={idx} style={{ borderBottom: '1px solid #eee', paddingBottom: '20px' }}>
            <summary style={{ fontSize: '18px', fontWeight: 500, cursor: 'pointer', outline: 'none', padding: '10px 0', listStyle: 'none', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              {faq.q}
              <span style={{ fontSize: '24px', fontWeight: 300 }}>+</span>
            </summary>
            <p style={{ marginTop: '15px', lineHeight: '1.8', color: '#666', fontSize: '15px' }}>
              {faq.a}
            </p>
          </details>
        ))}
      </div>
    </div>
  );
};

export default FAQ;
