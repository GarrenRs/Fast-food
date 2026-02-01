import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowRight, ShoppingBag, UtensilsCrossed } from 'lucide-react';
import { useOrder } from '../context/OrderContext';

interface LayoutProps {
  children: React.ReactNode;
  showBack?: boolean;
  title?: string;
  hideCart?: boolean;
}

const Layout: React.FC<LayoutProps> = ({ children, showBack = false, title, hideCart = false }) => {
  const navigate = useNavigate();
  const { totalItems } = useOrder();

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col w-full max-w-5xl mx-auto shadow-2xl overflow-hidden relative sm:border-x border-gray-100">
      {/* Header */}
      <header className="bg-white sticky top-0 z-30 shadow-sm px-4 md:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          {showBack && (
            <button 
              onClick={() => navigate(-1)} 
              className="p-2 rounded-full hover:bg-gray-100 active:scale-95 transition-transform"
            >
              <ArrowRight className="w-6 h-6 text-gray-700" />
            </button>
          )}
          {title ? (
            <h1 className="text-xl font-bold text-gray-800">{title}</h1>
          ) : (
            <div className="flex items-center gap-2">
              <div className="bg-brand-600 p-1.5 rounded-lg">
                <UtensilsCrossed className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-black text-brand-600 tracking-wide">ســريع</span>
            </div>
          )}
        </div>

        {!hideCart && (
           <button 
             onClick={() => navigate('/cart')} 
             className="relative p-2 rounded-full hover:bg-gray-50 transition-colors"
           >
             <ShoppingBag className="w-6 h-6 text-gray-700" />
             {totalItems > 0 && (
               <span className="absolute top-0 right-0 bg-brand-600 text-white text-[10px] font-bold h-5 w-5 flex items-center justify-center rounded-full border-2 border-white">
                 {totalItems}
               </span>
             )}
           </button>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col relative overflow-y-auto no-scrollbar">
        {children}
      </main>
    </div>
  );
};

export default Layout;