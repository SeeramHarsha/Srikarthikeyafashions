require('dotenv').config();
const cloudinary = require('cloudinary').v2;

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET
});

async function listResources() {
  try {
    console.log("Fetching Cloudinary resources in 'karthikeya_fashions'...");
    const result = await cloudinary.api.resources({
      type: 'upload',
      prefix: 'karthikeya_fashions',
      max_results: 100
    });
    console.log(`TOTAL FOUND: ${result.resources.length}`);
    result.resources.forEach(r => {
      console.log(`- ${r.public_id} (${r.secure_url})`);
    });
  } catch (error) {
    console.error("CLOUDINARY ERROR:", error);
  }
}

listResources();
