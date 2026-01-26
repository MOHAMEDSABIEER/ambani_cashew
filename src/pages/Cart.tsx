import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { CONFIG } from '../data/constants';
import AddressModal from '../components/AddressModal';
import { Address, Order } from '../types';

const Cart: React.FC = () => {
  const { cart, removeFromCart, updateQuantity, user, setLoginModalOpen, clearCart, addOrder } = useApp();
  const [isAddressModalOpen, setAddressModalOpen] = useState(false);
  const navigate = useNavigate();

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const total = subtotal; // Removed delivery charges logic

  const handleCheckout = () => {
    if (!user) {
      setLoginModalOpen(true);
      return;
    }
    setAddressModalOpen(true);
  };

  const handleConfirmOrder = (address: Address) => {
    let message = `🛒 *New Order from ${address.fullName}*\n`;
    message += `📧 Email: ${user?.email}\n`;
    message += `📱 Phone: ${address.phone}\n\n`;
    message += `*ORDER DETAILS:*\n`;

    cart.forEach((item, idx) => {
      message += `${idx + 1}. ${item.name} - ${item.selectedWeight} - Qty: ${item.quantity} - ${CONFIG.currency}${item.price * item.quantity}\n`;
    });

    message += `\n*Total Amount:* ${CONFIG.currency}${total}\n\n`; // Removed subtotal/delivery breakdown

    message += `*DELIVERY ADDRESS:*\n`;
    message += `${address.fullName}\n`;
    message += `${address.address}\n`;
    message += `${address.city}, ${address.state} - ${address.pincode}\n`;
    if (address.landmark) message += `Landmark: ${address.landmark}\n`;

    message += `\nPayment Method: Cash on Delivery (COD)`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${CONFIG.whatsappNumber.replace(/\+/g, '')}?text=${encodedMessage}`;

    const newOrder: Order = {
      id: Math.random().toString(36).substr(2, 9),
      date: new Date().toLocaleString(),
      items: [...cart],
      total,
      status: 'Sent via WhatsApp - Pending Confirmation',
      address
    };
    addOrder(newOrder);

    clearCart();
    setAddressModalOpen(false);
    window.open(whatsappUrl, '_blank');
    navigate('/my-orders');
  };

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-40 text-center font-poppins">
        <div className="w-20 h-20 border border-stone-200 rounded-full flex items-center justify-center mx-auto mb-10 text-stone-300">
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>
        </div>
        <h2 className="text-4xl font-serif italic text-stone-800 mb-4">The Cart is Empty</h2>
        <p className="text-stone-400 font-light mb-12 tracking-wide">Your collection awaits its first signature selection.</p>
        <Link to="/shop" className="inline-block bg-stone-900 text-white px-12 py-5 rounded-full text-[10px] font-bold uppercase tracking-[0.4em] hover:bg-gold hover:text-stone-900 transition-all shadow-xl">
          Return to Boutique
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-[#FAF8F5] min-h-screen pt-48 pb-40 font-poppins">
      <div className="max-w-7xl mx-auto px-6">
        <header className="mb-20">
          <span className="text-gold text-[10px] font-bold uppercase tracking-[0.5em] mb-4 block">Personal Selection</span>
          <h1 className="text-5xl md:text-6xl font-serif italic text-stone-900 tracking-tight">Shopping Bag</h1>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-24 items-start">
          {/* Cart Items List */}
          <div className="lg:col-span-8">
            <div className="space-y-12">
              {cart.map((item) => (
                <div key={`${item.id}-${item.selectedWeight}`} className="group flex flex-col sm:flex-row items-center gap-10 pb-12 border-b border-stone-200/60 last:border-0">
                  <div className="w-40 h-40 rounded-3xl overflow-hidden bg-white border border-stone-100 shadow-sm flex-shrink-0 relative">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  </div>

                  <div className="flex-grow space-y-4 text-center sm:text-left">
                    <div className="space-y-1">
                      <p className="text-[9px] font-bold text-gold uppercase tracking-[0.3em]">{item.subcategory}</p>
                      <h3 className="text-2xl font-serif italic text-stone-900">{item.name}</h3>
                      <p className="text-[10px] font-bold text-stone-400 uppercase tracking-widest">Weight: {item.selectedWeight}</p>
                    </div>

                    <div className="flex items-center justify-center sm:justify-start gap-8">
                      <div className="flex items-center space-x-6 border border-stone-200 rounded-full px-5 py-2">
                        <button onClick={() => updateQuantity(item.id, item.selectedWeight, item.quantity - 1)} className="text-stone-400 hover:text-stone-900 p-1 transition-colors">
                          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 12H4" /></svg>
                        </button>
                        <span className="text-xs font-bold text-stone-800 min-w-[20px] text-center">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, item.selectedWeight, item.quantity + 1)} className="text-stone-400 hover:text-stone-900 p-1 transition-colors">
                          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" /></svg>
                        </button>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.id, item.selectedWeight)}
                        className="flex items-center gap-2 text-[10px] font-black text-stone-400 hover:text-[#801408] uppercase tracking-[0.3em] transition-all group/remove"
                      >
                        <svg className="w-5 h-5 text-stone-200 group-hover/remove:text-[#801408] transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                        Remove
                      </button>
                    </div>
                  </div>

                  <div className="text-right sm:min-w-[120px]">
                    <p className="text-[10px] font-bold text-stone-400 uppercase tracking-widest mb-1">Subtotal</p>
                    <p className="text-2xl font-serif italic text-stone-900">{CONFIG.currency}{item.price * item.quantity}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-16 pt-12 border-t border-stone-200 flex flex-col sm:flex-row items-center justify-between gap-8">
              <Link to="/shop" className="group flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full border border-stone-200 flex items-center justify-center group-hover:border-gold group-hover:bg-gold group-hover:text-white transition-all">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
                </div>
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-stone-400 group-hover:text-stone-900 transition-colors">Continue Shopping</span>
              </Link>
              <button
                onClick={clearCart}
                className="text-[9px] font-black text-stone-300 hover:text-[#801408] hover:border-[#801408]/20 uppercase tracking-[0.4em] transition-all border border-stone-100 px-8 py-4 rounded-full"
              >
                Clear Entire Session
              </button>
            </div>
          </div>

          {/* Editorial Order Summary */}
          <div className="lg:col-span-4 sticky top-32">
            <div className="bg-white rounded-3xl border border-stone-100 shadow-[0_8px_40px_rgba(0,0,0,0.02)] p-12 space-y-12">
              <h2 className="text-3xl font-serif italic text-stone-900 border-b border-stone-100 pb-8">Order Summary</h2>

              <div className="space-y-6">
                <div className="flex justify-between items-baseline">
                  <span className="text-[10px] font-bold text-stone-400 uppercase tracking-widest">Subtotal</span>
                  <span className="text-xl font-serif italic text-stone-800">{CONFIG.currency}{subtotal}</span>
                </div>

                {/* Removed Delivery Charges row and Complimentary Shipping nudge */}

                <div className="pt-6 border-t border-stone-100 flex justify-between items-baseline">
                  <span className="text-[11px] font-bold text-stone-900 uppercase tracking-[0.2em]">Total Amount</span>
                  <span className="text-4xl font-serif italic text-stone-900">{CONFIG.currency}{total}</span>
                </div>
              </div>

              <div className="space-y-6 pt-4">
                <button
                  onClick={handleCheckout}
                  className="w-full bg-stone-900 text-white py-6 rounded-full relative flex items-center justify-center shadow-2xl hover:bg-gold hover:text-stone-900 transition-all active:scale-95 group overflow-hidden"
                >
                  <div className="absolute left-8 flex items-center justify-center">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.414 0 .004 5.408.001 12.045a11.811 11.811 0 001.592 5.918L0 24l6.149-1.613a11.771 11.771 0 005.894 1.572h.005c6.632 0 12.042-5.41 12.046-12.048 0-3.22-1.252-6.241-3.525-8.514z" /></svg>
                  </div>
                  <span className="text-[11px] font-bold uppercase tracking-[0.4em] relative z-10 whitespace-nowrap">Checkout</span>
                </button>
                <p className="text-[9px] text-stone-400 text-center leading-relaxed italic px-4">
                  Upon confirmation, our estate concierge will connect with you on WhatsApp to finalize your signature harvest delivery.
                </p>
              </div>
            </div>

            <div className="mt-8 flex items-center gap-6 bg-stone-50 p-6 rounded-2xl border border-stone-100">
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-gold shadow-sm">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              </div>
              <div>
                <p className="text-[10px] font-bold text-stone-900 uppercase tracking-widest">Boutique Delivery</p>
                <p className="text-[10px] text-stone-500 italic">2 - 4 Private Business Days</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <AddressModal
        isOpen={isAddressModalOpen}
        onClose={() => setAddressModalOpen(false)}
        onConfirm={handleConfirmOrder}
      />
    </div>
  );
};

export default Cart;
