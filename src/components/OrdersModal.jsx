import React from 'react';
import { X, PackageOpen, Truck } from 'lucide-react';

export const OrdersModal = ({ isOpen, onClose, orders }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-stone-950/70 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto animate-fadeIn">
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden shadow-2xl flex flex-col relative">
        <div className="p-6 border-b border-stone-200 flex items-center justify-between bg-stone-50">
          <div className="flex items-center space-x-2">
            <PackageOpen className="w-6 h-6 text-stone-900" />
            <h2 className="font-serif text-2xl font-medium text-stone-900">Your Order History</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-stone-500 hover:text-stone-900 rounded-full hover:bg-stone-200 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto flex-1 space-y-4">
          {orders.length === 0 ? (
            <div className="text-center py-16">
              <PackageOpen className="w-16 h-16 text-stone-300 mx-auto mb-4 stroke-1" />
              <p className="font-serif text-lg text-stone-700 mb-1">No orders placed yet</p>
              <p className="text-xs text-stone-400">Once you complete a purchase, your order tracking and history will appear here.</p>
            </div>
          ) : (
            orders.map((ord) => (
              <div key={ord.id} className="border border-stone-200 rounded-xl p-5 bg-stone-50/50 space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-stone-200 pb-3 gap-2">
                  <div>
                    <span className="text-xs text-stone-400 uppercase font-semibold">Order ID</span>
                    <p className="font-mono font-bold text-stone-900 text-sm">{ord.id}</p>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className="text-xs text-stone-500">{ord.createdAt}</span>
                    <span className="bg-emerald-100 text-emerald-800 text-[11px] font-semibold px-2.5 py-1 rounded-full flex items-center">
                      <Truck className="w-3 h-3 mr-1" />
                      {ord.status}
                    </span>
                  </div>
                </div>

                <div className="space-y-2">
                  {ord.items.map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between text-xs">
                      <div className="flex items-center space-x-3">
                        <img src={item.product.image} alt="" className="w-10 h-10 rounded-lg object-cover" />
                        <div>
                          <p className="font-medium text-stone-900">{item.product.name}</p>
                          <p className="text-stone-500">Qty: {item.quantity} &bull; {item.selectedColor}</p>
                        </div>
                      </div>
                      <span className="font-bold text-stone-900">${(item.product.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-3 border-t border-stone-200 flex justify-between items-center text-sm font-bold text-stone-950">
                  <span>Total Amount</span>
                  <span>${ord.total.toFixed(2)}</span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
