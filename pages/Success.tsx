import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle, Home } from 'lucide-react';
import Layout from '../components/Layout';
import { useOrder } from '../context/OrderContext';

const Success: React.FC = () => {
  const navigate = useNavigate();
  const { clearCart } = useOrder();

  useEffect(() => {
    // Clear cart on mount (order placed)
    const timer = setTimeout(() => {
        clearCart();
    }, 100);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <Layout hideCart>
       <div className="flex-1 flex flex-col items-center justify-center p-8 text-center bg-white h-screen">
         <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mb-6 animate-bounce">
            <CheckCircle className="w-12 h-12 text-green-600" />
         </div>

         <h1 className="text-3xl font-black text-gray-800 mb-2">تم استلام طلبك!</h1>
         <p className="text-gray-500 mb-10 text-lg">
           شكراً لك. جاري تحضير طلبك الآن بعناية وحب.
         </p>

         <div className="bg-gray-50 p-6 rounded-2xl w-full border border-gray-100 mb-8">
            <p className="text-sm text-gray-500 mb-1">رقم الطلب</p>
            <p className="text-4xl font-mono font-bold text-gray-800">#{Math.floor(Math.random() * 9000) + 1000}</p>
         </div>

         <button 
           onClick={() => {
             clearCart();
             navigate('/');
           }}
           className="w-full bg-gray-900 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-black transition-colors"
         >
           <Home className="w-5 h-5" />
           <span>العودة للرئيسية</span>
         </button>
       </div>
    </Layout>
  );
};

export default Success;