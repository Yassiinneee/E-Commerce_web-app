import React, { useState } from 'react';
import { X, Star, ShoppingBag, Check, Sparkles } from 'lucide-react';

export const ProductModal = ({
  product,
  onClose,
  onAddToCart,
  onAskAiAboutProduct,
}) => {
  const [selectedImage, setSelectedImage] = useState(product.image);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [selectedSize, setSelectedSize] = useState(product.sizes ? product.sizes[0] : undefined);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [activeTab, setActiveTab] = useState('details');

  const images = [product.image, product.secondaryImage].filter(Boolean);

  const handleAdd = () => {
    onAddToCart(product, selectedColor, selectedSize, quantity);
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
      onClose();
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-stone-950/70 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto animate-fadeIn">
      <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden shadow-2xl flex flex-col md:flex-row relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 bg-white/80 hover:bg-white text-stone-700 hover:text-stone-900 p-2 rounded-full shadow transition-all"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left: Image Gallery */}
        <div className="md:w-1/2 bg-stone-50 p-6 flex flex-col justify-between">
          <div className="relative aspect-square rounded-xl overflow-hidden bg-white shadow-inner mb-4">
            <img src={selectedImage} alt={product.name} className="w-full h-full object-cover object-center" />
          </div>
          {images.length > 1 && (
            <div className="flex space-x-3 justify-center">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(img)}
                  className={`w-16 h-16 rounded-lg overflow-hidden border-2 transition-all ${
                    selectedImage === img ? 'border-stone-900 scale-105 shadow' : 'border-transparent opacity-70'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}

          {/* Ask AI about this product banner */}
          <div className="mt-6 bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-amber-100 rounded-lg text-amber-800">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-semibold text-amber-900">Have questions about this item?</p>
                <p className="text-[11px] text-amber-700">Ask Aura AI for specs, styling, or care tips.</p>
              </div>
            </div>
            <button
              onClick={() => {
                onClose();
                onAskAiAboutProduct(product.name);
              }}
              className="bg-amber-800 hover:bg-amber-900 text-white text-xs font-medium px-3.5 py-2 rounded-lg transition-colors flex-shrink-0"
            >
              Ask AI
            </button>
          </div>
        </div>

        {/* Right: Details & Options */}
        <div className="md:w-1/2 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto max-h-[85vh] md:max-h-[90vh]">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs uppercase tracking-widest text-stone-400 font-semibold">{product.category}</span>
              <div className="flex items-center space-x-1 text-amber-500">
                <Star className="w-4 h-4 fill-current" />
                <span className="text-stone-800 font-bold text-sm">{product.rating}</span>
                <span className="text-stone-400 text-xs">({product.reviewCount} reviews)</span>
              </div>
            </div>

            <h2 className="font-serif text-2xl sm:text-3xl font-medium text-stone-900 mb-2">{product.name}</h2>
            <div className="flex items-baseline space-x-3 mb-6">
              <span className="text-2xl font-bold text-stone-900">${product.price}</span>
              {product.originalPrice && (
                <span className="text-sm text-stone-400 line-through">${product.originalPrice}</span>
              )}
              {product.inStock ? (
                <span className="text-xs font-medium text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full">In Stock</span>
              ) : (
                <span className="text-xs font-medium text-rose-600 bg-rose-50 px-2.5 py-1 rounded-full">Out of Stock</span>
              )}
            </div>

            {/* Tabs */}
            <div className="flex border-b border-stone-200 mb-6">
              <button
                onClick={() => setActiveTab('details')}
                className={`pb-2.5 mr-6 text-sm font-medium transition-colors border-b-2 ${
                  activeTab === 'details' ? 'border-stone-900 text-stone-900' : 'border-transparent text-stone-400 hover:text-stone-700'
                }`}
              >
                Overview
              </button>
              <button
                onClick={() => setActiveTab('features')}
                className={`pb-2.5 mr-6 text-sm font-medium transition-colors border-b-2 ${
                  activeTab === 'features' ? 'border-stone-900 text-stone-900' : 'border-transparent text-stone-400 hover:text-stone-700'
                }`}
              >
                Features
              </button>
              <button
                onClick={() => setActiveTab('reviews')}
                className={`pb-2.5 text-sm font-medium transition-colors border-b-2 ${
                  activeTab === 'reviews' ? 'border-stone-900 text-stone-900' : 'border-transparent text-stone-400 hover:text-stone-700'
                }`}
              >
                Reviews ({product.reviews.length})
              </button>
            </div>

            {activeTab === 'details' && (
              <div className="space-y-4">
                <p className="text-stone-600 text-sm font-light leading-relaxed">{product.description}</p>

                {/* Color Selection */}
                <div>
                  <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-2">
                    Color: <span className="font-normal text-stone-500">{selectedColor}</span>
                  </label>
                  <div className="flex space-x-3">
                    {product.colors.map((color) => (
                      <button
                        key={color}
                        onClick={() => setSelectedColor(color)}
                        className={`px-3 py-1.5 rounded-lg border text-xs font-medium transition-all ${
                          selectedColor === color
                            ? 'border-stone-900 bg-stone-900 text-white shadow'
                            : 'border-stone-200 text-stone-700 hover:border-stone-400'
                        }`}
                      >
                        {color}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Size Selection */}
                {product.sizes && product.sizes.length > 0 && (
                  <div className="mt-4">
                    <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-2">
                      Size: <span className="font-normal text-stone-500">{selectedSize}</span>
                    </label>
                    <div className="flex space-x-3">
                      {product.sizes.map((size) => (
                        <button
                          key={size}
                          onClick={() => setSelectedSize(size)}
                          className={`w-10 h-10 rounded-lg border text-xs font-semibold transition-all flex items-center justify-center ${
                            selectedSize === size
                              ? 'border-stone-900 bg-stone-900 text-white shadow'
                              : 'border-stone-200 text-stone-700 hover:border-stone-400'
                          }`}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Quantity */}
                <div className="mt-4">
                  <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-2">Quantity</label>
                  <div className="flex items-center space-x-3 border border-stone-200 rounded-lg w-32 p-1">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="w-8 h-8 rounded hover:bg-stone-100 flex items-center justify-center text-stone-600 font-bold"
                    >
                      -
                    </button>
                    <span className="flex-1 text-center font-medium text-stone-900 text-sm">{quantity}</span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="w-8 h-8 rounded hover:bg-stone-100 flex items-center justify-center text-stone-600 font-bold"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'features' && (
              <ul className="space-y-2.5">
                {product.features.map((feat, i) => (
                  <li key={i} className="flex items-start space-x-2 text-sm text-stone-600">
                    <span className="w-1.5 h-1.5 rounded-full bg-stone-900 mr-2 mt-2 flex-shrink-0" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            )}

            {activeTab === 'reviews' && (
              <div className="space-y-4">
                {product.reviews.map((rev) => (
                  <div key={rev.id} className="border-b border-stone-100 pb-3">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-semibold text-xs text-stone-900">{rev.author}</span>
                      <span className="text-[11px] text-stone-400">{rev.date}</span>
                    </div>
                    <div className="flex items-center space-x-1 text-amber-500 mb-1">
                      {[...Array(rev.rating)].map((_, i) => (
                        <Star key={i} className="w-3 h-3 fill-current" />
                      ))}
                    </div>
                    <p className="text-xs text-stone-600 font-light">{rev.comment}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Add to Cart Action */}
          <div className="mt-8 pt-6 border-t border-stone-200">
            <button
              onClick={handleAdd}
              disabled={!product.inStock}
              className={`w-full py-4 rounded-xl font-medium text-sm tracking-wide transition-all shadow-lg flex items-center justify-center space-x-2 ${
                added
                  ? 'bg-emerald-600 text-white'
                  : product.inStock
                  ? 'bg-stone-900 hover:bg-stone-800 text-white'
                  : 'bg-stone-200 text-stone-400 cursor-not-allowed'
              }`}
            >
              <span>{added ? 'Added to Cart Successfully!' : product.inStock ? `Add to Cart • $${(product.price * quantity).toFixed(2)}` : 'Out of Stock'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
