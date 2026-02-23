import { useState } from 'react';
import { Link } from 'react-router-dom';
import { API_BASE_URL, API_ENDPOINTS } from '../config/api';
import Header from '../components/header';
import Footer from '../components/footer';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '', remember: false });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // TODO: connect API endpoint using src/config/api.js
    // const res = await fetch(`${API_BASE_URL}${API_ENDPOINTS.LOGIN}`, {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify({ email: form.email, password: form.password })
    // });

    setTimeout(() => {
      setLoading(false);
      if (form.email === 'demo@smartmasroof.com' && form.password === '123456') {
        alert('تم تسجيل الدخول بنجاح');
      } else {
        setError('البريد أو كلمة المرور غير صحيحة');
      }
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-[#050506] text-white">
      <Header />
      <main className="container mx-auto px-4 md:px-6 py-12 md:py-24">
        <div className="max-w-xl mx-auto">
          <div className="relative overflow-hidden rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 shadow-2xl shadow-indigo-500/10">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#00FFFF] to-transparent opacity-60" />
            <div className="p-8 md:p-12">
              <div className="text-center mb-8">
                <h1 className="text-3xl md:text-5xl font-bold mb-2">تسجيل الدخول</h1>
                <p className="text-white/70">أهلاً بك مجدداً، سجل دخولك للمتابعة</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6" dir="rtl">
                <div>
                  <label className="block text-sm font-medium mb-2">البريد الإلكتروني</label>
                  <div className="relative">
                    <input
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="demo@smartmasroof.com"
                      className="w-full bg-white/5 border border-white/20 rounded-lg px-4 py-3 pl-12 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-[#00FFFF] transition"
                      required
                    />
                    <Icon name="Mail" className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" size={20} />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">كلمة المرور</label>
                  <div className="relative">
                    <input
                      name="password"
                      type="password"
                      value={form.password}
                      onChange={handleChange}
                      placeholder="••••••••"
                      className="w-full bg-white/5 border border-white/20 rounded-lg px-4 py-3 pl-12 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-[#00FFFF] transition"
                      required
                    />
                    <Icon name="Lock" className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" size={20} />
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <label className="flex items-center gap-2 text-sm">
                    <input
                      name="remember"
                      type="checkbox"
                      checked={form.remember}
                      onChange={handleChange}
                      className="w-4 h-4 rounded border-white/30 bg-white/5 text-[#00FFFF] focus:ring-[#00FFFF]"
                    />
                    تذكرني
                  </label>
                  <Link to="/forgot-password" className="text-sm text-[#00FFFF] hover:underline">
                    نسيت كلمة المرور؟
                  </Link>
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
                  {loading ? 'جاري الدخول...' : 'دخول'}
                </button>
              </form>

              <div className="mt-8 text-center">
                <p className="text-white/70 mb-4">ليس لديك حساب؟</p>
                <Link
                  to="/register"
                  className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-white px-6 py-3 rounded-lg hover:bg-white/20 hover:border-[#00FFFF] duration-300"
                >
                  <Icon name="UserPlus" size={20} />
                  إنشاء حساب جديد
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div className="bg-white/5 rounded-xl p-6 border border-white/10">
              <Icon name="ShieldCheck" className="mx-auto mb-3 text-[#00FFFF]" size={32} />
              <h3 className="font-semibold mb-1">آمن تماماً</h3>
              <p className="text-sm text-white/60">بياناتك مشفرة ومحمية بأعلى معايير الأمان</p>
            </div>
            <div className="bg-white/5 rounded-xl p-6 border border-white/10">
              <Icon name="Zap" className="mx-auto mb-3 text-[#00FFFF]" size={32} />
              <h3 className="font-semibold mb-1">سريع وسهل</h3>
              <p className="text-sm text-white/60">تسجيل دخول خلال ثوانٍ دون تعقيد</p>
            </div>
            <div className="bg-white/5 rounded-xl p-6 border border-white/10">
              <Icon name="Smartphone" className="mx-auto mb-3 text-[#00FFFF]" size={32} />
              <h3 className="font-semibold mb-1">متجاوب</h3>
              <p className="text-sm text-white/60">يعمل على جميع الأجهزة بسلاسة</p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}