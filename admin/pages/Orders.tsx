import React, { useEffect, useMemo, useState } from 'react';
import { listOrders, OrderStatus, updateOrderStatus } from '../lib/adminApi';

const STATUSES: OrderStatus[] = ['NEW', 'ACCEPTED', 'COOKING', 'READY', 'COMPLETED', 'CANCELED'];

export default function OrdersPage() {
  const [status, setStatus] = useState<OrderStatus>('NEW');
  const [loading, setLoading] = useState(true);
  const [orders, setOrders] = useState<any[]>([]);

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
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-black text-gray-800">الطلبات</h2>
        <button onClick={refresh} className="bg-white border border-gray-200 px-4 py-2 rounded-xl font-bold hover:bg-gray-50">
          تحديث
        </button>
      </div>

      <div className="bg-white border border-gray-100 rounded-2xl p-3 flex flex-wrap gap-2">
        {STATUSES.map((s) => (
          <button
            key={s}
            onClick={() => setStatus(s)}
            className={`px-4 py-2 rounded-xl font-bold text-sm ${s === status ? 'bg-brand-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
          >
            {s}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="text-gray-500">جاري التحميل...</div>
      ) : orders.length === 0 ? (
        <div className="bg-white border border-gray-100 rounded-2xl p-8 text-center text-gray-500">لا توجد طلبات</div>
      ) : (
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
          {orders.map((o) => (
            <div key={o.id} className="bg-white border border-gray-100 rounded-2xl p-5">
              <div className="flex items-start justify-between">
                <div>
                  <div className="font-black text-gray-800 text-xl">#{o.order_number}</div>
                  <div className="text-sm text-gray-500">{o.mode} • {o.status}</div>
                </div>
                <div className="font-black text-brand-700">{o.total_price} د.ج</div>
              </div>

              <div className="mt-4 space-y-2">
                {o.items?.map((it: any) => (
                  <div key={it.id} className="flex justify-between text-sm">
                    <div className="font-bold text-gray-700">{it.quantity} × {it.name}</div>
                    <div className="text-gray-500">{it.line_total} د.ج</div>
                  </div>
                ))}
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {['ACCEPTED', 'COOKING', 'READY', 'COMPLETED', 'CANCELED'].map((ns) => (
                  <button
                    key={ns}
                    onClick={async () => {
                      const updated = await updateOrderStatus(o.id, ns as OrderStatus);
                      setOrders((prev) => prev.map((x) => (x.id === o.id ? updated : x)));
                    }}
                    className="px-3 py-2 rounded-xl font-bold text-xs bg-gray-900 text-white hover:bg-black"
                  >
                    {ns}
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
