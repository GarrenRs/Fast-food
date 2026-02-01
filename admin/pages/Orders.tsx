import React, { useEffect, useState } from 'react';
import { listOrders, OrderStatus, updateOrderStatus, AdminOrder } from '../lib/adminApi';
import { Clock, MapPin, Phone, User, Hash, CreditCard, ShoppingBag } from 'lucide-react';

const STATUSES: OrderStatus[] = ['NEW', 'ACCEPTED', 'COOKING', 'READY', 'COMPLETED', 'CANCELED'];

export default function OrdersPage() {
  const [status, setStatus] = useState<OrderStatus>('NEW');
  const [loading, setLoading] = useState(true);
  const [orders, setOrders] = useState<AdminOrder[]>([]);

  async function refresh() {
    setLoading(true);
    try {
      const data = await listOrders(status);
      setOrders(data);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    refresh();
  }, [status]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-black text-gray-900">الطلبات</h2>
          <p className="text-gray-500 mt-1">إدارة ومتابعة طلبات الزبائن</p>
        </div>
        <button 
          onClick={refresh} 
          className="bg-white border border-gray-200 px-6 py-3 rounded-2xl font-bold hover:bg-gray-50 shadow-sm transition-all active:scale-95 flex items-center justify-center gap-2"
        >
          <Clock className="w-4 h-4" />
          تحديث القائمة
        </button>
      </div>

      <div className="bg-white border border-gray-100 rounded-[2rem] p-4 shadow-sm flex flex-wrap gap-2 sticky top-20 z-10 md:static">
        {STATUSES.map((s) => (
          <button
            key={s}
            onClick={() => setStatus(s)}
            className={`px-5 py-2.5 rounded-xl font-bold text-sm transition-all ${s === status ? 'bg-brand-600 text-white shadow-lg shadow-brand-100' : 'bg-gray-50 text-gray-600 hover:bg-gray-100'}`}
          >
            {s === 'NEW' ? 'جديد' : s === 'ACCEPTED' ? 'مقبول' : s === 'COOKING' ? 'قيد التحضير' : s === 'READY' ? 'جاهز' : s === 'COMPLETED' ? 'مكتمل' : 'ملغي'}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="p-12 text-center text-gray-500 font-bold">جاري تحميل الطلبات...</div>
      ) : orders.length === 0 ? (
        <div className="bg-white border border-gray-100 rounded-[2rem] p-16 text-center text-gray-500 shadow-sm">
          <ShoppingBag className="w-16 h-16 mx-auto mb-4 text-gray-200" />
          <p className="text-xl font-bold">لا توجد طلبات في هذه الفئة</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {orders.map((o) => (
            <div key={o.id} className="bg-white border border-gray-100 rounded-[2rem] p-6 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="bg-brand-50 text-brand-700 px-2.5 py-1 rounded-lg text-xs font-black flex items-center gap-1">
                      <Hash className="w-3 h-3" />
                      {o.order_number}
                    </span>
                    <span className={`px-2.5 py-1 rounded-lg text-xs font-bold ${o.mode === 'dine-in' ? 'bg-blue-50 text-blue-700' : o.mode === 'delivery' ? 'bg-purple-50 text-purple-700' : 'bg-orange-50 text-orange-700'}`}>
                      {o.mode === 'dine-in' ? 'محلي' : o.mode === 'delivery' ? 'توصيل' : 'سفري'}
                    </span>
                  </div>
                  <div className="font-black text-gray-800 text-2xl tracking-tight">
                    {o.customer_name || 'زبون خارجي'}
                  </div>
                  <div className="text-sm text-gray-500 flex items-center gap-1 mt-1">
                    <Clock className="w-3.5 h-3.5" />
                    {new Date(o.created_at).toLocaleTimeString('ar-IQ')}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-gray-400 font-bold mb-1">الإجمالي</div>
                  <div className="font-black text-brand-700 text-2xl">{o.total_price.toLocaleString()} د.ع</div>
                </div>
              </div>

              <div className="bg-gray-50 rounded-2xl p-4 space-y-3 mb-6">
                {o.items?.map((it: any) => (
                  <div key={it.id} className="flex justify-between items-center text-sm">
                    <div className="font-bold text-gray-700 flex items-center gap-2">
                      <span className="bg-white w-6 h-6 rounded-md flex items-center justify-center border border-gray-200 text-xs">{it.quantity}</span>
                      {it.name}
                    </div>
                    <div className="text-gray-500 font-medium">{it.line_total.toLocaleString()} د.ع</div>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-3 mb-6">
                {o.customer_phone && (
                  <div className="flex items-center gap-2 text-xs text-gray-600 bg-white border border-gray-100 p-2 rounded-xl">
                    <Phone className="w-3.5 h-3.5 text-gray-400" />
                    {o.customer_phone}
                  </div>
                )}
                {o.table_number && (
                  <div className="flex items-center gap-2 text-xs text-gray-600 bg-white border border-gray-100 p-2 rounded-xl">
                    <MapPin className="w-3.5 h-3.5 text-gray-400" />
                    طاولة {o.table_number}
                  </div>
                )}
              </div>

              <div className="flex flex-wrap gap-2 pt-4 border-t border-gray-50">
                {['ACCEPTED', 'COOKING', 'READY', 'COMPLETED', 'CANCELED'].map((ns) => (
                  <button
                    key={ns}
                    onClick={async () => {
                      const updated = await updateOrderStatus(o.id, ns as OrderStatus);
                      setOrders((prev) => prev.map((x) => (x.id === o.id ? updated : x)));
                    }}
                    className={`px-4 py-2 rounded-xl font-bold text-xs transition-all flex-1 ${ns === o.status ? 'bg-brand-600 text-white cursor-default' : 'bg-gray-900 text-white hover:bg-black active:scale-95'}`}
                  >
                    {ns === 'ACCEPTED' ? 'قبول' : ns === 'COOKING' ? 'تجهيز' : ns === 'READY' ? 'جاهز' : ns === 'COMPLETED' ? 'تم' : 'إلغاء'}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
