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

const businessTypes = [
  { value: 'cafe', label: 'مقهى' },
  { value: 'restaurant', label: 'مطعم' },
  { value: 'shop', label: 'متجر' },
  { value: 'gallery', label: 'معرض' },
  { value: 'salon', label: 'صالون' },
  { value: 'gym', label: 'نادي رياضي' },
  { value: 'clinic', label: 'عيادة' },
  { value: 'other', label: 'أخرى' }
];

export default function Register() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    businessName: '',
    email: '',
    password: '',
    confirmPassword: '',
    businessType: '',
    phone: '',
    address: '',
    agree: false
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleNext = () => {
    if (!form.businessName || !form.email || !form.password || !form.confirmPassword) {
      setError('يرجى ملء جميع الحقول المطلوبة');
      return;
    }
    if (form.password !== form.confirmPassword) {
      setError('كلمتا المرور غير متطابقتين');
      return;
    }
    setError('');
    setStep(2);
  };

  const handleBack = () => setStep(1);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.agree) {
      setError('يجب الموافقة على الشروط والأحكام');
      return;
    }
    setError('');
    setLoading(true);

    // TODO: connect API endpoint using src/config/api.js
    // const res = await fetch(`${API_BASE_URL}${API_ENDPOINTS.REGISTER}`, {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify(form)
    // });

    setTimeout(() => {
      setLoading(false);
      alert('تم إنشاء الحساب بنجاح، يمكنك الآن تسجيل الدخول');
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#050506] text-white">
      <Header />
      <main className="container mx-auto px-4 md:px-6 py-12 md:py-24">
        <div className="max-w-4xl mx-auto">
          <div className="relative overflow-hidden rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 shadow-2xl shadow-indigo-500/10">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#00FFFF] to-transparent opacity-60" />
            <div className="p-8 md:p-12">
              <div className="text-center mb-8">
                <h1 className="text-3xl md:text-5xl font-bold mb-2">إنشاء حساب جديد</h1>
                <p className="text-white/70">ابدأ رحلتك مع سمارت مصروف لإدارة أعمالك بذكاء</p>
              </div>

              <div className="flex items-center justify-center mb-8 gap-4">
                <div className={`flex items-center justify-center w-10 h-10 rounded-full ${step === 1 ? 'bg-[#00FFFF] text-black' : 'bg-white/10 text-white'}`}>1</div>
                <div className="w-24 h-px bg-white/20" />
                <div className={`flex items-center justify-center w-10 h-10 rounded-full ${step === 2 ? 'bg-[#00FFFF] text-black' : 'bg-white/10 text-white'}`}>2</div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6" dir="rtl">
                {step === 1 && (
                  <div className="space-y-6 animate-in">
                    <div>
                      <label className="block text-sm font-medium mb-2">اسم المنشأة *</label>
                      <div className="relative">
                        <input
                          name="businessName"
                          type="text"
                          value={form.businessName}
                          onChange={handleChange}
                          placeholder="مثال: مقهى البن الرائع"
                          className="w-full bg-white/5 border border-white/20 rounded-lg px-4 py-3 pl-12 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-[#00FFFF] transition"
                          required
                        />
                        <Icon name="Store" className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" size={20} />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2">البريد الإلكتروني *</label>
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

                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium mb-2">كلمة المرور *</label>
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
                      <div>
                        <label className="block text-sm font-medium mb-2">تأكيد كلمة المرور *</label>
                        <div className="relative">
                          <input
                            name="confirmPassword"
                            type="password"
                            value={form.confirmPassword}
                            onChange={handleChange}
                            placeholder="••••••••"
                            className="w-full bg-white/5 border border-white/20 rounded-lg px-4 py-3 pl-12 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-[#00FFFF] transition"
                            required
                          />
                          <Icon name="Lock" className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" size={20} />
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={handleNext}
                      className="w-full bg-gradient-to-r from-[#00FFFF] to-[#5E6AD2] text-black font-semibold rounded-lg px-6 py-3 hover:scale-[1.02] active:scale-95 transition duration-300"
                    >
                      التالي
                    </button>
                  </div>
                )}

                {step === 2 && (
                  <div className="space-y-6 animate-in">
                    <div>
                      <label className="block text-sm font-medium mb-2">نوع النشاط *</label>
                      <div className="relative">
                        <select
                          name="businessType"
                          value={form.businessType}
                          onChange={handleChange}
                          className="w-full bg-white/5 border border-white/20 rounded-lg px-4 py-3 pl-12 text-white focus:outline-none focus:ring-2 focus:ring-[#00FFFF] transition appearance-none"
                          required
                        >
                          <option value="" disabled>اختر نوع النشاط</option>
                          {businessTypes.map((t) => (
                            <option key={t.value} value={t.value}>{t.label}</option>
                          ))}
                        </select>
                        <Icon name="Briefcase" className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40 pointer-events-none" size={20} />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium mb-2">رقم الجوال</label>
                        <div className="relative">
                          <input
                            name="phone"
                            type="tel"
                            value={form.phone}
                            onChange={handleChange}
                            placeholder="05x xxx xxxx"
                            className="w-full bg-white/5 border border-white/20 rounded-lg px-4 py-3 pl-12 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-[#00FFFF] transition"
                          />
                          <Icon name="Phone" className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" size={20} />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">المدينة</label>
                        <div className="relative">
                          <input
                            name="address"
                            type="text"
                            value={form.address}
                            onChange={handleChange}
                            placeholder="مثال: الرياض"
                            className="w-full bg-white/5 border border-white/20 rounded-lg px-4 py-3 pl-12 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-[#00FFFF] transition"
                          />
                          <Icon name="MapPin" className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" size={20} />
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="flex items-start gap-3 text-sm">
                        <input
                          name="agree"
                          type="checkbox"
                          checked={form.agree}
                          onChange={handleChange}
                          className="mt-1 w-4 h-4 rounded border-white/30 bg-white/5 text-[#00FFFF] focus:ring-[#00FFFF]"
                          required
                        />
                        <span>
                          أوافق على <a href="#" className="text-[#00FFFF] hover:underline">الشروط والأحكام</a> و<a href="#" className="text-[#00FFFF] hover:underline">سياسة الخصوصية</a>
                        </span>
                      </label>
                    </div>

                    {error && (
                      <div className="bg-red-500/10 border border-red-500/30 text-red-400 rounded-lg px-4 py-2 text-sm">
                        {error}
                      </div>
                    )}

                    <div className="flex gap-4">
                      <button
                        type="button"
                        onClick={handleBack}
                        className="flex-1 bg-white/10 border border-white/20 text-white rounded-lg px-6 py-3 hover:bg-white/20 duration-300"
                      >
                        رجوع
                      </button>
                      <button
                        type="submit"
                        disabled={loading}
                        className="flex-1 bg-gradient-to-r from-[#00FFFF] to-[#5E6AD2] text-black font-semibold rounded-lg px-6 py-3 hover:scale-[1.02] active:scale-95 disabled:opacity-50 disabled:scale-100 transition duration-300"
                      >
                        {loading ? 'جاري الإنشاء...' : 'إنشاء الحساب'}
                      </button>
                    </div>
                  </div>
                )}
              </form>

              <div className="mt-8 text-center">
                <p className="text-white/70">
                  لديك حساب بالفعل؟
                  <Link to="/login" className="text-[#00FFFF] hover:underline ml-1">
                    تسجيل الدخول
                  </Link>
                </p>
              </div>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div className="bg-white/5 rounded-xl p-6 border border-white/10">
              <Icon name="Rocket" className="mx-auto mb-3 text-[#00FFFF]" size={32} />
              <h3 className="font-semibold mb-1">انطلاقة سريعة</h3>
              <p className="text-sm text-white/60">إعداد حسابك خلال دقائق والبدء فوراً</p>
            </div>
            <div className="bg-white/5 rounded-xl p-6 border border-white/10">
              <Icon name="ChartNoAxesColumn" className="mx-auto mb-3 text-[#00FFFF]" size={32} />
              <h3 className="font-semibold mb-1">تقارير ذكية</h3>
              <p className="text-sm text-white/60">رؤى عميقة لأداء نشاطك التجاري</p>
            </div>
            <div className="bg-white/5 rounded-xl p-6 border border-white/10">
              <Icon name="Headset" className="mx-auto mb-3 text-[#00FFFF]" size={32} />
              <h3 className="font-semibold mb-1">دعم 24/7</h3>
              <p className="text-sm text-white/60">فريق متخصص جاهز لمساعدتك في أي وقت</p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}