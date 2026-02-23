import { useState } from 'react';
import { API_BASE_URL, API_ENDPOINTS } from '../config/api';
import Header from '../components/header';
import Footer from '../components/footer';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const revenueCategories = [
  { value: 'goods', label: 'بيع بضائع' },
  { value: 'services', label: 'خدمات' },
  { value: 'other', label: 'أخرى' }
];

const expenseCategories = [
  { value: 'salaries', label: 'رواتب' },
  { value: 'rent', label: 'إيجار' },
  { value: 'electricity', label: 'كهرباء' },
  { value: 'materials', label: 'مواد خام' },
  { value: 'maintenance', label: 'صيانة' },
  { value: 'other', label: 'أخرى' }
];

const numpadNumbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, '00', 0, '←'];

export default function AddTransaction() {
  const [type, setType] = useState('revenue');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const categories = type === 'revenue' ? revenueCategories : expenseCategories;

  const handleNumpad = (val) => {
    if (val === '←') {
      setAmount((prev) => prev.slice(0, -1));
    } else {
      setAmount((prev) => prev + val);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!amount || !category) {
      setError('يرجى إدخال المبلغ واختيار التصنيف');
      return;
    }
    setError('');
    setLoading(true);

    // TODO: connect API endpoint using src/config/api.js
    // const res = await fetch(`${API_BASE_URL}/api/v1/transactions`, {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify({ type, amount: parseFloat(amount), category, date, notes })
    // });

    setTimeout(() => {
      setLoading(false);
      alert('تم حفظ العملية بنجاح');
      setAmount('');
      setCategory('');
      setNotes('');
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-[#050506] text-white">
      <Header />
      <main className="container mx-auto px-4 md:px-6 py-12 md:py-24">
        <div className="max-w-3xl mx-auto">
          <div className="relative overflow-hidden rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 shadow-2xl shadow-indigo-500/10">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#00FFFF] to-transparent opacity-60" />
            <div className="p-8 md:p-12">
              <div className="text-center mb-8">
                <h1 className="text-3xl md:text-5xl font-bold mb-2">إضافة عملية جديدة</h1>
                <p className="text-white/70">سجل إيرادك أو مصروفك بسهولة وسرعة</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-8" dir="rtl">
                <div className="grid grid-cols-2 gap-4">
                  <button
                    type="button"
                    onClick={() => { setType('revenue'); setCategory(''); }}
                    className={`flex items-center justify-center gap-3 rounded-xl px-4 py-3 border transition ${type === 'revenue' ? 'bg-green-500/20 border-green-400 text-green-300' : 'bg-white/10 border-white/20 hover:border-green-400'}`}
                  >
                    <Icon name="TrendingUp" size={20} />
                    إيراد
                  </button>
                  <button
                    type="button"
                    onClick={() => { setType('expense'); setCategory(''); }}
                    className={`flex items-center justify-center gap-3 rounded-xl px-4 py-3 border transition ${type === 'expense' ? 'bg-red-500/20 border-red-400 text-red-300' : 'bg-white/10 border-white/20 hover:border-red-400'}`}
                  >
                    <Icon name="TrendingDown" size={20} />
                    مصروف
                  </button>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">المبلغ (ريال سعودي)</label>
                  <div className="relative">
                    <input
                      type="text"
                      value={amount}
                      readOnly
                      placeholder="0.00"
                      className="w-full bg-white/5 border border-white/20 rounded-lg px-4 py-4 text-2xl text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-[#00FFFF] transition text-center"
                      required
                    />
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40">ريال</span>
                  </div>
                  <div className="grid grid-cols-3 gap-3 mt-4">
                    {numpadNumbers.map((num) => (
                      <button
                        key={num}
                        type="button"
                        onClick={() => handleNumpad(num)}
                        className="bg-white/10 border border-white/20 rounded-lg py-3 text-xl hover:bg-white/20 active:scale-95 transition"
                      >
                        {num}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">التصنيف *</label>
                  <div className="relative">
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full bg-white/5 border border-white/20 rounded-lg px-4 py-3 pl-12 text-white focus:outline-none focus:ring-2 focus:ring-[#00FFFF] transition appearance-none"
                      required
                    >
                      <option value="" disabled>اختر التصنيف</option>
                      {categories.map((c) => (
                        <option key={c.value} value={c.value}>{c.label}</option>
                      ))}
                    </select>
                    <Icon name="Tag" className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40 pointer-events-none" size={20} />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">التاريخ</label>
                    <div className="relative">
                      <input
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full bg-white/5 border border-white/20 rounded-lg px-4 py-3 pl-12 text-white focus:outline-none focus:ring-2 focus:ring-[#00FFFF] transition"
                      />
                      <Icon name="Calendar" className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" size={20} />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">الوقت</label>
                    <div className="relative">
                      <input
                        type="time"
                        defaultValue={new Date().toTimeString().slice(0, 5)}
                        className="w-full bg-white/5 border border-white/20 rounded-lg px-4 py-3 pl-12 text-white focus:outline-none focus:ring-2 focus:ring-[#00FFFF] transition"
                      />
                      <Icon name="Clock" className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" size={20} />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">ملاحظات (اختياري)</label>
                  <textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="أضف ملاحظاتك هنا..."
                    rows={3}
                    className="w-full bg-white/5 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-[#00FFFF] transition resize-none"
                  />
                </div>

                {error && (
                  <div className="bg-red-500/10 border border-red-500/30 text-red-400 rounded-lg px-4 py-2 text-sm">
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-gradient-to-r from-[#00FFFF] to-[#5E6AD2] text-black font-semibold rounded-lg px-6 py-3 hover:scale-[1.02] active:scale-95 disabled:opacity-50 disabled:scale-100 transition duration-300"
                >
                  {loading ? 'جاري الحفظ...' : 'حفظ العملية'}
                </button>
              </form>

              <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
                <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                  <Icon name="Zap" className="mx-auto mb-2 text-[#00FFFF]" size={24} />
                  <h3 className="font-semibold mb-1">سريع</h3>
                  <p className="text-xs text-white/60">تسجيل في ثوانٍ</p>
                </div>
                <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                  <Icon name="ShieldCheck" className="mx-auto mb-2 text-[#00FFFF]" size={24} />
                  <h3 className="font-semibold mb-1">آمن</h3>
                  <p className="text-xs text-white/60">بياناتك محمية</p>
                </div>
                <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                  <Icon name="BarChart3" className="mx-auto mb-2 text-[#00FFFF]" size={24} />
                  <h3 className="font-semibold mb-1">ذكي</h3>
                  <p className="text-xs text-white/60">تحليل فوري</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}