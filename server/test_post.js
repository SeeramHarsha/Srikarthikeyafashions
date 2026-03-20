const fs = require('fs');
const path = require('path');

// Node 18+ native fetch and FormData
async function run() {
  const imagePath = path.join(__dirname, '..', 'public', 'images', 'sample_saree.png');
  const fileBlob = new Blob([fs.readFileSync(imagePath)], { type: 'image/png' });
  
  const form = new FormData();
  form.append('title', 'API Test Product');
  form.append('price', '1999');
  form.append('category', 'sarees');
  form.append('description', 'Testing upload via script');
  form.append('images', fileBlob, 'sample_saree.png');

  try {
    const res = await fetch('http://localhost:5000/api/products', {
      method: 'POST',
      body: form
    });
    const text = await res.text();
    console.log("STATUS:", res.status);
    console.log("RESPONSE BODY:", text);
  } catch (err) {
    console.error("FETCH ERROR:", err);
  }
}
run();
