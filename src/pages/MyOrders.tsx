
import React from 'react';
import { useApp } from '../context/AppContext';
import { CONFIG } from '../data/constants';
import { Link } from 'react-router-dom';

const MyOrders: React.FC = () => {
  const { orders, user } = useApp();

  if (!user) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-32 text-center">
        <h2 className="text-2xl font-bold text-stone-800 mb-4">Please login to view your orders</h2>
        <Link to="/" className="text-emerald-800 font-bold underline">Go to Home</Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="mb-10 flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-stone-800">My Orders</h1>
          <p className="text-stone-500 mt-2">Showing orders sent via WhatsApp from this device.</p>
        </div>
        <div className="hidden md:flex items-center space-x-3 bg-stone-100 px-4 py-2 rounded-xl">
          <img src={user.picture} alt={user.name} className="w-10 h-10 rounded-full" />
          <div>
            <p className="text-sm font-bold text-stone-800 leading-none">{user.name}</p>
            <p className="text-xs text-stone-500">{user.email}</p>
          </div>
        </div>
      </div>

      {orders.length === 0 ? (
        <div className="text-center py-20 bg-stone-50 rounded-[3rem] border border-dashed border-stone-200">
          <svg className="w-16 h-16 text-stone-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg>
          <h3 className="text-xl font-serif italic text-stone-800">No orders yet</h3>
          <p className="text-stone-500 max-w-xs mx-auto mt-2">Looks like you haven't placed any orders via WhatsApp yet.</p>
          <Link to="/shop" className="inline-block mt-8 bg-[#8B4513] text-white px-8 py-3 rounded-full font-bold text-[10px] uppercase tracking-widest hover:bg-[#DAA520] transition-colors">Start Shopping</Link>
        </div>
      ) : (
        <div className="space-y-8">
          {orders.map((order) => (
            <div key={order.id} className="bg-white rounded-3xl border border-stone-100 shadow-sm overflow-hidden">
              <div className="bg-stone-50 px-8 py-4 border-b border-stone-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex flex-wrap gap-4 sm:gap-8">
                  <div>
                    <p className="text-[10px] font-bold text-stone-400 uppercase tracking-widest">Order ID</p>
                    <p className="text-sm font-bold text-stone-800">#{order.id.toUpperCase()}</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-stone-400 uppercase tracking-widest">Date Placed</p>
                    <p className="text-sm font-bold text-stone-800">{order.date}</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-stone-400 uppercase tracking-widest">Total</p>
                    <p className="text-sm font-bold text-stone-800">{CONFIG.currency}{order.total}</p>
                  </div>
                </div>
                <div>
                  <span className="inline-block px-3 py-1 bg-amber-50 text-amber-800 text-[9px] font-black uppercase tracking-widest rounded-full border border-amber-100">
                    {order.status}
                  </span>
                </div>
              </div>

              <div className="p-8">
                <div className="flex flex-col lg:flex-row gap-12">
                  <div className="flex-grow space-y-6">
                    {order.items.map((item, idx) => (
                      <div key={idx} className="flex items-center space-x-6">
                        <div className="w-16 h-16 rounded-xl overflow-hidden border border-stone-100 flex-shrink-0">
                          <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                        </div>
                        <div>
                          <p className="font-bold text-stone-800 text-sm">{item.name}</p>
                          <p className="text-[10px] font-bold text-stone-400 uppercase tracking-widest">{item.selectedWeight} • Qty: {item.quantity}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="lg:w-72 bg-stone-50 rounded-2xl p-6 border border-stone-100">
                    <h4 className="text-[10px] font-bold text-stone-400 uppercase tracking-widest mb-4">Delivery To</h4>
                    <p className="text-sm font-bold text-stone-800 mb-2">{order.address.fullName}</p>
                    <p className="text-xs text-stone-500 leading-relaxed">
                      {order.address.address}, {order.address.city}, {order.address.state} - {order.address.pincode}
                    </p>
                    <p className="text-[10px] font-bold text-[#8B4513] mt-2 uppercase tracking-widest">Phone: {order.address.phone}</p>

                    <button
                      onClick={() => window.open(`https://wa.me/${CONFIG.whatsappNumber.replace(/\+/g, '')}?text=Hi! I want to follow up on my order #${order.id.toUpperCase()}`, '_blank')}
                      className="w-full mt-6 bg-[#8B4513] text-white py-3 rounded-full text-[9px] font-black uppercase tracking-widest hover:bg-[#DAA520] transition-all flex items-center justify-center space-x-2"
                    >
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.414 0 .004 5.408.001 12.045a11.811 11.811 0 001.592 5.918L0 24l6.149-1.613a11.771 11.771 0 005.894 1.572h.005c6.632 0 12.042-5.41 12.046-12.048 0-3.22-1.252-6.241-3.525-8.514z" /></svg>
                      <span>Follow Up on WhatsApp</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyOrders;
