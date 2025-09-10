import React from 'react';
import { Code, Mail, MessageCircle, Calendar } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white py-16" dir="rtl">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2 text-right">
            <div className="flex items-center gap-2 mb-4 flex-row-reverse">
              <div className="text-xl font-bold">منتور Node.js</div>
              <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-emerald-500 rounded-lg flex items-center justify-center">
                <Code className="w-5 h-5 text-white" />
              </div>
            </div>
            <p className="text-slate-400 mb-6 max-w-md leading-relaxed">
              تسریع توسعه‌دهندگان مبتدی به متخصصان Node.js مطمئن از طریق منتورینگ شخصی‌سازی شده و یادگیری عملی.
            </p>
            <div className="flex gap-4 justify-end">
              <a href="#" className="text-slate-400 hover:text-white transition-colors">
                <MessageCircle className="w-5 h-5" />
              </a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors">
                <Mail className="w-5 h-5" />
              </a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors">
                <Calendar className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="text-right">
            <h3 className="font-semibold mb-4">خدمات</h3>
            <ul className="space-y-2 text-slate-400">
              <li><a href="#" className="hover:text-white transition-colors">منتورینگ یک‌به‌یک</a></li>
              <li><a href="#" className="hover:text-white transition-colors">بررسی کد</a></li>
              <li><a href="#" className="hover:text-white transition-colors">راهنمایی شغلی</a></li>
              <li><a href="#" className="hover:text-white transition-colors">پشتیبانی پروژه</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="text-right">
            <h3 className="font-semibold mb-4">شروع کنید</h3>
            <ul className="space-y-2 text-slate-400">
              <li><a href="#" className="hover:text-white transition-colors">مشاوره رایگان</a></li>
              <li><a href="#" className="hover:text-white transition-colors">داستان‌های موفقیت</a></li>
              <li><a href="#" className="hover:text-white transition-colors">قیمت‌گذاری</a></li>
              <li><a href="#" className="hover:text-white transition-colors">سؤالات متداول</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex gap-6 text-sm text-slate-400 mb-4 md:mb-0">
              <a href="#" className="hover:text-white transition-colors">حریم خصوصی</a>
              <a href="#" className="hover:text-white transition-colors">شرایط خدمات</a>
            </div>
            <p className="text-slate-400 text-sm">
              © ۱۴۰۳ منتور Node.js. تمام حقوق محفوظ است.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}