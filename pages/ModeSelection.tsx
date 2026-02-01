import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Armchair, ShoppingBag, Bike } from 'lucide-react';
import Layout from '../components/Layout';
import { useOrder } from '../context/OrderContext';
import { OrderMode } from '../types';

const ModeSelection: React.FC = () => {
  const navigate = useNavigate();
  const { setMode } = useOrder();

  const handleSelect = (mode: OrderMode) => {
    setMode(mode);
    navigate('/menu');
  };

  return (
    <Layout showBack title="كيف تحب أن تطلب؟" hideCart>
      <div className="p-6 space-y-4 flex-1 flex flex-col justify-center">
        
        {/* Dine In */}
        <button 
          onClick={() => handleSelect('dine-in')}
          className="group relative bg-white p-6 rounded-2xl shadow-sm border border-gray-200 hover:border-brand-500 hover:bg-brand-50 transition-all text-right flex items-center justify-between"
        >
          <div className="flex flex-col items-start">
             <span className="text-xl font-bold text-gray-800 group-hover:text-brand-700">طلب من الطاولة</span>
             <span className="text-sm text-gray-500 mt-1">تناول طعامك داخل المطعم</span>
          </div>
          <div className="bg-gray-100 p-4 rounded-full group-hover:bg-white transition-colors">
            <Armchair className="w-8 h-8 text-gray-700 group-hover:text-brand-600" />
          </div>
        </button>

        {/* Takeaway */}
        <button 
          onClick={() => handleSelect('takeaway')}
          className="group relative bg-white p-6 rounded-2xl shadow-sm border border-gray-200 hover:border-brand-500 hover:bg-brand-50 transition-all text-right flex items-center justify-between"
        >
          <div className="flex flex-col items-start">
             <span className="text-xl font-bold text-gray-800 group-hover:text-brand-700">استلام من المطعم</span>
             <span className="text-sm text-gray-500 mt-1">اطلب مسبقاً واستلم بنفسك</span>
          </div>
          <div className="bg-gray-100 p-4 rounded-full group-hover:bg-white transition-colors">
            <ShoppingBag className="w-8 h-8 text-gray-700 group-hover:text-brand-600" />
          </div>
        </button>

        {/* Delivery */}
        <button 
          onClick={() => handleSelect('delivery')}
          className="group relative bg-white p-6 rounded-2xl shadow-sm border border-gray-200 hover:border-brand-500 hover:bg-brand-50 transition-all text-right flex items-center justify-between"
        >
          <div className="flex flex-col items-start">
             <span className="text-xl font-bold text-gray-800 group-hover:text-brand-700">توصيل للمنزل</span>
             <span className="text-sm text-gray-500 mt-1">يصلك طلبك ساخناً لباب البيت</span>
          </div>
          <div className="bg-gray-100 p-4 rounded-full group-hover:bg-white transition-colors">
            <Bike className="w-8 h-8 text-gray-700 group-hover:text-brand-600" />
          </div>
        </button>

      </div>
    </Layout>
  );
};

export default ModeSelection;