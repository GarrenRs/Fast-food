import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Trash2, Plus, Minus, ArrowRight } from 'lucide-react';
import Layout from '../components/Layout';
import { useOrder } from '../context/OrderContext';

const Cart: React.FC = () => {
  const { cart, updateQuantity, removeFromCart, totalPrice, totalItems } = useOrder();
  const navigate = useNavigate();

  if (cart.length === 0) {
    return (
      <Layout showBack title="سلة المشتريات">
        <div className="flex-1 flex flex-col items-center justify-center p-8 text-center opacity-60">
           <div className="bg-gray-100 p-6 rounded-full mb-4">
             <ShoppingBasketIcon className="w-12 h-12 text-gray-400" />
           </div>
           <h2 className="text-xl font-bold text-gray-800 mb-2">السلة فارغة</h2>
           <p className="text-gray-500 mb-6">لم تقم بإضافة أي وجبات بعد</p>
           <button 
             onClick={() => navigate('/menu')}
             className="bg-brand-600 text-white px-8 py-3 rounded-xl font-bold"
           >
             تصفح القائمة
           </button>
        </div>
      </Layout>
    );
  }

  return (
    <Layout showBack title="سلة المشتريات">
      <div className="p-4 flex flex-col gap-4 pb-32">
        {cart.map(item => (
          <div key={item.id} className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex gap-4 animate-fadeIn">
            <img src={item.image} alt={item.name} className="w-20 h-20 rounded-xl object-cover bg-gray-100" />
            
            <div className="flex-1 flex flex-col justify-between">
               <div className="flex justify-between items-start">
                  <h3 className="font-bold text-gray-800 text-sm">{item.name}</h3>
                  <button onClick={() => removeFromCart(item.id)} className="text-red-400 p-1 hover:bg-red-50 rounded">
                    <Trash2 className="w-4 h-4" />
                  </button>
               </div>
               
               <div className="flex justify-between items-end mt-2">
                 <span className="font-black text-brand-600">{item.price * item.quantity} د.ج</span>
                 
                 <div className="flex items-center gap-3 bg-gray-50 rounded-lg p-1">
                    <button 
                      onClick={() => updateQuantity(item.id, -1)}
                      className="w-7 h-7 bg-white rounded-md shadow-sm flex items-center justify-center text-gray-700 active:scale-90"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="font-bold text-sm w-4 text-center">{item.quantity}</span>
                    <button 
                      onClick={() => updateQuantity(item.id, 1)}
                      className="w-7 h-7 bg-brand-500 text-white rounded-md shadow-sm flex items-center justify-center active:scale-90"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                 </div>
               </div>
            </div>
          </div>
        ))}

        {/* Summary Card */}
        <div className="mt-4 bg-white p-5 rounded-2xl shadow-sm border border-gray-100 space-y-3">
          <div className="flex justify-between text-sm text-gray-600">
             <span>عدد الوجبات</span>
             <span>{totalItems}</span>
          </div>
          <div className="flex justify-between text-sm text-gray-600">
             <span>ضريبة الخدمة</span>
             <span>0 د.ج</span>
          </div>
          <div className="border-t border-dashed border-gray-200 pt-3 flex justify-between items-center">
             <span className="font-bold text-lg text-gray-800">الإجمالي</span>
             <span className="font-black text-2xl text-brand-600">{totalPrice} د.ج</span>
          </div>
        </div>
      </div>

      {/* Checkout Button */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-100 z-40 max-w-md mx-auto">
        <button 
          onClick={() => navigate('/checkout')}
          className="w-full bg-brand-600 text-white py-4 rounded-xl font-bold text-lg shadow-lg shadow-brand-200 hover:bg-brand-700 flex items-center justify-center gap-2 active:scale-95 transition-all"
        >
          <span>تأكيد الطلب</span>
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>

    </Layout>
  );
};

// Helper for empty state
const ShoppingBasketIcon = (props: any) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="m5 11 4-7"/><path d="m19 11-4-7"/><path d="M2 11h20"/><path d="m3.5 11 1.6 7.4a2 2 0 0 0 2 1.6h9.8c.9 0 1.8-.7 2-1.6l1.7-7.4"/><path d="m9 11 1 9"/><path d="m4.5 11.012-.1 5.86c-.15 4.975 8.75 6.78 15.2 0l-.1-5.86"/><path d="m15 11-1 9"/></svg>
);

export default Cart;