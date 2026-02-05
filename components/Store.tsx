import React, { useState } from 'react';
import { SAMPLE_PRODUCTS } from '../constants';
import { UserProfile, DailyLog } from '../types';
import { ShoppingCart, Zap, AlertCircle, Plus } from 'lucide-react';

interface StoreProps {
  user: UserProfile;
  stats: DailyLog;
}

const Store: React.FC<StoreProps> = ({ user, stats }) => {
  const [cart, setCart] = useState<string[]>([]);
  const [upiModalOpen, setUpiModalOpen] = useState(false);

  const addToCart = (id: string) => setCart([...cart, id]);

  const proteinDeficient = stats.proteinConsumed < 60; // Mock threshold
  const streakRisk = user.streakDays > 5 && user.streakDays % 7 !== 0; // Random logic for demo

  // Filter recommendations
  const recommended = SAMPLE_PRODUCTS.filter(p => {
    if (proteinDeficient && p.recommendedFor?.includes('low-protein')) return true;
    if (streakRisk && p.recommendedFor?.includes('streak-risk')) return true;
    return false;
  });

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
         <h2 className="text-2xl font-bold text-gray-900">Wellness Store</h2>
         <button className="relative rounded-full bg-white p-2 shadow hover:bg-gray-50">
           <ShoppingCart className="h-6 w-6 text-gray-700" />
           {cart.length > 0 && (
             <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs font-bold text-white">
               {cart.length}
             </span>
           )}
         </button>
      </div>

      {/* Recommendations Section */}
      {recommended.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-indigo-700">
             <Zap className="h-5 w-5 fill-current" />
             <h3 className="font-bold">Recommended for You</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {recommended.map(product => (
              <div key={product.id} className="flex items-center gap-4 rounded-xl border border-indigo-100 bg-indigo-50/50 p-4">
                 <img src={product.image} alt={product.name} className="h-16 w-16 rounded-lg object-cover" />
                 <div className="flex-1">
                    <p className="font-semibold text-gray-900">{product.name}</p>
                    <p className="text-xs text-indigo-600 font-medium">
                       {product.category === 'Supplement' ? 'Boosts your missing protein' : 'Protects your streak'}
                    </p>
                    <div className="mt-2 flex items-center justify-between">
                       <span className="font-bold text-gray-900">₹{product.price}</span>
                       <button onClick={() => addToCart(product.id)} className="rounded-md bg-indigo-600 px-3 py-1 text-xs font-semibold text-white hover:bg-indigo-700">Add</button>
                    </div>
                 </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* All Products */}
      <div>
        <h3 className="mb-4 text-lg font-semibold text-gray-800">Browse Catalog</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {SAMPLE_PRODUCTS.map(product => (
            <div key={product.id} className="group flex flex-col rounded-xl bg-white shadow-sm transition hover:shadow-md border border-gray-100">
              <div className="aspect-square w-full overflow-hidden rounded-t-xl bg-gray-200">
                <img src={product.image} alt={product.name} className="h-full w-full object-cover transition group-hover:scale-105" />
              </div>
              <div className="flex flex-1 flex-col p-4">
                <h4 className="text-sm font-medium text-gray-900 line-clamp-2">{product.name}</h4>
                <div className="mt-auto pt-4 flex items-center justify-between">
                   <span className="text-lg font-bold text-emerald-700">₹{product.price}</span>
                   <button 
                     onClick={() => addToCart(product.id)}
                     className="rounded-full bg-gray-100 p-2 text-gray-600 hover:bg-emerald-600 hover:text-white transition-colors"
                   >
                     <Plus className="h-4 w-4" />
                   </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      {/* UPI Modal Simulation */}
      {cart.length > 0 && (
         <div className="fixed bottom-6 right-6 z-50">
            <button 
              onClick={() => setUpiModalOpen(true)}
              className="flex items-center gap-2 rounded-full bg-emerald-600 px-6 py-3 font-bold text-white shadow-lg hover:bg-emerald-700"
            >
              Checkout (₹{cart.reduce((acc, id) => acc + (SAMPLE_PRODUCTS.find(p=>p.id===id)?.price || 0), 0)})
            </button>
         </div>
      )}

      {upiModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
           <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl">
              <h3 className="text-lg font-bold text-gray-900 mb-4">UPI AutoPay Setup</h3>
              <div className="mb-4 space-y-3">
                 <div className="flex items-center justify-between p-3 rounded-lg border border-gray-200 hover:border-emerald-500 cursor-pointer">
                    <span className="font-medium">Google Pay</span>
                    <div className="h-4 w-4 rounded-full border border-gray-300"></div>
                 </div>
                 <div className="flex items-center justify-between p-3 rounded-lg border border-gray-200 hover:border-emerald-500 cursor-pointer">
                    <span className="font-medium">PhonePe</span>
                    <div className="h-4 w-4 rounded-full border border-gray-300"></div>
                 </div>
              </div>
              <p className="mb-6 text-xs text-gray-500 text-center">
                 Mandate Limit: ₹5,000. Recurring debit authorized.
                 <br />Protected by RBI guidelines.
              </p>
              <div className="flex gap-3">
                 <button onClick={() => setUpiModalOpen(false)} className="flex-1 rounded-lg border border-gray-300 py-2 font-semibold text-gray-700">Cancel</button>
                 <button onClick={() => { alert('Payment Successful!'); setUpiModalOpen(false); setCart([]); }} className="flex-1 rounded-lg bg-emerald-600 py-2 font-semibold text-white">Pay Securely</button>
              </div>
           </div>
        </div>
      )}
    </div>
  );
};

export default Store;