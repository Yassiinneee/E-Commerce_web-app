import React, { useState } from 'react';
import { Star, ShoppingBag, Eye, Check } from 'lucide-react';

export const ProductCard = ({ product, onQuickView, onAddToCart }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [added, setAdded] = useState(false);

  const handleAdd = (e) => {
    e.stopPropagation();
    onAddToCart(product, product.colors[0], product.sizes ? product.sizes[0] : undefined);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div
      onClick={() => onQuickView(product)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group cursor-pointer bg-white rounded-xl border border-stone-200/80 overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col"
    >
      {/* Image Container */}
      <div className="relative aspect-square bg-stone-100 overflow-hidden">
        <img
          src={isHovered && product.secondaryImage ? product.secondaryImage : product.image}
          alt={product.name}
          className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
        />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col space-y-1 z-10">
          {product.isNew && (
            <span className="bg-stone-900 text-white text-[10px] font-semibold tracking-wider uppercase px-2.5 py-1 rounded-full shadow">
              New
            </span>
          )}
          {product.isBestSeller && (
            <span className="bg-amber-100 text-amber-800 text-[10px] font-semibold tracking-wider uppercase px-2.5 py-1 rounded-full border border-amber-200 shadow">
              Best Seller
            </span>
          )}
          {product.originalPrice && (
            <span className="bg-rose-500 text-white text-[10px] font-semibold tracking-wider uppercase px-2.5 py-1 rounded-full shadow">
              Sale
            </span>
          )}
        </div>

        {/* Quick View Button on Hover */}
        <div className="absolute inset-x-4 bottom-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex space-x-2">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onQuickView(product);
            }}
            className="flex-1 bg-white/90 backdrop-blur-md hover:bg-white text-stone-900 py-2.5 px-3 rounded-lg text-xs font-medium shadow-md transition-all flex items-center justify-center space-x-1"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Quick View</span>
          </button>
          <button
            onClick={handleAdd}
            className={`py-2.5 px-3 rounded-lg text-xs font-medium shadow-md transition-all flex items-center justify-center space-x-1 ${
              added ? 'bg-emerald-600 text-white' : 'bg-stone-900 hover:bg-stone-800 text-white'
            }`}
          >
            {added ? <Check className="w-3.5 h-3.5" /> : <ShoppingBag className="w-3.5 h-3.5" />}
            <span>{added ? 'Added' : 'Add'}</span>
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between text-xs text-stone-400 mb-1">
            <span className="uppercase tracking-widest">{product.category}</span>
            <div className="flex items-center space-x-1 text-amber-500">
              <Star className="w-3.5 h-3.5 fill-current" />
              <span className="text-stone-700 font-medium">{product.rating}</span>
              <span className="text-stone-400">({product.reviewCount})</span>
            </div>
          </div>
          <h3 className="font-serif text-lg font-medium text-stone-900 group-hover:text-amber-800 transition-colors line-clamp-1">
            {product.name}
          </h3>
          <p className="text-xs text-stone-500 line-clamp-1 mt-1 font-light">
            {product.description}
          </p>
        </div>

        <div className="mt-4 pt-3 border-t border-stone-100 flex items-center justify-between">
          <div className="flex items-baseline space-x-2">
            <span className="text-lg font-semibold text-stone-900">${product.price}</span>
            {product.originalPrice && (
              <span className="text-xs text-stone-400 line-through">${product.originalPrice}</span>
            )}
          </div>
          <div className="flex space-x-1">
            {product.colors.slice(0, 3).map((color, i) => (
              <span
                key={i}
                className="w-3 h-3 rounded-full border border-stone-300"
                style={{
                  backgroundColor:
                    color.toLowerCase().includes('black') || color.toLowerCase().includes('midnight') || color.toLowerCase().includes('espresso')
                      ? '#222'
                      : color.toLowerCase().includes('white') || color.toLowerCase().includes('oatmeal')
                      ? '#f5f5f4'
                      : color.toLowerCase().includes('sage') || color.toLowerCase().includes('olive')
                      ? '#78866b'
                      : color.toLowerCase().includes('cognac') || color.toLowerCase().includes('camel')
                      ? '#b45309'
                      : '#d6d3d1',
                }}
                title={color}
              />
            ))}
            {product.colors.length > 3 && (
              <span className="text-[10px] text-stone-400 self-center">+{product.colors.length - 3}</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
