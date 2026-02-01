import React, { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { ClipboardList, CookingPot, LayoutDashboard, LogOut, Salad, Wallet, Menu as MenuIcon, X } from 'lucide-react';
import { logout } from '../lib/adminApi';

const linkBase =
  'flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-colors';

export default function AdminLayout() {
  const navigate = useNavigate();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row">
      {/* Mobile Header */}
      <header className="md:hidden bg-white border-b border-gray-100 p-4 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <div className="bg-brand-600 text-white p-1.5 rounded-lg">
            <LayoutDashboard className="w-5 h-5" />
          </div>
          <span className="font-black text-gray-800">لوحة التحكم</span>
        </div>
        <button onClick={toggleSidebar} className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg">
          {isSidebarOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
        </button>
      </header>

      {/* Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed md:sticky top-0 right-0 h-screen w-72 bg-white border-l border-gray-100 p-4 flex flex-col z-50 transition-transform duration-300
        ${isSidebarOpen ? 'translate-x-0' : 'translate-x-full md:translate-x-0'}
      `}>
        <div className="hidden md:flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <div className="bg-brand-600 text-white w-10 h-10 rounded-xl flex items-center justify-center">
              <LayoutDashboard className="w-5 h-5" />
            </div>
            <div>
              <div className="font-black text-gray-800">لوحة التحكم</div>
              <div className="text-xs text-gray-500">سريع</div>
            </div>
          </div>
        </div>

        <nav className="flex-1 space-y-2">
          <NavLink
            to="/orders"
            onClick={() => setIsSidebarOpen(false)}
            className={({ isActive }) =>
              `${linkBase} ${isActive ? 'bg-brand-50 text-brand-700' : 'hover:bg-gray-50 text-gray-700'}`
            }
          >
            <ClipboardList className="w-5 h-5" />
            الطلبات
          </NavLink>

          <NavLink
            to="/kitchen"
            onClick={() => setIsSidebarOpen(false)}
            className={({ isActive }) =>
              `${linkBase} ${isActive ? 'bg-brand-50 text-brand-700' : 'hover:bg-gray-50 text-gray-700'}`
            }
          >
            <CookingPot className="w-5 h-5" />
            شاشة المطبخ
          </NavLink>

          <NavLink
            to="/menu"
            onClick={() => setIsSidebarOpen(false)}
            className={({ isActive }) =>
              `${linkBase} ${isActive ? 'bg-brand-50 text-brand-700' : 'hover:bg-gray-50 text-gray-700'}`
            }
          >
            <Salad className="w-5 h-5" />
            إدارة القائمة
          </NavLink>

          <NavLink
            to="/finance"
            onClick={() => setIsSidebarOpen(false)}
            className={({ isActive }) =>
              `${linkBase} ${isActive ? 'bg-brand-50 text-brand-700' : 'hover:bg-gray-50 text-gray-700'}`
            }
          >
            <Wallet className="w-5 h-5" />
            المالية
          </NavLink>
        </nav>

        <button
          onClick={async () => {
            try {
              await logout();
            } finally {
              navigate('/login', { replace: true });
            }
          }}
          className="mt-4 w-full flex items-center justify-center gap-2 bg-gray-900 text-white py-3 rounded-xl font-bold hover:bg-black transition-colors"
        >
          <LogOut className="w-4 h-4" />
          تسجيل الخروج
        </button>
      </aside>

      <main className="flex-1 p-4 md:p-8 max-w-7xl mx-auto w-full">
        <Outlet />
      </main>
    </div>
  );
}
