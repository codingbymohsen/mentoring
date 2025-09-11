'use client';

import { motion } from 'framer-motion';
import {
  BookOpen,
  Briefcase,
  FileText,
  MessageCircle,
  Target,
  Users,
} from 'lucide-react';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function Services() {
  const services = [
    {
      icon: Users,
      title: 'جلسات منتورینگ یک‌به‌یک',
      description:
        'راهنمایی شخصی‌سازی شده متناسب با سبک یادگیری و اهداف شغلی شما. جلسات هفتگی برای تسریع رشد شما.',
      features: [
        'برنامه یادگیری سفارشی',
        'تماس‌های ویدیویی هفتگی',
        'پشتیبانی مستقیم پیام‌رسان',
      ],
    },
    {
      icon: FileText,
      title: 'بررسی کد و بازخورد',
      description:
        'بازخورد تفصیلی روی پروژه‌های Node.js خود با پیشنهادات بهبود قابل اجرا و بهترین روش‌ها دریافت کنید.',
      features: [
        'تجزیه و تحلیل دقیق کد',
        'بهینه‌سازی عملکرد',
        'بهترین روش‌های امنیتی',
      ],
    },
    {
      icon: Briefcase,
      title: 'توسعه شغلی',
      description:
        'مسیر شغلی خود را با اعتماد به نفس پیمایید. از آماده‌سازی مصاحبه تا استراتژی‌های مذاکره حقوق.',
      features: ['بهینه‌سازی رزومه', 'آماده‌سازی مصاحبه', 'نکات مذاکره حقوق'],
    },
    {
      icon: BookOpen,
      title: 'ایجاد مسیر یادگیری',
      description:
        'برنامه درسی ساختار یافته طراحی شده بر اساس سطح مهارت فعلی و نتایج مطلوب شما.',
      features: ['ارزیابی مهارت', 'نقشه راه سفارشی', 'پیگیری پیشرفت'],
    },
    {
      icon: MessageCircle,
      title: 'اجتماع پشتیبانی ۲۴/۷',
      description:
        'به اجتماع انحصاری یادگیرندگان با دسترسی مستقیم به راهنمایی و پشتیبانی همتایان بپیوندید.',
      features: [
        'سرور Discord خصوصی',
        'جلسات گروهی هفتگی',
        'شبکه‌سازی با همتایان',
      ],
    },
    {
      icon: Target,
      title: 'یادگیری مبتنی بر پروژه',
      description:
        'برنامه‌های کاربردی دنیای واقعی بسازید در حین یادگیری. تجربه عملی با پروژه‌های سطح تولید کسب کنید.',
      features: [
        'پروژه‌های دنیای واقعی',
        'توسعه پورتفولیو',
        'استانداردهای صنعتی',
      ],
    },
  ];

  return (
    <section className="bg-white py-24" dir="rtl">
      <div className="container mx-auto px-6">
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="mb-6 text-4xl font-bold text-slate-900 md:text-5xl">
              برنامه رشد
              <span className="mt-2 block bg-gradient-to-r from-blue-600 to-emerald-600 bg-clip-text text-transparent">
                جامع
              </span>
            </h2>
            <p className="text-xl leading-relaxed font-light text-slate-600">
              تمام آنچه برای تبدیل شدن از یک توسعه‌دهنده مبتدی به یک متخصص
              Node.js مطمئن نیاز دارید
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="group h-full border-0 bg-gradient-to-br from-white to-slate-50 shadow-lg transition-all duration-300 hover:shadow-xl">
                <CardHeader className="pb-4">
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-emerald-500 transition-transform duration-300 group-hover:scale-110">
                    <service.icon className="h-7 w-7 text-white" />
                  </div>
                  <CardTitle className="text-right text-xl leading-tight font-bold text-slate-900">
                    {service.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-right">
                  <p className="mb-6 leading-relaxed text-slate-600">
                    {service.description}
                  </p>
                  <ul className="space-y-2">
                    {service.features.map((feature, featureIndex) => (
                      <li
                        key={featureIndex}
                        className="flex items-center text-sm text-slate-700"
                      >
                        <div className="ml-3 h-1.5 w-1.5 rounded-full bg-blue-500" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
