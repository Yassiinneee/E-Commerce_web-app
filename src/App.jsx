import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar.jsx';
import { HeroBanner } from './components/HeroBanner.jsx';
import { ProductCard } from './components/ProductCard.jsx';
import { ProductModal } from './components/ProductModal.jsx';
import { CartDrawer } from './components/CartDrawer.jsx';
import { CheckoutModal } from './components/CheckoutModal.jsx';
import { OrderSuccessModal } from './components/OrderSuccessModal.jsx';
import { AiAssistant } from './components/AiAssistant.jsx';
import { OrdersModal } from './components/OrdersModal.jsx';
import { AuthModal } from './components/AuthModal.jsx';
import { Footer } from './components/Footer.jsx';
import { SlidersHorizontal, Sparkles } from 'lucide-react';

export default function App() {
  const [products, setProducts] = useState([]);
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('featured');

  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const savedUser = localStorage.getItem('aura_user');
      return savedUser ? JSON.parse(savedUser) : null;
    } catch {
      return null;
    }
  });

  const [authToken, setAuthToken] = useState(() => {
    return localStorage.getItem('aura_token') || null;
  });

  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem('aura_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [orders, setOrders] = useState([]);

  // Fetch products from backend (MongoDB / fallback)
  useEffect(() => {
    fetch('/api/products')
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setProducts(data);
        }
      })
      .catch((err) => console.error("Failed to fetch products:", err))
      .finally(() => setLoadingProducts(false));
  }, []);

  // Fetch orders from backend
  useEffect(() => {
    const emailParam = currentUser ? `?email=${encodeURIComponent(currentUser.email)}` : '';
    fetch(`/api/orders${emailParam}`)
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setOrders(data);
        }
      })
      .catch((err) => console.error("Failed to fetch orders:", err));
  }, [currentUser]);

  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isOrdersOpen, setIsOrdersOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isAiOpen, setIsAiOpen] = useState(false);
  const [aiInitialPrompt, setAiInitialPrompt] = useState(undefined);
  const [completedOrder, setCompletedOrder] = useState(null);
  const [discount, setDiscount] = useState(0);
  const [promoCode, setPromoCode] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem('aura_cart', JSON.stringify(cart));
    } catch (e) {
      console.error(e);
    }
  }, [cart]);

  const handleLoginSuccess = (user, token) => {
    setCurrentUser(user);
    setAuthToken(token);
    localStorage.setItem('aura_user', JSON.stringify(user));
    localStorage.setItem('aura_token', token);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setAuthToken(null);
    localStorage.removeItem('aura_user');
    localStorage.removeItem('aura_token');
  };

  const categories = Array.from(new Set(products.map((p) => p.category)));

  const handleAddToCart = (product, color, size, quantity = 1) => {
    setCart((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.product.id === product.id && item.selectedColor === color && item.selectedSize === size
      );
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += quantity;
        return updated;
      }
      return [...prev, { product, quantity, selectedColor: color, selectedSize: size }];
    });
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (index, qty) => {
    if (qty <= 0) {
      handleRemoveItem(index);
      return;
    }
    setCart((prev) => {
      const updated = [...prev];
      updated[index].quantity = qty;
      return updated;
    });
  };

  const handleRemoveItem = (index) => {
    setCart((prev) => prev.filter((_, i) => i !== index));
  };

  const handleApplyPromo = (code) => {
    if (code.toUpperCase() === 'AURA10') {
      setDiscount(0.1);
      setPromoCode('AURA10');
    }
  };

  const handleOrderComplete = async (order) => {
    try {
      await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          orderId: order.id,
          userEmail: currentUser?.email || order.shippingAddress.email,
          items: order.items.map((i) => ({
            productId: i.product.id,
            name: i.product.name,
            price: i.product.price,
            quantity: i.quantity,
            selectedColor: i.selectedColor,
            selectedSize: i.selectedSize,
            image: i.product.image,
          })),
          total: order.total,
          shippingAddress: order.shippingAddress,
          createdAt: order.createdAt,
          status: order.status,
        }),
      });
    } catch (err) {
      console.error("Failed to save order to backend:", err);
    }

    setOrders((prev) => [order, ...prev]);
    setCart([]);
    setIsCheckoutOpen(false);
    setCompletedOrder(order);
    setDiscount(0);
    setPromoCode('');
  };

  const filteredProducts = products.filter((p) => {
    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
    const matchesSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  }).sort((a, b) => {
    if (sortBy === 'price-low') return a.price - b.price;
    if (sortBy === 'price-high') return b.price - a.price;
    if (sortBy === 'rating') return b.rating - a.rating;
    return 0; // featured
  });

  const totalCartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen bg-stone-100 text-stone-900 font-sans selection:bg-stone-900 selection:text-white">
      {/* Navigation */}
      <Navbar
        cartCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenAiAssistant={() => {
          setAiInitialPrompt(undefined);
          setIsAiOpen(true);
        }}
        onOpenOrders={() => setIsOrdersOpen(true)}
        onOpenAuth={() => setIsAuthOpen(true)}
        currentUser={currentUser}
        onLogout={handleLogout}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
        categories={categories}
      />

      {/* Hero Banner (Only shown on 'All' category and no active search) */}
      {selectedCategory === 'All' && !searchQuery && (
        <HeroBanner
          onExploreClick={() => {
            const el = document.getElementById('catalog-section');
            el?.scrollIntoView({ behavior: 'smooth' });
          }}
          onOpenAiAssistant={() => {
            setAiInitialPrompt('Can you recommend a signature piece from the collection for my living room?');
            setIsAiOpen(true);
          }}
        />
      )}

      {/* Main Catalog Section */}
      <main id="catalog-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 pb-4 border-b border-stone-200">
          <div>
            <div className="flex items-center space-x-2 text-xs font-semibold text-stone-500 uppercase tracking-widest mb-1">
              <span>{selectedCategory} Collection</span>
              <span>&bull;</span>
              <span>{filteredProducts.length} items</span>
            </div>
            <h2 className="font-serif text-3xl font-normal text-stone-900">
              {selectedCategory === 'All' ? 'Curated Masterpieces' : selectedCategory}
            </h2>
          </div>

          {/* Sort & Filter Controls */}
          <div className="mt-4 md:mt-0 flex items-center space-x-4">
            <div className="flex items-center space-x-2 text-xs text-stone-600">
              <SlidersHorizontal className="w-4 h-4 text-stone-400" />
              <span>Sort by:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-white border border-stone-200 rounded-lg px-3 py-1.5 text-xs text-stone-800 font-medium focus:outline-none focus:border-stone-400 shadow-xs cursor-pointer"
              >
                <option value="featured">Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        {loadingProducts ? (
          <div className="text-center py-20">
            <p className="text-stone-500 text-sm animate-pulse">Loading curated collection from MongoDB...</p>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl border border-stone-200 my-8 shadow-xs">
            <p className="font-serif text-xl text-stone-700 mb-2">No items found</p>
            <p className="text-xs text-stone-400 mb-6">We couldn't find any products matching your search criteria.</p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
              }}
              className="bg-stone-900 text-white px-6 py-2.5 rounded-full text-xs font-medium hover:bg-stone-800 transition-colors"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={{
                  ...product,
                  id: product.id,
                }}
                onQuickView={setSelectedProduct}
                onAddToCart={handleAddToCart}
              />
            ))}
          </div>
        )}
      </main>

      {/* AI Floating Trigger Banner */}
      <section className="bg-gradient-to-r from-stone-900 to-stone-950 text-white py-12 my-16 border-y border-stone-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="max-w-xl">
            <div className="inline-flex items-center space-x-2 bg-stone-800 px-3 py-1 rounded-full text-xs font-medium text-amber-300 mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Personalized Shopping Concierge</span>
            </div>
            <h3 className="font-serif text-2xl sm:text-3xl font-medium mb-2">Unsure what fits your space?</h3>
            <p className="text-stone-300 text-xs sm:text-sm font-light leading-relaxed">
              Ask Aura AI to recommend matching color palettes, explain artisanal materials, or curate a bespoke gift set tailored to your style.
            </p>
          </div>
          <button
            onClick={() => {
              setAiInitialPrompt('Can you help me design a minimalist living room setup?');
              setIsAiOpen(true);
            }}
            className="bg-white hover:bg-stone-100 text-stone-900 px-8 py-4 rounded-full font-medium text-xs tracking-wider uppercase transition-all shadow-xl flex items-center space-x-2 flex-shrink-0"
          >
            <Sparkles className="w-4 h-4 text-amber-600" />
            <span>Chat with Aura AI</span>
          </button>
        </div>
      </section>

      {/* Footer */}
      <Footer />

      {/* Modals & Drawers */}
      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={handleAddToCart}
          onAskAiAboutProduct={(name) => {
            setAiInitialPrompt(`Can you tell me more about ${name}? What are its standout features and care instructions?`);
            setIsAiOpen(true);
          }}
        />
      )}

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onCheckout={() => setIsCheckoutOpen(true)}
        discount={discount}
        promoCode={promoCode}
        onApplyPromo={handleApplyPromo}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        items={cart}
        discount={discount}
        onOrderComplete={handleOrderComplete}
      />

      <OrderSuccessModal
        order={completedOrder}
        onClose={() => setCompletedOrder(null)}
        onContinueShopping={() => setCompletedOrder(null)}
      />

      <OrdersModal
        isOpen={isOrdersOpen}
        onClose={() => setIsOrdersOpen(false)}
        orders={orders}
      />

      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onLoginSuccess={handleLoginSuccess}
      />

      <AiAssistant
        isOpen={isAiOpen}
        onClose={() => setIsAiOpen(false)}
        products={products}
        initialPrompt={aiInitialPrompt}
      />
    </div>
  );
}
