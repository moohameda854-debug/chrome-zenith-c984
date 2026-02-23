import { useState } from 'react';
import { API_BASE_URL, API_ENDPOINTS } from '../config/api';
import Header from '../components/header';
import Footer from '../components/footer';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const months = [
  'يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو',
  'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'
];

const mockData = {
  monthly: [
    { month: 'يناير', revenue: 22000, expenses: 11000 },
    { month: 'فبراير', revenue: 24500, expenses: 12000 },
    { month: 'مارس', revenue: 28000, expenses: 13500 },
    { month: 'أبريل', revenue: 31000, expenses: 15000 },
    { month: 'مايو', revenue: 29500, expenses: 14000 },
    { month: 'يونيو', revenue: 33000, expenses: 16000 }
  ],
  topExpenses: [
    { category: 'رواتب', amount: 48000, percent: 32 },
    { category: 'إيجار', amount: 36000, percent: 24 },
    { category: 'مواد خام', amount: 24000, percent: 16 },
    { category: 'كهرباء', amount: 18000, percent: 12 },
    { category: 'صيانة', amount: 12000, percent: 8 }
  ],
  pie: [
    { label: 'رواتب', value: 32, color: 'bg-red-500' },
    { label: 'إيجار', value: 24, color: 'bg-rose-500' },
    { label: 'مواد خام', value: 16, color: 'bg-orange-500' },
    { label: 'كهرباء', value: 12, color: 'bg-yellow-500' },
    { label: 'صيانة', value: 8, color: 'bg-green-500' },
    { label: 'أخرى', value: 8, color: 'bg-teal-500' }
  ]
};

export default function Reports() {
  const [filter, setFilter] = useState({ year: 2025, period: 'monthly' });
  const [data] = useState(mockData);

  const maxValue = Math.max(...data.monthly.map((d) => Math.max(d.revenue, d.expenses)));

  const handleExport = (format) => {
    alert(`تم تصدير التقرير بصيغة ${format.toUpperCase()}`);
  };

  return (
    <div className="min-h-screen bg-[#050506] text-white">
      <Header />
      <main className="container mx-auto px-4 md:px-6 py-12 md:py-24">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-3xl md:text-5xl font-bold mb-2">التقارير المالية</h1>
              <p className="text-white/70">تحليل شامل لأداء نشاطك التجاري</p>
            </div>
            <div className="flex items-center gap-3">
              <select
                value={filter.year}
                onChange={(e) => setFilter({ ...filter, year: e.target.value })}
                className="bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-[#00FFFF]"
              >
                <option value={2025}>2025</option>
                <option value={2024}>2024</option>
              </select>
              <div className="flex gap-2">
                <button onClick={() => handleExport('pdf')} className="flex items-center gap-2 bg-red-500/20 border border-red-400 text-red-300 px-3 py-2 rounded-lg hover:bg-red-500/30 transition">
                  <Icon name="FileText" size={16} /> PDF
                </button>
                <button onClick={() => handleExport('excel')} className="flex items-center gap-2 bg-green-500/20 border border-green-400 text-green-300 px-3 py-2 rounded-lg hover:bg-green-500/30 transition">
                  <Icon name="Sheet" size={16} /> Excel
                </button>
              </div>
            </div>
          </div>

          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 md:p-8 shadow-lg">
            <h2 className="text-xl md:text-2xl font-bold mb-6">مقارنة الإيرادات والمصروفات الشهرية</h2>
            <div className="relative h-80 overflow-x-auto">
              <div className="flex items-end gap-4 h-full min-w-max px-2">
                {data.monthly.map((item, idx) => (
                  <div key={idx} className="flex flex-col items-center justify-end gap-2 w-20">
                    <div className="flex items-end gap-1 h-full">
                      <div
                        className="w-7 bg-gradient-to-t from-green-400 to-teal-500 rounded-t"
                        style={{ height: `${(item.revenue / maxValue) * 100}%` }}
                        title={`إيرادات ${item.month}: ${item.revenue.toLocaleString('ar-SA')} ريال`}
                      />
                      <div
                        className="w-7 bg-gradient-to-t from-red-400 to-rose-500 rounded-t"
                        style={{ height: `${(item.expenses / maxValue) * 100}%` }}
                        title={`مصروفات ${item.month}: ${item.expenses.toLocaleString('ar-SA')} ريال`}
                      />
                    </div>
                    <span className="text-xs text-white/60 rotate-45 whitespace-nowrap">{item.month}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex items-center justify-center gap-6 mt-6">
              <div className="flex items-center gap-2"><div className="w-3 h-3 bg-gradient-to-t from-green-400 to-teal-500 rounded" /><span className="text-sm text-white/70">الإيرادات</span></div>
              <div className="flex items-center gap-2"><div className="w-3 h-3 bg-gradient-to-t from-red-400 to-rose-500 rounded" /><span className="text-sm text-white/70">المصروفات</span></div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
            <div className="lg:col-span-3 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 md:p-8 shadow-lg">
              <h2 className="text-xl md:text-2xl font-bold mb-6">أعلى المصروفات</h2>
              <div className="space-y-4">
                {data.topExpenses.map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-white/60 text-sm w-6">#{idx + 1}</span>
                      <span className="font-medium">{item.category}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-white/60 text-sm">{item.percent}%</span>
                      <span className="font-semibold text-red-400">{item.amount.toLocaleString('ar-SA')} ريال</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-2 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 md:p-8 shadow-lg">
              <h2 className="text-xl md:text-2xl font-bold mb-6">نسب المصروفات حسب التصنيف</h2>
              <div className="flex items-center justify-center">
                <div className="relative w-48 h-48">
                  <svg viewBox="0 0 36 36" className="w-full h-full">
                    {data.pie.map((slice, idx) => {
                      const start = data.pie.slice(0, idx).reduce((s, c) => s + c.value, 0) * 3.6;
                      const size = slice.value * 3.6;
                      return (
                        <circle
                          key={idx}
                          cx="18"
                          cy="18"
                          r="15.915"
                          fill="none"
                          strokeWidth="3"
                          stroke={`url(#grad${idx})`}
                          strokeDasharray={`${size} 100`}
                          strokeDashoffset={-start}
                          transform="rotate(-90 18 18)"
                        />
                      );
                    })}
                    <defs>
                      {data.pie.map((slice, idx) => (
                        <linearGradient key={idx} id={`grad${idx}`} x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor={slice.color.replace('bg-', '')} />
                          <stop offset="100%" stopColor={slice.color.replace('bg-', '')} stopOpacity="0.7" />
                        </linearGradient>
                      ))}
                    </defs>
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-2xl font-bold">100%</span>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 mt-6">
                {data.pie.map((slice, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <div className={`w-3 h-3 rounded ${slice.color}`} />
                    <span className="text-sm text-white/80">{slice.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-lg">
              <h3 className="text-lg font-semibold mb-3">إجمالي الإيرادات</h3>
              <p className="text-3xl font-bold text-green-400">166,500 ريال</p>
              <p className="text-sm text-white/60 mt-1">+12% عن الشهر الماضي</p>
            </div>
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-lg">
              <h3 className="text-lg font-semibold mb-3">إجمالي المصروفات</h3>
              <p className="text-3xl font-bold text-red-400">81,500 ريال</p>
              <p className="text-sm text-white/60 mt-1">+8% عن الشهر الماضي</p>
            </div>
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-lg">
              <h3 className="text-lg font-semibold mb-3">صافي الربح</h3>
              <p className="text-3xl font-bold text-cyan-400">85,000 ريال</p>
              <p className="text-sm text-white/60 mt-1">+15% عن الشهر الماضي</p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}