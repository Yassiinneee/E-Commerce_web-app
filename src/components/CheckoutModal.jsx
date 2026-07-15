import React, { useState } from 'react';
import { X, CreditCard, Truck, Lock } from 'lucide-react';

export const CheckoutModal = ({
  isOpen,
  onClose,
  items,
  discount,
  onOrderComplete,
}) => {
  const [step, setStep] = useState('shipping');
  const [formData, setFormData] = useState({
    fullName: 'Alex Vance',
    email: 'alex.vance@example.com',
    address: '742 Evergreen Terrace',
    city: 'San Francisco',
    postalCode: '94107',
    country: 'United States',
    cardNumber: '•••• •••• •••• 4242',
    expDate: '08/28',
    cvv: '123',
  });

  if (!isOpen) return null;

  const subtotal = items.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const discountAmount = subtotal * discount;
  const shipping = subtotal >= 100 || subtotal === 0 ? 0 : 15;
  const total = subtotal - discountAmount + shipping;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmitOrder = (e) => {
    e.preventDefault();
    const newOrder = {
      id: `AURA-${Math.floor(100000 + Math.random() * 900000)}`,
      items: [...items],
      total,
      shippingAddress: {
        fullName: formData.fullName,
        email: formData.email,
        address: formData.address,
        city: formData.city,
        postalCode: formData.postalCode,
        country: formData.country,
      },
      createdAt: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      status: 'Processing',
    };
    onOrderComplete(newOrder);
  };

  return (
    <div className="fixed inset-0 z-50 bg-stone-950/70 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto animate-fadeIn">
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden shadow-2xl flex flex-col relative">
        {/* Header */}
        <div className="p-6 border-b border-stone-200 flex items-center justify-between bg-stone-50">
          <div>
            <h2 className="font-serif text-2xl font-medium text-stone-900">Secure Checkout</h2>
            <p className="text-xs text-stone-500 mt-0.5">Complete your order with Aura & Co. Boutique</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-stone-500 hover:text-stone-900 rounded-full hover:bg-stone-200 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Step Indicator */}
        <div className="flex border-b border-stone-200 px-6 py-3 bg-stone-100 text-xs font-medium space-x-6">
          <div className={`flex items-center space-x-2 ${step === 'shipping' ? 'text-stone-900 font-bold' : 'text-stone-400'}`}>
            <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${step === 'shipping' ? 'bg-stone-900 text-white' : 'bg-stone-300 text-stone-700'}`}>1</span>
            <span>Shipping Details</span>
          </div>
          <div className={`flex items-center space-x-2 ${step === 'payment' ? 'text-stone-900 font-bold' : 'text-stone-400'}`}>
            <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${step === 'payment' ? 'bg-stone-900 text-white' : 'bg-stone-300 text-stone-700'}`}>2</span>
            <span>Payment & Confirmation</span>
          </div>
        </div>

        {/* Form Body */}
        <div className="p-6 sm:p-8 overflow-y-auto flex-1">
          <form onSubmit={handleSubmitOrder} className="space-y-6">
            {step === 'shipping' ? (
              <div className="space-y-4 animate-fadeIn">
                <h3 className="text-sm font-semibold text-stone-900 uppercase tracking-wider flex items-center">
                  <Truck className="w-4 h-4 mr-2 text-stone-700" />
                  Shipping Address
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-stone-700 mb-1">Full Name</label>
                    <input
                      type="text"
                      name="fullName"
                      required
                      value={formData.fullName}
                      onChange={handleChange}
                      className="w-full bg-stone-50 border border-stone-200 rounded-lg px-3.5 py-2.5 text-sm text-stone-800 focus:outline-none focus:border-stone-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-stone-700 mb-1">Email Address</label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full bg-stone-50 border border-stone-200 rounded-lg px-3.5 py-2.5 text-sm text-stone-800 focus:outline-none focus:border-stone-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-stone-700 mb-1">Street Address</label>
                  <input
                    type="text"
                    name="address"
                    required
                    value={formData.address}
                    onChange={handleChange}
                    className="w-full bg-stone-50 border border-stone-200 rounded-lg px-3.5 py-2.5 text-sm text-stone-800 focus:outline-none focus:border-stone-500"
                  />
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-stone-700 mb-1">City</label>
                    <input
                      type="text"
                      name="city"
                      required
                      value={formData.city}
                      onChange={handleChange}
                      className="w-full bg-stone-50 border border-stone-200 rounded-lg px-3.5 py-2.5 text-sm text-stone-800 focus:outline-none focus:border-stone-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-stone-700 mb-1">Postal Code</label>
                    <input
                      type="text"
                      name="postalCode"
                      required
                      value={formData.postalCode}
                      onChange={handleChange}
                      className="w-full bg-stone-50 border border-stone-200 rounded-lg px-3.5 py-2.5 text-sm text-stone-800 focus:outline-none focus:border-stone-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-stone-700 mb-1">Country</label>
                    <input
                      type="text"
                      name="country"
                      required
                      value={formData.country}
                      onChange={handleChange}
                      className="w-full bg-stone-50 border border-stone-200 rounded-lg px-3.5 py-2.5 text-sm text-stone-800 focus:outline-none focus:border-stone-500"
                    />
                  </div>
                </div>

                <div className="pt-4 flex justify-end">
                  <button
                    type="button"
                    onClick={() => setStep('payment')}
                    className="bg-stone-900 hover:bg-stone-800 text-white px-8 py-3 rounded-xl font-medium text-sm tracking-wide transition-all shadow"
                  >
                    Continue to Payment
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-6 animate-fadeIn">
                <h3 className="text-sm font-semibold text-stone-900 uppercase tracking-wider flex items-center">
                  <CreditCard className="w-4 h-4 mr-2 text-stone-700" />
                  Payment Information (Simulated Secure)
                </h3>

                <div className="bg-stone-900 text-stone-100 p-6 rounded-xl shadow-lg relative overflow-hidden">
                  <div className="absolute right-4 top-4 text-amber-300 font-mono text-xs uppercase tracking-widest">
                    Secure Visa
                  </div>
                  <p className="text-xs text-stone-400 mb-1">Card Number</p>
                  <p className="font-mono text-lg tracking-widest mb-4">4242 &bull;&bull;&bull;&bull; &bull;&bull;&bull;&bull; 4242</p>
                  <div className="flex justify-between text-xs">
                    <div>
                      <p className="text-stone-400">Cardholder</p>
                      <p className="font-medium">{formData.fullName}</p>
                    </div>
                    <div>
                      <p className="text-stone-400">Expires</p>
                      <p className="font-medium">08/28</p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-stone-700 mb-1">Card Number</label>
                    <input
                      type="text"
                      name="cardNumber"
                      value={formData.cardNumber}
                      onChange={handleChange}
                      className="w-full bg-stone-50 border border-stone-200 rounded-lg px-3.5 py-2.5 text-sm text-stone-800 focus:outline-none focus:border-stone-500 font-mono"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-xs font-medium text-stone-700 mb-1">Exp.</label>
                      <input
                        type="text"
                        name="expDate"
                        value={formData.expDate}
                        onChange={handleChange}
                        className="w-full bg-stone-50 border border-stone-200 rounded-lg px-3.5 py-2.5 text-sm text-stone-800 focus:outline-none focus:border-stone-500 font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-stone-700 mb-1">CVV</label>
                      <input
                        type="text"
                        name="cvv"
                        value={formData.cvv}
                        onChange={handleChange}
                        className="w-full bg-stone-50 border border-stone-200 rounded-lg px-3.5 py-2.5 text-sm text-stone-800 focus:outline-none focus:border-stone-500 font-mono"
                      />
                    </div>
                  </div>
                </div>

                {/* Order Summary box */}
                <div className="bg-stone-50 p-4 rounded-xl border border-stone-200 space-y-2 text-xs text-stone-600">
                  <div className="flex justify-between">
                    <span>Items ({items.length})</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-emerald-700">
                      <span>Discount</span>
                      <span>-${discountAmount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span>Shipping</span>
                    <span>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
                  </div>
                  <div className="flex justify-between text-sm font-bold text-stone-950 pt-2 border-t border-stone-200">
                    <span>Total Amount</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                </div>

                <div className="pt-2 flex justify-between items-center">
                  <button
                    type="button"
                    onClick={() => setStep('shipping')}
                    className="text-xs text-stone-600 hover:text-stone-900 font-medium underline"
                  >
                    &larr; Back to Shipping
                  </button>
                  <button
                    type="submit"
                    className="bg-emerald-700 hover:bg-emerald-800 text-white px-8 py-3.5 rounded-xl font-medium text-sm tracking-wide transition-all shadow-lg flex items-center space-x-2"
                  >
                    <Lock className="w-4 h-4" />
                    <span>Pay ${total.toFixed(2)} & Place Order</span>
                  </button>
                </div>
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
};
