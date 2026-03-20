const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  title: { type: String, required: true },
  price: { type: Number, required: true },
  category: { type: String, required: true },
  img: { type: String }, // Legacy
  images: [{ type: String }],
  description: { type: String },
  isFeatured: { type: Boolean, default: false }
}, { timestamps: true });

// Override toJSON to map _id to id for React frontend compatibility
productSchema.set('toJSON', {
  virtuals: true,
  versionKey: false,
  transform: (doc, ret) => {
    ret.id = ret._id;
    delete ret._id;
  }
});

module.exports = mongoose.model('Product', productSchema);
