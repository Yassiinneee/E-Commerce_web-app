import React, { useState } from 'react';
import { ShoppingBag, Search, Sparkles, PackageOpen, User as UserIcon, LogOut } from 'lucide-react';

export const Navbar = ({
  cartCount,
  onOpenCart,
  onOpenAiAssistant,
  onOpenOrders,
  onOpenAuth,
  currentUser,
  onLogout,
  searchQuery,
  onSearchChange,
  selectedCategory,
  onSelectCategory,
  categories,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-stone-200 transition-all">
      {/* Top Announcement Bar */}
      <div className="bg-stone-900 text-stone-100 text-xs py-2 px-4 text-center font-medium tracking-wide">
        Complimentary express shipping on all orders over $100 &bull; Use code <span className="underline font-semibold">AURA10</span> for 10% off
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Mobile Menu Button */}
          <div className="flex items-center lg:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-stone-700 hover:text-stone-900 focus:outline-none"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <span className="font-bold text-lg">✕</span> : <span className="font-bold text-lg">☰</span>}
            </button>
          </div>

          {/* Brand Logo */}
          <div className="flex-1 lg:flex-none text-center lg:text-left">
            <a href="#" className="inline-block">
              <span className="font-serif text-2xl sm:text-3xl font-medium tracking-tight text-stone-900">
                AURA <span className="font-sans text-xs tracking-widest uppercase font-semibold text-stone-500 block sm:inline sm:ml-2">Boutique</span>
              </span>
            </a>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-8">
            <button
              onClick={() => onSelectCategory('All')}
              className={`text-sm font-medium tracking-wide transition-colors ${
                selectedCategory === 'All' ? 'text-stone-900 border-b-2 border-stone-900 pb-1' : 'text-stone-500 hover:text-stone-900'
              }`}
            >
              All Collection
            </button>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => onSelectCategory(cat)}
                className={`text-sm font-medium tracking-wide transition-colors ${
                  selectedCategory === cat ? 'text-stone-900 border-b-2 border-stone-900 pb-1' : 'text-stone-500 hover:text-stone-900'
                }`}
              >
                {cat}
              </button>
            ))}
          </nav>

          {/* Right Action Icons */}
          <div className="flex items-center space-x-2 sm:space-x-4">
            {/* Search Toggle */}
            <div className="relative">
              {searchOpen ? (
                <div className="absolute right-0 top-1/2 -translate-y-1/2 flex items-center bg-stone-100 rounded-full px-3 py-1.5 shadow-sm border border-stone-300 w-60 sm:w-72">
                  <Search className="w-4 h-4 text-stone-400 mr-2 flex-shrink-0" />
                  <input
                    type="text"
                    placeholder="Search curated goods..."
                    value={searchQuery}
                    onChange={(e) => onSearchChange(e.target.value)}
                    autoFocus
                    className="w-full bg-transparent text-sm text-stone-800 focus:outline-none"
                  />
                  <button
                    onClick={() => {
                      setSearchOpen(false);
                      onSearchChange('');
                    }}
                    className="text-stone-400 hover:text-stone-600 ml-1"
                  >
                    ✕
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setSearchOpen(true)}
                  className="p-2 text-stone-700 hover:text-stone-900 rounded-full hover:bg-stone-100 transition-colors"
                  title="Search products"
                >
                  <Search className="w-5 h-5" />
                </button>
              )}
            </div>

            {/* AI Shopping Assistant Button */}
            <button
              onClick={onOpenAiAssistant}
              className="hidden sm:flex items-center space-x-1.5 bg-stone-900 hover:bg-stone-800 text-white px-3.5 py-2 rounded-full text-xs font-medium tracking-wide transition-all shadow-sm"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-pulse" />
              <span>Ask Aura AI</span>
            </button>

            {/* Orders Lookup Button */}
            <button
              onClick={onOpenOrders}
              className="p-2 text-stone-700 hover:text-stone-900 rounded-full hover:bg-stone-100 transition-colors relative"
              title="View Orders"
            >
              <PackageOpen className="w-5 h-5" />
            </button>

            {/* Auth User Profile or Login Button */}
            {currentUser ? (
              <div className="flex items-center space-x-2 pl-2 border-l border-stone-200">
                <div className="hidden md:block text-right">
                  <p className="text-xs font-semibold text-stone-900">{currentUser.name}</p>
                  <p className="text-[10px] text-stone-400">MongoDB User</p>
                </div>
                <button
                  onClick={onLogout}
                  className="p-2 text-stone-500 hover:text-rose-600 rounded-full hover:bg-stone-100 transition-colors"
                  title="Logout"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button
                onClick={onOpenAuth}
                className="flex items-center space-x-1 text-xs font-medium bg-stone-100 hover:bg-stone-200 text-stone-800 px-3 py-2 rounded-full transition-colors"
              >
                <UserIcon className="w-4 h-4" />
                <span className="hidden sm:inline">Sign In</span>
              </button>
            )}

            {/* Cart Trigger */}
            <button
              onClick={onOpenCart}
              className="relative p-2 text-stone-900 hover:bg-stone-100 rounded-full transition-colors"
              aria-label="Shopping Cart"
            >
              <ShoppingBag className="w-6 h-6" />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 bg-stone-900 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center shadow">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-stone-200 px-4 pt-2 pb-6 space-y-3 animate-fadeIn">
          <div className="pt-2 pb-3 border-b border-stone-100">
            <div className="relative flex items-center bg-stone-100 rounded-lg px-3 py-2">
              <Search className="w-4 h-4 text-stone-400 mr-2" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="w-full bg-transparent text-sm text-stone-800 focus:outline-none"
              />
            </div>
          </div>
          <button
            onClick={() => {
              onSelectCategory('All');
              setMobileMenuOpen(false);
            }}
            className={`block w-full text-left px-3 py-2 rounded-md text-sm font-medium ${
              selectedCategory === 'All' ? 'bg-stone-900 text-white' : 'text-stone-700 hover:bg-stone-100'
            }`}
          >
            All Collection
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                onSelectCategory(cat);
                setMobileMenuOpen(false);
              }}
              className={`block w-full text-left px-3 py-2 rounded-md text-sm font-medium ${
                selectedCategory === cat ? 'bg-stone-900 text-white' : 'text-stone-700 hover:bg-stone-100'
              }`}
            >
              {cat}
            </button>
          ))}
          <div className="pt-3 border-t border-stone-100 space-y-2">
            <button
              onClick={() => {
                onOpenAiAssistant();
                setMobileMenuOpen(false);
              }}
              className="flex items-center space-x-2 bg-stone-900 text-white px-4 py-2.5 rounded-lg text-xs font-medium w-full justify-center"
            >
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>Ask Aura AI Concierge</span>
            </button>
            {!currentUser && (
              <button
                onClick={() => {
                  onOpenAuth();
                  setMobileMenuOpen(false);
                }}
                className="flex items-center space-x-2 bg-stone-100 text-stone-800 px-4 py-2.5 rounded-lg text-xs font-medium w-full justify-center"
              >
                <UserIcon className="w-4 h-4" />
                <span>Sign In / Register</span>
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
