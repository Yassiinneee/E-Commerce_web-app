import mongoose from "mongoose";

const { Schema } = mongoose;

const UserSchema = new Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  passwordHash: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
});

export const UserModel = mongoose.models.User || mongoose.model("User", UserSchema);

const ProductSchema = new Schema({
  productId: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  category: { type: String, required: true },
  price: { type: Number, required: true },
  originalPrice: { type: Number },
  rating: { type: Number, default: 5 },
  reviewCount: { type: Number, default: 0 },
  image: { type: String, required: true },
  secondaryImage: { type: String },
  description: { type: String, required: true },
  features: [String],
  colors: [String],
  sizes: [String],
  inStock: { type: Boolean, default: true },
  isNewItem: { type: Boolean, default: false },
  isBestSeller: { type: Boolean, default: false },
  reviews: [
    {
      id: String,
      author: String,
      rating: Number,
      date: String,
      comment: String,
    },
  ],
});

export const ProductModel = mongoose.models.Product || mongoose.model("Product", ProductSchema);

const OrderSchema = new Schema({
  orderId: { type: String, required: true, unique: true },
  userEmail: { type: String, required: true },
  items: [
    {
      productId: String,
      name: String,
      price: Number,
      quantity: Number,
      selectedColor: String,
      selectedSize: String,
      image: String,
    },
  ],
  total: { type: Number, required: true },
  shippingAddress: {
    fullName: String,
    email: String,
    address: String,
    city: String,
    postalCode: String,
    country: String,
  },
  createdAt: { type: String, required: true },
  status: { type: String, default: 'Processing' },
});

export const OrderModel = mongoose.models.Order || mongoose.model("Order", OrderSchema);
