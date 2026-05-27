import mongoose from 'mongoose';

const slugify = (value) =>
  value
    .toString()
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

const productSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, unique: true, lowercase: true },
    description: { type: String, required: true },
    brand: { type: String, required: true },
    category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category', required: true },
    seller: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    images: [{ url: String, public_id: String }],
    price: { type: Number, required: true, min: 0 },
    originalPrice: { type: Number, required: true, min: 0 },
    discount: { type: Number, default: 0 },
    stock: { type: Number, default: 0 },
    variants: [
      {
        type: { type: String, enum: ['color', 'size', 'storage'] },
        value: String,
        stock: Number,
        price: Number,
        images: [String]
      }
    ],
    specifications: [{ key: String, value: String }],
    tags: [String],
    rating: {
      average: { type: Number, default: 0 },
      count: { type: Number, default: 0 }
    },
    isPrime: { type: Boolean, default: false },
    isFeatured: { type: Boolean, default: false },
    isApproved: { type: Boolean, default: false },
    status: { type: String, enum: ['draft', 'active', 'archived'], default: 'draft' },
    weight: Number,
    dimensions: { l: Number, w: Number, h: Number },
    returnPolicy: String,
    warranty: String,
    soldCount: { type: Number, default: 0 },
    viewCount: { type: Number, default: 0 }
  },
  { timestamps: true }
);

productSchema.index({ title: 'text', description: 'text', tags: 'text', brand: 'text' });
productSchema.index({ category: 1, price: 1, 'rating.average': -1 });

productSchema.pre('validate', function makeSlug(next) {
  if (!this.slug && this.title) this.slug = `${slugify(this.title)}-${Date.now().toString(36)}`;
  if (this.originalPrice && this.price) this.discount = Math.max(0, Math.round(((this.originalPrice - this.price) / this.originalPrice) * 100));
  next();
});

export default mongoose.model('Product', productSchema);
