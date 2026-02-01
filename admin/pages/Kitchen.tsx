import React, { useEffect, useMemo, useState } from 'react';
import { kitchenWsUrl, listOrders, OrderStatus, updateOrderStatus } from '../lib/adminApi';

const ACTIVE: OrderStatus[] = ['NEW', 'ACCEPTED', 'COOKING', 'READY'];

export default function KitchenPage() {
  const [orders, setOrders] = useState<any[]>([]);
  const wsUrl = useMemo(() => kitchenWsUrl(), []);

  async function load() {
    const data = await listOrders();
    setOrders(data.filter((o) => ACTIVE.includes(o.status)));
  }

  useEffect(() => {
    load();
  }, []);

  useEffect(() => {
    const ws = new WebSocket(wsUrl);
    ws.onmessage = (ev) => {
      try {
        const msg = JSON.parse(ev.data);
        if (msg?.order) {
          const o = msg.order;
          setOrders((prev) => {
            const next = prev.filter((x) => x.id !== o.id);
            if (ACTIVE.includes(o.status)) next.unshift(o);
            return next;
          });
        }
      } catch {
        // ignore
      }
    };
    ws.onopen = () => {
      ws.send('ping');
    };
    return () => {
      ws.close();
    };
  }, [wsUrl]);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-black text-gray-800">شاشة المطبخ</h2>
        <button onClick={load} className="bg-white border border-gray-200 px-4 py-2 rounded-xl font-bold hover:bg-gray-50">
          تحديث
        </button>
      </div>

      {orders.length === 0 ? (
        <div className="bg-white border border-gray-100 rounded-2xl p-10 text-center text-gray-500">لا توجد طلبات قيد التحضير</div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
          {orders.map((o) => (
            <div key={o.id} className="bg-white border border-gray-100 rounded-2xl p-5">
              <div className="flex justify-between items-start">
                <div>
                  <div className="text-2xl font-black text-gray-800">#{o.order_number}</div>
                  <div className="text-sm text-gray-500">{o.mode} • {o.status}</div>
                </div>
                <div className="font-black text-brand-700">{o.total_price} د.ج</div>
              </div>

              <div className="mt-4 space-y-2">
                {o.items?.map((it: any) => (
                  <div key={it.id} className="flex justify-between">
                    <div className="font-black text-gray-800">{it.quantity} × {it.name}</div>
                    <div className="text-gray-500">{it.line_total} د.ج</div>
                  </div>
                ))}
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {o.status !== 'ACCEPTED' && (
                  <button
                    onClick={async () => {
                      const updated = await updateOrderStatus(o.id, 'ACCEPTED');
                      setOrders((prev) => prev.map((x) => (x.id === o.id ? updated : x)));
                    }}
                    className="px-3 py-2 rounded-xl font-bold text-sm bg-gray-900 text-white hover:bg-black"
                  >
                    قبول
                  </button>
                )}
                {o.status !== 'COOKING' && (
                  <button
                    onClick={async () => {
                      const updated = await updateOrderStatus(o.id, 'COOKING');
                      setOrders((prev) => prev.map((x) => (x.id === o.id ? updated : x)));
                    }}
                    className="px-3 py-2 rounded-xl font-bold text-sm bg-gray-900 text-white hover:bg-black"
                  >
                    قيد التحضير
                  </button>
                )}
                {o.status !== 'READY' && (
                  <button
                    onClick={async () => {
                      const updated = await updateOrderStatus(o.id, 'READY');
                      setOrders((prev) => prev.map((x) => (x.id === o.id ? updated : x)));
                    }}
                    className="px-3 py-2 rounded-xl font-bold text-sm bg-green-600 text-white hover:bg-green-700"
                  >
                    جاهز
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
