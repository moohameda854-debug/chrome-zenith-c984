import { useState, useEffect } from 'react';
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
  revenue: 284750,
  expenses: 142320,
  profit: 142430,
  chart: [
    { month: 'يناير', revenue: 22000, expenses: 11000 },
    { month: 'فبراير', revenue: 24500, expenses: 12000 },
    { month: 'مارس', revenue: 28000, expenses: 13500 },
    { month: 'أبريل', revenue: 31000, expenses: 15000 },
    { month: 'مايو', revenue: 29500, expenses: 14000 },
    { month: 'يونيو', revenue: 33000, expenses: 16000 },
    { month: 'يوليو', revenue: 36000, expenses: 17000 },
    { month: 'أغسطس', revenue: 34000, expenses: 16500 },
    { month: 'سبتمبر', revenue: 32000, expenses: 15500 },
    { month: 'أكتوبر', revenue: 35000, expenses: 16800 },
    { month: 'نوفمبر', revenue: 27000, expenses: 13000 },
    { month: 'ديسمبر', revenue: 22750, expenses: 11020 }
  ]
};

export default function Home() {
  const [data, setData] = useState(mockData);
  const [filter, setFilter] = useState({ year: 2025, month: 'all' });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // TODO: connect API endpoint using src/config/api.js
    // fetch(`${API_BASE_URL}/api/v1/dashboard?year=${filter.year}&month=${filter.month}`)
    //   .then(res => res.json())
    //   .then(setData)
    //   .finally(() => setLoading(false));
  }, [filter]);

  const MetricCard = ({ title, value, icon, color }) => (
    <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-lg hover:shadow-indigo-500/10 transition duration-300">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-white/70 text-sm mb-1">{title}</p>
          <p className="text-2xl md:text-3xl font-bold">{value.toLocaleString('ar-SA')} <span className="text-sm">ريال</span></p>
        </div>
        <div className={`w-14 h-14 rounded-xl flex items-center justify-center bg-gradient-to-br ${color}`}>
          <Icon name={icon} className="text-white" size={24} />
        </div>
      </div>
    </div>
  );

  const maxValue = Math.max(...data.chart.map((d) => Math.max(d.revenue, d.expenses)));

  return (
    <div className="min-h-screen bg-[#050506] text-white">
      <Header />
      <main className="container mx-auto px-4 md:px-6 py-12 md:py-24">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="text-center">
            <h1 className="text-3xl md:text-5xl font-bold mb-2">لوحة التحكم</h1>
            <p className="text-white/70">نظرة شاملة على أداء نشاطك التجاري</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <MetricCard title="إجمالي الإيرادات" value={data.revenue} icon="TrendingUp" color="from-green-400 to-teal-500" />
            <MetricCard title="إجمالي المصروفات" value={data.expenses} icon="TrendingDown" color="from-red-400 to-rose-500" />
            <MetricCard title="صافي الربح" value={data.profit} icon="DollarSign" color="from-cyan-400 to-blue-500" />
          </div>

          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 md:p-8 shadow-lg">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
              <h2 className="text-xl md:text-2xl font-bold">الإيرادات والمصروفات الشهرية</h2>
              <div className="flex items-center gap-3">
                <select
                  value={filter.year}
                  onChange={(e) => setFilter({ ...filter, year: e.target.value })}
                  className="bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-[#00FFFF]"
                >
                  <option value={2025}>2025</option>
                  <option value={2024}>2024</option>
                </select>
                <select
                  value={filter.month}
                  onChange={(e) => setFilter({ ...filter, month: e.target.value })}
                  className="bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-[#00FFFF]"
                >
                  <option value="all">كل الشهور</option>
                  {months.map((m, i) => (
                    <option key={i} value={i + 1}>{m}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="relative h-80 overflow-x-auto">
              <div className="flex items-end gap-4 h-full min-w-max px-2">
                {data.chart.map((item, idx) => (
                  <div key={idx} className="flex flex-col items-center justify-end gap-2 w-16">
                    <div className="flex items-end gap-1 h-full">
                      <div
                        className="w-6 bg-gradient-to-t from-green-400 to-teal-500 rounded-t"
                        style={{ height: `${(item.revenue / maxValue) * 100}%` }}
                        title={`إيرادات ${item.month}: ${item.revenue.toLocaleString('ar-SA')} ريال`}
                      />
                      <div
                        className="w-6 bg-gradient-to-t from-red-400 to-rose-500 rounded-t"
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
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-gradient-to-t from-green-400 to-teal-500 rounded" />
                <span className="text-sm text-white/70">الإيرادات</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-gradient-to-t from-red-400 to-rose-500 rounded" />
                <span className="text-sm text-white/70">المصروفات</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-lg">
              <h3 className="text-lg font-semibold mb-4">أعلى الإيرادات</h3>
              <div className="space-y-3">
                {['يوليو', 'أكتوبر', 'أغسطس'].map((m, i) => (
                  <div key={i} className="flex items-center justify-between">
                    <span className="text-white/80">{m}</span>
                    <span className="font-semibold text-green-400">+{(30000 + i * 2000).toLocaleString('ar-SA')} ريال</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-lg">
              <h3 className="text-lg font-semibold mb-4">أعلى المصروفات</h3>
              <div className="space-y-3">
                {['يونيو', 'أكتوبر', 'يوليو'].map((m, i) => (
                  <div key={i} className="flex items-center justify-between">
                    <span className="text-white/80">{m}</span>
                    <span className="font-semibold text-red-400">-{(15000 + i * 1000).toLocaleString('ar-SA')} ريال</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}