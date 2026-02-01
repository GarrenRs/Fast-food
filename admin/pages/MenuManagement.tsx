import React, { useEffect, useState } from 'react';
import { createMenuItem, deleteMenuItem, listMenuAdmin, updateMenuItem } from '../lib/adminApi';

export default function MenuManagementPage() {
  const [loading, setLoading] = useState(true);
  const [items, setItems] = useState<any[]>([]);

  async function refresh() {
    setLoading(true);
    try {
      setItems(await listMenuAdmin());
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    refresh();
  }, []);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-black text-gray-800">إدارة القائمة</h2>
        <button
          onClick={async () => {
            const created = await createMenuItem({
              name: 'عنصر جديد',
              description: '',
              category: 'pizza',
              price: 0,
              image_url: '',
              is_active: true,
              is_available: true,
            });
            setItems((prev) => [created, ...prev]);
          }}
          className="bg-gray-900 text-white px-4 py-2 rounded-xl font-bold hover:bg-black"
        >
          إضافة
        </button>
      </div>

      {loading ? (
        <div className="text-gray-500">جاري التحميل...</div>
      ) : (
        <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden">
          <div className="grid grid-cols-12 gap-2 p-4 border-b border-gray-100 text-xs font-bold text-gray-500">
            <div className="col-span-4">الاسم</div>
            <div className="col-span-2">السعر</div>
            <div className="col-span-2">التصنيف</div>
            <div className="col-span-2">التوفر</div>
            <div className="col-span-2">حذف</div>
          </div>

          {items.map((it) => (
            <div key={it.id} className="grid grid-cols-12 gap-2 p-4 border-b border-gray-50 items-center">
              <div className="col-span-4">
                <input
                  value={it.name}
                  onChange={(e) => setItems((prev) => prev.map((x) => (x.id === it.id ? { ...x, name: e.target.value } : x)))}
                  onBlur={async () => {
                    const updated = await updateMenuItem(it.id, { name: it.name });
                    setItems((prev) => prev.map((x) => (x.id === it.id ? updated : x)));
                  }}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl p-2 font-bold"
                />
              </div>

              <div className="col-span-2">
                <input
                  type="number"
                  value={it.price}
                  onChange={(e) => setItems((prev) => prev.map((x) => (x.id === it.id ? { ...x, price: Number(e.target.value) } : x)))}
                  onBlur={async () => {
                    const updated = await updateMenuItem(it.id, { price: Number(it.price) });
                    setItems((prev) => prev.map((x) => (x.id === it.id ? updated : x)));
                  }}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl p-2 font-bold"
                />
              </div>

              <div className="col-span-2">
                <input
                  value={it.category}
                  onChange={(e) => setItems((prev) => prev.map((x) => (x.id === it.id ? { ...x, category: e.target.value } : x)))}
                  onBlur={async () => {
                    const updated = await updateMenuItem(it.id, { category: it.category });
                    setItems((prev) => prev.map((x) => (x.id === it.id ? updated : x)));
                  }}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl p-2 font-bold"
                />
              </div>

              <div className="col-span-2 flex gap-2">
                <button
                  onClick={async () => {
                    const updated = await updateMenuItem(it.id, { is_available: !it.is_available });
                    setItems((prev) => prev.map((x) => (x.id === it.id ? updated : x)));
                  }}
                  className={`px-3 py-2 rounded-xl font-bold text-xs ${it.is_available ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}
                >
                  {it.is_available ? 'متوفر' : 'غير متوفر'}
                </button>
                <button
                  onClick={async () => {
                    const updated = await updateMenuItem(it.id, { is_active: !it.is_active });
                    setItems((prev) => prev.map((x) => (x.id === it.id ? updated : x)));
                  }}
                  className={`px-3 py-2 rounded-xl font-bold text-xs ${it.is_active ? 'bg-brand-50 text-brand-700' : 'bg-gray-100 text-gray-600'}`}
                >
                  {it.is_active ? 'ظاهر' : 'مخفي'}
                </button>
              </div>

              <div className="col-span-2">
                <button
                  onClick={async () => {
                    await deleteMenuItem(it.id);
                    setItems((prev) => prev.filter((x) => x.id !== it.id));
                  }}
                  className="px-3 py-2 rounded-xl font-bold text-xs bg-gray-900 text-white hover:bg-black"
                >
                  حذف
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
