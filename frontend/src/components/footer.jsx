import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function Footer() {
  return (
    <footer className="bg-[#050506] text-white/70 py-12 md:py-16">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-semibold text-white mb-4">SmartMasroof</h3>
            <p className="max-w-xs">نظام إدارة المصاريف الذكي لحياة مالية أكثر تنظيماً.</p>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-3">روابط سريعة</h4>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-white duration-300">الأسئلة الشائعة</a></li>
              <li><a href="#" className="hover:text-white duration-300">الدعم الفني</a></li>
              <li><a href="#" className="hover:text-white duration-300">الخصوصية</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-3">تواصل معنا</h4>
            <div className="flex items-center gap-4">
              <a href="#" className="hover:text-white duration-300"><Icon name="Mail" /></a>
              <a href="#" className="hover:text-white duration-300"><Icon name="Phone" /></a>
              <a href="#" className="hover:text-white duration-300"><Icon name="Twitter" /></a>
            </div>
          </div>
        </div>
        <div className="border-t border-white/10 mt-10 pt-6 text-center text-sm">
          © 2025 SmartMasroof. جميع الحقوق محفوظة.
        </div>
      </div>
    </footer>
  );
}