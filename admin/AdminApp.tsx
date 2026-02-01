import React, { useEffect, useMemo, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import AdminLayout from './components/AdminLayout';
import LoginPage from './pages/Login';
import OrdersPage from './pages/Orders';
import KitchenPage from './pages/Kitchen';
import MenuManagementPage from './pages/MenuManagement';
import FinancePage from './pages/Finance';
import { getMe } from './lib/adminApi';

function RequireAuth({ children }: { children: React.ReactNode }) {
  const [loading, setLoading] = useState(true);
  const [ok, setOk] = useState(false);
  const location = useLocation();

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        await getMe();
        if (alive) setOk(true);
      } catch {
        if (alive) setOk(false);
      } finally {
        if (alive) setLoading(false);
      }
    })();
    return () => {
      alive = false;
    };
  }, [location.pathname]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-500">جاري التحميل...</div>
    );
  }

  if (!ok) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  return <>{children}</>;
}

function Shell() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />

      <Route
        path="/"
        element={
          <RequireAuth>
            <AdminLayout />
          </RequireAuth>
        }
      >
        <Route index element={<Navigate to="/orders" replace />} />
        <Route path="orders" element={<OrdersPage />} />
        <Route path="kitchen" element={<KitchenPage />} />
        <Route path="menu" element={<MenuManagementPage />} />
        <Route path="finance" element={<FinancePage />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function AdminApp() {
  return (
    <BrowserRouter>
      <Shell />
    </BrowserRouter>
  );
}
