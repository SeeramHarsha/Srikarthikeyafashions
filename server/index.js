require('dotenv').config();
const express = require('express');
const path = require('path');
const cors = require('cors');
const mongoose = require('mongoose');
const multer = require('multer');
const { CloudinaryStorage } = require('multer-storage-cloudinary');
const cloudinary = require('cloudinary').v2;

const Product = require('./models/Product');

const app = express();
const PORT = process.env.PORT || 8080;

app.use(cors());
app.use(express.json());

// Health check
app.get('/health', (req, res) => res.send('OK'));

// Serve static files from the React app
app.use(express.static(path.join(__dirname, 'dist')));

// MongoDB Connection
if (process.env.MONGO_URI && process.env.MONGO_URI !== 'your_mongodb_connection_string_here') {
  mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('Connected to MongoDB Atlas'))
    .catch((err) => console.log('MongoDB connection error:', err));
} else {
  console.log('WARNING: MongoDB URI missing! Database features will safely fail until configured in GCP Console.');
}

// Cloudinary Config
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET
});

const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: 'karthikeya_fashions',
    allowedFormats: ['jpg', 'png', 'jpeg', 'webp']
  }
});
const parser = multer({ storage: storage });

// API: Get all products
app.get('/api/products', async (req, res) => {
  try {
    if (mongoose.connection.readyState !== 1) return res.json([]);
    const products = await Product.find().sort({ createdAt: -1 });
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// API: Add product with Cloudinary image upload
app.post('/api/products', parser.array('images', 5), async (req, res) => {
  try {
    if (mongoose.connection.readyState !== 1) return res.status(500).json({ error: "DB not connected" });
    const imageUrls = req.files ? req.files.map(file => file.path) : [];
    if (req.file) imageUrls.push(req.file.path);

    const newProduct = new Product({
      title: req.body.title,
      price: req.body.price,
      category: req.body.category,
      description: req.body.description,
      images: imageUrls,
      img: imageUrls[0] || ''
    });
    
    const saved = await newProduct.save();
    res.json(saved);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// API: Delete product
app.delete('/api/products/:id', async (req, res) => {
  try {
    if (mongoose.connection.readyState !== 1) return res.status(500).json({ error: "DB not connected" });
    await Product.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// API: Toggle feature product
app.patch('/api/products/:id/feature', async (req, res) => {
  try {
    if (mongoose.connection.readyState !== 1) return res.status(500).json({ error: "DB not connected" });
    await Product.updateMany({}, { isFeatured: false });
    const featured = await Product.findByIdAndUpdate(req.params.id, { isFeatured: true }, { new: true });
    res.json(featured);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// API: Edit product details and images
app.patch('/api/products/:id', parser.array('newImages', 5), async (req, res) => {
  try {
    if (mongoose.connection.readyState !== 1) return res.status(500).json({ error: "DB not connected" });
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ error: "Product not found" });

    let finalImages = product.images;
    if (req.body.existingImages) {
      finalImages = JSON.parse(req.body.existingImages);
    }

    if (req.files && req.files.length > 0) {
      const newUrls = req.files.map(file => file.path);
      finalImages = [...finalImages, ...newUrls];
    }

    product.title = req.body.title || product.title;
    product.price = req.body.price || product.price;
    product.category = req.body.category || product.category;
    product.description = req.body.description || product.description;
    product.images = finalImages;
    product.img = finalImages[0] || product.img;

    const saved = await product.save();
    res.json(saved);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Global Error Handler
app.use((err, req, res, next) => {
  console.error("EXPRESS ERROR:", err);
  res.status(500).json({ error: err.message });
});

// Catch-all route for SPA
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
