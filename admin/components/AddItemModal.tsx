import React, { useState, useRef } from 'react';
import { X, Upload, Image as ImageIcon, Save, Loader2 } from 'lucide-react';

type AddItemModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onSave: (item: {
    name: string;
    description: string;
    category: string;
    price: number;
    image_url: string;
    is_active: boolean;
    is_available: boolean;
  }) => Promise<void>;
};

const CATEGORIES = [
  { value: 'pizza', label: 'بيتزا' },
  { value: 'sandwich', label: 'سندويش' },
  { value: 'burger', label: 'برجر' },
  { value: 'plate', label: 'وجبة' },
  { value: 'drinks', label: 'مشروبات' },
];

export default function AddItemModal({ isOpen, onClose, onSave }: AddItemModalProps) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('pizza');
  const [price, setPrice] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [imagePreview, setImagePreview] = useState('');
  const [isActive, setIsActive] = useState(true);
  const [isAvailable, setIsAvailable] = useState(true);
  const [saving, setSaving] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const fileInputRef = useRef<HTMLInputElement>(null);

  const resetForm = () => {
    setName('');
    setDescription('');
    setCategory('pizza');
    setPrice('');
    setImageUrl('');
    setImagePreview('');
    setIsActive(true);
    setIsAvailable(true);
    setErrors({});
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  const handleImageUrlChange = (url: string) => {
    setImageUrl(url);
    setImagePreview(url);
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = reader.result as string;
        setImagePreview(base64);
        setImageUrl(base64);
      };
      reader.readAsDataURL(file);
    }
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!name.trim()) newErrors.name = 'اسم الصنف مطلوب';
    if (!price || Number(price) <= 0) newErrors.price = 'السعر يجب أن يكون أكبر من صفر';
    if (!category) newErrors.category = 'التصنيف مطلوب';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setSaving(true);
    try {
      await onSave({
        name: name.trim(),
        description: description.trim(),
        category,
        price: Number(price),
        image_url: imageUrl,
        is_active: isActive,
        is_available: isAvailable,
      });
      handleClose();
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={handleClose} />
      
      <div className="relative bg-white rounded-[2rem] shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden animate-in fade-in zoom-in duration-200">
        <div className="bg-gradient-to-l from-brand-600 to-brand-500 px-8 py-6 flex items-center justify-between">
          <h2 className="text-2xl font-black text-white">إضافة صنف جديد</h2>
          <button
            onClick={handleClose}
            className="p-2 hover:bg-white/20 rounded-xl transition-colors"
          >
            <X className="w-6 h-6 text-white" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-8 overflow-y-auto max-h-[calc(90vh-180px)]">
          <div className="flex flex-col lg:flex-row gap-8">
            <div className="lg:w-1/3">
              <div className="aspect-square bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200 flex flex-col items-center justify-center overflow-hidden relative group cursor-pointer hover:border-brand-400 transition-colors"
                onClick={() => fileInputRef.current?.click()}
              >
                {imagePreview ? (
                  <>
                    <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <Upload className="w-10 h-10 text-white" />
                    </div>
                  </>
                ) : (
                  <>
                    <ImageIcon className="w-16 h-16 text-gray-300 mb-3" />
                    <p className="text-gray-400 font-bold text-sm">اضغط لإضافة صورة</p>
                    <p className="text-gray-300 text-xs mt-1">أو اسحب الملف هنا</p>
                  </>
                )}
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileSelect}
                  className="hidden"
                />
              </div>

              <div className="mt-4">
                <label className="block text-xs font-bold text-gray-500 mb-2">أو أدخل رابط الصورة</label>
                <input
                  type="url"
                  value={imageUrl.startsWith('data:') ? '' : imageUrl}
                  onChange={(e) => handleImageUrlChange(e.target.value)}
                  placeholder="https://example.com/image.jpg"
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl p-3 text-sm focus:ring-2 focus:ring-brand-500 focus:border-brand-500"
                  dir="ltr"
                />
              </div>
            </div>

            <div className="lg:w-2/3 space-y-5">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">اسم الصنف *</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="مثال: بيتزا مارجريتا"
                  className={`w-full bg-gray-50 border rounded-xl p-4 font-bold focus:ring-2 focus:ring-brand-500 focus:border-brand-500 ${errors.name ? 'border-red-400' : 'border-gray-200'}`}
                />
                {errors.name && <p className="text-red-500 text-xs mt-1 font-medium">{errors.name}</p>}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">السعر (د.ع) *</label>
                  <input
                    type="number"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    placeholder="0"
                    min="0"
                    className={`w-full bg-gray-50 border rounded-xl p-4 font-black text-brand-700 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 ${errors.price ? 'border-red-400' : 'border-gray-200'}`}
                    dir="ltr"
                  />
                  {errors.price && <p className="text-red-500 text-xs mt-1 font-medium">{errors.price}</p>}
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">التصنيف *</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className={`w-full bg-gray-50 border rounded-xl p-4 font-bold focus:ring-2 focus:ring-brand-500 focus:border-brand-500 appearance-none ${errors.category ? 'border-red-400' : 'border-gray-200'}`}
                  >
                    {CATEGORIES.map((cat) => (
                      <option key={cat.value} value={cat.value}>{cat.label}</option>
                    ))}
                  </select>
                  {errors.category && <p className="text-red-500 text-xs mt-1 font-medium">{errors.category}</p>}
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">الوصف</label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="أضف وصفاً للصنف..."
                  rows={3}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl p-4 text-sm font-medium resize-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500"
                />
              </div>

              <div className="flex flex-wrap gap-4 pt-2">
                <label className="flex items-center gap-3 cursor-pointer">
                  <div className={`w-12 h-7 rounded-full transition-colors relative ${isAvailable ? 'bg-emerald-500' : 'bg-gray-300'}`}>
                    <div className={`absolute top-1 w-5 h-5 bg-white rounded-full shadow transition-transform ${isAvailable ? 'right-1' : 'left-1'}`} />
                  </div>
                  <span className="font-bold text-gray-700">متوفر</span>
                  <input
                    type="checkbox"
                    checked={isAvailable}
                    onChange={(e) => setIsAvailable(e.target.checked)}
                    className="hidden"
                  />
                </label>

                <label className="flex items-center gap-3 cursor-pointer">
                  <div className={`w-12 h-7 rounded-full transition-colors relative ${isActive ? 'bg-brand-500' : 'bg-gray-300'}`}>
                    <div className={`absolute top-1 w-5 h-5 bg-white rounded-full shadow transition-transform ${isActive ? 'right-1' : 'left-1'}`} />
                  </div>
                  <span className="font-bold text-gray-700">ظاهر في القائمة</span>
                  <input
                    type="checkbox"
                    checked={isActive}
                    onChange={(e) => setIsActive(e.target.checked)}
                    className="hidden"
                  />
                </label>
              </div>
            </div>
          </div>
        </form>

        <div className="bg-gray-50 px-8 py-5 flex items-center justify-end gap-4 border-t border-gray-100">
          <button
            type="button"
            onClick={handleClose}
            className="px-8 py-3 rounded-xl font-bold text-gray-600 hover:bg-gray-200 transition-colors"
          >
            إلغاء
          </button>
          <button
            onClick={handleSubmit}
            disabled={saving}
            className="bg-brand-600 text-white px-8 py-3 rounded-xl font-black hover:bg-brand-700 shadow-lg shadow-brand-100 transition-all active:scale-95 flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {saving ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                جاري الحفظ...
              </>
            ) : (
              <>
                <Save className="w-5 h-5" />
                حفظ الصنف
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
