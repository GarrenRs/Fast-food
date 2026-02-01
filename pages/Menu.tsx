import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, ShoppingBasket } from 'lucide-react';
import Layout from '../components/Layout';
import { CATEGORIES } from '../constants';
import { useOrder } from '../context/OrderContext';
import { Category, MenuItem } from '../types';
import { fetchMenu } from '../api';

const Menu: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<Category>('pizza');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [allItems, setAllItems] = useState<MenuItem[]>([]);
  const { addToCart, totalItems, totalPrice } = useOrder();
  const navigate = useNavigate();
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let alive = true;
    (async () => {
      setLoading(true);
      setError('');
      try {
        const data = await fetchMenu();
        const mapped: MenuItem[] = data.map((it: any) => ({
          id: it.id,
          name: it.name,
          description: it.description || '',
          price: Number(it.price),
          category: it.category as Category,
          image: it.image_url || 'https://picsum.photos/400/300?random=99',
        }));
        if (alive) setAllItems(mapped);
      } catch (e: any) {
        if (alive) setError('تعذر تحميل القائمة');
      } finally {
        if (alive) setLoading(false);
      }
    })();
    return () => {
      alive = false;
    };
  }, []);

  const items = allItems.filter(item => item.category === activeCategory);

  return (
    <Layout title="قائمة الطعام" showBack>
      
      {/* Categories Bar */}
      <div className="bg-white sticky top-0 z-20 py-3 shadow-sm border-b border-gray-100">
        <div 
          ref={scrollRef}
          className="flex overflow-x-auto gap-3 px-4 no-scrollbar pb-1"
        >
          {CATEGORIES.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`
                flex items-center gap-2 px-5 py-2.5 rounded-full whitespace-nowrap transition-all duration-300 font-bold text-sm
                ${activeCategory === cat.id 
                  ? 'bg-brand-600 text-white shadow-md scale-105' 
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }
              `}
            >
              <cat.icon className="w-4 h-4" />
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Menu Grid */}
      <div className="p-4 grid grid-cols-1 sm:grid-cols-2 gap-4 pb-24">
        {loading ? (
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 text-center text-gray-500">
            جاري التحميل...
          </div>
        ) : error ? (
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 text-center text-red-600">
            {error}
          </div>
        ) : items.map(item => (
          <div key={item.id} className="bg-white rounded-2xl p-3 shadow-sm border border-gray-100 flex gap-3 h-32 overflow-hidden relative group">
             {/* Image */}
             <div className="w-28 h-full flex-shrink-0 bg-gray-100 rounded-xl overflow-hidden">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
             </div>
             
             {/* Content */}
             <div className="flex flex-col flex-1 justify-between py-1">
                <div>
                  <h3 className="font-bold text-gray-800 text-sm leading-tight mb-1">{item.name}</h3>
                  <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed">{item.description}</p>
                </div>
                
                <div className="flex items-center justify-between mt-2">
                   <span className="font-black text-brand-600 text-base">{item.price} د.ج</span>
                   <button 
                     onClick={() => addToCart(item)}
                     className="bg-brand-50 text-brand-600 p-2 rounded-lg hover:bg-brand-600 hover:text-white transition-colors active:scale-90 shadow-sm"
                   >
                     <Plus className="w-5 h-5" />
                   </button>
                </div>
             </div>
          </div>
        ))}
      </div>

      {/* Floating Cart Button */}
      {totalItems > 0 && (
        <div className="fixed bottom-6 left-0 right-0 px-4 max-w-md mx-auto z-40">
           <button 
             onClick={() => navigate('/cart')}
             className="w-full bg-gray-900 text-white p-4 rounded-2xl shadow-xl flex items-center justify-between hover:bg-black transition-colors active:scale-95"
           >
             <div className="flex items-center gap-3">
               <div className="bg-brand-500 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm">
                 {totalItems}
               </div>
               <span className="font-bold">عرض السلة</span>
             </div>
             <div className="flex items-center gap-2">
                <span className="font-bold text-lg">{totalPrice} د.ج</span>
                <ShoppingBasket className="w-5 h-5 opacity-70" />
             </div>
           </button>
        </div>
      )}

    </Layout>
  );
};

export default Menu;