require('dotenv').config();
const mongoose = require('mongoose');
const cloudinary = require('cloudinary').v2;
const path = require('path');
const Product = require('./models/Product');

// Cloudinary Config
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET
});

const sampleProducts = [
  { title: "Traditional Silk Saree", price: 5499, category: "sarees", localImg: "sample_saree.png", description: "Beautiful traditional Indian silk saree with elegant draping.", isFeatured: false },
  { title: "Grey Gold Designer Saree", price: 8499, category: "designer-sarees", localImg: "sample_designer_saree.png", description: "Stunning modern designer saree with intricate embroidery.", isFeatured: false },
  { title: "Rose Pink Bridal Lehenga", price: 14999, category: "lehengas", localImg: "sample_lehenga.png", description: "Magnificent bridal Lehenga with heavy gold block prints and zari work.", isFeatured: false },
  { title: "Lime Floral Bloom Dress", price: 4299, category: "dresses", localImg: "sample_dress.png", description: "Beautiful contemporary fusion dress for festive occasions.", isFeatured: false },
  { title: "Evening Designer Dress", price: 7599, category: "designer-dresses", localImg: "sample_designer_dress.png", description: "Elegant evening designer dress with intricate details.", isFeatured: false },
  { title: "Premium Silk Night Dress", price: 1299, category: "night-dresses", localImg: "sample_night_dress.png", description: "Comfortable and elegant women's silk night dress.", isFeatured: false },
  { title: "Premium Indian Kurta Set", price: 3999, category: "kurtas", localImg: "sample_kurta.png", description: "A highly detailed premium Indian women's Kurta set featuring beautiful embroidery. Perfect for elegant comfort.", isFeatured: true },
  { title: "Traditional Roldgold Necklace", price: 899, category: "roldgold-jewelry", localImg: "sample_roldgold_jewelry.png", description: "Elegant Roldgold jewelry set, traditional Indian necklace.", isFeatured: false },
  { title: "1-Gram Gold Temple Set", price: 2599, category: "1gram-gold", localImg: "sample_1gram_gold.png", description: "Luxurious 1 gram gold necklace set with traditional designs.", isFeatured: false }
];

async function seedDatabase() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB for Seeding...");
    
    // Clear existing products so we don't have duplicates if ran twice
    await Product.deleteMany({});
    console.log("Cleared existing catalog.");

    console.log("Uploading photos to Cloudinary and inserting to MongoDB...");
    
    for (let p of sampleProducts) {
      console.log(`Processing: ${p.title}`);
      const absoluteImagePath = path.join(__dirname, '..', 'public', 'images', p.localImg);
      
      const uploadResult = await cloudinary.uploader.upload(absoluteImagePath, {
        folder: 'karthikeya_fashions'
      });

      const newProduct = new Product({
        title: p.title,
        price: p.price,
        category: p.category,
        description: p.description,
        isFeatured: p.isFeatured,
        img: uploadResult.secure_url,
        images: [uploadResult.secure_url]
      });

      await newProduct.save();
      console.log(`✔ Successfully Uploaded & Saved: ${p.title}`);
    }

    console.log("⭐ SEEDING COMPLETE ⭐");
    process.exit(0);
  } catch (error) {
    console.error("FATAL ERROR DURING SEEDING:", error);
    process.exit(1);
  }
}

seedDatabase();
