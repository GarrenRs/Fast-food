import React from 'react';
import { useNavigate } from 'react-router-dom';
import { UtensilsCrossed, ChefHat, Clock } from 'lucide-react';
import Layout from '../components/Layout';

const Home: React.FC = () => {
  const navigate = useNavigate();

  return (
    <Layout hideCart>
      <div className="flex-1 flex flex-col items-center justify-center p-6 md:p-12 text-center bg-gradient-to-br from-brand-50 to-white">
        
        <div className="mb-12 relative">
            <div className="absolute inset-0 bg-brand-200 blur-3xl opacity-30 rounded-full scale-150"></div>
            <div className="relative bg-white p-8 md:p-12 rounded-[2.5rem] shadow-2xl border border-brand-100">
                <UtensilsCrossed className="w-24 h-24 md:w-32 md:h-32 text-brand-600" />
            </div>
        </div>

        <h1 className="text-5xl md:text-7xl font-black text-gray-900 mb-4 tracking-tight">أهلاً بك في <span className="text-brand-600">سريع</span></h1>
        <p className="text-gray-600 mb-12 text-xl md:text-2xl leading-relaxed max-w-lg font-medium">
          أشهى الوجبات السريعة، طعم لا يقاوم وخدمة ولا أسرع!
        </p>

        <div className="grid grid-cols-2 gap-6 w-full max-w-md mb-12">
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex flex-col items-center hover:shadow-md transition-shadow">
                <ChefHat className="w-10 h-10 text-brand-500 mb-3" />
                <span className="text-base font-bold text-gray-800">طازج يومياً</span>
            </div>
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex flex-col items-center hover:shadow-md transition-shadow">
                <Clock className="w-10 h-10 text-brand-500 mb-3" />
                <span className="text-base font-bold text-gray-800">تحضير فوري</span>
            </div>
        </div>

        <button 
          onClick={() => navigate('/mode')}
          className="w-full max-w-md bg-brand-600 text-white py-5 rounded-[2rem] font-black text-2xl shadow-xl shadow-brand-200/50 hover:bg-brand-700 hover:shadow-2xl hover:-translate-y-1.5 transition-all active:scale-95 flex items-center justify-center gap-3"
        >
          ابدأ الطلب الآن
        </button>
      </div>
    </Layout>
  );
};

export default Home;