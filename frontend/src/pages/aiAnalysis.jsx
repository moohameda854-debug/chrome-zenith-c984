import { useState } from 'react';
import { API_BASE_URL, API_ENDPOINTS } from '../config/api';
import Header from '../components/header';
import Footer from '../components/footer';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const mockInsights = {
  summary: {
    revenue: 284750,
    expenses: 142320,
    profit: 142430,
    profitMargin: 50
  },
  tips: [
    { icon: 'Lightbulb', title: 'تقليل تكلفة الكهرباء', desc: 'استبدل الإضاءة التقليدية ب LED لتوفير 30% من استهلاك الكهرباء', saving: 5400 },
    { icon: 'Package', title: 'شراء المواد بالجملة', desc: 'التعاقد مع موردين موثوقين لتقليل تكلفة المواد الخام بنسبة 15%', saving: 3600 },
    { icon: 'Users', title: 'تحسين كفاءة الموظفين', desc: 'تنظيم دورات تدريبية لتقليل الأخطاء وزيادة الإنتاجية', saving: 7200 }
  ],
  prediction: {
    nextMonthProfit: 155000,
    confidence: 92,
    trend: 'up'
  },
  report: [
    'حققت منشأتك أرباحاً قياسية هذا الشهر بفضل زيادة المبيعات بنسبة 18%.',
    'تُظهر البيانات أن تكاليف التشغيل منخفضة مقارنة بالصناعة مما يعكس كفاءة إدارية عالية.',
    'التوصية بتوسيع خط الإنتاج خلال الربع القادم لاستغلال الزيادة في الطلب.'
  ]
};

export default function AiAnalysis() {
  const [loading, setLoading] = useState(false);
  const [analyzed, setAnalyzed] = useState(false);
  const [data, setData] = useState(mockInsights);

  const handleAnalyze = async () => {
    setLoading(true);
    // TODO: connect API endpoint using src/config/api.js
    // const res = await fetch(`${API_BASE_URL}/api/v1/ai/analyze`, {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify({ period: 'monthly' })
    // });

    setTimeout(() => {
      setLoading(false);
      setAnalyzed(true);
    }, 2500);
  };

  return (
    <div className="min-h-screen bg-[#050506] text-white">
      <Header />
      <main className="container mx-auto px-4 md:px-6 py-12 md:py-24">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center">
            <h1 className="text-3xl md:text-5xl font-bold mb-2">التحليل الذكي</h1>
            <p className="text-white/70">اكتشف أسرار أرقامك مع تقنيات الذكاء الاصطناعي</p>
          </div>

          <div className="flex flex-col items-center gap-6">
            <button
              onClick={handleAnalyze}
              disabled={loading || analyzed}
              className="relative group bg-gradient-to-r from-[#00FFFF] to-[#5E6AD2] text-black font-bold rounded-2xl px-10 py-5 text-xl hover:scale-[1.03] active:scale-95 disabled:opacity-50 disabled:scale-100 transition duration-300 shadow-2xl shadow-indigo-500/20"
            >
              {loading ? 'جاري التحليل...' : analyzed ? 'تم التحليل' : 'حلل بياناتي'}
              <span className="absolute -top-2 -right-2 w-6 h-6 bg-white rounded-full flex items-center justify-center text-xs text-black">AI</span>
            </button>
            {loading && (
              <div className="flex items-center gap-3 text-sm text-white/70">
                <Icon name="Brain" className="animate-pulse" size={20} />
                يتم تحليل البيانات واستخراج الأفكار القيمة...
              </div>
            )}
          </div>

          {analyzed && (
            <div className="animate-in space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-lg">
                  <div className="flex items-center gap-3 mb-2">
                    <Icon name="TrendingUp" className="text-green-400" size={24} />
                    <span className="text-white/70 text-sm">الإيرادات</span>
                  </div>
                  <p className="text-2xl font-bold">{data.summary.revenue.toLocaleString('ar-SA')} ريال</p>
                </div>
                <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-lg">
                  <div className="flex items-center gap-3 mb-2">
                    <Icon name="TrendingDown" className="text-red-400" size={24} />
                    <span className="text-white/70 text-sm">المصروفات</span>
                  </div>
                  <p className="text-2xl font-bold">{data.summary.expenses.toLocaleString('ar-SA')} ريال</p>
                </div>
                <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-lg">
                  <div className="flex items-center gap-3 mb-2">
                    <Icon name="DollarSign" className="text-cyan-400" size={24} />
                    <span className="text-white/70 text-sm">الربح</span>
                  </div>
                  <p className="text-2xl font-bold">{data.summary.profit.toLocaleString('ar-SA')} ريال</p>
                </div>
                <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-lg">
                  <div className="flex items-center gap-3 mb-2">
                    <Icon name="Target" className="text-yellow-400" size={24} />
                    <span className="text-white/70 text-sm">هامش الربح</span>
                  </div>
                  <p className="text-2xl font-bold">{data.summary.profitMargin}%</p>
                </div>
              </div>

              <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 md:p-8 shadow-lg">
                <h2 className="text-xl md:text-2xl font-bold mb-6 flex items-center gap-3">
                  <Icon name="Lightbulb" className="text-yellow-400" size={28} />
                  نصائح تقليل التكاليف
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {data.tips.map((tip, idx) => (
                    <div key={idx} className="bg-white/10 border border-white/20 rounded-xl p-5 hover:border-[#00FFFF] transition">
                      <div className="flex items-center gap-3 mb-3">
                        <Icon name={tip.icon} className="text-[#00FFFF]" size={20} />
                        <h3 className="font-semibold">{tip.title}</h3>
                      </div>
                      <p className="text-sm text-white/70 mb-3">{tip.desc}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-white/60">توفير سنوي متوقع</span>
                        <span className="text-green-400 font-semibold">{tip.saving.toLocaleString('ar-SA')} ريال</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 md:p-8 shadow-lg">
                  <h2 className="text-xl md:text-2xl font-bold mb-4 flex items-center gap-3">
                    <Icon name="TrendingUp" className="text-green-400" size={28} />
                    توقع الربح الشهر القادم
                  </h2>
                  <div className="flex items-end gap-3">
                    <span className="text-3xl md:text-4xl font-bold text-green-400">{data.prediction.nextMonthProfit.toLocaleString('ar-SA')} ريال</span>
                    <span className="text-sm text-white/60 mb-1">دقة التوقع {data.prediction.confidence}%</span>
                  </div>
                  <div className="mt-4 flex items-center gap-2 text-sm text-green-400">
                    <Icon name="ArrowUpRight" size={16} />
                    من المتوقع ارتفاع الأرباح بنسبة 8.7%
                  </div>
                </div>

                <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 md:p-8 shadow-lg">
                  <h2 className="text-xl md:text-2xl font-bold mb-4 flex items-center gap-3">
                    <Icon name="FileText" className="text-cyan-400" size={28} />
                    التقرير الذكي
                  </h2>
                  <ul className="space-y-3">
                    {data.report.map((line, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <span className="text-[#00FFFF] mt-1">•</span>
                        <span className="text-sm text-white/80">{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex items-center justify-center gap-4">
                <button className="flex items-center gap-2 bg-white/10 border border-white/20 rounded-lg px-4 py-2 hover:bg-white/20 transition">
                  <Icon name="Download" size={16} />
                  تحميل التقرير
                </button>
                <button className="flex items-center gap-2 bg-white/10 border border-white/20 rounded-lg px-4 py-2 hover:bg-white/20 transition">
                  <Icon name="Share2" size={16} />
                  مشاركة النتائج
                </button>
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}