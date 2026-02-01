import React, { useEffect, useState } from 'react';
import { createMenuItem, deleteMenuItem, listMenuAdmin, updateMenuItem, AdminMenuItem } from '../lib/adminApi';
import { Plus, Trash2, Search, Filter, Image as ImageIcon, Save } from 'lucide-react';
import AddItemModal from '../components/AddItemModal';

export default function MenuManagementPage() {
  const [loading, setLoading] = useState(true);
  const [items, setItems] = useState<AdminMenuItem[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);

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

  const filteredItems = items.filter(it => 
    it.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    it.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-black text-gray-900">إدارة القائمة</h2>
          <p className="text-gray-500 mt-1">إضافة وتعديل وحذف عناصر المنيو</p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-brand-600 text-white px-8 py-3 rounded-2xl font-black hover:bg-brand-700 shadow-lg shadow-brand-100 transition-all active:scale-95 flex items-center justify-center gap-2"
        >
          <Plus className="w-5 h-5" />
          إضافة صنف جديد
        </button>
      </div>

      <div className="bg-white border border-gray-100 rounded-[2rem] p-4 shadow-sm flex flex-col sm:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input 
            type="text" 
            placeholder="بحث في القائمة..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-gray-50 border-none rounded-2xl py-3 pr-12 pl-4 focus:ring-2 focus:ring-brand-500 font-medium"
          />
        </div>
      </div>

      {loading ? (
        <div className="p-12 text-center text-gray-500 font-bold">جاري تحميل القائمة...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-3 gap-6">
          {filteredItems.map((it) => (
            <div key={it.id} className="bg-white border border-gray-100 rounded-[2rem] p-6 shadow-sm hover:shadow-md transition-all group">
              <div className="flex gap-4 mb-6">
                <div className="w-24 h-24 bg-gray-50 rounded-2xl border border-gray-100 flex items-center justify-center overflow-hidden shrink-0">
                  {it.image_url ? (
                    <img src={it.image_url} alt={it.name} className="w-full h-full object-cover" />
                  ) : (
                    <ImageIcon className="w-8 h-8 text-gray-300" />
                  )}
                </div>
                <div className="flex-1 space-y-3">
                  <input
                    value={it.name}
                    placeholder="اسم الصنف"
                    onChange={(e) => setItems((prev) => prev.map((x) => (x.id === it.id ? { ...x, name: e.target.value } : x)))}
                    onBlur={async () => {
                      const updated = await updateMenuItem(it.id, { name: it.name });
                      setItems((prev) => prev.map((x) => (x.id === it.id ? updated : x)));
                    }}
                    className="w-full bg-gray-50 border-none rounded-xl p-2.5 font-black text-gray-800 focus:ring-2 focus:ring-brand-500"
                  />
                  <div className="flex gap-2">
                    <input
                      type="number"
                      value={it.price}
                      placeholder="السعر"
                      onChange={(e) => setItems((prev) => prev.map((x) => (x.id === it.id ? { ...x, price: Number(e.target.value) } : x)))}
                      onBlur={async () => {
                        const updated = await updateMenuItem(it.id, { price: Number(it.price) });
                        setItems((prev) => prev.map((x) => (x.id === it.id ? updated : x)));
                      }}
                      className="w-full bg-gray-50 border-none rounded-xl p-2.5 font-black text-brand-700 focus:ring-2 focus:ring-brand-500"
                    />
                    <select
                      value={it.category}
                      onChange={async (e) => {
                        const updated = await updateMenuItem(it.id, { category: e.target.value });
                        setItems((prev) => prev.map((x) => (x.id === it.id ? updated : x)));
                      }}
                      className="w-full bg-gray-50 border-none rounded-xl p-2.5 font-bold text-gray-600 focus:ring-2 focus:ring-brand-500 appearance-none"
                    >
                      <option value="pizza">بيتزا</option>
                      <option value="sandwich">سندويش</option>
                      <option value="burger">برجر</option>
                      <option value="plate">وجبة</option>
                      <option value="drinks">مشروبات</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="space-y-3 mb-6">
                <textarea 
                  value={it.description}
                  placeholder="وصف الصنف..."
                  onChange={(e) => setItems((prev) => prev.map((x) => (x.id === it.id ? { ...x, description: e.target.value } : x)))}
                  onBlur={async () => {
                    const updated = await updateMenuItem(it.id, { description: it.description });
                    setItems((prev) => prev.map((x) => (x.id === it.id ? updated : x)));
                  }}
                  className="w-full bg-gray-50 border-none rounded-2xl p-3 text-sm text-gray-600 font-medium h-20 resize-none focus:ring-2 focus:ring-brand-500"
                />
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-gray-50">
                <div className="flex gap-2">
                  <button
                    onClick={async () => {
                      const updated = await updateMenuItem(it.id, { is_available: !it.is_available });
                      setItems((prev) => prev.map((x) => (x.id === it.id ? updated : x)));
                    }}
                    className={`px-4 py-2 rounded-xl font-bold text-xs transition-colors ${it.is_available ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'}`}
                  >
                    {it.is_available ? 'متوفر' : 'غير متوفر'}
                  </button>
                  <button
                    onClick={async () => {
                      const updated = await updateMenuItem(it.id, { is_active: !it.is_active });
                      setItems((prev) => prev.map((x) => (x.id === it.id ? updated : x)));
                    }}
                    className={`px-4 py-2 rounded-xl font-bold text-xs transition-colors ${it.is_active ? 'bg-brand-50 text-brand-700' : 'bg-gray-100 text-gray-400'}`}
                  >
                    {it.is_active ? 'ظاهر' : 'مخفي'}
                  </button>
                </div>
                <button
                  onClick={async () => {
                    if (window.confirm('هل أنت متأكد من حذف هذا الصنف؟')) {
                      await deleteMenuItem(it.id);
                      setItems((prev) => prev.filter((x) => x.id !== it.id));
                    }
                  }}
                  className="p-2.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <AddItemModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={async (item) => {
          const created = await createMenuItem(item);
          setItems((prev) => [created, ...prev]);
        }}
      />
    </div>
  );
}
