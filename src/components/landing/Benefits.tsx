'use client';

import { motion } from 'framer-motion';
import { CheckCircle, Clock, Shield, TrendingUp } from 'lucide-react';

export default function Benefits() {
  const benefits = [
    {
      icon: Clock,
      title: '۳ برابر سریع‌تر یاد بگیرید',
      description:
        'از مشکلات رایج بپرهیزید و Node.js را از همان روز اول به روش درست با راهنمایی ساختاری یاد بگیرید.',
      stat: 'میانگین ۶ ماه تسلط در برابر ۱۸ ماه خودآموزی',
    },
    {
      icon: TrendingUp,
      title: 'پیشرفت شغلی',
      description:
        '۹۰٪ از شاگردان در طی ۱۲ ماه پس از تکمیل برنامه، ارتقا یا شغل بهتری پیدا می‌کنند.',
      stat: 'میانگین ۴۰٪ افزایش حقوق',
    },
    {
      icon: Shield,
      title: 'بهترین روش‌های صنعتی',
      description:
        'استانداردهای کدنویسی آماده تولید، روش‌های امنیتی و الگوهای معماری مقیاس‌پذیر یاد بگیرید.',
      stat: 'دانش سطح سازمانی از روز اول',
    },
    {
      icon: CheckCircle,
      title: 'تجربه پروژه واقعی',
      description:
        'پورتفولیوی از برنامه‌های واقعی بسازید که مهارت‌های شما را به کارفرمایان بالقوه نشان دهد.',
      stat: '۳-۵ پروژه پورتفولیو تضمینی',
    },
  ];

  return (
    <section
      className="bg-gradient-to-br from-slate-50 via-blue-50/30 to-emerald-50/30 py-24"
      dir="rtl"
    >
      <div className="container mx-auto px-6">
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="mb-6 text-4xl font-bold text-slate-900 md:text-5xl">
              چرا یادگیری با منتور
              <span className="mt-2 block bg-gradient-to-r from-blue-600 to-emerald-600 bg-clip-text text-transparent">
                را انتخاب کنیم؟
              </span>
            </h2>
            <p className="text-xl leading-relaxed font-light text-slate-600">
              سریع‌ترین مسیر از توسعه‌دهنده مبتدی تا ارشد با نتایج اثبات شده
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            {benefits.map((benefit, index) => (
              <div key={index} className="flex gap-4">
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-white shadow-sm">
                  <benefit.icon className="h-6 w-6 text-blue-600" />
                </div>
                <div className="text-right">
                  <h3 className="mb-2 text-xl font-bold text-slate-900">
                    {benefit.title}
                  </h3>
                  <p className="mb-3 leading-relaxed text-slate-600">
                    {benefit.description}
                  </p>
                  <div className="inline-block rounded-full bg-blue-50 px-3 py-1 text-sm font-medium text-blue-600">
                    {benefit.stat}
                  </div>
                </div>
              </div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="rounded-2xl bg-white p-8 shadow-xl">
              <h3 className="mb-6 text-right text-2xl font-bold text-slate-900">
                معیارهای موفقیت
              </h3>
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-lg font-bold text-slate-900">
                      %۹۲
                    </span>
                    <div className="h-2 w-24 rounded-full bg-gray-200">
                      <div className="h-2 w-22 rounded-full bg-gradient-to-r from-blue-500 to-emerald-500"></div>
                    </div>
                  </div>
                  <span className="text-slate-600">نرخ استخدام</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-lg font-bold text-slate-900">
                      %۸۵
                    </span>
                    <div className="h-2 w-24 rounded-full bg-gray-200">
                      <div className="h-2 w-20 rounded-full bg-gradient-to-r from-blue-500 to-emerald-500"></div>
                    </div>
                  </div>
                  <span className="text-slate-600">افزایش حقوق</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-lg font-bold text-slate-900">
                      %۹۶
                    </span>
                    <div className="h-2 w-24 rounded-full bg-gray-200">
                      <div className="h-2 w-23 rounded-full bg-gradient-to-r from-blue-500 to-emerald-500"></div>
                    </div>
                  </div>
                  <span className="text-slate-600">اعتماد به مهارت</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-lg font-bold text-slate-900">
                      %۸۸
                    </span>
                    <div className="h-2 w-24 rounded-full bg-gray-200">
                      <div className="h-2 w-21 rounded-full bg-gradient-to-r from-blue-500 to-emerald-500"></div>
                    </div>
                  </div>
                  <span className="text-slate-600">تکمیل برنامه</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
