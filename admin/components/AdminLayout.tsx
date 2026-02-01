import React from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { ClipboardList, CookingPot, LayoutDashboard, LogOut, Salad, Wallet } from 'lucide-react';
import { logout } from '../lib/adminApi';

const linkBase =
  'flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-colors';

export default function AdminLayout() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <aside className="w-72 bg-white border-l border-gray-100 p-4 flex flex-col">
        <div className="flex items-center justify-between mb-6">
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
            className={({ isActive }) =>
              `${linkBase} ${isActive ? 'bg-brand-50 text-brand-700' : 'hover:bg-gray-50 text-gray-700'}`
            }
          >
            <ClipboardList className="w-5 h-5" />
            الطلبات
          </NavLink>

          <NavLink
            to="/kitchen"
            className={({ isActive }) =>
              `${linkBase} ${isActive ? 'bg-brand-50 text-brand-700' : 'hover:bg-gray-50 text-gray-700'}`
            }
          >
            <CookingPot className="w-5 h-5" />
            شاشة المطبخ
          </NavLink>

          <NavLink
            to="/menu"
            className={({ isActive }) =>
              `${linkBase} ${isActive ? 'bg-brand-50 text-brand-700' : 'hover:bg-gray-50 text-gray-700'}`
            }
          >
            <Salad className="w-5 h-5" />
            إدارة القائمة
          </NavLink>

          <NavLink
            to="/finance"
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

      <main className="flex-1 p-6">
        <Outlet />
      </main>
    </div>
  );
}
