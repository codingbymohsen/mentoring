import React from 'react';
import { motion } from 'framer-motion';
import { Users, FileText, Briefcase, BookOpen, MessageCircle, Target } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

export default function Services() {
  const services = [
    {
      icon: Users,
      title: "جلسات منتورینگ یک‌به‌یک",
      description: "راهنمایی شخصی‌سازی شده متناسب با سبک یادگیری و اهداف شغلی شما. جلسات هفتگی برای تسریع رشد شما.",
      features: ["برنامه یادگیری سفارشی", "تماس‌های ویدیویی هفتگی", "پشتیبانی مستقیم پیام‌رسان"]
    },
    {
      icon: FileText,
      title: "بررسی کد و بازخورد",
      description: "بازخورد تفصیلی روی پروژه‌های Node.js خود با پیشنهادات بهبود قابل اجرا و بهترین روش‌ها دریافت کنید.",
      features: ["تجزیه و تحلیل دقیق کد", "بهینه‌سازی عملکرد", "بهترین روش‌های امنیتی"]
    },
    {
      icon: Briefcase,
      title: "توسعه شغلی",
      description: "مسیر شغلی خود را با اعتماد به نفس پیمایید. از آماده‌سازی مصاحبه تا استراتژی‌های مذاکره حقوق.",
      features: ["بهینه‌سازی رزومه", "آماده‌سازی مصاحبه", "نکات مذاکره حقوق"]
    },
    {
      icon: BookOpen,
      title: "ایجاد مسیر یادگیری",
      description: "برنامه درسی ساختار یافته طراحی شده بر اساس سطح مهارت فعلی و نتایج مطلوب شما.",
      features: ["ارزیابی مهارت", "نقشه راه سفارشی", "پیگیری پیشرفت"]
    },
    {
      icon: MessageCircle,
      title: "اجتماع پشتیبانی ۲۴/۷",
      description: "به اجتماع انحصاری یادگیرندگان با دسترسی مستقیم به راهنمایی و پشتیبانی همتایان بپیوندید.",
      features: ["سرور Discord خصوصی", "جلسات گروهی هفتگی", "شبکه‌سازی با همتایان"]
    },
    {
      icon: Target,
      title: "یادگیری مبتنی بر پروژه",
      description: "برنامه‌های کاربردی دنیای واقعی بسازید در حین یادگیری. تجربه عملی با پروژه‌های سطح تولید کسب کنید.",
      features: ["پروژه‌های دنیای واقعی", "توسعه پورتفولیو", "استانداردهای صنعتی"]
    }
  ];

  return (
    <section className="py-24 bg-white" dir="rtl">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
              برنامه رشد
              <span className="bg-gradient-to-r from-blue-600 to-emerald-600 bg-clip-text text-transparent block mt-2">
                جامع
              </span>
            </h2>
            <p className="text-xl text-slate-600 font-light leading-relaxed">
              تمام آنچه برای تبدیل شدن از یک توسعه‌دهنده مبتدی به یک متخصص Node.js مطمئن نیاز دارید
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="h-full border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-gradient-to-br from-white to-slate-50 group">
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-center w-14 h-14 bg-gradient-to-br from-blue-500 to-emerald-500 rounded-xl mb-4 group-hover:scale-110 transition-transform duration-300">
                    <service.icon className="w-7 h-7 text-white" />
                  </div>
                  <CardTitle className="text-xl font-bold text-slate-900 leading-tight text-right">
                    {service.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-right">
                  <p className="text-slate-600 mb-6 leading-relaxed">
                    {service.description}
                  </p>
                  <ul className="space-y-2">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center text-sm text-slate-700">
                        <div className="w-1.5 h-1.5 bg-blue-500 rounded-full ml-3" />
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