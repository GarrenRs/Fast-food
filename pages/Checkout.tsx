import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle, MapPin, Phone, User, Hash } from 'lucide-react';
import Layout from '../components/Layout';
import { useOrder } from '../context/OrderContext';
import { createOrder } from '../api';

const Checkout: React.FC = () => {
  const { mode, customer, updateCustomer, totalPrice, cart } = useOrder();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Basic Validation
    if (mode === 'dine-in' && !customer.tableNumber) {
      setError('يرجى إدخال رقم الطاولة');
      return;
    }
    if ((mode === 'takeaway' || mode === 'delivery') && !customer.phone) {
      setError('رقم الهاتف مطلوب للتواصل');
      return;
    }
    if (mode === 'delivery' && !customer.address) {
       setError('يرجى تحديد عنوان التوصيل');
       return;
    }

    if (!mode) {
      setError('يرجى اختيار نوع الطلب');
      return;
    }

    if (cart.length === 0) {
      setError('السلة فارغة');
      return;
    }

    setLoading(true);
    try {
      await createOrder({
        mode,
        customer: {
          name: customer.name || '',
          phone: customer.phone || '',
          address: customer.address || '',
          table_number: customer.tableNumber || '',
          notes: customer.notes || '',
        },
        items: cart.map((it) => ({
          menu_item_id: it.id,
          name: it.name,
          unit_price: it.price,
          quantity: it.quantity,
        })),
      });
      navigate('/success');
    } catch (err: any) {
      setError('تعذر إرسال الطلب. حاول مرة أخرى');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout showBack title="إتمام الطلب">
      <div className="p-6">
        <div className="bg-brand-50 p-4 rounded-xl border border-brand-100 mb-6 text-center">
          <p className="text-sm text-brand-800 font-medium">نوع الطلب</p>
          <p className="text-lg font-bold text-brand-700">
            {mode === 'dine-in' && 'طلب من الطاولة'}
            {mode === 'takeaway' && 'استلام من المطعم'}
            {mode === 'delivery' && 'توصيل للمنزل'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
           
           {/* Table Number - Only for Dine In */}
           {mode === 'dine-in' && (
             <div className="space-y-2">
               <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
                 <Hash className="w-4 h-4" /> رقم الطاولة
               </label>
               <input 
                 type="number" 
                 value={customer.tableNumber}
                 onChange={(e) => updateCustomer({ tableNumber: e.target.value })}
                 className="w-full p-4 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none text-xl font-bold text-center placeholder-gray-300"
                 placeholder="مثلاً: 5"
                 required
               />
             </div>
           )}

           {/* Personal Info - For Takeaway & Delivery */}
           {(mode === 'takeaway' || mode === 'delivery') && (
             <>
               <div className="space-y-2">
                 <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
                   <User className="w-4 h-4" /> الاسم
                 </label>
                 <input 
                   type="text" 
                   value={customer.name}
                   onChange={(e) => updateCustomer({ name: e.target.value })}
                   className="w-full p-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-500 outline-none"
                   placeholder="اسمك الكريم (اختياري)"
                 />
               </div>

               <div className="space-y-2">
                 <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
                   <Phone className="w-4 h-4" /> رقم الهاتف <span className="text-red-500">*</span>
                 </label>
                 <input 
                   type="tel" 
                   value={customer.phone}
                   onChange={(e) => updateCustomer({ phone: e.target.value })}
                   className="w-full p-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-500 outline-none text-left"
                   dir="ltr"
                   placeholder="05 XX XX XX XX"
                   required
                 />
               </div>
             </>
           )}

           {/* Address - Only for Delivery */}
           {mode === 'delivery' && (
             <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
                   <MapPin className="w-4 h-4" /> العنوان الكامل <span className="text-red-500">*</span>
                </label>
                <textarea 
                  value={customer.address}
                  onChange={(e) => updateCustomer({ address: e.target.value })}
                  className="w-full p-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-500 outline-none h-24 resize-none"
                  placeholder="الحي، الشارع، معلم قريب..."
                  required
                />
             </div>
           )}

           <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700">ملاحظات إضافية</label>
              <textarea 
                value={customer.notes}
                onChange={(e) => updateCustomer({ notes: e.target.value })}
                className="w-full p-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-500 outline-none h-20 resize-none text-sm"
                placeholder="بدون كاتشب، زيادة ثوم..."
              />
           </div>
           
           {error && (
             <div className="text-red-500 text-sm bg-red-50 p-3 rounded-lg text-center">
               {error}
             </div>
           )}

           <button 
             type="submit"
             disabled={loading}
             className={`
               w-full py-4 rounded-xl font-bold text-lg shadow-lg flex items-center justify-center gap-2 transition-all mt-8
               ${loading 
                 ? 'bg-gray-300 text-gray-500 cursor-not-allowed' 
                 : 'bg-green-600 text-white shadow-green-200 hover:bg-green-700 hover:shadow-xl active:scale-95'
               }
             `}
           >
             {loading ? 'جاري المعالجة...' : `تأكيد ودفع ${totalPrice} د.ج`}
             {!loading && <CheckCircle className="w-5 h-5" />}
           </button>
        </form>
      </div>
    </Layout>
  );
};

export default Checkout;