/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, X, Trash2, Plus, Minus, Check, Gift, Truck } from 'lucide-react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (index: number, quantity: number) => void;
  onRemoveItem: (index: number) => void;
  onClearCart: () => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [promoCode, setPromoCode] = useState('');
  const [discountPercent, setDiscountPercent] = useState(0);
  const [promoError, setPromoError] = useState('');
  const [promoSuccess, setPromoSuccess] = useState('');
  const [isCheckoutSuccess, setIsCheckoutSuccess] = useState(false);

  // Calculates pricing
  const subtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const discountAmount = Math.round(subtotal * (discountPercent / 100));
  const shippingFee = subtotal > 5000 || subtotal === 0 ? 0 : 250; // Free shipping over 5000 SEK
  const grandTotal = subtotal - discountAmount + shippingFee;

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    setPromoError('');
    setPromoSuccess('');
    
    const cleanCode = promoCode.trim().toUpperCase();
    if (cleanCode === 'STROM1886') {
      setDiscountPercent(15);
      setPromoSuccess('Promo Applied! 15% Heritage Discount.');
    } else if (cleanCode === 'SILENTLUXURY') {
      setDiscountPercent(10);
      setPromoSuccess('Promo Applied! 10% Boutique Discount.');
    } else {
      setPromoError('Invalid coupon. Try "STROM1886" or "SILENTLUXURY".');
    }
  };

  const handleCheckout = () => {
    setIsCheckoutSuccess(true);
  };

  const handleCloseAfterCheckout = () => {
    onClearCart();
    setIsCheckoutSuccess(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black z-40 cursor-pointer"
          />

          {/* Drawer Panel */}
          <motion.div
            id="cart-drawer"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.35, ease: 'easeOut' }}
            className="fixed inset-y-0 right-0 w-full sm:w-[480px] bg-[#fcfbf9] z-50 shadow-2xl flex flex-col justify-between border-l border-[#e6e2da]"
          >
            {/* Conditional Checkout Success Render */}
            {isCheckoutSuccess ? (
              <motion.div
                id="checkout-success-view"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex-1 p-6 sm:p-8 flex flex-col items-center justify-center text-center space-y-6"
              >
                <div className="w-16 h-16 rounded-full bg-[#3b4d40] text-white flex items-center justify-center shadow-lg">
                  <Check className="w-8 h-8" />
                </div>

                <div className="space-y-2">
                  <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#c5a059] font-bold">
                    Order Approved & Registered
                  </span>
                  <h3 className="text-2xl font-serif text-[#1c1c1c]">Bespoke Order Confirmed</h3>
                  <p className="text-xs font-mono text-[#8e8a82]">Receipt Ticket: #ST-{Math.floor(Math.random() * 900000) + 100000}</p>
                </div>

                <div className="w-full bg-white p-5 rounded-xl border border-[#e6e2da] text-left space-y-4 shadow-sm">
                  <div className="text-[11px] font-mono uppercase tracking-widest text-[#1c1c1c] border-b border-[#e6e2da] pb-2 font-bold">
                    Order Details & Shipping
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs font-sans">
                      <span className="text-stone-500">Destination:</span>
                      <span className="font-bold text-[#1c1c1c]">Customer Digital Portal</span>
                    </div>
                    <div className="flex justify-between text-xs font-sans">
                      <span className="text-stone-500">Service:</span>
                      <span className="font-bold text-[#1c1c1c]">Sartorial Swedish Tailor-Express</span>
                    </div>
                    <div className="flex justify-between text-xs font-sans">
                      <span className="text-stone-500">Total Charged:</span>
                      <span className="font-bold text-[#c5a059]">SEK {grandTotal.toLocaleString()}</span>
                    </div>
                  </div>

                  <div className="bg-[#FAF7F0] p-3 rounded-lg border border-[#e6e2da]/40 text-xs font-sans leading-relaxed text-[#555149]">
                    Our craftspeople are already preparing the premium fibers and layout in our Swedish atelier. You will receive progress reports on cutting, fitting, and dispatching.
                  </div>
                </div>

                <button
                  id="checkout-complete-dismiss-btn"
                  onClick={handleCloseAfterCheckout}
                  className="w-full py-4 bg-[#1a2436] hover:bg-[#c5a059] text-white rounded-lg text-sm font-sans tracking-[0.2em] uppercase font-bold transition-colors duration-300 shadow-md"
                >
                  Continue Shopping
                </button>
              </motion.div>
            ) : (
              <>
                {/* Standard Cart View */}
                {/* Header */}
                <div className="p-4 sm:p-5 border-b border-[#e6e2da] flex items-center justify-between bg-[#f7f4ed]">
                  <div className="flex items-center space-x-2">
                    <ShoppingBag className="w-5 h-5 text-[#c5a059]" />
                    <h3 className="text-base font-serif font-medium text-[#1c1c1c]">Your Wardrobe Cart</h3>
                    <span className="text-xs font-mono text-[#8e8a82]">({cartItems.length} items)</span>
                  </div>
                  <button
                    onClick={onClose}
                    className="p-2 rounded-full hover:bg-[#e6e2da] text-[#1c1c1c] transition-colors focus:outline-none"
                    title="Close Cart"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Cart Items List */}
                <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4" id="cart-items-list-box">
                  {cartItems.length === 0 ? (
                    <div className="h-full flex flex-col items-center justify-center text-center space-y-4 text-[#8e8a82] py-20">
                      <ShoppingBag className="w-12 h-12 stroke-[1.2] text-[#e6e2da]" />
                      <div>
                        <p className="text-base font-serif text-[#1c1c1c]">Your Wardrobe is Empty</p>
                        <p className="text-xs font-sans mt-1">Explore our collections to add silent luxury articles.</p>
                      </div>
                    </div>
                  ) : (
                    cartItems.map((item, idx) => (
                      <motion.div
                        key={`${item.product.id}-${item.selectedSize}-${item.selectedColor.name}-${idx}`}
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                        className="p-3 bg-white border border-[#e6e2da]/60 rounded-xl flex space-x-3.5 relative shadow-sm hover:border-[#c5a059]/40 transition-colors"
                        id={`cart-item-${idx}`}
                      >
                        {/* Image */}
                        <div className="w-20 h-24 rounded-lg overflow-hidden bg-stone-100 flex-shrink-0">
                          <img
                            src={item.product.image}
                            alt={item.product.name}
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                        </div>

                        {/* Text details */}
                        <div className="flex-1 flex flex-col justify-between">
                          <div>
                            <div className="flex justify-between items-start">
                              <h4 className="text-xs sm:text-sm font-sans font-bold text-[#1c1c1c] line-clamp-1 pr-6">
                                {item.product.name}
                              </h4>
                              <button
                                onClick={() => onRemoveItem(idx)}
                                className="text-stone-400 hover:text-red-500 transition-colors absolute top-3 right-3 p-1 rounded-full hover:bg-stone-50"
                                title="Remove item"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>

                            {/* Standard options displays */}
                            <div className="flex items-center space-x-2 mt-1 flex-wrap gap-y-1">
                              <span className="px-2 py-0.5 bg-[#FAF7F0] border border-[#e6e2da]/40 text-[9px] font-mono rounded text-[#555149]">
                                Size: {item.selectedSize}
                              </span>
                              <span className="flex items-center space-x-1 px-2 py-0.5 bg-[#FAF7F0] border border-[#e6e2da]/40 text-[9px] font-mono rounded text-[#555149]">
                                <span className="w-1.5 h-1.5 rounded-full border border-black/10" style={{ backgroundColor: item.selectedColor.hex }} />
                                <span>{item.selectedColor.name}</span>
                              </span>
                            </div>

                            {/* Specialty Customizations detail readout if Bespoke suit */}
                            {item.customizations && (
                              <div className="mt-2 bg-[#FAF7F0]/80 p-2 rounded border border-[#e6e2da]/40 text-[10px] space-y-1 font-mono text-[#555149]">
                                <div className="text-[#c5a059] font-bold uppercase tracking-wider text-[8px] mb-0.5">Atelier Custom Tailoring Specs:</div>
                                <div className="flex justify-between">
                                  <span>Fabric:</span>
                                  <span className="font-semibold text-[#1c1c1c]">{item.customizations.fabric.name}</span>
                                </div>
                                <div className="flex justify-between">
                                  <span>Lapel:</span>
                                  <span className="font-semibold text-[#1c1c1c]">{item.customizations.lapel.name}</span>
                                </div>
                                <div className="flex justify-between">
                                  <span>Lining:</span>
                                  <span className="font-semibold text-[#1c1c1c]">{item.customizations.lining.name}</span>
                                </div>
                                <div className="flex justify-between">
                                  <span>Hand Monogram:</span>
                                  <span className="font-bold text-[#1a2436] tracking-widest bg-white px-1 border border-[#e6e2da]/40 rounded">{item.customizations.monogram}</span>
                                </div>
                              </div>
                            )}
                          </div>

                          {/* Count controller and price */}
                          <div className="flex items-center justify-between pt-2 border-t border-stone-100 mt-2">
                            <div className="flex items-center space-x-2.5 border border-[#e6e2da] rounded-md px-1 bg-stone-50">
                              <button
                                onClick={() => onUpdateQuantity(idx, item.quantity - 1)}
                                className="p-1 hover:text-[#c5a059] transition-colors"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="text-xs font-mono font-bold text-[#1c1c1c] min-w-[12px] text-center">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() => onUpdateQuantity(idx, item.quantity + 1)}
                                className="p-1 hover:text-[#c5a059] transition-colors"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>

                            <span className="text-xs sm:text-sm font-mono font-bold text-[#1c1c1c]">
                              SEK {(item.product.price * item.quantity).toLocaleString()}
                            </span>
                          </div>
                        </div>

                      </motion.div>
                    ))
                  )}
                </div>

                {/* Calculations and Checkout Footer panel */}
                {cartItems.length > 0 && (
                  <div className="p-4 sm:p-5 border-t border-[#e6e2da] bg-[#f7f4ed] space-y-4">
                    
                    {/* Promo Code Coupon Widget */}
                    <form onSubmit={handleApplyPromo} className="flex space-x-2" id="promo-code-box">
                      <input
                        type="text"
                        value={promoCode}
                        onChange={(e) => setPromoCode(e.target.value)}
                        placeholder="Promo Code (STROM1886)"
                        className="flex-1 px-3 py-2 bg-white border border-[#e6e2da] rounded-lg text-xs font-mono focus:border-[#c5a059] focus:outline-none placeholder-[#a6a29a]"
                      />
                      <button
                        id="apply-coupon-btn"
                        type="submit"
                        className="px-4 py-2 bg-[#1a2436] hover:bg-[#c5a059] text-[#fcfbf9] rounded-lg text-xs font-sans tracking-widest uppercase font-bold transition-colors"
                      >
                        Apply
                      </button>
                    </form>

                    {promoError && <p className="text-[10px] font-mono text-red-600 font-bold px-1">{promoError}</p>}
                    {promoSuccess && <p className="text-[10px] font-mono text-green-700 font-bold px-1 flex items-center space-x-1">
                      <Check className="w-3.5 h-3.5" /> <span>{promoSuccess}</span>
                    </p>}

                    {/* Cost summary list */}
                    <div className="space-y-2 pt-2 border-t border-[#e6e2da]/60 text-xs text-[#555149]">
                      <div className="flex justify-between font-mono">
                        <span>Items Subtotal:</span>
                        <span className="font-bold text-[#1c1c1c]">SEK {subtotal.toLocaleString()}</span>
                      </div>
                      
                      {discountAmount > 0 && (
                        <div className="flex justify-between font-mono text-green-700 font-bold">
                          <span>Promo Discount ({discountPercent}%):</span>
                          <span>- SEK {discountAmount.toLocaleString()}</span>
                        </div>
                      )}

                      <div className="flex justify-between font-mono">
                        <span className="flex items-center gap-1">
                          <Truck className="w-3.5 h-3.5" /> Shipping fee:
                        </span>
                        <span className="font-bold text-[#1c1c1c]">
                          {shippingFee === 0 ? 'FREE' : `SEK ${shippingFee}`}
                        </span>
                      </div>

                      <div className="flex justify-between text-sm font-mono text-[#1c1c1c] font-bold border-t border-[#e6e2da] pt-2">
                        <span>Grand Total:</span>
                        <span className="text-base text-[#c5a059]">SEK {grandTotal.toLocaleString()}</span>
                      </div>
                    </div>

                    <button
                      id="proceed-checkout-btn"
                      onClick={handleCheckout}
                      className="w-full py-4 bg-[#1a2436] hover:bg-[#c5a059] text-white rounded-lg text-sm font-sans tracking-[0.2em] uppercase font-bold transition-colors duration-300 shadow-lg flex items-center justify-center space-x-2"
                    >
                      <Gift className="w-4 h-4 text-[#c5a059]" />
                      <span>Proceed to Checkout</span>
                    </button>
                    
                    <div className="text-center text-[9px] font-mono text-[#8e8a82]">
                      Secure payments hosted by Zegna.
                    </div>
                  </div>
                )}
              </>
            )}

          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
