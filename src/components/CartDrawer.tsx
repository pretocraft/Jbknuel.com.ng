import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ShoppingCart, Trash2, ShieldCheck, MapPin, Truck, Smartphone, User, ArrowRight } from 'lucide-react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart
}: CartDrawerProps) {
  
  // Checkout particulars
  const [customerName, setCustomerName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  // Compute math
  const cartSubtotal = cartItems.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
  
  // Nigeria formatting helpers
  const formatNaira = (num: number) => {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      minimumFractionDigits: 0
    }).format(num);
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const currErrors: { [key: string]: string } = {};

    if (!customerName.trim()) currErrors.name = "Enter your full name.";
    if (!phoneNumber.trim()) currErrors.phone = "Enter active mobile number.";
    if (!deliveryAddress.trim()) currErrors.address = "State the destination address.";

    if (Object.keys(currErrors).length > 0) {
      setErrors(currErrors);
      return;
    }

    setErrors({});

    // Compute direct text formatted according to exact specification
    const itemsText = cartItems
      .map((item, index) => `${index + 1}. ${item.product.name} (Qty: ${item.quantity} ${item.product.unit}) - ${formatNaira(item.product.price * item.quantity)}`)
      .join('\n');

    const rawMsg = `Hello JKB NUEL ENTERPRISES,

I would like to place an order:

${itemsText}

Total Amount: ${formatNaira(cartSubtotal)}

Delivery Location: ${deliveryAddress}
Customer Name: ${customerName}
Phone Number: ${phoneNumber}

Please contact me regarding this order.`;

    const encodedMsg = encodeURIComponent(rawMsg);
    
    // Open target WhatsApp Link
    window.open(`https://wa.me/2347083486046?text=${encodedMsg}`, '_blank');
    onClearCart();
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          {/* Darkness Filter backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black cursor-pointer"
            onClick={onClose}
          />

          <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
            {/* Slide up panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="w-screen max-w-lg bg-white border-l border-[#D4AF37]/10 flex flex-col h-full shadow-2xl relative"
            >
              
              {/* Header block */}
              <div className="px-6 py-5 border-b border-zinc-200/60 flex items-center justify-between bg-zinc-100/30">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 bg-[#D4AF37]/10 border border-[#D4AF37]/30 rounded-lg flex items-center justify-center text-[#D4AF37]">
                    <ShoppingCart className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-zinc-900 font-heading font-extrabold text-md uppercase tracking-wider">
                      Your Shopping <span className="text-[#D4AF37]">Cart</span>
                    </h2>
                    <span className="text-[10px] text-zinc-500 font-mono uppercase tracking-widest">
                      {cartItems.length} Materials Selected
                    </span>
                  </div>
                </div>

                <button
                  id="cart-drawer-close"
                  onClick={onClose}
                  className="text-zinc-600 hover:text-zinc-900 bg-zinc-200/40 hover:bg-zinc-200 p-2 rounded-full cursor-pointer transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Central Scrollable Body */}
              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                {cartItems.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center p-8">
                    <div className="w-20 h-20 rounded-full bg-zinc-100 border border-zinc-200 flex items-center justify-center text-zinc-600 mb-4">
                      <ShoppingCart className="w-8 h-8" />
                    </div>
                    <h3 className="text-zinc-900 font-heading font-bold uppercase tracking-widest text-sm">Cart is currently empty</h3>
                    <p className="text-zinc-500 text-xs font-sans mt-2 max-w-xs leading-relaxed">
                      Sift through our premium materials, add sands, block moldings or timber loads to calculate your total cost.
                    </p>
                    <button
                      id="cart-shop-now-btn"
                      onClick={onClose}
                      className="mt-6 px-6 py-2.5 bg-[#D4AF37] hover:bg-[#B28F27] text-black font-heading font-bold text-xs uppercase tracking-widest rounded-lg transition-colors cursor-pointer"
                    >
                      Browse Products
                    </button>
                  </div>
                ) : (
                  <>
                    {/* List Items section */}
                    <div className="space-y-4">
                      <div className="text-zinc-500 text-[10px] font-mono uppercase tracking-wider pb-1 border-b border-zinc-200">
                        Selected Products ( yard / site price )
                      </div>
                      
                      {cartItems.map((item) => (
                        <div
                          id={`cart-row-${item.product.id}`}
                          key={item.product.id}
                          className="flex gap-4 p-3 bg-zinc-50 border border-zinc-300 rounded-lg group hover:border-[#D4AF37]/15 transition-colors"
                        >
                          {/* Image box */}
                          <div className="w-16 h-16 rounded-md overflow-hidden bg-zinc-100 shrink-0 relative border border-zinc-200">
                            <img
                              src={item.product.image}
                              alt={item.product.name}
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover"
                            />
                          </div>

                          {/* Info section */}
                          <div className="flex-1 flex flex-col justify-between">
                            <div>
                              <div className="flex items-start justify-between">
                                <h4 className="text-zinc-900 text-xs font-heading font-extrabold tracking-wide uppercase group-hover:text-[#D4AF37] transition-colors line-clamp-1">
                                  {item.product.name}
                                </h4>
                                <button
                                  id={`remove-cart-item-${item.product.id}`}
                                  onClick={() => onRemoveItem(item.product.id)}
                                  className="text-zinc-600 hover:text-red-500 transition-colors p-0.5 cursor-pointer"
                                  title="Remove item"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                              <span className="text-zinc-500 text-[10px] font-mono tracking-tight uppercase block">
                                {formatNaira(item.product.price)} / {item.product.unit}
                              </span>
                            </div>

                            {/* Controls */}
                            <div className="flex items-center justify-between mt-2 pt-2 border-t border-zinc-300/50">
                              <div className="flex items-center gap-1.5 bg-zinc-100 border border-zinc-200 rounded px-1">
                                <button
                                  id={`dec-qty-${item.product.id}`}
                                  onClick={() => onUpdateQuantity(item.product.id, Math.max(1, item.quantity - 1))}
                                  className="text-zinc-600 hover:text-zinc-900 px-1.5 py-0.5 font-bold text-xs cursor-pointer"
                                >
                                  -
                                </button>
                                <span className="text-zinc-900 text-xs font-mono font-bold px-1 min-w-[20px] text-center">
                                  {item.quantity}
                                </span>
                                <button
                                  id={`inc-qty-${item.product.id}`}
                                  onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                                  className="text-zinc-600 hover:text-zinc-900 px-1.5 py-0.5 font-bold text-xs cursor-pointer"
                                >
                                  +
                                </button>
                              </div>
                              
                              <span className="text-[#D4AF37] text-xs font-mono font-bold">
                                {formatNaira(item.product.price * item.quantity)}
                              </span>
                            </div>

                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Customer Logistics details form */}
                    <div className="bg-zinc-100 p-4 rounded-xl border border-zinc-200 space-y-4">
                      <div className="flex items-center gap-1.5 text-zinc-900 font-heading font-extrabold text-xs tracking-wider uppercase">
                        <Truck className="w-4 h-4 text-[#D4AF37]" />
                        Lagos Delivery & Logistics Info
                      </div>
                      
                      <div className="space-y-3">
                        {/* Name input */}
                        <div className="relative">
                          <span className="absolute left-3 top-3.5 text-zinc-500">
                            <User className="w-4 h-4 text-zinc-500" />
                          </span>
                          <input
                            id="cart-customer-name"
                            type="text"
                            placeholder="Your Full Name *"
                            value={customerName}
                            onChange={(e) => setCustomerName(e.target.value)}
                            className="w-full bg-zinc-50 border border-zinc-200 focus:border-[#D4AF37]/50 rounded-lg py-3 pl-10 pr-4 text-xs text-zinc-900 placeholder-zinc-500 focus:outline-none"
                          />
                          {errors.name && <p className="text-red-500 text-[10px] uppercase font-mono tracking-tight mt-1">{errors.name}</p>}
                        </div>

                        {/* Phone input */}
                        <div className="relative">
                          <span className="absolute left-3 top-3.5 text-zinc-500">
                            <Smartphone className="w-4 h-4 text-zinc-500" />
                          </span>
                          <input
                            id="cart-phone-number"
                            type="tel"
                            placeholder="Contact Mobile Number (WhatsApp-enabled) *"
                            value={phoneNumber}
                            onChange={(e) => setPhoneNumber(e.target.value)}
                            className="w-full bg-zinc-50 border border-zinc-200 focus:border-[#D4AF37]/50 rounded-lg py-3 pl-10 pr-4 text-xs text-zinc-900 placeholder-zinc-500 focus:outline-none"
                          />
                          {errors.phone && <p className="text-red-500 text-[10px] uppercase font-mono tracking-tight mt-1">{errors.phone}</p>}
                        </div>

                        {/* Delivery Area */}
                        <div className="relative">
                          <span className="absolute left-3 top-3.5 text-zinc-500">
                            <MapPin className="w-4 h-4 text-zinc-500" />
                          </span>
                          <textarea
                            id="cart-delivery-address"
                            rows={2}
                            placeholder="Exact Delivery Destination Address *"
                            value={deliveryAddress}
                            onChange={(e) => setDeliveryAddress(e.target.value)}
                            className="w-full bg-zinc-50 border border-zinc-200 focus:border-[#D4AF37]/50 rounded-lg py-3 pl-10 pr-4 text-xs text-zinc-900 placeholder-zinc-500 focus:outline-none resize-none"
                          />
                          {errors.address && <p className="text-red-500 text-[10px] uppercase font-mono tracking-tight mt-1">{errors.address}</p>}
                        </div>
                      </div>
                    </div>
                  </>
                )}
              </div>

              {/* Sticky Order Summary Footer Panel */}
              {cartItems.length > 0 && (
                <div className="p-6 bg-zinc-50 border-t border-zinc-200 space-y-4">
                  {/* Summary Rows */}
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs text-zinc-600">
                      <span>Products Subtotal</span>
                      <span className="font-mono text-zinc-900">{formatNaira(cartSubtotal)}</span>
                    </div>
                    <div className="flex items-center justify-between text-[11px] text-[#25D366]">
                      <span className="flex items-center gap-1.5">
                        <ShieldCheck className="w-3.5 h-3.5" /> Logistic Dispatch Available
                      </span>
                      <span className="uppercase font-heading font-medium">calculated on check-in</span>
                    </div>

                    <div className="h-[1px] bg-zinc-200/80 my-2" />

                    <div className="flex items-center justify-between">
                      <span className="text-sm font-heading font-extrabold uppercase tracking-widest text-[#D4AF37]">Total Estimate</span>
                      <span className="text-xl font-mono font-black text-zinc-900">{formatNaira(cartSubtotal)}</span>
                    </div>
                  </div>

                  {/* Submit checkout Form link */}
                  <button
                    id="cart-proceed-order"
                    onClick={handleCheckoutSubmit}
                    className="w-full py-4 bg-[#D4AF37] hover:bg-[#B28F27] text-black font-heading font-black text-xs uppercase tracking-widest rounded-lg flex items-center justify-center gap-2 transition-all shadow-[0_4px_20px_rgba(212,175,55,0.2)] hover:shadow-[0_4px_30px_rgba(212,175,55,0.35)] cursor-pointer"
                  >
                    Proceed To Order 
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </button>

                  <p className="text-[10px] text-zinc-500 text-center font-sans tracking-wide">
                    Note: Dispatch rates vary on lorry coordinates out of Epe yard depot.
                  </p>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
}
