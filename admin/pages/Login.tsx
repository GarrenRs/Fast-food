import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Lock, User } from 'lucide-react';
import { login } from '../lib/adminApi';

export default function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation() as any;
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const from = location?.state?.from || '/orders';

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-white border border-gray-100 rounded-3xl shadow-xl p-8">
        <h1 className="text-2xl font-black text-gray-800 mb-2">تسجيل الدخول</h1>
        <p className="text-gray-500 mb-8">لوحة التحكم - سريع</p>

        <form
          onSubmit={async (e) => {
            e.preventDefault();
            setError('');
            setLoading(true);
            try {
              await login(username, password);
              navigate(from, { replace: true });
            } catch (err: any) {
              setError('بيانات الدخول غير صحيحة');
            } finally {
              setLoading(false);
            }
          }}
          className="space-y-4"
        >
          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
              <User className="w-4 h-4" /> المستخدم
            </label>
            <input
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full p-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-500 outline-none"
              autoComplete="username"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
              <Lock className="w-4 h-4" /> كلمة المرور
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-500 outline-none"
              autoComplete="current-password"
            />
          </div>

          {error && <div className="text-red-600 text-sm bg-red-50 p-3 rounded-xl text-center">{error}</div>}

          <button
            type="submit"
            disabled={loading}
            className={`w-full py-3 rounded-xl font-bold text-lg transition-colors ${
              loading ? 'bg-gray-200 text-gray-500' : 'bg-gray-900 text-white hover:bg-black'
            }`}
          >
            {loading ? 'جاري الدخول...' : 'دخول'}
          </button>
        </form>
      </div>
    </div>
  );
}
