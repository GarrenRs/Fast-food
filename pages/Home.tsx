import React from 'react';
import { useNavigate } from 'react-router-dom';
import { UtensilsCrossed, ChefHat, Clock } from 'lucide-react';
import Layout from '../components/Layout';

const Home: React.FC = () => {
  const navigate = useNavigate();

  return (
    <Layout hideCart>
      <div className="flex-1 flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-brand-50 to-white">
        
        <div className="mb-8 relative">
            <div className="absolute inset-0 bg-brand-200 blur-3xl opacity-30 rounded-full"></div>
            <div className="relative bg-white p-6 rounded-3xl shadow-xl border border-brand-100">
                <UtensilsCrossed className="w-20 h-20 text-brand-600" />
            </div>
        </div>

        <h1 className="text-4xl font-black text-gray-800 mb-2">أهلاً بك في سريع</h1>
        <p className="text-gray-500 mb-10 text-lg leading-relaxed max-w-xs">
          أشهى الوجبات السريعة، طعم لا يقاوم وخدمة ولا أسرع!
        </p>

        <div className="grid grid-cols-2 gap-4 w-full mb-12">
            <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center">
                <ChefHat className="w-8 h-8 text-brand-500 mb-2" />
                <span className="text-sm font-bold text-gray-700">طازج يومياً</span>
            </div>
            <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center">
                <Clock className="w-8 h-8 text-brand-500 mb-2" />
                <span className="text-sm font-bold text-gray-700">تحضير فوري</span>
            </div>
        </div>

        <button 
          onClick={() => navigate('/mode')}
          className="w-full bg-brand-600 text-white py-4 rounded-2xl font-bold text-xl shadow-lg shadow-brand-200 hover:bg-brand-700 hover:shadow-xl hover:-translate-y-1 transition-all active:scale-95"
        >
          ابدأ الطلب الآن
        </button>
      </div>
    </Layout>
  );
};

export default Home;