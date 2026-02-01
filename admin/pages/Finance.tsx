import React, { useEffect, useState } from 'react';
import { listOrders, AdminOrder } from '../lib/adminApi';
import { TrendingUp, Users, ShoppingBag, DollarSign } from 'lucide-react';

export default function FinancePage() {
  const [orders, setOrders] = useState<AdminOrder[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    listOrders().then(data => {
      setOrders(data);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  const totalRevenue = orders
    .filter(o => o.status === 'COMPLETED')
    .reduce((sum, o) => sum + o.total_price, 0);
  
  const totalOrders = orders.length;
  const completedOrders = orders.filter(o => o.status === 'COMPLETED').length;
  const averageOrderValue = completedOrders > 0 ? totalRevenue / completedOrders : 0;

  if (loading) return <div className="p-8 text-center text-gray-500 font-bold">جاري تحميل البيانات...</div>;

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-black text-gray-900">التقارير المالية</h2>
        <div className="bg-brand-50 text-brand-700 px-4 py-2 rounded-xl font-bold text-sm border border-brand-100">
          تحديث تلقائي
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="إجمالي المبيعات" 
          value={`${totalRevenue.toLocaleString()} د.ع`} 
          icon={<DollarSign className="w-6 h-6 text-emerald-600" />}
          color="bg-emerald-50 border-emerald-100"
        />
        <StatCard 
          title="إجمالي الطلبات" 
          value={totalOrders.toString()} 
          icon={<ShoppingBag className="w-6 h-6 text-brand-600" />}
          color="bg-brand-50 border-brand-100"
        />
        <StatCard 
          title="طلبات مكتملة" 
          value={completedOrders.toString()} 
          icon={<TrendingUp className="w-6 h-6 text-blue-600" />}
          color="bg-blue-50 border-blue-100"
        />
        <StatCard 
          title="متوسط قيمة الطلب" 
          value={`${averageOrderValue.toFixed(0).toLocaleString()} د.ع`} 
          icon={<Users className="w-6 h-6 text-purple-600" />}
          color="bg-purple-50 border-purple-100"
        />
      </div>

      <div className="bg-white border border-gray-100 rounded-[2rem] p-8 shadow-sm">
        <h3 className="text-xl font-bold text-gray-800 mb-6">نظرة عامة</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl">
            <span className="text-gray-600 font-medium">حالة النظام</span>
            <span className="flex items-center gap-2 text-emerald-600 font-bold">
              <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
              متصل ويعمل
            </span>
          </div>
          <div className="p-6 bg-brand-50/30 rounded-2xl border border-brand-100/50 text-brand-800 font-medium leading-relaxed">
            ملاحظة: البيانات المعروضة تعتمد على الطلبات التي تم وسمها بـ "مكتمل" فقط في حساب الإيرادات.
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, icon, color }: { title: string, value: string, icon: React.ReactNode, color: string }) {
  return (
    <div className={`p-6 rounded-[2rem] border ${color} shadow-sm transition-transform hover:-translate-y-1`}>
      <div className="flex items-center gap-4 mb-4">
        <div className="p-3 bg-white rounded-2xl shadow-sm">
          {icon}
        </div>
        <span className="text-gray-600 font-bold">{title}</span>
      </div>
      <div className="text-2xl font-black text-gray-900 tracking-tight">{value}</div>
    </div>
  );
}
