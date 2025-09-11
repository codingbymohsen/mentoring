import { Calendar, Code, Mail, MessageCircle } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 py-16 text-white" dir="rtl">
      <div className="container mx-auto px-6">
        <div className="mb-12 grid grid-cols-1 gap-8 md:grid-cols-4">
          {/* Brand */}
          <div className="col-span-1 text-right md:col-span-2">
            <div className="mb-4 flex flex-row-reverse items-center gap-2">
              <div className="text-xl font-bold">منتور Node.js</div>
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-r from-blue-500 to-emerald-500">
                <Code className="h-5 w-5 text-white" />
              </div>
            </div>
            <p className="mb-6 max-w-md leading-relaxed text-gray-400">
              تسریع توسعه‌دهندگان مبتدی به متخصصان Node.js مطمئن از طریق
              منتورینگ شخصی‌سازی شده و یادگیری عملی.
            </p>
            <div className="flex justify-end gap-4">
              <a
                href="#"
                className="text-gray-400 transition-colors hover:text-white"
              >
                <MessageCircle className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="text-gray-400 transition-colors hover:text-white"
              >
                <Mail className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="text-gray-400 transition-colors hover:text-white"
              >
                <Calendar className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="text-right">
            <h3 className="mb-4 font-semibold">خدمات</h3>
            <ul className="space-y-2 text-gray-400">
              <li>
                <a href="#" className="transition-colors hover:text-white">
                  منتورینگ یک‌به‌یک
                </a>
              </li>
              <li>
                <a href="#" className="transition-colors hover:text-white">
                  بررسی کد
                </a>
              </li>
              <li>
                <a href="#" className="transition-colors hover:text-white">
                  راهنمایی شغلی
                </a>
              </li>
              <li>
                <a href="#" className="transition-colors hover:text-white">
                  پشتیبانی پروژه
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="text-right">
            <h3 className="mb-4 font-semibold">شروع کنید</h3>
            <ul className="space-y-2 text-gray-400">
              <li>
                <a href="#" className="transition-colors hover:text-white">
                  مشاوره رایگان
                </a>
              </li>
              <li>
                <a href="#" className="transition-colors hover:text-white">
                  داستان‌های موفقیت
                </a>
              </li>
              <li>
                <a href="#" className="transition-colors hover:text-white">
                  قیمت‌گذاری
                </a>
              </li>
              <li>
                <a href="#" className="transition-colors hover:text-white">
                  سؤالات متداول
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col items-center justify-between md:flex-row">
            <div className="mb-4 flex gap-6 text-sm text-gray-400 md:mb-0">
              <a href="#" className="transition-colors hover:text-white">
                حریم خصوصی
              </a>
              <a href="#" className="transition-colors hover:text-white">
                شرایط خدمات
              </a>
            </div>
            <p className="text-sm text-gray-400">
              © ۱۴۰۳ منتور Node.js. تمام حقوق محفوظ است.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
